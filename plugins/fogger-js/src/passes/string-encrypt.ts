import type { NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import { parse } from "@babel/parser";
import { traverse } from "../babel-compat.js";
import { insertRuntimeStatements } from "../ast-helpers.js";
import { getEffectiveTier, type TierMap } from "../directives.js";
import type { SeededPrng } from "../prng.js";
import type { Tier } from "../types.js";

function isEligibleString(path: NodePath<t.StringLiteral>): boolean {
  const parent = path.parentPath;
  if (!parent) return false;
  if (parent.isImportDeclaration() || parent.isExportAllDeclaration()) return false;
  if (parent.isExportNamedDeclaration() && parent.node.source === path.node) return false;
  if (parent.isImportSpecifier() || parent.isExportSpecifier()) return false;
  if (parent.isDirectiveLiteral()) return false;
  if (parent.isExpressionStatement() && path.node.value === "use strict") return false;
  if (parent.isObjectProperty() && parent.node.key === path.node && !parent.node.computed) {
    return false;
  }
  if (
    (parent.isObjectMethod() || parent.isClassMethod() || parent.isClassProperty()) &&
    parent.node.key === path.node &&
    !parent.node.computed
  ) {
    return false;
  }
  if (parent.isTSLiteralType() || parent.isTSEnumMember()) return false;
  return true;
}

function encodeBytes(str: string, key: number, stride: number, offset: number): string {
  const utf8 = Buffer.from(str, "utf8");
  const out = Buffer.alloc(utf8.length);
  for (let i = 0; i < utf8.length; i++) {
    const mask = (key ^ ((i * stride + offset) & 0xff)) & 0xff;
    out[i] = utf8[i] ^ mask;
  }
  return out.toString("base64");
}

export function runStringEncryptPass(
  ast: t.File,
  tierMap: TierMap,
  prng: SeededPrng,
  protectedIds: Set<string>,
  targetTiers: ReadonlySet<Tier>
): { encryptedStrings: number } {
  const targets: Array<{ path: NodePath<t.StringLiteral>; value: string }> = [];

  traverse(ast, {
    StringLiteral(path) {
      const tier = getEffectiveTier(path, tierMap);
      if (!targetTiers.has(tier)) return;
      if (!isEligibleString(path)) return;
      if (path.node.value.length === 0) return;
      targets.push({ path, value: path.node.value });
    },
  });

  if (targets.length === 0) {
    return { encryptedStrings: 0 };
  }

  // Deduplicate values and shuffle their slots deterministically
  const uniqueValues = Array.from(new Set(targets.map((item) => item.value)));
  const shuffled = prng.shuffle(uniqueValues);
  const indexByValue = new Map<string, number>();
  shuffled.forEach((v, i) => indexByValue.set(v, i));

  const xorKey = prng.int(17, 241);
  const stride = prng.int(3, 29) | 1; // odd stride
  const offset = prng.int(11, 199);
  const indexBias = prng.int(100, 999);

  const tableIdent = prng.ident("_$s");
  const cacheIdent = prng.ident("_$c");
  const decodeIdent = prng.ident("_$d");
  protectedIds.add(tableIdent);
  protectedIds.add(cacheIdent);
  protectedIds.add(decodeIdent);

  const encodedTable = shuffled.map((val, idx) =>
    encodeBytes(val, (xorKey + idx * 7) & 0xff, stride, offset)
  );

  // Polymorphic UTF-8 + Base64 XOR decoder that works identically in Node and Browser
  const runtimeSource = `
    const ${tableIdent} = ${JSON.stringify(encodedTable)};
    const ${cacheIdent} = Object.create(null);
    function ${decodeIdent}(i) {
      const idx = i - ${indexBias};
      if (${cacheIdent}[idx] !== undefined) return ${cacheIdent}[idx];
      const b64 = ${tableIdent}[idx];
      let bytes;
      if (typeof Buffer !== "undefined") {
        bytes = Buffer.from(b64, "base64");
      } else {
        const bin = atob(b64);
        bytes = new Uint8Array(bin.length);
        for (let j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
      }
      const key = (${xorKey} + idx * 7) & 255;
      const out = new Uint8Array(bytes.length);
      for (let j = 0; j < bytes.length; j++) {
        out[j] = bytes[j] ^ ((key ^ ((j * ${stride} + ${offset}) & 255)) & 255);
      }
      const str = typeof TextDecoder !== "undefined"
        ? new TextDecoder().decode(out)
        : Buffer.from(out).toString("utf8");
      ${cacheIdent}[idx] = str;
      return str;
    }
  `;

  const runtimeAst = parse(runtimeSource, { sourceType: "module" });

  for (const target of targets) {
    const slot = indexByValue.get(target.value)!;
    target.path.replaceWith(
      t.callExpression(t.identifier(decodeIdent), [t.numericLiteral(slot + indexBias)])
    );
  }

  insertRuntimeStatements(ast, runtimeAst.program.body, tierMap);

  return { encryptedStrings: targets.length };
}
