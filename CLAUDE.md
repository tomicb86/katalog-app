# Katalog Artikala

Mobile-first SPA / PWA product catalog for the Serbian market.

## Stack
- Vanilla HTML/CSS/JS — no build step, no framework, no dependencies
- Hash-based SPA routing (`#product/<id>`)
- PWA manifest + service worker (registration **disabled** during development — see below)
- Mobile-first layout: 3 columns on phones, 4 columns at ≥480px

## Project conventions
- **All prices are in RSD.** There is no `currency` field on products. Prices are formatted with `Intl.NumberFormat("sr-RS")` so they render as `1.299 RSD` / `299,50 RSD`. Do not reintroduce per-product currency.
- UI labels and sample data are in **Serbian** (Voće, Povrće, Mlečni proizvodi, Pekara, Pića).
- Page headline is **"Katalog Artikala"** (not "Katalog").
- Hero image at `hero.png`, native size 291×121. Container uses `aspect-ratio: 291 / 121` and `object-fit: contain` so the image is shown in full at its real proportions.

## Files
| File | Purpose |
| --- | --- |
| `index.html` | App shell — list view + detail view |
| `styles.css` | Mobile-first styles |
| `app.js` | SPA logic, hash routing, search, category filter |
| `products.js` | Product data array (placeholder until xlsx import) |
| `manifest.json` | PWA manifest |
| `service-worker.js` | Offline cache strategy (registration currently disabled) |
| `hero.png` | Top banner image |
| `README.md` | Run/setup instructions for humans |

## Product schema
```js
{
  id,            // unique, numeric, sequential — matches xlsx row order
  name,          // string (Serbian)
  price,         // number, RSD (no currency field)
  unit,          // "KOM", "KG", "L" (uppercase, as in source xlsx)
  image?,        // URL or relative path — OPTIONAL, omitted when missing
  category?,     // OPTIONAL — not in current source data
  description?   // OPTIONAL — not in current source data
}
```

**Important:** the imported xlsx has only `name`, `unit`, `price` populated. The `image` column exists but is empty for all 1413 rows. There is no `category` or `description` column. The UI handles all three as optional.

## Service worker (important)
Registration is **disabled** in `app.js`. The block at the bottom of `app.js` now actively unregisters any installed SW and wipes its caches. This was added because the earlier SW registration aggressively cached stale assets and broke dev iteration (refreshes kept showing old files even after server restarts).

**Before deploying as a PWA**: replace the cleanup block in `app.js` with the original registration call:
```js
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js").catch(() => {});
    });
}
```

## Running locally
```bash
cd "/home/ivan/Documents/Katalog app" && python3 -m http.server 8000
```
Phone test on same Wi-Fi: `http://<desktop-lan-ip>:8000` (last detected LAN IP: `192.168.1.171`).

