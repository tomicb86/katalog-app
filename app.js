(function () {
    "use strict";

    const els = {
        listView: document.getElementById("list-view"),
        detailView: document.getElementById("detail-view"),
        search: document.getElementById("search-input"),
        categories: document.getElementById("categories"),
        list: document.getElementById("product-list"),
        empty: document.getElementById("empty-state"),
        backBtn: document.getElementById("back-btn"),
        detailBody: document.getElementById("detail-body"),
    };

    // Live product data: Google Sheet published as CSV.
    // Columns (by header name): name, unit, price, imageId, PDV.
    const SHEET_CSV_URL =
        "https://docs.google.com/spreadsheets/d/e/2PACX-1vQzUhqcV2WaEe5Lc4iuT7oZj0z07Orv1IUlU6msOnSWTMJ-KC3Vi6Rrnoplkf5h7zEZ7fqWtSQEU54s/pub?gid=787502211&single=true&output=csv";
    const SHEET_CACHE_KEY = "katalog.sheetCsv";

    const state = {
        query: "",
        category: "All",
    };

    // Start with the bundled products.js; replaced by sheet data once loaded.
    let products = PRODUCTS;

    const PLACEHOLDER_IMG =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
                '<rect width="100" height="100" fill="#e5e7eb"/>' +
                '<text x="50" y="55" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="10">No image</text>' +
            "</svg>"
        );

    const priceFormatter = new Intl.NumberFormat("sr-RS", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });

    function formatPrice(product) {
        return priceFormatter.format(Number(product.price)) + " RSD";
    }

    // If product has no explicit image, try images/<imageId>.png then .jpg
    // (imageId defaults to id). Falls back to the placeholder when nothing is found.
    function attachProductImage(imgEl, product) {
        const imgId = product.imageId ?? product.id;
        const candidates = product.image
            ? [product.image]
            : imgId
              ? [`images/${imgId}.png`, `images/${imgId}.jpg`]
              : [];
        let i = 0;
        const tryNext = () => {
            if (i >= candidates.length) {
                imgEl.onerror = null;
                imgEl.src = PLACEHOLDER_IMG;
                return;
            }
            imgEl.src = candidates[i++];
        };
        imgEl.onerror = tryNext;
        tryNext();
    }

    function getCategories() {
        const set = new Set(["All"]);
        products.forEach((p) => p.category && set.add(p.category));
        return Array.from(set);
    }

    function renderCategories() {
        const cats = getCategories();
        // Hide the nav when there's nothing to filter by (no products have categories).
        if (cats.length <= 1) {
            els.categories.hidden = true;
            return;
        }
        els.categories.hidden = false;
        els.categories.innerHTML = "";
        cats.forEach((cat) => {
            const btn = document.createElement("button");
            btn.className = "category-chip" + (cat === state.category ? " active" : "");
            btn.textContent = cat;
            btn.addEventListener("click", () => {
                state.category = cat;
                renderCategories();
                renderProducts();
            });
            els.categories.appendChild(btn);
        });
    }

    // Fold Serbian Latin diacritics so plain letters match: s→š, c→č/ć, z→ž, d/dj→đ.
    // Applied to both the query and the product text.
    function foldSerbian(str) {
        return (str || "")
            .toLowerCase()
            .replace(/đ/g, "dj")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    // Precompute folded search text once per product; rebuilt when data changes.
    let searchIndex = new Map();
    function buildSearchIndex() {
        searchIndex = new Map(
            products.map((p) => [p, foldSerbian([p.name, p.description, p.category].join(" "))])
        );
    }

    function getFilteredProducts() {
        const q = foldSerbian(state.query.trim());
        return products.filter((p) => {
            if (state.category !== "All" && p.category !== state.category) return false;
            if (!q) return true;
            return searchIndex.get(p).includes(q);
        });
    }

    function renderProducts() {
        const items = getFilteredProducts();
        els.list.innerHTML = "";
        els.empty.hidden = items.length > 0;

        const frag = document.createDocumentFragment();
        items.forEach((p) => {
            const card = document.createElement("article");
            card.className = "product-card";
            card.dataset.id = p.id;

            const img = document.createElement("img");
            img.className = "product-image";
            img.alt = p.name || "";
            img.loading = "lazy";
            attachProductImage(img, p);

            const info = document.createElement("div");
            info.className = "product-info";

            const name = document.createElement("h3");
            name.className = "product-name";
            name.textContent = p.name || "";

            const price = document.createElement("div");
            price.className = "product-price";
            price.textContent = formatPrice(p);
            if (p.unit) {
                const unit = document.createElement("span");
                unit.className = "product-unit";
                unit.textContent = " / " + p.unit;
                price.appendChild(unit);
            }
            if (p.pdv != null) {
                const pdv = document.createElement("span");
                pdv.className = "product-pdv";
                pdv.textContent = "PDV " + priceFormatter.format(p.pdv) + "%";
                price.appendChild(pdv);
            }

            info.appendChild(name);
            info.appendChild(price);
            card.appendChild(img);
            card.appendChild(info);

            card.addEventListener("click", () => navigate("product/" + p.id));
            frag.appendChild(card);
        });
        els.list.appendChild(frag);
    }

    function renderDetail(productId) {
        const product = products.find((p) => String(p.id) === String(productId));
        if (!product) {
            navigate("");
            return;
        }

        els.detailBody.innerHTML = "";

        const img = document.createElement("img");
        img.className = "detail-image";
        img.alt = product.name || "";
        attachProductImage(img, product);

        const content = document.createElement("div");
        content.className = "detail-content";

        if (product.category) {
            const cat = document.createElement("span");
            cat.className = "detail-category";
            cat.textContent = product.category;
            content.appendChild(cat);
        }

        const name = document.createElement("h2");
        name.className = "detail-name";
        name.textContent = product.name || "";
        content.appendChild(name);

        const priceRow = document.createElement("div");
        priceRow.className = "detail-price-row";

        const price = document.createElement("span");
        price.className = "detail-price";
        price.textContent = formatPrice(product);
        priceRow.appendChild(price);

        if (product.unit) {
            const unit = document.createElement("span");
            unit.className = "detail-unit";
            unit.textContent = "/ " + product.unit;
            priceRow.appendChild(unit);
        }

        if (product.pdv != null) {
            const pdv = document.createElement("span");
            pdv.className = "detail-pdv";
            pdv.textContent = "PDV " + priceFormatter.format(product.pdv) + "%";
            priceRow.appendChild(pdv);
        }
        content.appendChild(priceRow);

        if (product.description) {
            const descLabel = document.createElement("p");
            descLabel.className = "detail-description-label";
            descLabel.textContent = "Description";
            content.appendChild(descLabel);

            const desc = document.createElement("p");
            desc.className = "detail-description";
            desc.textContent = product.description;
            content.appendChild(desc);
        }

        els.detailBody.appendChild(img);
        els.detailBody.appendChild(content);
    }

    function showView(name) {
        els.listView.hidden = name !== "list";
        els.detailView.hidden = name !== "detail";
        window.scrollTo(0, 0);
    }

    function navigate(hash) {
        if (window.location.hash.slice(1) === hash) {
            handleRoute();
        } else {
            window.location.hash = hash;
        }
    }

    function handleRoute() {
        const hash = window.location.hash.slice(1);
        const match = hash.match(/^product\/(.+)$/);
        if (match) {
            renderDetail(match[1]);
            showView("detail");
        } else {
            showView("list");
        }
    }

    // Events
    els.search.addEventListener("input", (e) => {
        state.query = e.target.value;
        renderProducts();
    });

    els.backBtn.addEventListener("click", () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            navigate("");
        }
    });

    window.addEventListener("hashchange", handleRoute);

    // ---- Google Sheet loading ----

    // Minimal RFC 4180 CSV parser (handles quoted fields, "" escapes, commas/newlines in quotes).
    function parseCsv(text) {
        const rows = [];
        let row = [], field = "", inQuotes = false;
        for (let i = 0; i < text.length; i++) {
            const ch = text[i];
            if (inQuotes) {
                if (ch === '"') {
                    if (text[i + 1] === '"') { field += '"'; i++; }
                    else inQuotes = false;
                } else field += ch;
            } else if (ch === '"') inQuotes = true;
            else if (ch === ",") { row.push(field); field = ""; }
            else if (ch === "\n" || ch === "\r") {
                if (ch === "\r" && text[i + 1] === "\n") i++;
                row.push(field); rows.push(row); row = []; field = "";
            } else field += ch;
        }
        if (field !== "" || row.length) { row.push(field); rows.push(row); }
        return rows;
    }

    // Accepts "2070", "299.50", "299,50", "1.299,50", "1 299".
    function parseNumber(str) {
        let s = String(str || "").replace(/[\s\u00a0]/g, "");
        if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
        const n = parseFloat(s);
        return Number.isFinite(n) ? n : null;
    }

    function productsFromCsv(text) {
        const rows = parseCsv(text);
        if (rows.length < 2) return null;
        const header = rows[0].map((h) => h.trim().toLowerCase());
        const col = (name) => header.indexOf(name.toLowerCase());
        const iName = col("name"), iUnit = col("unit"), iPrice = col("price"),
            iImageId = col("imageId"), iPdv = col("PDV");
        if (iName < 0 || iPrice < 0) return null;

        const out = [];
        const usedIds = new Set();
        rows.slice(1).forEach((r, idx) => {
            const name = (r[iName] || "").trim();
            if (!name) return;
            const imageId = iImageId >= 0 ? (r[iImageId] || "").trim() : "";
            // Stable id = imageId; fall back to sheet row number if missing/duplicate.
            let id = imageId && !usedIds.has(imageId) ? imageId : "r" + (idx + 2);
            usedIds.add(id);
            const p = { id, name, price: parseNumber(r[iPrice]) ?? 0 };
            const unit = iUnit >= 0 ? (r[iUnit] || "").trim() : "";
            if (unit) p.unit = unit;
            p.imageId = imageId || null;
            // PDV rate in percent. Accepts "20", "20%", or 0.2 (sheet cell formatted as a fraction).
            let pdv = iPdv >= 0 ? parseNumber(r[iPdv]) : null;
            if (pdv !== null && pdv > 0 && pdv < 1) pdv = Math.round(pdv * 10000) / 100;
            if (pdv !== null) p.pdv = pdv;
            out.push(p);
        });
        return out.length ? out : null;
    }

    function readCache() {
        try { return localStorage.getItem(SHEET_CACHE_KEY); } catch (e) { return null; }
    }
    function writeCache(text) {
        try { localStorage.setItem(SHEET_CACHE_KEY, text); } catch (e) { /* ignore */ }
    }

    function setProducts(list) {
        products = list;
        buildSearchIndex();
        renderCategories();
        renderProducts();
    }

    async function loadSheet() {
        try {
            const res = await fetch(SHEET_CSV_URL, { cache: "no-store" });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const text = await res.text();
            if (text === cached) return; // nothing changed since last visit
            const list = productsFromCsv(text);
            if (!list) throw new Error("Unexpected sheet format");
            writeCache(text);
            // Refresh in place without resetting scroll position.
            setProducts(list);
            const m = window.location.hash.slice(1).match(/^product\/(.+)$/);
            if (m) renderDetail(m[1]);
        } catch (err) {
            console.warn("Could not load Google Sheet, using cached/bundled data:", err);
        }
    }

    // Init: show last-known sheet data (or bundled products.js) instantly,
    // then refresh from the Google Sheet in the background.
    const cached = readCache();
    const cachedList = cached ? productsFromCsv(cached) : null;
    setProducts(cachedList || PRODUCTS);
    handleRoute();
    loadSheet();

    // Service worker disabled during development — caches stale assets.
    // Re-enable before deploying as a PWA. Until then, unregister any SW
    // already installed and wipe its caches so refreshes show fresh files.
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
            regs.forEach((r) => r.unregister());
        });
        if (window.caches) {
            caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
        }
    }
})();
