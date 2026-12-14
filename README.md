# Zul Fahmi Hafizd – Creative Portfolio (Next.js / vinext)

Portofolio kreatif Zul Fahmi Hafizd (`@zoel_je`) yang dikonversi menjadi aplikasi **Next.js App Router** berbasis [`vinext`](https://github.com/cloudflare/vinext) dan siap di-deploy ke **Cloudflare Workers** (termasuk paket free tier).

## Perintah Lokal

```bash
npm install
npm run dev       # Jalankan server development lokal
npm run build     # Build produksi untuk Cloudflare Workers (.cloudflare/output)
npm run start     # Preview Worker produksi secara lokal
```

## Deploy ke Cloudflare Workers

1. Login ke akun Cloudflare melalui CLI resmi `cf`:
   ```bash
   npx cf auth login
   ```
2. Build dan deploy ke Cloudflare Workers:
   ```bash
   npm run build
   npm run deploy
   ```
3. Atau hubungkan repository GitHub ini di **Cloudflare Dashboard → Workers & Pages → Create → Connect to GitHub** dengan build command `npm run build` dan deploy command `npx cf deploy`.
