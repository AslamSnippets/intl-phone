# IntlPhone

A small international phone input. It shows a dial code dropdown with a flag, the country name and the dial code. It finds the visitor country by IP. It has no dependencies and needs no build step.

- One script and one style sheet, about 25 KB together.
- 248 countries and territories.
- Flags come from flagcdn by default. Set the `sprite` option to use one local SVG file instead, with no CDN.
- Search by country name, ISO code or dial code.
- Keyboard support and ARIA roles.
- Flag corner radius is configurable.
- Works in Chrome, Edge, Firefox and Safari 11.1 and later.

Current version: **1.0.0**. See [CHANGELOG.md](CHANGELOG.md).

## Contents

- [Quick start](#quick-start)
- [Use without a CDN](#use-without-a-cdn)
- [How it works](#how-it-works)
- [Options](#options)
- [Value object](#value-object)
- [Events](#events)
- [API](#api)
- [Styling](#styling)
- [Flags](#flags)
- [Country detection](#country-detection)
- [Keyboard and accessibility](#keyboard-and-accessibility)
- [Files](#files)
- [Local demo](#local-demo)
- [Troubleshooting](#troubleshooting)
- [Credits](#credits)
- [License](#license)

## Quick start

Add the style sheet and the script. Then call `IntlPhone.create`.

```html
<input id="phone" name="phone">

<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/intl-phone.css">
<script src="https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/intl-phone.js"></script>
<script>
  var phone = IntlPhone.create('#phone', {
    preferred: ['US', 'GB', 'CA', 'AU'],
    sprite: 'flags.svg',          // local file: no CDN for flags
    flagRadius: 4,
    onChange: function (value) {
      console.log(value.e164);      // +14155550123
      console.log(value.iso);       // US
      console.log(value.national);  // 4155550123
      console.log(value.complete);  // true when 4 or more national digits
    }
  });

  phone.setNumber('+44 20 7946 0000');
</script>
```

`@main` follows the newest commit. For stable use, pin a tag, for example `@v1.0.0`.

The function accepts a CSS selector or a DOM element. It returns an API object. Keep the object to call methods later.

## Use without a CDN

Download `intl-phone.js`, `intl-phone.css` and `flags.svg`. Put the files on your server. Then load them with your own paths:

```html
<link rel="stylesheet" href="/assets/intl-phone.css">
<script src="/assets/intl-phone.js"></script>
<script>
  IntlPhone.create('#phone', { sprite: '/assets/flags.svg' });
</script>
```

No request goes to a CDN. All flags load from your server in one file. The IP lookup is the only other network call. See [Country detection](#country-detection).

## How it works

`IntlPhone.create` keeps your `<input>` and adds a wrapper around it:

```html
<div class="ip-wrap" data-country="DE">
  <button class="ip-btn" aria-haspopup="listbox" aria-expanded="false">
    <img class="ip-flag" alt="" width="20" height="15">
    <span class="ip-dial">+49</span>
    <span class="ip-arrow"></span>
  </button>
  <input class="ip-input" type="tel" inputmode="tel" autocomplete="tel">
  <div class="ip-panel" hidden>
    <div class="ip-search-wrap"><input class="ip-search" type="search"></div>
    <ul class="ip-list" role="listbox">
      <li class="ip-item" role="option"><img class="ip-flag"><span class="ip-name"></span><span class="ip-code"></span></li>
    </ul>
  </div>
</div>
```

The input gets `type="tel"`, `inputmode="tel"` and `autocomplete="tel"`. A placeholder appears only when the input has none.

The plugin keeps the national number in the input. It does not add the dial code to the field. The `+` prefix signals the country:

- Type `+44 20 7946 0000` and the plugin picks the United Kingdom, then keeps `2079460000` in the field.
- Type digits only and the field uses the selected country.
- Characters that are not digits are removed as you type.

`destroy()` removes the wrapper and gives you the plain input again.

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `geo` | boolean | `true` | Find the visitor country by IP. |
| `country` | string | `'auto'` | `'auto'`, or an ISO code such as `'DE'`. An ISO code skips the IP lookup. |
| `fallback` | string | `'US'` | ISO code used when the IP lookup fails or `geo` is `false`. |
| `preferred` | string[] | `[]` | ISO codes shown at the top of the list. |
| `sprite` | string | `null` | URL of one SVG file with all flags, such as `'flags.svg'`. The plugin then shows `flags.svg#us`, `flags.svg#gb` and so on. `flagUrl` and `flagSrcset` are ignored. |
| `only` | string[] | `undefined` | Show only these ISO codes. |
| `maxDigits` | number | `15` | Largest count of national digits. |
| `flagRadius` | number \| string | `null` | Flag corner radius. A number means px. A string can be any CSS value, such as `'50%'`. |
| `flagUrl` | function | flagcdn `w40` PNG | Builds the flag image URL from the ISO code. |
| `flagSrcset` | function | flagcdn `w80` PNG | Builds the `srcset` value from the ISO code. |
| `onChange` | function | `null` | Called as `onChange(value, api)` on each change. |

Example with a fixed country and a short list:

```js
IntlPhone.create('#phone', {
  geo: false,
  country: 'IN',
  only: ['IN', 'US', 'GB', 'AE'],
  maxDigits: 12,
  flagRadius: '3px'
});
```

### Use your own flag file

Download `flags.svg`. Put it next to your page and set `sprite` to its path:

```js
IntlPhone.create('#phone', { sprite: '/assets/flags.svg' });
```

An absolute URL also works, for example `sprite: 'https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/flags.svg'`.

The sprite uses SVG fragment views, so the browser shows one flag from the file. Fragment views work in Chrome 50 and later, Firefox 15 and later, Safari 11.1 and later and Edge 12 and later.

## Value object

`getValue()`, `onChange` and the change event give the same object:

| Field | Type | Example | Meaning |
| --- | --- | --- | --- |
| `iso` | string | `'US'` | ISO 3166-1 alpha-2 code. |
| `country` | string | `'United States'` | Country name. |
| `dialCode` | string | `'+1'` | Dial code with a plus sign. |
| `national` | string | `'4155550123'` | Digits only, without the dial code. |
| `e164` | string | `'+14155550123'` | Full number with the plus sign. Empty until country and digits exist. |
| `complete` | boolean | `true` | `true` when the national part has 4 or more digits. |

`complete` is a light check. It does not test the full national numbering plan of a country.

## Events

Each change sends an `intlphone:change` event on the input element. The event bubbles. The value object is in `event.detail`:

```js
document.querySelector('#phone').addEventListener('intlphone:change', function (event) {
  console.log(event.detail.e164);
});
```

Changes that send the event: a country pick, typing, `setCountry`, `setNumber`, `clear`, and the first country set by the IP lookup or by `fallback`.

## API

`IntlPhone.create(input, options)` returns an object with these methods.

| Method | Returns | Description |
| --- | --- | --- |
| `getValue()` | object | Current value: `iso`, `country`, `dialCode`, `national`, `e164`, `complete`. |
| `getCountry()` | object | Selected country: `iso`, `name`, `dial`. |
| `getCountries()` | array | Current country list, in shown order. |
| `setCountry(iso)` | boolean | Pick a country by ISO code. `false` if the code is unknown. |
| `setNumber(number)` | api | Set the number. A leading `+` also picks the country. |
| `clear()` | api | Remove the number. |
| `open()` | - | Open the country list. |
| `close()` | - | Close the country list. |
| `focus()` | api | Focus the input. |
| `destroy()` | - | Remove listeners and restore the input. |

Static members:

| Member | Returns | Description |
| --- | --- | --- |
| `IntlPhone.create(input, options)` | object | Make a new phone input. |
| `IntlPhone.detectCountry(opts)` | Promise\<string\> | ISO code from the visitor IP. Pass `{ force: true }` to skip the cache. |
| `IntlPhone.countries` | array | All 248 countries: `iso`, `name`, `dial`. |

The script sets the global `IntlPhone`. It also works with `require`:

```js
var IntlPhone = require('./intl-phone.js');
```

## Styling

The style sheet uses CSS variables on `.ip-wrap`. Set them on `.ip-wrap` or on a parent element.

| Variable | Default | Use |
| --- | --- | --- |
| `--ip-border` | `#c8cdd6` | Border color. |
| `--ip-radius` | `8px` | Corner radius of the field and the list. |
| `--ip-flag-radius` | `2px` | Corner radius of each flag. |
| `--ip-bg` | `#fff` | Background color. |
| `--ip-text` | `#1b2330` | Text color. |
| `--ip-muted` | `#6b7484` | Arrow and dial code color. |
| `--ip-accent` | `#2563eb` | Focus color and selected item color. |
| `--ip-hover` | `#f1f4f9` | Hover background. |
| `--ip-shadow` | `0 8px 24px rgba(15, 23, 42, .14)` | List shadow. |

Round flags:

```css
.ip-wrap { --ip-flag-radius: 50%; }
```

The `flagRadius` option sets the same variable for one input. A number means px. A string is used as it is.

The script does not change the page font. It uses `font: inherit`. It also does not set `box-sizing`, so your global reset stays in control.

The list has these hooks: `.ip-open` on the wrapper while the list is open, `.ip-loading` while the IP lookup runs, `.ip-selected` on the current row and `.ip-active` on the keyboard row.

## Flags

By default each flag is a PNG from `flagcdn.com`. The plugin asks for `w40` and adds a `w80` 2x image in `srcset`. Each flag shows at 20 by 15 px.

### Sprite

`flags.svg` holds all 248 flags in one file. Each flag is a named view, such as `#us` or `#gb`. The flags sit in one row, each 20 by 15 px, with the same 4:3 shape. The file is 1.6 MB, about 500 KB gzipped. One request serves every flag, and SVG stays sharp on high-density screens.

Set `sprite` to use it. Then `flagUrl` and `flagSrcset` are ignored.

### Own image set

To use your own images, pass functions:

```js
IntlPhone.create('#phone', {
  flagUrl: function (iso) { return '/flags/' + iso.toLowerCase() + '.png'; },
  flagSrcset: function (iso) { return '/flags/' + iso.toLowerCase() + '@2x.png 2x'; }
});
```

The plugin calls `flagUrl` for the button and for each row. If you do not set `flagSrcset`, the browser uses the `flagUrl` image only.

## Country detection

The plugin asks two free, key-less endpoints in this order:

1. `https://ipwho.is/?fields=country_code`
2. `https://api.country.is/`

The first answer that matches a known country wins. The plugin keeps the result in `localStorage` for 24 hours under the key `intlphone.geo.v1`. Each lookup stops after 4 seconds.

If both lookups fail, or if `geo` is `false`, the input uses the `fallback` country. If a user picks a country before the lookup ends, the lookup result does not replace the pick.

`country: 'DE'` skips the lookup. Use it on a page that already knows the country.

To clear the cache for one visitor, run `localStorage.removeItem('intlphone.geo.v1')`. To skip the cache in code, call `IntlPhone.detectCountry({ force: true })`.

The lookup sends the visitor IP to a third party. If your privacy rules do not allow this, set `geo: false`. If the visitor has no network access, use `country` or `fallback`.

## Keyboard and accessibility

| Key | Action |
| --- | --- |
| `Tab` | Move to the button, then to the input. |
| `Enter` or `Space` on the button | Open or close the list. |
| `ArrowDown` / `ArrowUp` on the button | Open the list. |
| `ArrowDown` / `ArrowUp` in the search | Move the active row. |
| `Enter` in the search | Pick the active row, or the first row. |
| `Esc` | Close the list and return to the button. |
| `Tab` while open | Close the list. |

The button and the list use ARIA attributes: `aria-haspopup`, `aria-expanded`, `aria-label`, `role="listbox"`, `role="option"`, `aria-selected` and `aria-activedescendant`. The search field has `role="combobox"`. Flag images use `alt=""` because the country name is next to them. The button label reads the country name and the dial code.

The list closes on a click outside the wrapper and on `Esc`.

## Files

| File | Size | Use |
| --- | --- | --- |
| `intl-phone.js` | 22 KB | The plugin. Sets the global `IntlPhone`, works with `require`. |
| `intl-phone.css` | 3 KB | The styles. |
| `flags.svg` | 1.6 MB | All 248 flags in one SVG file, one row, 20 by 15 px each. |
| `index.html` | 3 KB | A demo page. It uses `flags.svg`. |
| `CHANGELOG.md` | - | Release notes. |
| `LICENSE` | - | MIT license. |

## Local demo

The demo needs no build step and no package install. Serve the folder with any static server:

```sh
python3 -m http.server 3000
```

Open `http://localhost:3000/`. Do not open `index.html` from the file system: the IP lookup and the SVG fragment views can fail on `file://` pages.

## Troubleshooting

**No flag shows.** Check the `sprite` path. If the path is wrong, the image is empty. With sprite mode, the plugin makes `flags.svg#us`. A page with a `<base>` tag can change how that URL resolves; use an absolute URL in that case.

**The country is wrong.** The IP lookup can be wrong behind a proxy or a VPN. Set `country` to a fixed ISO code, or set `geo: false` with `fallback`.

**The list is empty.** Check the `only` list. An unknown code shows no row. A search with no match shows "No country found".

**A number does not accept more digits.** The `maxDigits` option caps the national digits. The default is 15, the E.164 limit.

**The styles clash with the page.** The style sheet sets values only inside `.ip-wrap`. Set the variables on `.ip-wrap` to change colors and radius. Do not set `overflow: hidden` on a parent of `.ip-wrap`, or the list gets cut.

## Credits

The country flags in `flags.svg` come from [flag-icons](https://github.com/lipis/flag-icons). They are MIT licensed. Country data comes from [world-countries](https://github.com/mledoze/countries).

## License

MIT. See [LICENSE](LICENSE).
