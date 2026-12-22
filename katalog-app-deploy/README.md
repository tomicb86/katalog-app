# Katalog

Mobile-first single-page product catalog (PWA). Vanilla HTML/CSS/JS — no build step.

## Run locally

Any static server works. Easiest options:

```bash
# Python
python3 -m http.server 8000

# Node (npx, no install)
npx serve .
```

Then open `http://localhost:8000` on your phone (same Wi-Fi) or desktop.

To test on Android: open the URL in Chrome → menu → **Add to Home screen** to install as a PWA.

> Service workers (offline support, install prompt) require **HTTPS** or `localhost`. They will not work over `file://`.

## Files

| File                 | Purpose                                       |
| -------------------- | --------------------------------------------- |
| `index.html`         | App shell                                     |
| `styles.css`         | Mobile-first styling                          |
| `app.js`             | SPA logic + hash routing                      |
| `products.js`        | Product data (replace with xlsx import)       |
| `manifest.json`      | PWA manifest                                  |
| `service-worker.js`  | Offline caching                               |

## Product schema

```js
{
  id: 1,                       // unique
  name: "Organic Apples",
  price: 2.49,                 // number
  currency: "EUR",
  unit: "kg",                  // unit of measure
  category: "Fruit",
  description: "Fresh organic apples...",
  image: "https://..."         // URL or relative path
}
```

## Importing the xlsx (next step)

When you share the xlsx, I'll convert it into a `products.js` array matching the schema above. Expected columns (rename in your sheet or tell me the mapping):

- `name`
- `price`
- `currency` (optional, defaults to EUR)
- `unit`
- `category`
- `description`
- `image` (URL or local filename)

If images are bundled locally, drop them into an `images/` folder and reference them as `images/<filename>`.

## Icons

`manifest.json` references `icon-192.png` and `icon-512.png` — add real icons before publishing as a PWA. Without them the app still runs in-browser, just no install prompt.
