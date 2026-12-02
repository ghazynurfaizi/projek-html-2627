# Website 5 Halaman — Red Pizza Tungku Cirebon

Website interaktif 5 halaman untuk **Red Pizza Tungku Cirebon**, lengkap dengan informasi lokasi & alamat gerai di Kota dan Kabupaten Cirebon, katalog menu & kalkulator estimasi WhatsApp, serta **Mini Game Chef Tungku Cirebon** (membuat pizza sesuai pesanan dan memberikannya ke pelanggan).

## Halaman Website
1. **`index.html` — Beranda:** Pengenalan konsep Italian Thin-Crust Pizza panggang tungku kayu, menu unggulan, ringkasan 4 gerai Cirebon, dan ajakan ke mini game.
2. **`menu.html` — Menu & Harga:** Daftar menu lengkap (Pizza Tungku Italia, Pasta & Zuppa Soup, Paket Ayam/Burger/Rice Bowl, Kopi & Minuman) dengan filter kategori, pencarian, dan keranjang estimasi WhatsApp.
3. **`gerai.html` — Lokasi & Alamat Gerai:** Peta skematik interaktif Cirebon, filter cabang, tombol Google Maps, salin alamat 1-klik, dan daftar lengkap alamat gerai:
   - **Red Pizza Tungku Cipto:** Jl. DR. Cipto Mangunkusumo No. 157C, Pekiringan, Kec. Kesambi, Kota Cirebon 45134
   - **Red Pizza Tungku Sumber:** Jl. Pangeran Cakra Buana No. 999, Kemantren, Kec. Sumber, Kabupaten Cirebon 45611
   - **Red Pizza Perumnas:** Jl. Ciremai Raya No. F10 Perumnas (Depan Apotek K24), Harjamukti, Kota Cirebon 45142
   - **Red Pizza Area CSB Mall:** Kompleks Ruko Chelsea Blue No. 9–10, Jl. DR. Cipto Mangunkusumo No. 26, Kesambi, Kota Cirebon 45131
4. **`minigame.html` — Mini Game Chef Tungku Cirebon:**
   - Terima struk pesanan dari pelanggan Cirebon (Kang Dimas, Teh Sari, dll.).
   - Pipihkan adonan tipis tungku (3x), oles saus (Tomat Italia / Krim Carbonara), taburkan keju (Mozzarella / 4-Cheese), dan susun topping sesuai pesanan di atas kanvas pizza interaktif.
   - Panggang di tungku bata menyala dan keluarkan tepat di **Zona Hijau (Renyah Pas)** sebelum gosong.
   - Klik **Berikan Pizza ke Pelanggan** untuk melihat penilaian akurasi, pendapatan, combo, dan rekor skor tertinggi (`localStorage`).
5. **`tentang.html` — Tentang & Pesan Antar:** Cerita proses tungku bata, FAQ, dan formulir pesan antar Red Antar / reservasi meja via WhatsApp gerai.

## Cara Menjalankan
Buka `index.html` langsung di browser modern, atau jalankan server statis lokal dari folder proyek:
```bash
python -m http.server 8080
```
Lalu kunjungi `http://localhost:8080`.
