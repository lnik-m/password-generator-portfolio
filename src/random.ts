// Unbiased random integer in [0, max): values from the incomplete last range
// are rejected, otherwise `% max` would favour the first characters.
export function getRandomIndex(max: number): number {
  const limit = Math.floor(2 ** 32 / max) * max
  const buffer = new Uint32Array(1)
  do {
    crypto.getRandomValues(buffer)
  } while (buffer[0] >= limit)
  return buffer[0] % max
}
