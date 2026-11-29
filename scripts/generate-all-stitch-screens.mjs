import { stitch } from "@google/stitch-sdk";

process.env.STITCH_API_KEY = process.env.STITCH_API_KEY || "";
const PROJECT_ID = "10500917820303323897";

const screensToGenerate = [
  {
    name: "Screen 2: Beranda Mahasiswa (Home & Katalog Menu)",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Kantin Cerdas FILKOM UB' (Home & Menu Catalog).
    Theme: Modern Smart Canteen app with Warm Orange (#F97316) primary color, clean white surface cards with soft border/shadow, neutral background (#F8F7F4).
    Content:
    - Top Header: Location pin 'Kantin Gedung F • FILKOM UB', greeting 'Halo, Alif 👋', and SajiPay balance pill button 'Rp 84.500' with a small orange wallet icon.
    - Search input: 'Mau makan apa di kantin hari ini?' with magnifying glass icon.
    - Feature banner: Orange gradient banner 'Smart Locker Ready - Pesan & Bayar QRIS, Ambil di Rak Tanpa Antre!' with decorative fork/spoon illustration.
    - Section 'Pilihan Stan Kantin': Horizontal scroll cards for canteen stands:
      1) 'Ayam Geprek & Nasi Goreng FILKOM' (Stan 01, Rating 4.8, ⏱ 10-15 mnt, 3 antrean, Status 'Buka')
      2) 'Soto Lamongan & Rawon Bu Darmi' (Stan 02, Rating 4.7, ⏱ 8-12 mnt, 2 antrean, Status 'Buka')
      3) 'Baratie Drink & Coffee' (Stan 03, Rating 4.9, ⏱ 3-5 mnt, 1 antrean, Status 'Buka')
    - Active stand indicator: 'Sedang Melihat Menu: Ayam Geprek & Nasi Goreng FILKOM'.
    - Menu Catalog List cards:
      * 'Nasi Goreng Spesial FILKOM' - Rp 15.000, badge 'Favorit', description 'Nasi goreng bumbu racik khas dengan telur ceplok dan ayam gurih', button '+ Tambah'
      * 'Ayam Geprek Sambal Bawang' - Rp 14.000, badge 'Sisa 2 Porsi', description 'Ayam krispi renyah dengan ulekan cabai bawang pedas', button '+ Tambah'
      * 'Es Teh Manis Kampul' - Rp 4.000, button '+ Tambah'
    - Floating Bottom Pill: Active order indicator 'KTN-0231 • Ayam Geprek FILKOM - Sedang dimasak di dapur... > Pantau'
    - Bottom Navigation Bar (5 tabs): Beranda (active orange), Keranjang (badge 2), Pesanan, Riwayat, Profil.`,
  },
  {
    name: "Screen 3: Keranjang Belanja & Pembayaran SajiPay",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Keranjang Pesanan & Checkout'.
    Theme: Warm Orange (#F97316) primary accents, clean cards, modern checkout flow.
    Content:
    - Header: Back arrow, Title 'Keranjang Pesanan', subtitle store icon 'Ayam Geprek & Nasi Goreng FILKOM', text button 'Hapus Semua'.
    - Stand Queue Status Alert: 'Kapasitas Antrean Dapur: 3 dari maksimal 15 pesanan (Normal)'.
    - Cart items list:
      * Item 1: 'Nasi Goreng Spesial FILKOM' (Rp 15.000) with customization tags 'Level 1 (Pedas Sedang)', 'Porsi Standar', kitchen note 'Banyakin kerupuknya mas', and quantity stepper [- 1 +] with trash icon.
      * Item 2: 'Ayam Geprek Sambal Bawang' (Rp 14.000) with tag 'Level 2 (Cabai 7)', quantity stepper [- 1 +].
    - Payment Summary Card:
      * Subtotal Menu: Rp 29.000
      * Biaya Layanan Smart Locker: Rp 1.000
      * Total Pembayaran: Rp 30.000 (bold orange)
    - Payment Method Selector section 'Pilih Metode Pembayaran':
      1) Option 'SajiPay Mahasiswa' (Selected, green badge 'Saldo Cukup', Saldo: Rp 84.500)
      2) Option 'QRIS Dinamis' (BCA, Mandiri, ShopeePay, GoPay)
    - Bottom fixed bar: Total Tagihan Rp 30.000 and full-width orange button 'Bayar dengan SajiPay' with wallet icon.
    - Bottom Navigation Bar with Keranjang active.`,
  },
  {
    name: "Screen 4: Status Pesanan Dimasak & Pembatalan",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Detail Pesanan (Status: Sedang Dimasak)'.
    Theme: Modern tracking screen with order lifecycle visualization.
    Content:
    - Header: Back arrow, Order ID 'KTN-0231', Stand name 'Ayam Geprek & Nasi Goreng FILKOM', badge 'Sedang Dimasak' (amber badge with chef hat icon).
    - Status Hero Card: Warm yellow/amber gradient card with chef hat illustration, bold title 'Pesanan Sedang Dimasak!', description 'Koki stan Ayam Geprek sedang meracik pesananmu. Begitu matang, makanan langsung ditaruh di rak cerdas.', pill '⏱ Estimasi siap: 8 - 12 Menit'.
    - Danger text button: '✕ Batalkan Pesanan Ini' with subtext 'Saldo SajiPay Rp 30.000 akan langsung dikembalikan otomatis'.
    - 4-Step Progress Stepper:
      * Step 1 'Bayar' (Green checkmark ✓)
      * Step 2 'Dapur' (Active pulsing amber circle 2)
      * Step 3 'Rak Cerdas' (Gray circle 3)
      * Step 4 'Selesai' (Gray circle 4)
    - Card 'Detail Makanan & Minuman': 1x Nasi Goreng Spesial FILKOM (Rp 15.000), 1x Ayam Geprek Sambal Bawang (Rp 14.000), Total Bayar Rp 30.000 (SajiPay).
    - Bottom Navigation Bar with Pesanan tab active.`,
  },
  {
    name: "Screen 5: Loker Cerdas - Makanan Siap dengan PIN",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Detail Pesanan (Status: Siap Diambil di Rak Cerdas)'.
    Theme: Clean celebration status screen with prominent pickup instructions.
    Content:
    - Header: Back arrow, Order ID 'KTN-0231', Stand name 'Ayam Geprek & Nasi Goreng FILKOM', badge 'Siap di Rak' (green badge with check icon).
    - Hero Status Card: Light green gradient card with smart locker icon, pill 'MAKANAN SIAP!', headline 'Silakan Ambil di Rak', location 'Kantin Gedung F FILKOM UB (Lantai 1)'.
    - Dual Highlight Boxes:
      * Box 1: Lokasi Slot -> bold green mono text 'Rak B-03'
      * Box 2: PIN Buka Rak -> large bold tracking-widest text '5821'
    - Help note: Key icon 'Ketik 4-digit PIN di keypad locker atau tunjukkan ke petugas stan'.
    - 4-Step Progress Stepper:
      * Step 1 'Bayar' (✓)
      * Step 2 'Dapur' (✓)
      * Step 3 'Rak Cerdas' (Active glowing green checkmark ✓)
      * Step 4 'Selesai' (Gray 4)
    - Menu receipt summary and total payment.
    - Bottom Navigation Bar with Pesanan tab active.`,
  },
  {
    name: "Screen 6: Riwayat Transaksi Mahasiswa",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Riwayat Transaksi Mahasiswa'.
    Theme: Modern order history and receipt management.
    Content:
    - Header: Back button, Title 'Riwayat Transaksi', subtitle 'Semester Ganjil 2024/2025', count '4 Nota'.
    - Filter Tabs: 'Semua (4)', 'Selesai (3)', 'Dibatalkan (1)'.
    - Transaction cards:
      * Card 1: Stan 'Ayam Geprek & Nasi Goreng FILKOM', Order 'KTN-0230 • 11:50 WIB', Status 'Selesai' (gray pill), items 'Ayam Geprek Sambal Bawang (1)', Total 'Rp 14.000', buttons 'Lihat Nota >' and orange pill button '↺ Pesan Lagi'.
      * Card 2: Stan 'Baratie Drink & Coffee', Order 'KTN-0229 • 12:10 WIB', Status 'Selesai', items 'Es Kopi Susu Aren FILKOM (2)', Total 'Rp 20.000', button '↺ Pesan Lagi'.
      * Card 3: Stan 'Soto Lamongan Bu Darmi', Order 'KTN-0218 • Kemarin', Status 'Dibatalkan' (red badge), items 'Soto Ayam Lamongan Komplit (1)', Total 'Rp 16.000 (Refund SajiPay Berhasil)', button 'Lihat Nota >'.
    - Bottom Navigation Bar with Riwayat tab active (orange).`,
  },
  {
    name: "Screen 7: Profil Mahasiswa & Dompet SajiPay",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Profil Mahasiswa & SajiPay Wallet'.
    Theme: Clean student profile with digital wallet and diet preferences.
    Content:
    - Top Header: 'Profil Pengguna', subtitle 'Mahasiswa Aktif FILKOM UB'.
    - Student Identity Card: Avatar with initials 'AR', Name 'Alif Raditya Pratama', NIM '225150200111', Faculty 'Fakultas Ilmu Komputer (FILKOM)', Email 'alif.raditya@student.ub.ac.id'.
    - Digital Wallet Card 'SajiPay Mahasiswa':
      * Balance display: large bold font 'Rp 84.500'
      * Status: 'Aktif & Terverifikasi'
      * Quick Top Up buttons grid: '+Rp 20.000', '+Rp 50.000', '+Rp 100.000', '+Rp 150.000'
      * Payment methods: Virtual Account BCA, Mandiri, BRI, QRIS
    - Section 'Preferensi & Alergi Makanan': Interactive tag chips:
      * 'Kacang' (Selected alert tag)
      * 'Seafood / Udang'
      * 'Telur'
      * 'Gluten / Terigu'
      * 'Susu Sapi'
      * 'Pedas Ekstrem'
    - Red outline button: 'Keluar dari Akun'.
    - Bottom Navigation Bar with Profil tab active (orange).`,
  },
  {
    name: "Screen 8: Dashboard Penjual - Ringkasan Operasional",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Ringkasan Operasional Stan Penjual (Mitra Kantin)'.
    Theme: Professional seller merchant dashboard for smart canteen operations.
    Content:
    - Top Header: Store dropdown selector 'Ayam Geprek & Nasi Goreng FILKOM (Stan 01)', location 'Kantin Gedung F', status badge '● Buka Menerima Pesanan' (green).
    - Alert Banner: Warning icon, 'Ayam Geprek hampir habis - Tersisa 2 porsi dari 25 kuota harian', button 'Kelola Stok'.
    - 4 Metric Grid Cards:
      * Card 1: 'Total Masuk' -> 24 (+18% vs target)
      * Card 2: 'Sedang Masak' -> 3 antrean (amber, chef icon)
      * Card 3: 'Siap Diambil' -> 2 di rak (green, box icon)
      * Card 4: 'Selesai Hari Ini' -> 19 (98% tepat waktu)
    - Revenue Card (Orange gradient): 'Pendapatan Bersih Hari Ini' -> Rp 438.000 (+24.5% vs kemarin, QRIS Live • 24 Trx).
    - Chart widget 'Estimasi Jam Sibuk Kantin FILKOM': 08:00 (Sepi), 10:00 (Sedang), 12:00 (Puncak 🔥), 14:00 (Normal).
    - Primary CTA button: 'Buka Dapur KDS Masak (3 Antrean) >'.
    - Seller Bottom Navigation (5 tabs): Ringkasan (active), Dapur KDS (badge 3), Penyerahan, Menu, Stan.`,
  },
  {
    name: "Screen 9: Dapur KDS Penjual (Kitchen Display System)",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Dapur KDS Masak (Mitra Stan Penjual)'.
    Theme: High-contrast kitchen display system for food preparation.
    Content:
    - Header: Title 'Dapur KDS Masak', Stand badge 'Stan 01 - Ayam Geprek FILKOM', filter tabs 'Semua (3)', 'Sedang Masak (3)', 'Siap di Rak (2)'.
    - Order Preparation Cards:
      * Card 1: Order 'KTN-0231', customer 'Alif Raditya Pratama', timer '⏱ 04:30 berlalu', items list:
        - 1x Nasi Goreng Spesial FILKOM (Tag 'Level 1 Pedas', 'Porsi Standar', Note: 'Banyakin kerupuknya mas')
        - 1x Ayam Geprek Sambal Bawang (Tag 'Level 2 Pedas')
        Action Button: Big green button '✓ Tandai Matang & Masukkan ke Rak (Auto Slot)'.
      * Card 2: Order 'KTN-0232', customer 'Sarah Nabila', timer '⏱ 02:15 berlalu', items: 1x Mie Nyemek Pedas Gurih. Button '✓ Tandai Matang'.
    - Seller Bottom Navigation with Dapur KDS tab active.`,
  },
  {
    name: "Screen 10: Penyerahan Rak & Verifikasi PIN",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Penyerahan Rak & Verifikasi PIN Ambil'.
    Theme: Smart locker management and PIN verification interface.
    Content:
    - Header: Title 'Penyerahan Makanan', Stand 'Stan 01 Ayam Geprek', subtitle 'Verifikasi kode PIN pengambilan mahasiswa'.
    - PIN Verification Card: Input field for 'Ketik 4-Digit PIN atau Nomor Pesanan (misal: 5821 / KTN-0231)', numeric keypad / scan QR button, button 'Verifikasi & Serahkan Makanan'.
    - Locker Status Grid 'Slot Rak Cerdas Gedung F':
      * 'Rak A-01': Terisi (KTN-0230 - 15 mnt lalu)
      * 'Rak B-03': Terisi (KTN-0231 - Baru dimasukkan)
      * 'Rak B-01': Kosong (Siap digunakan)
      * 'Rak B-02': Kosong
      * 'Rak C-01': Kosong
    - Verification Success feedback modal preview: 'PIN Cocok! Pesanan KTN-0231 diserahkan kepada Alif Raditya'.
    - Seller Bottom Navigation with Penyerahan tab active.`,
  },
  {
    name: "Screen 11: Pengaturan Stan & Batas Antrean",
    prompt: `Mobile screen (420px viewport, iOS/Android) for 'Saji.in - Pengaturan Stan & Kapasitas Antrean'.
    Theme: Merchant store settings, queue limits, and schedule controls.
    Content:
    - Header: Store dropdown 'Ayam Geprek FILKOM', Title 'Status & Pengaturan Stand'.
    - Master Switch Card: '● Buka Menerima Pesanan' (active green card), description 'Stand aktif di aplikasi mahasiswa. Pesanan langsung diteruskan ke Dapur KDS.', button 'Tutup Sementara (Jeda Ramai)'.
    - Capacity & Queue Control Card:
      * Title: 'Batas Maksimal Antrean Aktif: 15 Order'
      * Description: 'Otomatis jeda order masuk saat antrean dapur mencapai batas maksimal untuk menjaga ketepatan waktu masak.'
      * Slider bar showing range 5 to 30 with value set at 15.
    - Cooking Estimate section: Option pills '5 - 10 mnt', '10 - 15 mnt' (Selected), '15 - 20 mnt'.
    - Operating Schedule card: 'Senin - Jumat: 07:30 - 16:30 WIB (Otomatis Buka)'.
    - Danger button: 'Keluar dari Akun Stand'.
    - Seller Bottom Navigation with Stan tab active.`,
  },
];

async function generateAll() {
  console.log("=== MEMULAI GENERASI SEMUA SCREEN PROTOTYPE STITCH ===");
  const project = stitch.project(PROJECT_ID);

  const results = [];

  for (let i = 0; i < screensToGenerate.length; i++) {
    const item = screensToGenerate[i];
    console.log(`\n[${i + 1}/${screensToGenerate.length}] Generating ${item.name}...`);
    try {
      const screen = await project.generate(item.prompt, "MOBILE");
      console.log(`✓ Berhasil! Screen ID: ${screen.id}`);
      
      let imageUrl = "";
      try {
        imageUrl = await screen.getImage();
        console.log(`  Screenshot: ${imageUrl}`);
      } catch (imgErr) {
        console.log(`  (Screenshot fetching skipped: ${imgErr.message})`);
      }

      results.push({
        name: item.name,
        screenId: screen.id,
        imageUrl,
      });

      // Beri jeda 3 detik antar request agar lancar
      await new Promise((r) => setTimeout(r, 3000));
    } catch (err) {
      console.error(`✗ Gagal generate ${item.name}:`, err.message);
    }
  }

  console.log("\n=== RINGKASAN GENERASI SCREEN STITCH ===");
  console.log(JSON.stringify(results, null, 2));
}

generateAll().catch(console.error);
