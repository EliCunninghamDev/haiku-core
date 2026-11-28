/**
 * Console rendering.
 *
 * Prints a deterministic, 5-7-5 haiku themed around bridges,
 * lost seed phrases, and gas fees.
 */

const HAIKU: readonly string[] = [
  "the bridge burns at dusk",
  "a lost seed phrase in the vault",
  "gas fees haunt my dreams",
];

export function printHaiku(): void {
  for (const line of HAIKU) {
    console.log(line);
  }
}
