// Pure helpers for barcode scanning in the POS. Kept free of DOM/camera
// code so the matching rules can be unit-tested; the camera and
// BarcodeDetector wiring lives in components/sales/barcode-scanner.tsx.

/** Trim a scanned code (scanners often pad values with whitespace). */
export function normalizeBarcode(code: string): string {
  return code.trim();
}

/**
 * Find the product whose SKU exactly matches a scanned code.
 * Both sides are trimmed; the comparison itself is case-sensitive
 * because SKUs/barcodes are exact identifiers. Products without a
 * SKU (null/empty) never match, and an empty code matches nothing.
 */
export function findProductBySku<T extends { sku?: string | null }>(
  products: readonly T[],
  code: string
): T | undefined {
  const scanned = normalizeBarcode(code);
  if (!scanned) return undefined;
  return products.find(
    (product) => product.sku != null && product.sku.trim() === scanned
  );
}

/**
 * A camera detector fires many times per second while a barcode is in
 * frame. Ignore the same code again within `windowMs` so one scan
 * cannot add the same product several times by accident.
 */
export function isRepeatScan(
  last: { code: string; at: number } | null,
  code: string,
  now: number,
  windowMs = 1500
): boolean {
  if (!last) return false;
  return last.code === normalizeBarcode(code) && now - last.at < windowMs;
}
