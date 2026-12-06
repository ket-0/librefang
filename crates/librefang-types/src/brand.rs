//! The product's display brand, in one place.
//!
//! `BRAND_NAME` is what people read (titles, window names, tray labels, the agent's own description of where it runs).
//! It contains U+039B GREEK CAPITAL LETTER LAMDA, so anything a machine reads — file and folder names, binary names, env vars, URLs, OS registry keys — must use `BRAND_ASCII` instead, or keep its existing `librefang` identifier.
//! Internal identifiers (crate names, `LIBREFANG_*` env vars, `~/.librefang`, the `librefang` binary) are deliberately unchanged so the fork keeps merging cleanly from upstream.

/// Display name, for anything a person reads.
pub const BRAND_NAME: &str = "Λiworker";

/// ASCII form, for anything a machine reads.
pub const BRAND_ASCII: &str = "aiworker";

/// Short product descriptor shown next to the name, e.g. in tray tooltips.
pub const BRAND_TAGLINE: &str = "Λiworker Agent OS";

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn display_name_uses_capital_lambda() {
        assert_eq!(BRAND_NAME, "\u{039B}iworker");
        assert!(BRAND_TAGLINE.starts_with(BRAND_NAME));
    }

    #[test]
    fn ascii_form_is_ascii_lowercase() {
        assert!(BRAND_ASCII.bytes().all(|b| b.is_ascii_lowercase()));
    }
}
