// One-time patch: add the sprite option to the plugin, demo and README.
const fs = require('fs');

function edit(file, pairs) {
  let s = fs.readFileSync(file, 'utf8');
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error(file + ': text not found:\n' + a.slice(0, 60));
    s = s.split(a).join(b);
  }
  fs.writeFileSync(file, s);
}

edit('intl-phone.js', [
  [
    "      flagRadius: null,       // flag corner radius, e.g. 2, '4px', '50%'\n      flagUrl:",
    "      flagRadius: null,       // flag corner radius, e.g. 2, '4px', '50%'\n      sprite: null,           // local sprite SVG, e.g. 'flags.svg' (no CDN)\n      flagUrl:"
  ],
  [
    "    }, options || {});\n\n    var id = 'ip'",
    "    }, options || {});\n\n    // One local SVG file holds all flags. Each flag has a named view: flags.svg#us.\n    if (opts.sprite) {\n      var spriteUrl = String(opts.sprite);\n      opts.flagUrl = function (iso) { return spriteUrl + '#' + iso.toLowerCase(); };\n      opts.flagSrcset = null;  // SVG scales, so no 2x image is needed\n    }\n\n    var id = 'ip'"
  ],
  [
    "      btnFlag.src = opts.flagUrl(c.iso);\n      if ('srcset' in btnFlag) btnFlag.srcset = opts.flagSrcset(c.iso);",
    "      btnFlag.src = opts.flagUrl(c.iso);\n      if (opts.flagSrcset && 'srcset' in btnFlag) btnFlag.srcset = opts.flagSrcset(c.iso);\n      else btnFlag.removeAttribute('srcset');"
  ],
  [
    "          '<img class=\"ip-flag\" alt=\"\" loading=\"lazy\" width=\"20\" height=\"15\" src=\"' + esc(opts.flagUrl(c.iso)) +\n          '\" srcset=\"' + esc(opts.flagSrcset(c.iso)) + '\">' +",
    "          '<img class=\"ip-flag\" alt=\"\" loading=\"lazy\" width=\"20\" height=\"15\" src=\"' + esc(opts.flagUrl(c.iso)) +\n          (opts.flagSrcset ? '\" srcset=\"' + esc(opts.flagSrcset(c.iso)) : '') + '\">' +"
  ]
]);

edit('index.html', [
  [
    "    var phone = IntlPhone.create('#phone', {\n      geo: true,\n      preferred:",
    "    var phone = IntlPhone.create('#phone', {\n      geo: true,\n      sprite: 'flags.svg',\n      preferred:"
  ]
]);

edit('README.md', [
  [
    '- One script and one style sheet, about 25 KB together.\n- 248 countries.',
    '- One script and one style sheet, about 25 KB together.\n- 248 countries.\n- Flags come from flagcdn by default. Set the `sprite` option to use one local SVG file instead, with no CDN.'
  ],
  [
    '`@main` follows the newest commit. For stable use, pin a tag or a commit, for example `@v1.0.0` or `@a1807fb`.',
    '`@main` follows the newest commit. For stable use, pin a tag or a commit, for example `@v1.0.0` or `@a1807fb`.\n\nThe flag sprite is on the CDN too. Its URL is `https://cdn.jsdelivr.net/gh/aaslamdemo/intl-phone@main/flags.svg`. To remove the CDN, host this file yourself and set the `sprite` option.'
  ],
  [
    "    preferred: ['US', 'GB', 'CA', 'AU'],\n    flagRadius: 4,",
    "    preferred: ['US', 'GB', 'CA', 'AU'],\n    sprite: 'flags.svg',          // local file: no CDN for flags\n    flagRadius: 4,"
  ],
  [
    '| `preferred` | string[] | `[]` | ISO codes shown at the top of the list. |',
    "| `preferred` | string[] | `[]` | ISO codes shown at the top of the list. |\n| `sprite` | string | `null` | URL of one SVG file with all flags, such as `'flags.svg'`. The plugin then shows `flags.svg#us`, `flags.svg#gb` and so on. `flagUrl` and `flagSrcset` are ignored. Works in Chrome, Edge, Firefox and Safari 11.1 and later. |"
  ],
  [
    'To set the flag radius in CSS, use the variable `--ip-flag-radius` on `.ip-wrap`:',
    "### Use your own flag file\n\nDownload `flags.svg`. Put it next to your page and set `sprite` to its path. All flags then load from your server, one file, with no CDN:\n\n```html\n<script>\n  IntlPhone.create('#phone', {\n    sprite: '/assets/flags.svg'\n  });\n</script>\n```\n\nAn absolute URL also works, for example `sprite: 'https://cdn.jsdelivr.net/gh/aaslamdemo/intl-phone@main/flags.svg'`.\n\nTo set the flag radius in CSS, use the variable `--ip-flag-radius` on `.ip-wrap`:"
  ],
  [
    "- `intl-phone.js` – the plugin. It sets the global `IntlPhone`, and also works with `require`.\n- `intl-phone.css` – the styles.\n- `index.html` – a demo page.\n\n## License\n\nMIT. See [LICENSE](LICENSE).",
    "- `intl-phone.js` – the plugin. It sets the global `IntlPhone`, and also works with `require`.\n- `intl-phone.css` – the styles.\n- `flags.svg` – all 248 flags in one SVG file, 1.6 MB (about 500 KB gzipped). Each flag has a named view such as `#us`.\n- `index.html` – a demo page. It uses `flags.svg`.\n\n## Credits\n\nThe country flags in `flags.svg` come from [flag-icons](https://github.com/lipis/flag-icons). They are MIT licensed. See [LICENSE](LICENSE).\n\n## License\n\nMIT. See [LICENSE](LICENSE)."
  ]
]);

console.log('patched');
