import _traverse from "@babel/traverse";
import _generate from "@babel/generator";

type TraverseFn = typeof _traverse.default;
type GenerateFn = typeof _generate.default;

export const traverse: TraverseFn =
  typeof _traverse === "function"
    ? (_traverse as unknown as TraverseFn)
    : _traverse.default;

export const generate: GenerateFn =
  typeof _generate === "function"
    ? (_generate as unknown as GenerateFn)
    : _generate.default;
