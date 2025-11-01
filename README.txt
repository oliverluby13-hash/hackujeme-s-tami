
Háčkujeme s Tami - online verzia (jednoduchý návod pre Netlify + Supabase)
-----------------------------------------------------------------------

Obsah balíka:
- index.html (verejná stránka)
- admin.html (admin panel; heslo: strom)
- style.css, app.js, admin.js
- functions/ (Netlify Functions: get-products, create-product, delete-product)
- assets/ (ukážkový obrázok a screenshoty)
- README.txt (tento súbor)

Cieľ:
- Nasadiť túto zložku na Netlify (drag & drop).
- V Supabase vytvoriť tabuľku "products" pomocou SQL (nižšie).
- Pridať do Netlify prostredia premenné: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASS=strom
- Po deployi bude e-shop používať Netlify funkcie na čítanie/písanie produktov.

Krok 1 — Zaregistruj sa na Supabase
1) Choď na https://supabase.com a vytvor účet (e-mail).
2) Vytvor nový projekt (zadaj názov, heslo databázy).
3) Po vytvorení choď do SQL Editor a spusti tento SQL príkaz (skopíruj a vlož):

CREATE TABLE products (
  id text primary key,
  name text,
  description text,
  price numeric,
  category text,
  image text,
  inStock boolean
);

4) V Settings → API skopíruj:
   - URL (SUPABASE_URL)
   - anon key (SUPABASE_ANON_KEY)
5) V Settings → API → Service keys skopíruj SERVICE_ROLE_KEY (SUPABASE_SERVICE_ROLE_KEY). Tento kľúč **nikomu nezdieľaj**.

Krok 2 — Nasadiť na Netlify
1) Choď na https://app.netlify.com/ a vytvor účet (môžeš cez GitHub alebo e-mail).
2) Na Netlify Dashboard klikni "New site from Git" alebo "Deploy site" → "Drag and drop" (pre rýchle nasadenie).
3) Pretiahni rozbalenú zložku (tento projekt) do okna Netlify.
4) Po nahratí choď do Site settings → Build & deploy → Environment → Environment variables a pridaj tieto premenné:
   - SUPABASE_URL = tvoja SUPABASE_URL
   - SUPABASE_ANON_KEY = tvoj SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY = tvoj SERVICE_ROLE_KEY
   - ADMIN_PASS = strom
5) Ulož a re-deploy.

Krok 3 — Skontroluj funkčnosť
1) Otvor nasadený web (Netlify ti dá URL).
2) Klikni Admin → prihlás sa heslom "strom".
3) Pridaj nový produkt (vyplň názov, cenu, nahraj obrázok).
4) Skontroluj na hlavnej stránke, že sa produkt zobrazuje.

Screenshoty (ilustrácia):
- assets/screenshot1.png (ukážka Netlify drag&drop)
- assets/screenshot2.png (Supabase SQL editor)
- assets/screenshot3.png (Netlify env premenné)
- assets/screenshot4.png (Admin pridanie produktu)

Bezpečnosť:
- SERVICE_ROLE_KEY je citlivý; vlož ho len do Netlify env (neukladaj do kódu).
- ADMIN_PASS je momentálne "strom"; môžeš ho zmeniť v Netlify env.

Ak chceš, môžem ti aj:
- nasadiť projekt priamo za teba (potrebuješ mi dať prístup do Netlify), alebo
- sprístupniť presné screenshoty krokov, ktoré vykonáš.
