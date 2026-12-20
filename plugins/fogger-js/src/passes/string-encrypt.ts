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

/**
 * CBC-feedback stream encryption with a per-string random IV byte prepended to the payload.
 */
function encodeBytesCbc(
  str: string,
  iv: number,
  slotMask: number,
  stride: number
): string {
  const utf8 = Buffer.from(str, "utf8");
  const out = Buffer.alloc(utf8.length + 1);
  out[0] = iv & 0xff;
  let prev = iv & 0xff;
  for (let j = 0; j < utf8.length; j++) {
    const p = utf8[j];
    const mask = (prev + slotMask + j * stride) & 0xff;
    const c = p ^ mask;
    out[j + 1] = c;
    prev = (p + c + 17) & 0xff;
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

  const uniqueValues = Array.from(new Set(targets.map((item) => item.value)));
  const shuffled = prng.shuffle(uniqueValues);
  const indexByValue = new Map<string, number>();
  shuffled.forEach((v, i) => indexByValue.set(v, i));

  const baseMask = prng.int(17, 241);
  const slotStep = prng.int(3, 19) | 1;
  const stride = prng.int(5, 37) | 1;
  const indexBias = prng.int(100, 999);

  const tableIdent = prng.ident("_$s");
  const cacheIdent = prng.ident("_$c");
  const decodeIdent = prng.ident("_$d");
  protectedIds.add(tableIdent);
  protectedIds.add(cacheIdent);
  protectedIds.add(decodeIdent);

  const encodedTable = shuffled.map((val, idx) =>
    encodeBytesCbc(val, prng.int(1, 254), (baseMask + idx * slotStep) & 0xff, stride)
  );

  // Randomized internal identifiers so static fingerprinters see no fixed variable names
  const pArg = prng.ident("_0x");
  const vIdx = prng.ident("_0x");
  const vRaw = prng.ident("_0x");
  const vBytes = prng.ident("_0x");
  const vBin = prng.ident("_0x");
  const vJ = prng.ident("_0x");
  const vMask = prng.ident("_0x");
  const vOut = prng.ident("_0x");
  const vPrev = prng.ident("_0x");
  const vC = prng.ident("_0x");
  const vP = prng.ident("_0x");
  const vRes = prng.ident("_0x");

  const encLit = (s: string) => {
    const m = prng.int(17, 113);
    return `String.fromCharCode(${Array.from(s, (c) => `(${c.charCodeAt(0) ^ m}^${m})`).join(",")})`;
  };
  const b64Expr = encLit("base64");
  const utf8Expr = encLit("utf8");

  const runtimeSource = `
    const ${tableIdent} = ${JSON.stringify(encodedTable)};
    const ${cacheIdent} = Object.create(null);
    function ${decodeIdent}(${pArg}) {
      const ${vIdx} = ${pArg} - ${indexBias};
      if (${cacheIdent}[${vIdx}] !== undefined) return ${cacheIdent}[${vIdx}];
      const ${vRaw} = ${tableIdent}[${vIdx}];
      let ${vBytes};
      if (typeof Buffer !== "undefined") {
        ${vBytes} = Buffer.from(${vRaw}, ${b64Expr});
      } else {
        const ${vBin} = atob(${vRaw});
        ${vBytes} = new Uint8Array(${vBin}.length);
        for (let ${vJ} = 0; ${vJ} < ${vBin}.length; ${vJ}++) ${vBytes}[${vJ}] = ${vBin}.charCodeAt(${vJ});
      }
      const ${vMask} = (${baseMask} + ${vIdx} * ${slotStep}) & 255;
      const ${vOut} = new Uint8Array(${vBytes}.length - 1);
      let ${vPrev} = ${vBytes}[0];
      for (let ${vJ} = 0; ${vJ} < ${vOut}.length; ${vJ}++) {
        const ${vC} = ${vBytes}[${vJ} + 1];
        const ${vP} = ${vC} ^ ((${vPrev} + ${vMask} + ${vJ} * ${stride}) & 255);
        ${vOut}[${vJ}] = ${vP};
        ${vPrev} = (${vP} + ${vC} + 17) & 255;
      }
      const ${vRes} = typeof TextDecoder !== "undefined"
        ? new TextDecoder().decode(${vOut})
        : Buffer.from(${vOut}).toString(${utf8Expr});
      ${cacheIdent}[${vIdx}] = ${vRes};
      return ${vRes};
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
