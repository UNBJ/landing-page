// Subconjunto de la API nativa que usan estas pruebas, sin instalar @types/node.
declare module 'node:test' {
  export function test(name: string, body: () => void | Promise<void>): void
}

declare module 'node:assert/strict' {
  const assert: {
    ok(value: unknown): asserts value
    equal(actual: unknown, expected: unknown): void
    deepEqual(actual: unknown, expected: unknown): void
    doesNotMatch(value: string, pattern: RegExp): void
  }
  export default assert
}
