/**
 * Single source of truth for the product's display brand.
 * `BRAND_NAME` is what people read; it uses U+039B GREEK CAPITAL LETTER LAMDA, so anything a machine reads (file names, ids, URLs) uses `BRAND_ASCII` instead.
 * Screen readers announce Λ as "lambda", so logos carry `BRAND_A11Y_LABEL` as their accessible name.
 */
export const BRAND_NAME = "Λiworker";
export const BRAND_ASCII = "aiworker";
export const BRAND_A11Y_LABEL = "Aiworker";
/** Logo blue, sampled from the master artwork in `assets/brand/`. */
export const BRAND_LOGO_BLUE = "#005ACA";
