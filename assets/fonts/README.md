# Arabic fonts (NovaWork 1.4.0)

Satoshi and Supreme have no Arabic letters, so the font stacks add an Arabic
family right after them (assets/src/css/arabic.css; the @font-face rules are
in arabic.css here). These files are the Arabic subsets Google Fonts serves
for both families, fetched once by hand on 2026-11-28 and committed
unmodified: not re-subset, re-encoded or renamed by NovaWork (IBM Plex's
licence reserves the font name "Plex"). The plugin never downloads them: browsers load them
from the site, and only when Arabic text is on the page (unicode-range).

Weights: the CSS uses 400, 500, 600 and 700 (600 falls back to 700, as with
Satoshi and Supreme, which load 400, 500 and 700). Weight 800 isn't used.

| File | Family | Weight | Source (version) |
|---|---|---|---|
| ibm-plex-sans-arabic-400.woff2 | IBM Plex Sans Arabic | 400 | fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ys43PW5fslBEg0.woff2 |
| ibm-plex-sans-arabic-500.woff2 | IBM Plex Sans Arabic | 500 | fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPO_-CRXMRrKATtYV0.woff2 |
| ibm-plex-sans-arabic-700.woff2 | IBM Plex Sans Arabic | 700 | fonts.gstatic.com/s/ibmplexsansarabic/v15/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YOG-eCRXMRrKATtYV0.woff2 |
| noto-sans-arabic-var.woff2 | Noto Sans Arabic | 100–900 (variable) | fonts.gstatic.com/s/notosansarabic/v33/nwpCtLGrOAZMl5nJ_wfgRg3DrWFZWsnVBJ_sS6tlqHHFlj4wv4rqxzLIhjE.woff2 |

Requested with
`https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Noto+Sans+Arabic:wght@400;500;700&display=swap`
(the "/* arabic */" blocks; unicode-range copied from there).

Licences: SIL Open Font License 1.1, OFL-ibm-plex-sans-arabic.txt and
OFL-noto-sans-arabic.txt (from github.com/google/fonts, ofl/ibmplexsansarabic
and ofl/notosansarabic). Both ship in the zip.

SHA-256:

```
4ed189e8653e9303ec1e1448a6025f838ecd19fe4a5f4f7889b8394b3c5378fb  ibm-plex-sans-arabic-400.woff2
bf2b68e78ca6e9c6e560634ecc33c1f11947b9ffaff1b6d9b42730ce85f696da  ibm-plex-sans-arabic-500.woff2
c6e0419cba62fba9e573686eaa1b503cae2f332e4ab1b0acff5cde599dee5d7a  ibm-plex-sans-arabic-700.woff2
69cdf0bf005fdc9cc13fb5a8581697eb9ba8f761aeaf255fc717d14c62c38891  noto-sans-arabic-var.woff2
```
