# One Core Solution — Website Statis (`onecore.mot-universe.com`)

Website resmi **One Core Solution** (Varian 3 · *Plain Studio Warm* dengan aksen **#1 Forest Emerald `#1B4D3E`**). Dirancang sebagai situs statis murni tanpa *build step* sehingga siap dipublikasikan langsung ke **GitHub Pages**.

## Struktur File
- `index.html` — Halaman utama lengkap (SEO, Open Graph, JSON-LD, Modal Brief)
- `404.html` — Halaman fallback saat URL tidak ditemukan
- `assets/styles.css` — Stylesheet final dengan variabel warna Forest Emerald
- `assets/app.js` — Konfigurasi kontak (`SITE_CONFIG`) dan interaksi halaman
- `assets/og-image.png` — Kartu pratinjau tautan 1200×630 px untuk WhatsApp, LinkedIn, dan media sosial
- `favicon.svg` — Ikon tab browser
- `CNAME` — Berisi `onecore.mot-universe.com` untuk custom domain GitHub Pages
- `.nojekyll` — Menonaktifkan proses Jekyll agar file statis dimuat langsung
- `robots.txt` & `sitemap.xml` — Konfigurasi indeks mesin pencari

## 1. Edit Kontak Sebelum Publish
Buka `assets/app.js` lalu ubah nilai pada objek `SITE_CONFIG` di bagian atas:
- `whatsappNumber` — Format internasional tanpa tanda `+` atau spasi (contoh saat ini placeholder: `"6281200000000"`)
- `email` — Ganti `"halo@onecore.mot-universe.com"` ke alamat email bisnis aktif Anda

## 2. Upload ke Repository GitHub
Buat repository baru di GitHub (misalnya `onecore-web`, visibilitas **Public** untuk akun GitHub Free), lalu unggah seluruh **isi di dalam folder `onecore-mot-universe`** ke level teratas (*root*) repository agar `index.html`, `CNAME`, `.nojekyll`, dan folder `assets/` berada langsung di *root*.

### Cara A — Upload Langsung di Browser (Tanpa Terminal)
1. Buka repository baru di GitHub → klik **Add file** → **Upload files**.
2. Seret seluruh isi di dalam folder `onecore-mot-universe` (pastikan file tersembunyi `.nojekyll` ikut terunggah).
3. Klik **Commit changes**.

### Cara B — Melalui Git CLI
Jalankan di dalam folder `onecore-mot-universe`:
```bash
git init
git add .
git commit -m "Initial publish: One Core Solution"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<NAMA-REPO>.git
git push -u origin main
```

## 3. Atur DNS Subdomain `onecore.mot-universe.com`
Masuk ke panel DNS pengelola domain `mot-universe.com`, lalu tambahkan record berikut:
- **Type:** `CNAME`
- **Name / Host:** `onecore`
- **Target / Value:** `<USERNAME-GITHUB-ANDA>.github.io` (tanpa `https://` dan tanpa `/` di belakang)
- **TTL:** Auto / default
- Jika menggunakan Cloudflare, atur status proxy ke **DNS Only (awan abu-abu)** terlebih dahulu agar sertifikat HTTPS GitHub Pages dapat diterbitkan.

## 4. Aktifkan GitHub Pages
1. Di repository GitHub, buka **Settings → Pages**.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Pastikan kolom **Custom domain** terisi `onecore.mot-universe.com` (terbaca otomatis dari file `CNAME`).
5. Setelah propagasi DNS selesai, aktifkan **Enforce HTTPS**.
