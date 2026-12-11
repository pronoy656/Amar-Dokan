/**
 * Collision-proof invoice number: timestamp + random part. The old
 * count()+1 scheme produced duplicates when two sales ran at once.
 * The @@unique([shopId, invoiceNo]) constraint stays as a backstop.
 */
export function newInvoiceNo(): string {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INV-${Date.now().toString(36).toUpperCase()}-${random}`;
}
