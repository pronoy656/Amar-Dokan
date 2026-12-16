/**
 * Collision-proof invoice number: timestamp + counter + random part.
 *
 * The old count()+1 scheme produced duplicates when two sales ran at
 * once, and a 4-char random suffix alone still collided when many
 * numbers were generated inside the same millisecond (birthday
 * paradox: ~1.7M possibilities is not much for 1,000 draws).
 *
 * The in-process counter guarantees uniqueness within a running
 * server even at identical timestamps; the 5-char crypto-random part
 * separates numbers minted by different processes/instances in the
 * same millisecond. The @@unique([shopId, invoiceNo]) constraint
 * stays as a backstop.
 */
let counter = 0;

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function randomSuffix(length: number): string {
  let out = "";
  // Rejection sampling: 252 = 36 * 7, so bytes below it map evenly.
  while (out.length < length) {
    const bytes = new Uint8Array(length * 2);
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte < 252 && out.length < length) {
        out += ALPHABET[byte % 36];
      }
    }
  }
  return out;
}

export function newInvoiceNo(): string {
  counter = (counter + 1) % 36 ** 3;
  const seq = counter.toString(36).toUpperCase().padStart(3, "0");
  return `INV-${Date.now().toString(36).toUpperCase()}-${seq}${randomSuffix(5)}`;
}
