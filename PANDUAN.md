# Panduan Publish — Titik Nol Coffee

## Isi folder
- `index.html` : halaman (jarang perlu diubah)
- `data.js`    : nomor WA, jam, alamat, menu, harga
- `img/`       : foto (sudah dikompres)
- `DESIGN.md`  : aturan warna dan font

## 1. Foto sudah terpasang
Ekstrak ZIP, lalu buka `index.html` untuk melihat hasilnya. Semua foto ada di `img/`
dengan nama huruf kecil: `logo`, `hero`, `top3`, `menu-lengkap`, `kopi-susu`, `gula-aren` (semuanya `.jpg`).
Untuk mengganti foto, timpa dengan nama yang sama persis.

Kenapa gambar bisa hilang setelah diunggah:
- Folder `img` tidak ikut terunggah.
- Huruf besar/kecil beda (`KOP.JPEG` tidak sama dengan `KOP.jpeg`). Di komputer Windows tetap tampil, di server tidak.
- Ekstensi ganda atau beda (`.jpg`, `.jpeg`, `.png`). Aktifkan "File name extensions" di Windows.
- Foto hanya ada di Google Drive. Link Drive tidak bisa dipakai sebagai alamat gambar yang andal.
- Foto HEIC dari iPhone: ubah dulu ke JPG.

Agar cepat dibuka, kecilkan tiap foto di bawah 300 KB (misalnya di squoosh.app).

## 2. Publish gratis: Cloudflare Pages (disarankan)
1. Daftar di dash.cloudflare.com (email, gratis).
2. Menu **Workers & Pages** > **Create** > pilih **Pages** > **Upload assets** (drag and drop).
3. Beri nama proyek, misalnya `titiknol-kuwarasan`.
4. Seret folder proyek (yang di dalamnya langsung ada `index.html`) atau file ZIP-nya.
5. Klik **Deploy**. Alamat Anda: `https://<nama-proyek>.pages.dev`.

Tampilan menu Cloudflare bisa berubah; cari opsi "Upload assets" / "Drag and drop".

### Alternatif: Netlify
Buka app.netlify.com/drop, seret folder, lalu daftar agar situs tidak hilang. Cek batas paket gratis terbaru.

### Tentang Vercel dan GitHub Pages
- Vercel paket Hobby (gratis) hanya untuk pemakaian non-komersial.
- GitHub Pages tidak ditujukan untuk hosting gratis bisnis online.
Untuk kedai kopi, pakai Cloudflare Pages. GitHub tetap boleh dipakai menyimpan kode.

## 3. Mengubah data sendiri
Buka `data.js` dengan Notepad, ubah, simpan, lalu unggah ulang **seluruh folder**
(Cloudflare: proyek > **Create new deployment**).

Tambah menu: salin satu blok `{ ... },` di dalam `menu`, ganti isinya, taruh fotonya di `img/`.
Harga ditulis angka polos: `12000`, bukan `12.000`.
Jika menu tiba-tiba kosong, biasanya ada tanda kutip atau koma yang terhapus.

Ulasan pelanggan: isi `ulasan` di `data.js` dengan ulasan asli; bagiannya muncul otomatis.

## 4. Data pesanan
Situs ini tidak punya database. Pesanan masuk ke WhatsApp kedai dan tersimpan di sana.
Rekap bisa dicatat di Google Sheets. Tidak ada biaya hosting.
Domain sendiri (misalnya .id) berbayar dan opsional.

## 5. Cek sebelum disebar
- [ ] Semua foto muncul di HP
- [ ] Tombol Pesan membuka WhatsApp ke nomor yang benar
- [ ] Jam buka sama dengan yang tertulis di Google Maps
- [ ] Titik peta mengarah ke kedai
- [ ] Harga dan jam buka benar
- [ ] Tambahkan foto asli kedai Anda jika sudah ada (jangan pakai foto kedai merek lain)
