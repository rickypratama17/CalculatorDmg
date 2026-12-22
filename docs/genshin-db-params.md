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

---

# API Alternatif Data Genshin Impact

Berikut beberapa API lain selain `genshin-db` yang bisa digunakan untuk mengambil data karakter, senjata, artifact, dan build pemain.

---

## API 1: Project Amber / Yatta API

Sangat lengkap untuk kalkulator damage karena menyediakan stats per level, multiplier talent, senjata, artifact, dan aset gambar.

- **Base URL:** `https://gi.yatta.moe/api/v2/{lang}/`
- **Bahasa (`{lang}`):** `en` (English), `id` (Indonesia), `jp`, `chs`, `cht`, `kr`, dll.
- **Endpoint Utama:**
  - Daftar semua karakter: `GET /avatar`
  - Detail karakter (stats + talent multiplier): `GET /avatar/{id}` (contoh: `10000046` untuk Hu Tao)
  - Daftar semua senjata: `GET /weapon`
  - Detail senjata: `GET /weapon/{id}`
  - Daftar semua artifact: `GET /reliquary`
  - Detail artifact: `GET /reliquary/{id}`
- **Aset Gambar:** `https://gi.yatta.moe/assets/UI/{iconName}.png`

**Contoh Penggunaan (Laravel `Http::get`):**
```php
$characters = Http::get('https://gi.yatta.moe/api/v2/id/avatar')->json();
$hutao = Http::get('https://gi.yatta.moe/api/v2/en/avatar/10000046')->json();
```

---

## API 2: Enka.Network API

Digunakan untuk mengambil data karakter, senjata, dan artifact yang sedang dipasang di **Character Showcase** pemain berdasarkan UID.

- **Endpoint Utama:** `GET https://enka.network/api/uid/{UID}`
- **Aset Gambar (Icon / Card):** `https://enka.network/ui/{iconName}.png`
- **Catatan:** Wajib menyertakan header `User-Agent` saat request dari server/backend agar tidak ditolak.

**Contoh Penggunaan (Laravel `Http::get`):**
```php
$playerData = Http::withHeaders([
    'User-Agent' => 'CalculatorDmg/1.0',
])->get('https://enka.network/api/uid/800000001')->json();
```

---

## API 3: Hakush.in API

Menyediakan data mentah karakter, senjata, artifact, dan multiplier skill/talent.

- **Base URL:** `https://api.hakush.in/gi/data/`
- **Endpoint Utama:**
  - Daftar karakter: `GET /character.json`
  - Detail karakter: `GET /en/character/{id}.json` (ganti `en` dengan `id` untuk bahasa Indonesia jika tersedia)
  - Daftar senjata: `GET /weapon.json`
  - Daftar artifact: `GET /artifact.json`

**Contoh Penggunaan (JavaScript `fetch`):**
```js
const res = await fetch('https://api.hakush.in/gi/data/character.json');
const characters = await res.json();
```

---

## API 4: Genshin.jmp.blue (ex `api.genshin.dev`)

REST API sederhana untuk data dasar karakter, senjata, dan artifact.

- **Base URL:** `https://genshin.jmp.blue/`
- **Endpoint Utama:**
  - Daftar karakter: `GET /characters`
  - Detail karakter: `GET /characters/{name}` (contoh: `/characters/hu-tao`)
  - Daftar senjata: `GET /weapons`
  - Daftar artifact: `GET /artifacts`
- **Aset Gambar:** `https://genshin.jmp.blue/characters/{name}/icon-big` atau `/card`

**Contoh Penggunaan (JavaScript `fetch`):**
```js
const res = await fetch('https://genshin.jmp.blue/characters/hu-tao');
const hutao = await res.json();
```
