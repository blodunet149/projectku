# Proyek Cloudflare Worker

Proyek ini merupakan implementasi dasar Cloudflare Worker yang menggunakan konfigurasi yang telah dibuat sebelumnya.

## Struktur Proyek

```
projectku/
├── src/
│   └── index.js          # File utama Cloudflare Worker
├── wrangler.toml         # Konfigurasi Cloudflare
├── .cfenv                # Variabel lingkungan
├── package.json          # Dependensi proyek
└── README.md             # Dokumentasi ini
```

## Instalasi

1. Pastikan Node.js terinstal di sistem Anda
2. Instal Wrangler CLI:
   ```bash
   npm install -g wrangler
   ```

3. Install dependensi proyek:
   ```bash
   npm install
   ```

4. Konfigurasi variabel lingkungan:
   - Salin `.cfenv` ke `.env` dan isi dengan informasi akun Cloudflare Anda
   - Pastikan informasi di `wrangler.toml` sudah benar

## Penggunaan

### Development
Jalankan server development lokal:
```bash
npm run dev
# atau
wrangler dev
```

### Deploy
Deploy ke Cloudflare:
```bash
npm run deploy
# atau
wrangler deploy
```

## Endpoint yang Tersedia

- `GET /` - Halaman utama yang menampilkan informasi dasar
- `GET /info` - Informasi tentang permintaan
- `GET /health` - Health check endpoint
- `GET /config` - Informasi konfigurasi (hanya di environment development)

## Konfigurasi

Pastikan file `wrangler.toml` dan `.env` sudah berisi informasi akun Cloudflare yang valid:
- `CLOUDFLARE_API_TOKEN` - API Token dari Cloudflare
- `CLOUDFLARE_ACCOUNT_ID` - ID Akun Cloudflare
- `CLOUDFLARE_ZONE_ID` - ID Zone untuk domain Anda

## Keamanan

- Jangan pernah push file `.env` atau `cloudflare.config.json` ke repository publik
- Gunakan API token dengan permission minimal sesuai kebutuhan
- Pastikan untuk mengganti placeholder dengan nilai aktual sebelum deployment

## Troubleshooting

Jika mengalami masalah saat deployment:
1. Pastikan API token memiliki permission yang cukup
2. Cek kembali Account ID dan Zone ID
3. Pastikan domain sudah terdaftar di Cloudflare
4. Jalankan `wrangler whoami` untuk verifikasi autentikasi