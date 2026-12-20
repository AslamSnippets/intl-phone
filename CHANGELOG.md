# Changelog

All notable changes to IntlPhone are in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-20

First release.

### Added

- `IntlPhone.create(input, options)` with a dial code dropdown, flag, country name and dial code.
- 248 countries and territories with ISO code, name and dial code.
- Country detection by IP with two endpoints, a 4 second timeout and a 24 hour `localStorage` cache.
- Search by country name, ISO code or dial code.
- Keyboard control and ARIA roles for the button, the search field and the list.
- Options: `geo`, `country`, `fallback`, `preferred`, `sprite`, `only`, `maxDigits`, `flagRadius`, `flagUrl`, `flagSrcset`, `onChange`.
- API methods: `getValue`, `getCountry`, `getCountries`, `setCountry`, `setNumber`, `clear`, `open`, `close`, `focus`, `destroy`.
- Static members: `IntlPhone.create`, `IntlPhone.detectCountry`, `IntlPhone.countries`.
- `intlphone:change` event on the input element.
- `flags.svg`: all 248 flags in one pure SVG file, one row, 20 by 15 px each, with a named view for each ISO code. No CDN needed for local hosting.
- CSS variables for colors, radius and flag radius.

### Changed

- The flag sprite now holds one row. Each flag is 20 px wide and keeps the 4:3 shape.
- The CDN links use the `AslamSnippets` account name.

### Fixed

- The plugin clears `srcset` in sprite mode, so the browser does not ask for a 2x image.
- `setCountry` and the initial geo result no longer leave a stale `srcset`.

### Notes

- Sprite mode uses SVG fragment views. This needs Chrome 50+, Firefox 15+, Safari 11.1+ or Edge 12+.
- `complete` is true at 4 or more national digits. It is not a full numbering plan check.
