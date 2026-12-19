/*!
 * IntlPhone v1.0.0 - lightweight international phone input
 * Dial code dropdown with flag, country name and dial code.
 * Auto-detects the visitor country by IP. No dependencies.
 */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else global.IntlPhone = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Compact country data: "ISO\tName\tDialCode" rows separated by "|".
  var RAW = "AF\tAfghanistan\t93|AX\tÅland Islands\t358|AL\tAlbania\t355|DZ\tAlgeria\t213|AS\tAmerican Samoa\t1684|AD\tAndorra\t376|AO\tAngola\t244|AI\tAnguilla\t1264|AG\tAntigua and Barbuda\t1268|AR\tArgentina\t54|AM\tArmenia\t374|AW\tAruba\t297|AU\tAustralia\t61|AT\tAustria\t43|AZ\tAzerbaijan\t994|BS\tBahamas\t1242|BH\tBahrain\t973|BD\tBangladesh\t880|BB\tBarbados\t1246|BY\tBelarus\t375|BE\tBelgium\t32|BZ\tBelize\t501|BJ\tBenin\t229|BM\tBermuda\t1441|BT\tBhutan\t975|BO\tBolivia\t591|BA\tBosnia and Herzegovina\t387|BW\tBotswana\t267|BV\tBouvet Island\t47|BR\tBrazil\t55|IO\tBritish Indian Ocean Territory\t246|VG\tBritish Virgin Islands\t1284|BN\tBrunei\t673|BG\tBulgaria\t359|BF\tBurkina Faso\t226|BI\tBurundi\t257|KH\tCambodia\t855|CM\tCameroon\t237|CA\tCanada\t1|CV\tCape Verde\t238|BQ\tCaribbean Netherlands\t599|KY\tCayman Islands\t1345|CF\tCentral African Republic\t236|TD\tChad\t235|CL\tChile\t56|CN\tChina\t86|CX\tChristmas Island\t61|CC\tCocos (Keeling) Islands\t61|CO\tColombia\t57|KM\tComoros\t269|CK\tCook Islands\t682|CR\tCosta Rica\t506|HR\tCroatia\t385|CU\tCuba\t53|CW\tCuraçao\t599|CY\tCyprus\t357|CZ\tCzechia\t420|DK\tDenmark\t45|DJ\tDjibouti\t253|DM\tDominica\t1767|DO\tDominican Republic\t1|CD\tDR Congo\t243|EC\tEcuador\t593|EG\tEgypt\t20|SV\tEl Salvador\t503|GQ\tEquatorial Guinea\t240|ER\tEritrea\t291|EE\tEstonia\t372|SZ\tEswatini\t268|ET\tEthiopia\t251|FK\tFalkland Islands\t500|FO\tFaroe Islands\t298|FJ\tFiji\t679|FI\tFinland\t358|FR\tFrance\t33|GF\tFrench Guiana\t594|PF\tFrench Polynesia\t689|TF\tFrench Southern and Antarctic Lands\t262|GA\tGabon\t241|GM\tGambia\t220|GE\tGeorgia\t995|DE\tGermany\t49|GH\tGhana\t233|GI\tGibraltar\t350|GR\tGreece\t30|GL\tGreenland\t299|GD\tGrenada\t1473|GP\tGuadeloupe\t590|GU\tGuam\t1671|GT\tGuatemala\t502|GG\tGuernsey\t44|GN\tGuinea\t224|GW\tGuinea-Bissau\t245|GY\tGuyana\t592|HT\tHaiti\t509|HN\tHonduras\t504|HK\tHong Kong\t852|HU\tHungary\t36|IS\tIceland\t354|IN\tIndia\t91|ID\tIndonesia\t62|IR\tIran\t98|IQ\tIraq\t964|IE\tIreland\t353|IM\tIsle of Man\t44|IL\tIsrael\t972|IT\tItaly\t39|CI\tIvory Coast\t225|JM\tJamaica\t1876|JP\tJapan\t81|JE\tJersey\t44|JO\tJordan\t962|KZ\tKazakhstan\t7|KE\tKenya\t254|KI\tKiribati\t686|XK\tKosovo\t383|KW\tKuwait\t965|KG\tKyrgyzstan\t996|LA\tLaos\t856|LV\tLatvia\t371|LB\tLebanon\t961|LS\tLesotho\t266|LR\tLiberia\t231|LY\tLibya\t218|LI\tLiechtenstein\t423|LT\tLithuania\t370|LU\tLuxembourg\t352|MO\tMacau\t853|MG\tMadagascar\t261|MW\tMalawi\t265|MY\tMalaysia\t60|MV\tMaldives\t960|ML\tMali\t223|MT\tMalta\t356|MH\tMarshall Islands\t692|MQ\tMartinique\t596|MR\tMauritania\t222|MU\tMauritius\t230|YT\tMayotte\t262|MX\tMexico\t52|FM\tMicronesia\t691|MD\tMoldova\t373|MC\tMonaco\t377|MN\tMongolia\t976|ME\tMontenegro\t382|MS\tMontserrat\t1664|MA\tMorocco\t212|MZ\tMozambique\t258|MM\tMyanmar\t95|NA\tNamibia\t264|NR\tNauru\t674|NP\tNepal\t977|NL\tNetherlands\t31|NC\tNew Caledonia\t687|NZ\tNew Zealand\t64|NI\tNicaragua\t505|NE\tNiger\t227|NG\tNigeria\t234|NU\tNiue\t683|NF\tNorfolk Island\t672|KP\tNorth Korea\t850|MK\tNorth Macedonia\t389|MP\tNorthern Mariana Islands\t1670|NO\tNorway\t47|OM\tOman\t968|PK\tPakistan\t92|PW\tPalau\t680|PS\tPalestine\t970|PA\tPanama\t507|PG\tPapua New Guinea\t675|PY\tParaguay\t595|PE\tPeru\t51|PH\tPhilippines\t63|PN\tPitcairn Islands\t64|PL\tPoland\t48|PT\tPortugal\t351|PR\tPuerto Rico\t1|QA\tQatar\t974|CG\tRepublic of the Congo\t242|RE\tRéunion\t262|RO\tRomania\t40|RU\tRussia\t7|RW\tRwanda\t250|BL\tSaint Barthélemy\t590|SH\tSaint Helena, Ascension and Tristan da Cunha\t2|KN\tSaint Kitts and Nevis\t1869|LC\tSaint Lucia\t1758|MF\tSaint Martin\t590|PM\tSaint Pierre and Miquelon\t508|VC\tSaint Vincent and the Grenadines\t1784|WS\tSamoa\t685|SM\tSan Marino\t378|ST\tSão Tomé and Príncipe\t239|SA\tSaudi Arabia\t966|SN\tSenegal\t221|RS\tSerbia\t381|SC\tSeychelles\t248|SL\tSierra Leone\t232|SG\tSingapore\t65|SX\tSint Maarten\t1721|SK\tSlovakia\t421|SI\tSlovenia\t386|SB\tSolomon Islands\t677|SO\tSomalia\t252|ZA\tSouth Africa\t27|GS\tSouth Georgia\t500|KR\tSouth Korea\t82|SS\tSouth Sudan\t211|ES\tSpain\t34|LK\tSri Lanka\t94|SD\tSudan\t249|SR\tSuriname\t597|SJ\tSvalbard and Jan Mayen\t4779|SE\tSweden\t46|CH\tSwitzerland\t41|SY\tSyria\t963|TW\tTaiwan\t886|TJ\tTajikistan\t992|TZ\tTanzania\t255|TH\tThailand\t66|TL\tTimor-Leste\t670|TG\tTogo\t228|TK\tTokelau\t690|TO\tTonga\t676|TT\tTrinidad and Tobago\t1868|TN\tTunisia\t216|TR\tTurkey\t90|TM\tTurkmenistan\t993|TC\tTurks and Caicos Islands\t1649|TV\tTuvalu\t688|UG\tUganda\t256|UA\tUkraine\t380|AE\tUnited Arab Emirates\t971|GB\tUnited Kingdom\t44|US\tUnited States\t1|UM\tUnited States Minor Outlying Islands\t268|VI\tUnited States Virgin Islands\t1340|UY\tUruguay\t598|UZ\tUzbekistan\t998|VU\tVanuatu\t678|VA\tVatican City\t3|VE\tVenezuela\t58|VN\tVietnam\t84|WF\tWallis and Futuna\t681|EH\tWestern Sahara\t2|YE\tYemen\t967|ZM\tZambia\t260|ZW\tZimbabwe\t263";
  var COUNTRIES = RAW.split('|').map(function (row) {
    var p = row.split('\t');
    return { iso: p[0], name: p[1], dial: p[2] };
  });
  var BY_ISO = {};
  COUNTRIES.forEach(function (c) { BY_ISO[c.iso] = c; });

  var GEO_CACHE_KEY = 'intlphone.geo.v1';
  var GEO_TTL = 24 * 60 * 60 * 1000;
  var uid = 0;

  function readGeoCache() {
    try {
      var v = JSON.parse(localStorage.getItem(GEO_CACHE_KEY) || 'null');
      if (v && v.iso && Date.now() - v.t < GEO_TTL) return v.iso;
    } catch (e) { /* storage blocked */ }
    return null;
  }

  function writeGeoCache(iso) {
    try {
      localStorage.setItem(GEO_CACHE_KEY, JSON.stringify({ iso: iso, t: Date.now() }));
    } catch (e) { /* storage blocked */ }
  }

  function fetchJson(url, ms) {
    return new Promise(function (resolve, reject) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctrl) ctrl.abort();
        reject(new Error('timeout'));
      }, ms || 4000);
      fetch(url, ctrl ? { signal: ctrl.signal } : {})
        .then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.json();
        })
        .then(function (d) { clearTimeout(timer); resolve(d); })
        .catch(function (e) { clearTimeout(timer); reject(e); });
    });
  }

  // Detect country ISO code from the visitor IP. Free, key-less endpoints.
  // Pass { force: true } to skip the 24h cache.
  function detectCountry(opts) {
    opts = opts || {};
    var timeout = opts.timeout || 4000;
    var cached = readGeoCache();
    if (!opts.force && cached && BY_ISO[cached]) return Promise.resolve(cached);

    var lookups = [
      'https://ipwho.is/?fields=country_code',
      'https://api.country.is/'
    ];
    var pick = [
      function (d) { return d && d.country_code; },
      function (d) { return d && d.country; }
    ];

    function tryNext(i) {
      if (i >= lookups.length) return Promise.reject(new Error('geo lookup failed'));
      return fetchJson(lookups[i], timeout).then(pick[i]).then(function (iso) {
        iso = String(iso || '').toUpperCase();
        if (!BY_ISO[iso]) throw new Error('unknown country');
        writeGeoCache(iso);
        return iso;
      }).catch(function () { return tryNext(i + 1); });
    }
    return tryNext(0);
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
    });
  }
