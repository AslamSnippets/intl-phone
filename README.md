# IntlPhone

A small international phone input. It shows a dial code dropdown with a flag, the country name and the dial code. It finds the visitor country by IP. It has no dependencies and needs no build step.

- One script and one style sheet, about 25 KB together.
- 248 countries.
- Flags come from flagcdn by default. Set the `sprite` option to use one local SVG file instead, with no CDN.
- Search by country name, ISO code or dial code.
- Keyboard support and ARIA roles.
- Flag corner radius is configurable.

## Use from a CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/intl-phone.css">
<script src="https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/intl-phone.js"></script>
```

`@main` follows the newest commit. For stable use, pin a tag or a commit, for example `@v1.0.0` or `@a1807fb`.

The flag sprite is on the CDN too. Its URL is `https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/flags.svg`. To remove the CDN, host this file yourself and set the `sprite` option.

## Basic example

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

The `value` object has these fields: `iso`, `country`, `dialCode`, `national`, `e164` and `complete`.

Each change also sends a `intlphone:change` event on the input element. The value is in `event.detail`.

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `geo` | boolean | `true` | Find the visitor country by IP. |
| `country` | string | `'auto'` | `'auto'`, or an ISO code such as `'DE'`. An ISO code skips the IP lookup. |
| `fallback` | string | `'US'` | ISO code used when the IP lookup fails or `geo` is `false`. |
| `preferred` | string[] | `[]` | ISO codes shown at the top of the list. |
| `sprite` | string | `null` | URL of one SVG file with all flags, such as `'flags.svg'`. The plugin then shows `flags.svg#us`, `flags.svg#gb` and so on. `flagUrl` and `flagSrcset` are ignored. Works in Chrome, Edge, Firefox and Safari 11.1 and later. |
| `only` | string[] | `undefined` | Show only these ISO codes. |
| `maxDigits` | number | `15` | Largest count of national digits. |
| `flagRadius` | number \| string | `null` | Flag corner radius. A number means px. A string can be any CSS value, such as `'50%'`. |
| `flagUrl` | function | flagcdn `w40` PNG | Builds the flag image URL from the ISO code. |
| `flagSrcset` | function | flagcdn `w80` PNG | Builds the `srcset` value from the ISO code. |
| `onChange` | function | `null` | Called as `onChange(value, api)` on each change. |

### Use your own flag file

Download `flags.svg`. Put it next to your page and set `sprite` to its path. All flags then load from your server, one file, with no CDN:

```html
<script>
  IntlPhone.create('#phone', {
    sprite: '/assets/flags.svg'
  });
</script>
```

An absolute URL also works, for example `sprite: 'https://cdn.jsdelivr.net/gh/AslamSnippets/intl-phone@main/flags.svg'`.

To set the flag radius in CSS, use the variable `--ip-flag-radius` on `.ip-wrap`:

```css
.ip-wrap {
  --ip-flag-radius: 50%;
}
```

The IP lookup uses `https://ipwho.is/`, then `https://api.country.is/` as a fallback. The result is kept in `localStorage` for 24 hours under the key `intlphone.geo.v1`. If both lookups fail, the input uses the `fallback` country.

## API

`IntlPhone.create(input, options)` returns an object with these methods. `input` is a CSS selector or an element.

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

Static methods:

| Method | Returns | Description |
| --- | --- | --- |
| `IntlPhone.detectCountry(opts)` | Promise\<string\> | ISO code from the visitor IP. Pass `{ force: true }` to skip the cache. |
| `IntlPhone.countries` | array | All 248 countries: `iso`, `name`, `dial`. |

## Files

- `intl-phone.js` – the plugin. It sets the global `IntlPhone`, and also works with `require`.
- `intl-phone.css` – the styles.
- `flags.svg` – all 248 flags in one SVG file, 1.6 MB (about 500 KB gzipped). The flags sit in one row, each 20 by 15 px, with the same 4:3 shape. Each flag has a named view such as `#us`.
- `index.html` – a demo page. It uses `flags.svg`.

## Credits

The country flags in `flags.svg` come from [flag-icons](https://github.com/lipis/flag-icons). They are MIT licensed. See [LICENSE](LICENSE).

## License

MIT. See [LICENSE](LICENSE).