## Live data source: Google Sheet
- Product data now loads at runtime from a Google Sheet published as CSV (`SHEET_CSV_URL` in `app.js`). Columns matched by header name: `name`, `unit`, `price`, `imageId`, `PDV`.
- Load order: last cached sheet CSV (localStorage `katalog.sheetCsv`) → else bundled `products.js` → then background fetch of the sheet; re-renders only if the CSV changed, without resetting scroll.
- Product `id` = `imageId` (stable even if rows are inserted/reordered); falls back to `r<rowNumber>` if empty/duplicate. Images resolve to `images/<imageId>.png|.jpg`.
- `PDV` is a **rate** (20 or 10). Parsed into `product.pdv` as a percent (accepts `20`, `20%`, or `0.2`); shown as a "PDV 20%" tag beside the price on the detail page (`.detail-pdv`) **and** on the list cards (`.product-pdv`, a compact pill appended to the price line — reverses the earlier "cards too tight" call at the user's request, 2026-12-11). Empty = no tag.
- Google caches published CSV ~5 min, so edits appear with that delay.
- `products.js` is now only an offline/first-load fallback.
- Sheet also has a `code` column (supplier Ident, e.g. `MFD0164`); the app ignores it, it's for matching future updates.
- **Original source (supplier offer "Ponuda", 28.05.2026)**, published CSV: `https://docs.google.com/spreadsheets/d/e/2PACX-1vTtOL5Ah-0AD5lYiy3WP-wj2doKq2XWu1oz15LUwGqMGSVEXlMfWjcnx1dtc8bJUQ/pub?output=csv`. It's a printed-document layout (17 pages, 48 cols); product rows have Ident=col 0, Naziv=col 7, JM=col 28, Cena=col 30, PDV %=col 42. 457 unique products; 334 match the catalog by exact name. On 2026-12-11 the user chose: take prices + PDV + code from the original for matches; don't add or fuzzy-match the 123 unmatched (near-names are often different products). Outputs in the project folder: `Price catalog for new app - updated.xlsx` (import into the Drive sheet via File → Import → Replace current sheet), `Unmatched products from original.xlsx`, `Price changes applied.xlsx`.
- **Editable native Google Sheet (as of 2026-12-11):** the app's live data is now a native Google Sheet titled "Price catalog for new app", file ID `1hSSlljcPN14yVlHPrZGY6hZ3XqqY25cGw5WJtM8tUDE`, tab `Page1` (sheetId `787502211`), published as CSV at the `2PACX-1vQzUhqcV2WaEe5Lc...` link in `SHEET_CSV_URL`. Claude **can read and write this sheet directly** via the Google Sheets connector (`get_values`/`update_values`), so price/PDV edits no longer need the xlsx import round-trip. Columns A–E: `name`, `unit`, `price`, `imageId`, `PDV` (header row 1; data rows 2–1414).
- History: the earlier source was an uploaded **.xlsx** in Drive (file ID `1KL7YJKKQCXyXTrNUDE-pHIdO4rIp4slV`, old publish link `2PACX-1vQgb1GF8T5W...`). The Sheets API refuses Office files ("The document must not be an Office file"), so it was converted via **File → Save as Google Sheets** into the native sheet above, re-published, and `SHEET_CSV_URL` repointed. The old .xlsx is stale — don't use it.
- The Google **Drive** connector could not see these files by metadata/search (likely connected under a different Google account); the **Sheets** connector reaches the native sheet fine by ID. If Drive-level ops are ever needed, check which account is authorized.
- **Catalog filtered to Ponuda Multifood (2026-12-11):** the live sheet was reduced from 1413 to **334 products** — kept only products whose exact name appears in the supplier offer "Ponuda Multifood_Excel" (native-Sheet copy, id `1s8_B7VDbYd_jF8Aoat3eQRX4NKUyo4KBD4fjR0BwyvU`, originally an .xlsx `150hckuXwdFdBRRAsXnt9gIf2k88Crx5_`; Ponuda has Ident=col A, Naziv=col H, 458 unique products). The 334 kept == exactly the PDV-filled rows (0 discrepancy both ways), since PDV had been filled only for Ponuda matches. Removed 1079; 124 Ponuda products not in the catalog were NOT added. Full pre-filter backup: `Catalog before Ponuda filter.csv` in the project folder. `products.js` (offline fallback) was left at the old 1413 and is now stale — user chose to update the live sheet only. The Ponuda sheet isn't published, so it was read via its authenticated `gviz/tq?tqx=out:csv` endpoint from a logged-in Chrome tab (the `/export` endpoint CORS-fails; the Sheets connector refused the original .xlsx).
- **PDV + prices applied to the live sheet (2026-12-11):** wrote PDV for all 334 matched products (250× `20`, 84× `10`) and the 94 corrected prices directly into the native sheet via the Sheets connector. Verified end-to-end against `Price catalog for new app - updated.xlsx` (0 price/PDV mismatches). So the agreed updated dataset is now fully live — no xlsx import needed. Note: writing a full 1413-row column by hand-pasting a JSON array is drop-prone (silently misaligns); use range-anchored chunks (e.g. `C{r}:E{r+n}` blocks ~300 rows) and include `imageId` (col D) in each write as an alignment checksum, then diff the published CSV against the source to confirm.

## Data import (done, original)
- Source: `Price catalog for new app.xlsx` (in folder).
- 1413 products imported into `products.js`, order preserved (id = xlsx row number).
- Columns: A=name, B=unit, C=price, D=image (empty).
- Conversion: ad-hoc Python script using only stdlib (no openpyxl available — `pip` and `python3 -m pip` both unavailable on this machine). The xlsx is parsed via `zipfile` + `xml.etree`. If you need to re-run after the user updates the xlsx, the conversion logic is in chat history (or can be regenerated — schema is straightforward).
- Category nav is auto-hidden when only one category exists (`renderCategories` in `app.js`). When the user later supplies categorization, populate the `category` field on products and the nav will reappear automatically.

## Pending work
- **PWA icons** — `manifest.json` references `icon-192.png` and `icon-512.png`. These don't exist yet. Needed for proper install prompt on Android.
- **Categorization** — user has not assigned categories. With 1413 items, automatic categorization (e.g. by keyword) is possible if requested but should be confirmed first.
- **Product images** — auto-lookup wired in `attachProductImage()` in `app.js`. Convention: `images/<id>.png` first, then `images/<id>.jpg`, falling back to the SVG placeholder. Explicit `image` field on a product overrides the lookup. The `images/` folder already exists; user drops files in there as they go (a few test files are already in place: `1327.jpg`, `1328.jpg`, `1329.jpg`).
- **Performance**: rendering 1413 cards at once is currently fine but may lag on low-end phones. If it does, switch to pagination or IntersectionObserver-based lazy rendering (the existing image `loading="lazy"` only defers images, not DOM nodes).

## Decisions log (so we don't relitigate)
- Vanilla JS chosen over a framework so there's no build step and the app can be hosted on any static host.
- Single `products.js` file instead of fetching JSON — works over `file://` and avoids CORS during development.
- 3 columns on mobile (was 2) at user's request — typography was tightened (13px name, 14px price) and grid gap reduced to 8px to fit narrow phone widths.
- Hero set to `object-fit: contain` (was `cover`) so the user's logo-style banner isn't cropped.
- Service worker disabled during dev because PWA caching trapped stale builds (see Service worker section).
- Category nav hidden when products have no category data — avoids showing a useless single-pill ("All") bar.
- Units kept uppercase ("KOM", "KG", "L") matching the source xlsx — not normalized.

## Gotchas
- `hero.png` is 291px wide — gets scaled up on phones and may look soft. A higher-res replacement at the same 291:121 proportions would render crisper.
- Sample prices in `products.js` are placeholders; real values arrive with the xlsx.
- During dev, if a refresh ever shows stale content again, in DevTools: Application → Service Workers → Unregister, then Application → Storage → Clear site data, then hard reload.
