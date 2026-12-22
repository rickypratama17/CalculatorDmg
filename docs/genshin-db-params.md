# Catatan Parameter `genshin-db`

Referensi daftar folder/fungsi query dan parameter options untuk mengambil data dari `genshin-db` (package JS maupun Web API `https://genshin-db-api.vercel.app/api/v5/`).

---

## 1. Daftar Folder / Fungsi Query

Format:
- **JS:** `genshindb.[folder](query, opts)`
- **Web API:** `https://genshin-db-api.vercel.app/api/v5/[folder]?query=[query]`

Daftar folder yang tersedia:
- `characters` — Data karakter (stats, element, weapon type, dll.)
- `talents` — Talent / skill karakter
- `constellations` — Constellation karakter
- `weapons` — Data senjata
- `artifacts` — Data set artifact
- `elements` — Data elemen
- `enemies` — Data musuh
- `materials` — Material ascend / upgrade
- `foods` — Makanan & resep
- `domains` — Domain
- `crafts` — Resep crafting
- `outfits` — Kostum karakter
- `namecards` — Namecard
- `achievements` & `achievementgroups` — Achievement
- `adventureranks` — Adventure Rank rewards
- `animals`, `geographies`, `rarity`, `windgliders`

---

## 2. Parameter Query Options

| Parameter | Default | Fungsi & Penggunaan |
| :--- | :--- | :--- |
| `query` | *(wajib)* | Kata kunci pencarian (otomatis autocomplete, mis. `'hu'` → `'Hu Tao'`). Gunakan `'names'` + `matchCategories: true` untuk mengambil semua daftar nama. |
| `matchNames` | `true` | Mencocokkan query dengan nama utama item. |
| `matchAltNames` | `true` | Mencocokkan query dengan nama alternatif / custom name. |
| `matchAliases` | `false` | Mencocokkan query dengan alias (misal julukan/field pencarian lain). |
| `matchCategories` | `false` | Jika `true`, bisa mencari berdasarkan kategori (mis. `'names'`, `'Pyro'`, `'Sword'`) dan mengembalikan **array**. |
| `verboseCategories` | `false` | Dipakai bersama `matchCategories: true`. Jika `true`, hasil array berisi **object data lengkap**, bukan hanya string nama. |
| `queryLanguages` | `["English"]` | Bahasa yang dipakai untuk mencari `query` (array, bisa lebih dari satu, mis. `["English", "Indonesian"]`). |
| `resultLanguage` | `"English"` | Bahasa hasil output JSON (mis. `"Indonesian"`, `"Japanese"`, `"English"`). |
| `dumpResult` | `false` | Jika `true`, mengembalikan metadata pencarian `{ query, folder, match, matchtype, options, filename, result }`. |
| `v4Props` | `false` | Menambahkan properti format `genshin-db` v4 ke hasil v5 (untuk kompatibilitas). |
| `v4PropsOnly` | `false` | Sama seperti `v4Props`, tapi menghapus properti v5. |

**Bahasa yang didukung:**
`ChineseSimplified`, `ChineseTraditional`, `English`, `French`, `German`, `Indonesian`, `Japanese`, `Korean`, `Portuguese`, `Russian`, `Spanish`, `Thai`, `Vietnamese`.

---

## 3. Contoh Penggunaan

### Via JavaScript (`genshin-db`)
```js
import genshindb from 'genshin-db';

// 1. Ambil 1 karakter lengkap dalam bahasa Indonesia
const hutao = genshindb.characters('Hu Tao', {
    resultLanguage: 'Indonesian',
});

// 2. Ambil semua nama karakter
const allNames = genshindb.characters('names', {
    matchCategories: true,
});

// 3. Ambil semua karakter Pyro beserta object datanya
const pyroChars = genshindb.characters('Pyro', {
    matchCategories: true,
    verboseCategories: true,
});
```

### Via Web API (Laravel `Http::get`)
```php
$response = Http::get('https://genshin-db-api.vercel.app/api/v5/characters', [
    'query' => 'names',
    'matchCategories' => 'true',
    'resultLanguage' => 'Indonesian',
])->json();
```
