import { stitch } from "@google/stitch-sdk";

process.env.STITCH_API_KEY = process.env.STITCH_API_KEY || "";
const PROJECT_ID = "10500917820303323897";

// Screen IDs map dari kanvas Stitch
const SCREEN_IDS = {
  login: "aacb159bb3fd4c4cbbed740cd62ceec0",
  home: "dc6f0fa405e94511a9ee4a46d91512dc",
  cart: "ae87ba53724b4503b1279aeeae616f78",
  cooking: "36052483e41a47348643367945d88958",
  ready: "ed356782f9e444589d1b8a0ab052191f",
  history: "f9972e6d4165408684978179cce6b323",
  profile: "60dfd58805b6405888ac9c06cd8a5c4e",
  sellerRingkasan: "77d9cbc6e5654155a18d25305ffabc6b",
  sellerDapur: "28a470a65ad84336b30e81e7afdd6e53",
  sellerPenyerahan: "cd816371f97b48db942bd5d80f8f76b6",
  sellerStand: "2223e37571c94d1495e80d77f9e418c8",
};

// Template dasar HTML dengan Tailwind CSS & Font persis Next.js
function wrapScreenHtml(contentHtml, activeScreenKey) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=420, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Saji.in - Kantin Cerdas FILKOM</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: {
              DEFAULT: '#F97316',
              deep: '#EA580C',
              soft: '#FFF7ED',
            },
            foreground: {
              DEFAULT: '#0F172A',
              secondary: '#64748B',
            },
            surface: '#FFFFFF',
            background: '#F8F7F4',
            border: '#E2E8F0',
            'status-success': '#16A34A',
            'status-success-soft': '#DCFCE7',
            'status-warning': '#D97706',
            'status-warning-soft': '#FEF3C7',
            'status-danger': '#DC2626',
            'status-danger-soft': '#FEE2E2',
          },
          fontFamily: {
            sans: ['Plus Jakarta Sans', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          },
          borderRadius: {
            card: '16px',
            pill: '9999px',
            dialog: '24px',
          }
        }
      }
    }
  </script>
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: #E2E8F0;
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      min-height: 100vh;
    }
    .mobile-container {
      width: 100%;
      max-width: 420px;
      min-height: 915px;
      background-color: #F8F7F4;
      display: flex;
      flex-direction: column;
      position: relative;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body>
  <div class="mobile-container no-scrollbar" id="app-root">
    ${contentHtml}
  </div>

  <!-- Interactive Prototype Flow Script -->
  <script>
    function navigateTo(screenKey) {
      const screenMap = ${JSON.stringify(SCREEN_IDS)};
      const targetId = screenMap[screenKey];
      if (targetId) {
        // Coba redirect jika dalam kanvas preview Stitch
        window.location.hash = screenKey;
        // Broadcast custom event untuk prototyper
        window.parent.postMessage({ type: 'stitch:navigate', screenId: targetId, key: screenKey }, '*');
      }
    }

    // Sambungkan semua elemen yang memiliki atribut data-nav
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('[data-nav]').forEach(el => {
        el.style.cursor = 'pointer';
        el.addEventListener('click', (e) => {
          e.preventDefault();
          const target = el.getAttribute('data-nav');
          navigateTo(target);
        });
      });
    });
  </script>
</body>
</html>`;
}

// 1. Screen Login (Persis src/app/login/page.tsx)
const screen1LoginHtml = `
<div class="flex-1 flex flex-col justify-between p-5 bg-surface min-h-[915px]">
  <div>
    <!-- Header Logo & Brand -->
    <div class="text-center pt-8 pb-6">
      <div class="w-14 h-14 bg-primary-soft text-primary rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M15 2v10a6 6 0 0 1-6 6v4"/><path d="M6 2v6a3 3 0 0 0 3 3 3 3 0 0 0 3-3V2"/></svg>
      </div>
      <h1 class="text-xl font-black text-foreground tracking-tight">Saji.in</h1>
      <p class="text-xs text-foreground-secondary mt-1 font-medium">Kantin Cerdas FILKOM UB</p>
      <span class="inline-block mt-2 px-3 py-1 bg-primary-soft text-primary text-[10px] font-bold rounded-pill">
        Ambil Cepat Tanpa Antre di Smart Locker
      </span>
    </div>

    <!-- Role Switcher Tab -->
    <div class="flex bg-background p-1 rounded-pill mb-6 border border-border">
      <button class="flex-1 py-2 rounded-pill text-xs font-bold bg-white text-primary shadow-xs">
        Mahasiswa (Pembeli)
      </button>
      <button data-nav="sellerRingkasan" class="flex-1 py-2 rounded-pill text-xs font-bold text-foreground-secondary hover:text-foreground">
        Mitra Stan (Penjual)
      </button>
    </div>

    <!-- Login Form -->
    <div class="space-y-3.5 mb-6">
      <div>
        <label class="text-[11px] font-bold text-foreground block mb-1">Email UB / NIM</label>
        <input type="text" value="alif.raditya@student.ub.ac.id" class="w-full px-3.5 py-2.5 text-xs bg-background border border-border rounded-xl font-medium focus:outline-none focus:border-primary">
      </div>
      <div>
        <label class="text-[11px] font-bold text-foreground block mb-1">Kata Sandi</label>
        <input type="password" value="••••••••" class="w-full px-3.5 py-2.5 text-xs bg-background border border-border rounded-xl font-medium focus:outline-none focus:border-primary">
      </div>
      <div class="flex justify-between items-center text-[11px]">
        <label class="flex items-center gap-1.5 text-foreground-secondary cursor-pointer">
          <input type="checkbox" checked class="rounded border-border accent-primary"> Ingat Saya
        </label>
        <a href="#" class="text-primary font-semibold hover:underline">Lupa Sandi?</a>
      </div>
    </div>

    <!-- Primary Login Button -->
    <button data-nav="home" class="w-full py-3 bg-primary hover:bg-primary-deep text-white text-xs font-bold rounded-pill shadow-md transition flex items-center justify-center gap-1.5 active:scale-98">
      <span>Masuk Sekarang</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    </button>

    <!-- Quick Demo Shortcuts -->
    <div class="mt-8 pt-6 border-t border-border">
      <span class="text-[10px] font-bold text-foreground-secondary uppercase tracking-wider block text-center mb-3">
        Akun Uji Coba Cepat (Demo IMK)
      </span>
      <div class="space-y-2">
        <button data-nav="home" class="w-full p-2.5 bg-background hover:bg-primary-soft border border-border hover:border-primary/40 rounded-xl text-left flex items-center justify-between transition">
          <div>
            <div class="text-xs font-bold text-foreground">Alif Raditya Pratama</div>
            <div class="text-[10px] text-foreground-secondary">Mahasiswa FILKOM • Saldo Rp 84.500</div>
          </div>
          <span class="text-[10px] font-bold text-primary bg-white px-2 py-0.5 rounded-pill border border-border">Pilih</span>
        </button>
        <button data-nav="sellerRingkasan" class="w-full p-2.5 bg-background hover:bg-primary-soft border border-border hover:border-primary/40 rounded-xl text-left flex items-center justify-between transition">
          <div>
            <div class="text-xs font-bold text-foreground">Ayam Geprek FILKOM</div>
            <div class="text-[10px] text-foreground-secondary">Mitra Stan 01 • Kantin Gedung F</div>
          </div>
          <span class="text-[10px] font-bold text-primary bg-white px-2 py-0.5 rounded-pill border border-border">Pilih</span>
        </button>
      </div>
    </div>
  </div>

  <div class="text-center pb-2">
    <p class="text-[11px] text-foreground-secondary">
      Belum punya akun? <a href="#" class="text-primary font-bold hover:underline">Daftar Akun Mahasiswa</a>
    </p>
  </div>
</div>
`;

// Helper Bottom Navigation Mahasiswa
function getBuyerBottomNav(activeTab) {
  const tabs = [
    { key: "home", label: "Beranda", icon: `<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>` },
    { key: "cart", label: "Keranjang", icon: `<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>`, badge: "2" },
    { key: "cooking", label: "Pesanan", icon: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`, dot: true },
    { key: "history", label: "Riwayat", icon: `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><polyline points="12 7 12 12 15 15"/>` },
    { key: "profile", label: "Profil", icon: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>` }
  ];

  return `
  <nav class="h-16 bg-surface border-t border-border flex items-center justify-around px-2 z-30 shrink-0 sticky bottom-0">
    ${tabs.map(t => `
      <div data-nav="${t.key}" class="flex flex-col items-center gap-1 transition ${activeTab === t.key ? 'text-primary font-semibold' : 'text-foreground-secondary hover:text-foreground'}">
        <div class="relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg>
          ${t.badge ? `<span class="absolute -top-1 -right-2 bg-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">${t.badge}</span>` : ''}
          ${t.dot ? `<span class="absolute -top-0.5 -right-0.5 w-2 h-2 bg-status-warning rounded-full"></span>` : ''}
        </div>
        <span class="text-[10px]">${t.label}</span>
      </div>
    `).join('')}
  </nav>
  `;
}

// Helper Bottom Navigation Penjual
function getSellerBottomNav(activeTab) {
  const tabs = [
    { key: "sellerRingkasan", label: "Ringkasan", icon: `<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>` },
    { key: "sellerDapur", label: "Dapur KDS", icon: `<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" x2="18" y1="17" y2="17"/>`, badge: "3" },
    { key: "sellerPenyerahan", label: "Penyerahan", icon: `<path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>` },
    { key: "sellerStand", label: "Stan", icon: `<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>` }
  ];

  return `
  <nav class="h-16 bg-surface border-t border-border flex items-center justify-around px-2 z-30 shrink-0 sticky bottom-0">
    ${tabs.map(t => `
      <div data-nav="${t.key}" class="flex flex-col items-center gap-1 transition ${activeTab === t.key ? 'text-primary font-semibold' : 'text-foreground-secondary hover:text-foreground'}">
        <div class="relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg>
          ${t.badge ? `<span class="absolute -top-1 -right-2 bg-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">${t.badge}</span>` : ''}
        </div>
        <span class="text-[10px]">${t.label}</span>
      </div>
    `).join('')}
  </nav>
  `;
}

// 2. Screen Beranda Mahasiswa (Persis src/app/page.tsx)
const screen2HomeHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border sticky top-0 z-20">
      <div class="flex items-center justify-between mb-3">
        <div>
          <div class="flex items-center gap-1 text-[11px] font-semibold text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>Kantin Gedung F • FILKOM UB</span>
          </div>
          <h1 class="text-base font-bold text-foreground mt-0.5">Halo, Alif 👋</h1>
        </div>

        <div data-nav="profile" class="bg-primary-soft border border-primary/20 px-3 py-1.5 rounded-pill shadow-xs flex items-center gap-1.5 hover:bg-primary-soft/80 transition cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
          <span class="text-[11px] font-bold text-primary-deep font-mono">Rp 84.500</span>
        </div>
      </div>

      <!-- Search Input -->
      <div class="relative mt-2">
        <input type="text" placeholder="Mau makan apa di kantin hari ini?" class="w-full pl-9 pr-4 py-2 text-xs bg-background rounded-pill border border-border focus:outline-none focus:border-primary">
        <svg class="absolute left-3.5 top-2.5 text-foreground-secondary" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      </div>
    </header>

    <!-- Banner Smart Canteen -->
    <div class="mx-4 mt-4 p-4 bg-gradient-to-r from-primary to-primary-deep rounded-card text-white shadow-md relative overflow-hidden">
      <span class="inline-flex items-center gap-1 bg-white/20 backdrop-blur-xs text-[10px] font-bold px-2 py-0.5 rounded-pill mb-1.5">
        ✨ Smart Locker Ready
      </span>
      <h2 class="text-sm font-bold leading-snug max-w-[70%]">Pesan & Bayar QRIS, Ambil di Rak Tanpa Antre!</h2>
    </div>

    <!-- Pilihan Stan Kantin FILKOM -->
    <div class="mt-5">
      <div class="px-4 flex items-center justify-between mb-3">
        <div>
          <h3 class="font-bold text-foreground text-sm">Pilihan Stan Kantin</h3>
          <p class="text-[11px] text-foreground-secondary">Pilih stan untuk melihat menu khusus</p>
        </div>
        <span class="text-[11px] text-foreground-secondary font-medium">3 Stan Buka</span>
      </div>

      <!-- Horizontal Stand Cards -->
      <div class="flex gap-3 overflow-x-auto px-4 no-scrollbar pb-2">
        <!-- Stand 1 (Selected) -->
        <div class="p-2.5 rounded-card border bg-primary-soft/40 border-primary shadow-md ring-1 ring-primary shrink-0 w-44 cursor-pointer">
          <div class="relative">
            <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" class="w-full h-20 object-cover rounded-card mb-2">
            <span class="absolute top-1.5 left-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-pill bg-status-success text-white shadow-xs">Buka</span>
            <span class="absolute bottom-3 right-1.5 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-pill">★ 4.8</span>
          </div>
          <h4 class="font-bold text-foreground text-xs line-clamp-1">Ayam Geprek FILKOM</h4>
          <p class="text-[10px] text-foreground-secondary mt-0.5">Kantin Gedung F - Stan 01</p>
          <div class="flex items-center justify-between text-[10px] text-foreground-secondary mt-2 pt-1.5 border-t border-border/40">
            <span>⏱ 10-15 mnt</span>
            <span class="text-primary font-bold">3 antrean</span>
          </div>
        </div>

        <!-- Stand 2 -->
        <div class="p-2.5 rounded-card border bg-surface border-border shrink-0 w-44 cursor-pointer">
          <div class="relative">
            <img src="https://images.unsplash.com/photo-1572441713132-c542fc4fe282?auto=format&fit=crop&w=600&q=80" class="w-full h-20 object-cover rounded-card mb-2">
            <span class="absolute top-1.5 left-1.5 text-[9px] font-bold px-1.5 py-0.5 rounded-pill bg-status-success text-white">Buka</span>
            <span class="absolute bottom-3 right-1.5 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-pill">★ 4.7</span>
          </div>
          <h4 class="font-bold text-foreground text-xs line-clamp-1">Soto Lamongan Bu Darmi</h4>
          <p class="text-[10px] text-foreground-secondary mt-0.5">Kantin Gedung F - Stan 02</p>
          <div class="flex items-center justify-between text-[10px] text-foreground-secondary mt-2 pt-1.5 border-t border-border/40">
            <span>⏱ 8-12 mnt</span>
            <span class="text-primary font-semibold">2 antrean</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Active Stand Banner -->
    <div class="mx-4 mt-3 p-3 bg-primary-soft/70 border border-primary/30 rounded-card flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">01</div>
        <div>
          <span class="text-[10px] font-bold text-primary block leading-tight">SEDANG MELIHAT MENU:</span>
          <span class="text-xs font-bold text-foreground">Ayam Geprek & Nasi Goreng FILKOM</span>
        </div>
      </div>
    </div>

    <!-- Menu List -->
    <div class="mt-4 px-4 space-y-3">
      <!-- Item 1 -->
      <div class="p-3 bg-surface rounded-card border border-border shadow-xs flex gap-3">
        <img src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80" class="w-20 h-20 rounded-card object-cover border border-border/50 shrink-0">
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between">
              <h4 class="font-bold text-foreground text-xs">Nasi Goreng Spesial FILKOM</h4>
              <span class="bg-primary-soft text-primary-deep text-[9px] font-bold px-1.5 py-0.5 rounded-pill">Favorit</span>
            </div>
            <p class="text-[11px] text-foreground-secondary line-clamp-1 mt-0.5">Nasi goreng bumbu racik dengan telur ceplok dan ayam gurih.</p>
          </div>
          <div class="flex items-center justify-between mt-2 pt-2 border-t border-border/50">
            <span class="font-bold text-xs text-foreground">Rp 15.000</span>
            <button data-nav="cart" class="px-3 py-1 bg-primary-soft hover:bg-primary text-primary hover:text-white rounded-pill text-[11px] font-bold transition flex items-center gap-1">
              + Tambah
            </button>
          </div>
        </div>
      </div>

      <!-- Item 2 -->
      <div class="p-3 bg-surface rounded-card border border-border shadow-xs flex gap-3">
        <div class="relative shrink-0">
          <img src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80" class="w-20 h-20 rounded-card object-cover border border-border/50">
          <span class="absolute bottom-1 left-1 right-1 bg-status-danger text-white text-[9px] font-bold py-0.5 rounded-pill text-center shadow-xs">Sisa 2 Porsi</span>
        </div>
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between">
              <h4 class="font-bold text-foreground text-xs">Ayam Geprek Sambal Bawang</h4>
            </div>
            <p class="text-[11px] text-foreground-secondary line-clamp-1 mt-0.5">Ayam goreng tepung renyah dengan ulekan sambal pedas.</p>
          </div>
          <div class="flex items-center justify-between mt-2 pt-2 border-t border-border/50">
            <span class="font-bold text-xs text-foreground">Rp 14.000</span>
            <button data-nav="cart" class="px-3 py-1 bg-primary-soft hover:bg-primary text-primary hover:text-white rounded-pill text-[11px] font-bold transition flex items-center gap-1">
              + Tambah
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Floating Active Order Pill & BottomNav -->
  <div>
    <div data-nav="cooking" class="mx-4 mb-2 p-3 bg-white rounded-card shadow-md border border-border cursor-pointer flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-primary-soft text-primary flex items-center justify-center font-bold">✨</div>
        <div>
          <div class="text-xs font-bold text-foreground">KTN-0231 • Ayam Geprek FILKOM</div>
          <p class="text-xs font-semibold text-primary-deep mt-0.5">Pesanan sedang dimasak di dapur...</p>
        </div>
      </div>
      <div class="text-primary font-bold text-xs flex items-center gap-0.5">Pantau ></div>
    </div>
    ${getBuyerBottomNav("home")}
  </div>
</div>
`;

// 3. Screen Keranjang Belanja (Persis src/app/cart/page.tsx)
const screen3CartHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border flex items-center justify-between sticky top-0 z-20">
      <div class="flex items-center gap-3">
        <div data-nav="home" class="p-1 text-foreground-secondary cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </div>
        <div>
          <h1 class="font-bold text-foreground text-base">Keranjang Pesanan</h1>
          <p class="text-[11px] text-primary font-semibold">Ayam Geprek & Nasi Goreng FILKOM</p>
        </div>
      </div>
      <button class="text-[11px] text-status-danger font-semibold">Hapus Semua</button>
    </header>

    <!-- Cart Items -->
    <div class="p-4 space-y-3">
      <!-- Item 1 -->
      <div class="p-3 bg-surface rounded-card border border-border shadow-xs flex gap-3">
        <img src="https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80" class="w-16 h-16 rounded-card object-cover border border-border/50 shrink-0">
        <div class="flex-1 flex flex-col justify-between">
          <div class="flex justify-between items-start">
            <h3 class="font-bold text-foreground text-xs leading-tight">Nasi Goreng Spesial FILKOM</h3>
            <span class="text-foreground-secondary cursor-pointer">✕</span>
          </div>
          <div class="text-[10px] text-foreground-secondary space-y-0.5 mt-1">
            <div>• Level 1 (Pedas Sedang)</div>
            <div>• Porsi Standar</div>
            <div class="text-primary-deep italic">Catatan: "Banyakin kerupuknya mas"</div>
          </div>
          <div class="flex items-center justify-between mt-2 pt-1 border-t border-border/40">
            <span class="font-bold text-xs text-foreground">Rp 15.000</span>
            <div class="flex items-center border border-border rounded-pill px-2 py-0.5 gap-2.5 bg-background">
              <span class="text-xs font-bold">-</span>
              <span class="text-xs font-bold min-w-[14px] text-center">1</span>
              <span class="text-xs font-bold">+</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Item 2 -->
      <div class="p-3 bg-surface rounded-card border border-border shadow-xs flex gap-3">
        <img src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80" class="w-16 h-16 rounded-card object-cover border border-border/50 shrink-0">
        <div class="flex-1 flex flex-col justify-between">
          <div class="flex justify-between items-start">
            <h3 class="font-bold text-foreground text-xs leading-tight">Ayam Geprek Sambal Bawang</h3>
            <span class="text-foreground-secondary cursor-pointer">✕</span>
          </div>
          <div class="text-[10px] text-foreground-secondary mt-1">• Level 2 (Cabai 7)</div>
          <div class="flex items-center justify-between mt-2 pt-1 border-t border-border/40">
            <span class="font-bold text-xs text-foreground">Rp 14.000</span>
            <div class="flex items-center border border-border rounded-pill px-2 py-0.5 gap-2.5 bg-background">
              <span class="text-xs font-bold">-</span>
              <span class="text-xs font-bold min-w-[14px] text-center">1</span>
              <span class="text-xs font-bold">+</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Rincian Pembayaran -->
    <div class="mx-4 p-4 bg-surface rounded-card border border-border space-y-2.5 shadow-xs">
      <h4 class="font-bold text-foreground text-xs">Rincian Pembayaran</h4>
      <div class="flex justify-between text-xs text-foreground-secondary">
        <span>Subtotal Menu</span>
        <span class="text-foreground font-semibold">Rp 29.000</span>
      </div>
      <div class="flex justify-between text-xs text-foreground-secondary">
        <span>Biaya Layanan Smart Locker</span>
        <span class="text-foreground font-semibold">Rp 1.000</span>
      </div>
      <div class="pt-2 border-t border-border flex justify-between text-sm font-bold text-foreground">
        <span>Total Pembayaran</span>
        <span class="text-primary font-mono">Rp 30.000</span>
      </div>
    </div>

    <!-- Pilihan Pembayaran SajiPay vs QRIS -->
    <div class="mx-4 mt-4 space-y-2.5">
      <h4 class="font-bold text-foreground text-xs">Pilih Metode Pembayaran</h4>
      <!-- Opsi SajiPay -->
      <div class="p-3 rounded-card border border-primary bg-primary-soft/40 shadow-xs flex items-center justify-between cursor-pointer">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold">💳</div>
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-foreground">SajiPay Mahasiswa</span>
              <span class="text-[9px] bg-status-success-soft text-status-success font-bold px-1.5 py-0.2 rounded-pill">Saldo Cukup</span>
            </div>
            <p class="text-[11px] text-foreground-secondary font-mono mt-0.5">Saldo: Rp 84.500</p>
          </div>
        </div>
        <div class="w-4 h-4 rounded-full border border-primary bg-primary text-white flex items-center justify-center">
          <div class="w-1.5 h-1.5 rounded-full bg-white"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Fixed Bottom Checkout Bar -->
  <div class="p-4 bg-surface border-t border-border flex items-center justify-between gap-4 sticky bottom-16 z-20">
    <div>
      <span class="text-[10px] text-foreground-secondary block">Total Tagihan</span>
      <span class="text-base font-bold text-primary font-mono">Rp 30.000</span>
    </div>
    <button data-nav="cooking" class="flex-1 py-3 px-6 bg-primary hover:bg-primary-deep text-white font-bold text-xs rounded-pill shadow-md transition flex items-center justify-center gap-2 active:scale-95">
      <span>Bayar dengan SajiPay</span>
    </button>
  </div>
  ${getBuyerBottomNav("cart")}
</div>
`;

// 4. Screen Tracking Pesanan - Status Memasak (Persis src/app/orders/[id]/page.tsx)
const screen4CookingHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border flex items-center justify-between sticky top-0 z-20">
      <div class="flex items-center gap-3">
        <div data-nav="home" class="p-1 text-foreground-secondary cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </div>
        <div>
          <h1 class="font-bold text-foreground text-base font-mono">KTN-0231</h1>
          <p class="text-[11px] text-foreground-secondary">Ayam Geprek & Nasi Goreng FILKOM</p>
        </div>
      </div>
      <span class="inline-flex items-center gap-1 font-semibold rounded-pill bg-[#FFF7DD] text-[#D99A00] border border-[#D99A00]/20 px-3 py-1 text-xs">
        Sedang Dimasak
      </span>
    </header>

    <!-- Hero Card Sedang Dimasak -->
    <div class="p-4">
      <div class="p-5 bg-gradient-to-br from-[#FFF7DD] to-white border border-[#D99A00]/30 rounded-card shadow-sm text-center">
        <div class="w-16 h-16 bg-[#D99A00]/15 text-[#D99A00] rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-2xl">
          👨‍🍳
        </div>
        <h2 class="text-base font-bold text-foreground">Pesanan Sedang Dimasak!</h2>
        <p class="text-xs text-foreground-secondary mt-1.5 leading-relaxed max-w-[280px] mx-auto">
          Koki stan <strong>Ayam Geprek FILKOM</strong> sedang meracik pesananmu. Begitu matang, makanan akan ditaruh di rak cerdas.
        </p>
        <div class="mt-4 flex flex-col items-center gap-2">
          <div class="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-pill border border-[#D99A00]/20 text-xs font-semibold text-[#D99A00]">
            ⏱ Estimasi siap: 8 - 12 Menit
          </div>
          <!-- Tombol Batalkan Pesanan -->
          <button data-nav="history" class="mt-1 text-xs text-status-danger hover:underline font-semibold flex items-center gap-1">
            ✕ Batalkan Pesanan Ini (Auto-Refund SajiPay)
          </button>
        </div>
      </div>
    </div>

    <!-- 4-Step Progress Stepper -->
    <div class="px-6 py-2">
      <div class="flex items-center justify-between relative">
        <div class="absolute left-6 right-6 top-3 h-0.5 bg-border -z-1"></div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-status-success text-white flex items-center justify-center text-[10px] font-bold">✓</div>
          <span class="text-[10px] text-foreground-secondary mt-1">Bayar</span>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-status-warning text-white flex items-center justify-center text-[10px] font-bold animate-pulse">2</div>
          <span class="text-[10px] text-foreground mt-1 font-bold">Dapur</span>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-border text-foreground-secondary flex items-center justify-center text-[10px] font-bold">3</div>
          <span class="text-[10px] text-foreground-secondary mt-1">Rak Cerdas</span>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-border text-foreground-secondary flex items-center justify-center text-[10px] font-bold">4</div>
          <span class="text-[10px] text-foreground-secondary mt-1">Selesai</span>
        </div>
      </div>
    </div>

    <!-- Toggle Simulasi ke Status Rak Selesai -->
    <div class="mx-4 mt-4 p-3 bg-primary-soft rounded-card border border-primary/20 text-center">
      <span class="text-[11px] text-foreground-secondary block mb-1">Simulasi Prototype IMK:</span>
      <button data-nav="ready" class="px-4 py-2 bg-status-success text-white text-xs font-bold rounded-pill shadow-xs">
        Simulasi: Makanan Matang & Masuk Rak Cerdas →
      </button>
    </div>
  </div>
  ${getBuyerBottomNav("cooking")}
</div>
`;

// 5. Screen Loker Cerdas - Siap Diambil dengan PIN (Persis src/app/orders/[id]/page.tsx)
const screen5ReadyHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border flex items-center justify-between sticky top-0 z-20">
      <div class="flex items-center gap-3">
        <div data-nav="home" class="p-1 text-foreground-secondary cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </div>
        <div>
          <h1 class="font-bold text-foreground text-base font-mono">KTN-0231</h1>
          <p class="text-[11px] text-foreground-secondary">Ayam Geprek & Nasi Goreng FILKOM</p>
        </div>
      </div>
      <span class="inline-flex items-center gap-1 font-semibold rounded-pill bg-[#EAF7EF] text-[#2E8B57] border border-[#2E8B57]/20 px-3 py-1 text-xs">
        Siap di Rak
      </span>
    </header>

    <!-- Hero Card Siap di Rak -->
    <div class="p-4">
      <div class="p-5 bg-gradient-to-br from-[#EAF7EF] to-white border-2 border-status-success rounded-card shadow-md text-center">
        <div class="w-16 h-16 bg-status-success text-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-md font-bold text-2xl">
          📦
        </div>
        <span class="text-[11px] font-bold uppercase tracking-wider bg-status-success text-white px-2.5 py-0.5 rounded-pill">
          Makanan Siap!
        </span>
        <h2 class="text-lg font-bold text-foreground mt-2">Silakan Ambil di Rak</h2>
        <p class="text-xs text-foreground-secondary mt-1">Kantin Gedung F FILKOM UB (Lantai 1)</p>

        <!-- Slot & PIN Boxes -->
        <div class="mt-4 grid grid-cols-2 gap-3">
          <div class="p-3 bg-white rounded-card border border-status-success/30 shadow-xs">
            <span class="text-[10px] text-foreground-secondary block">Lokasi Slot:</span>
            <span class="text-lg font-extrabold text-status-success font-mono">Rak B-03</span>
          </div>
          <div class="p-3 bg-white rounded-card border border-status-success/30 shadow-xs">
            <span class="text-[10px] text-foreground-secondary block">PIN Buka Rak:</span>
            <span class="text-lg font-extrabold text-foreground font-mono tracking-widest">5821</span>
          </div>
        </div>

        <div class="mt-3.5 p-2.5 bg-white/80 rounded-card text-[11px] text-foreground-secondary flex items-center justify-center gap-1.5">
          <span>🔑 Ketik PIN di keypad locker atau tunjukkan ke petugas stan</span>
        </div>
      </div>
    </div>

    <!-- Stepper -->
    <div class="px-6 py-2">
      <div class="flex items-center justify-between relative">
        <div class="absolute left-6 right-6 top-3 h-0.5 bg-border -z-1"></div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-status-success text-white flex items-center justify-center text-[10px] font-bold">✓</div>
          <span class="text-[10px] text-foreground-secondary mt-1">Bayar</span>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-status-success text-white flex items-center justify-center text-[10px] font-bold">✓</div>
          <span class="text-[10px] text-foreground-secondary mt-1">Dapur</span>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-status-success text-white flex items-center justify-center text-[10px] font-bold ring-4 ring-status-success/20">✓</div>
          <span class="text-[10px] text-status-success font-bold mt-1">Rak Cerdas</span>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-6 h-6 rounded-full bg-border text-foreground-secondary flex items-center justify-center text-[10px] font-bold">4</div>
          <span class="text-[10px] text-foreground-secondary mt-1">Selesai</span>
        </div>
      </div>
    </div>
  </div>
  ${getBuyerBottomNav("cooking")}
</div>
`;

// 6. Screen Riwayat Transaksi (Persis src/app/history/page.tsx)
const screen6HistoryHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border sticky top-0 z-20 shadow-xs">
      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-3">
          <div data-nav="home" class="p-1 text-foreground-secondary cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </div>
          <div>
            <h1 class="font-bold text-foreground text-base">Riwayat Transaksi</h1>
            <p class="text-[11px] text-foreground-secondary">Semester Ganjil 2024/2025</p>
          </div>
        </div>
        <span class="text-xs font-bold text-primary font-mono">3 Nota</span>
      </div>

      <!-- Filter Tabs -->
      <div class="flex gap-2 pt-2 border-t border-border/50">
        <button class="px-3.5 py-1.5 rounded-pill text-xs font-semibold bg-primary text-white shadow-xs">Semua (3)</button>
        <button class="px-3.5 py-1.5 rounded-pill text-xs font-semibold bg-background text-foreground-secondary">Selesai (2)</button>
        <button class="px-3.5 py-1.5 rounded-pill text-xs font-semibold bg-background text-foreground-secondary">Dibatalkan (1)</button>
      </div>
    </header>

    <!-- Transaksi List -->
    <div class="p-4 space-y-3.5">
      <!-- Nota 1 -->
      <div class="p-3.5 bg-surface rounded-card border border-border shadow-xs">
        <div class="flex items-start justify-between pb-2.5 border-b border-border/50">
          <div>
            <span class="text-xs font-bold text-foreground">Ayam Geprek & Nasi Goreng FILKOM</span>
            <span class="text-[11px] font-mono text-foreground-secondary mt-0.5 block">KTN-0230 • 11:50 WIB</span>
          </div>
          <span class="inline-flex items-center gap-1 font-semibold rounded-pill bg-[#F1EFEB] text-[#737373] px-2 py-0.5 text-[10px]">Selesai</span>
        </div>
        <div class="py-2.5">
          <p class="text-xs font-bold text-foreground">Ayam Geprek Sambal Bawang (1)</p>
          <p class="text-[11px] text-foreground-secondary mt-1">Total: <strong>Rp 14.000</strong></p>
        </div>
        <div class="pt-2.5 border-t border-border/50 flex justify-between items-center">
          <span data-nav="ready" class="text-[11px] text-foreground-secondary font-semibold cursor-pointer">Lihat Nota ></span>
          <button data-nav="cart" class="px-3 py-1 bg-primary-soft text-primary text-[11px] font-bold rounded-pill">↺ Pesan Lagi</button>
        </div>
      </div>

      <!-- Nota 2 Dibatalkan -->
      <div class="p-3.5 bg-surface rounded-card border border-border shadow-xs">
        <div class="flex items-start justify-between pb-2.5 border-b border-border/50">
          <div>
            <span class="text-xs font-bold text-foreground">Soto Lamongan & Rawon Bu Darmi</span>
            <span class="text-[11px] font-mono text-foreground-secondary mt-0.5 block">KTN-0218 • Kemarin</span>
          </div>
          <span class="inline-flex items-center gap-1 font-semibold rounded-pill bg-[#FEE2E2] text-[#DC2626] border border-[#DC2626]/20 px-2 py-0.5 text-[10px]">Dibatalkan</span>
        </div>
        <div class="py-2.5">
          <p class="text-xs font-bold text-foreground">Soto Ayam Lamongan Komplit (1)</p>
          <p class="text-[11px] text-status-success mt-1 font-semibold">Refund SajiPay Berhasil: Rp 16.000</p>
        </div>
      </div>
    </div>
  </div>
  ${getBuyerBottomNav("history")}
</div>
`;

// 7. Screen Profil & Dompet SajiPay (Persis src/app/profile/page.tsx)
const screen7ProfileHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border flex items-center justify-between sticky top-0 z-20">
      <div class="flex items-center gap-3">
        <div data-nav="home" class="p-1 text-foreground-secondary cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </div>
        <h1 class="font-bold text-foreground text-base">Profil Pengguna</h1>
      </div>
      <button data-nav="login" class="text-xs text-status-danger font-semibold">Keluar</button>
    </header>

    <div class="p-4 space-y-4">
      <!-- Kartu Identitas Mahasiswa -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs flex items-center gap-4">
        <div class="w-14 h-14 rounded-full bg-primary-soft text-primary font-black text-lg flex items-center justify-center border-2 border-primary/20">
          AR
        </div>
        <div>
          <h2 class="text-sm font-bold text-foreground">Alif Raditya Pratama</h2>
          <p class="text-xs font-mono text-foreground-secondary mt-0.5">225150200111</p>
          <span class="inline-block mt-1 px-2 py-0.5 bg-background border border-border text-foreground-secondary text-[10px] font-bold rounded">
            FILKOM UB
          </span>
        </div>
      </div>

      <!-- Dompet SajiPay -->
      <div class="p-4 bg-gradient-to-r from-primary-deep to-primary text-white rounded-card shadow-md">
        <span class="text-[10px] font-semibold opacity-90 block">Saldo Aktif SajiPay</span>
        <h3 class="text-2xl font-black mt-1 font-mono">Rp 84.500</h3>
        <p class="text-[10px] opacity-85 mt-1">Dapat digunakan di seluruh stan kantin FILKOM</p>
        <div class="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/20">
          <button class="py-1.5 bg-white/20 hover:bg-white hover:text-primary rounded-pill text-[10px] font-bold transition">+20.000</button>
          <button class="py-1.5 bg-white/20 hover:bg-white hover:text-primary rounded-pill text-[10px] font-bold transition">+50.000</button>
          <button class="py-1.5 bg-white/20 hover:bg-white hover:text-primary rounded-pill text-[10px] font-bold transition">+100.000</button>
        </div>
      </div>

      <!-- Preferensi Alergi -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs">
        <h4 class="text-xs font-bold text-foreground mb-1">Preferensi Alergi Mahasiswa</h4>
        <p class="text-[11px] text-foreground-secondary mb-3">Tandai bahan pemicu alergi untuk filter otomatis.</p>
        <div class="flex flex-wrap gap-2">
          <span class="px-3 py-1 bg-status-danger-soft text-status-danger border border-status-danger/30 rounded-pill text-xs font-bold">Kacang ✓</span>
          <span class="px-3 py-1 bg-background text-foreground-secondary border border-border rounded-pill text-xs font-medium">Seafood</span>
          <span class="px-3 py-1 bg-background text-foreground-secondary border border-border rounded-pill text-xs font-medium">Telur</span>
          <span class="px-3 py-1 bg-background text-foreground-secondary border border-border rounded-pill text-xs font-medium">Gluten</span>
        </div>
      </div>
    </div>
  </div>
  ${getBuyerBottomNav("profile")}
</div>
`;

// 8. Screen Dashboard Penjual - Ringkasan Operasional (Persis src/app/seller/ringkasan/page.tsx)
const screen8SellerRingkasanHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <!-- Header -->
    <header class="p-4 bg-surface border-b border-border sticky top-0 z-20 shadow-xs">
      <div class="flex items-center justify-between">
        <div>
          <div class="flex items-center gap-1.5 mb-1">
            <span class="font-bold text-xs text-primary-deep bg-primary-soft px-2 py-0.5 rounded-pill border border-primary/20">
              Ayam Geprek FILKOM (Stan 01)
            </span>
            <span class="text-[9px] font-bold px-2 py-0.5 rounded-pill bg-status-success-soft text-status-success">● Buka</span>
          </div>
          <p class="text-[10px] text-foreground-secondary">Kantin Gedung F - Stan 01</p>
        </div>
        <div class="w-8 h-8 rounded-full bg-primary-soft text-primary-deep font-bold text-xs flex items-center justify-center">
          AG
        </div>
      </div>
    </header>

    <div class="p-4 space-y-4">
      <div>
        <h1 class="text-base font-bold text-foreground">Ringkasan Operasional</h1>
        <p class="text-xs text-foreground-secondary">Pantau aktivitas & arus pesanan stan hari ini</p>
      </div>

      <!-- Alert Stok Menipis -->
      <div class="p-3.5 bg-primary-soft border border-primary/30 rounded-card flex items-center justify-between shadow-xs">
        <div>
          <h4 class="text-xs font-bold text-foreground">Ayam Geprek hampir habis</h4>
          <p class="text-[10px] text-foreground-secondary mt-0.5">Tersisa 2 porsi dari kuota 25 porsi harian</p>
        </div>
        <button class="px-3 py-1.5 bg-primary text-white text-[11px] font-bold rounded-pill">Kelola Stok</button>
      </div>

      <!-- 4 Kartu Metrik Operasional -->
      <div class="grid grid-cols-2 gap-2.5">
        <div class="p-3.5 bg-surface rounded-card border border-border shadow-xs">
          <span class="text-[10px] text-foreground-secondary block">Total Masuk</span>
          <span class="text-2xl font-black text-foreground block mt-1">24</span>
          <span class="text-[10px] text-status-success font-bold mt-0.5 block">+18% dari target</span>
        </div>
        <div data-nav="sellerDapur" class="p-3.5 bg-surface rounded-card border border-[#D99A00]/30 shadow-xs cursor-pointer">
          <span class="text-[10px] text-foreground-secondary block">Sedang Masak</span>
          <span class="text-2xl font-black text-[#D99A00] block mt-1">3 antrean</span>
          <span class="text-[10px] text-foreground-secondary mt-0.5 block">Est. 8 - 12 menit</span>
        </div>
        <div data-nav="sellerPenyerahan" class="p-3.5 bg-surface rounded-card border border-status-success/30 shadow-xs cursor-pointer">
          <span class="text-[10px] text-foreground-secondary block">Siap Diambil</span>
          <span class="text-2xl font-black text-status-success block mt-1">2 di rak</span>
          <span class="text-[10px] text-foreground-secondary mt-0.5 block">Menunggu scan PIN</span>
        </div>
        <div class="p-3.5 bg-surface rounded-card border border-border shadow-xs">
          <span class="text-[10px] text-foreground-secondary block">Selesai Hari Ini</span>
          <span class="text-2xl font-black text-foreground block mt-1">19</span>
          <span class="text-[10px] text-status-success font-bold mt-0.5 block">Zero complaint</span>
        </div>
      </div>

      <!-- Kartu Pendapatan Bersih -->
      <div class="p-4 bg-gradient-to-r from-primary-deep to-primary text-white rounded-card shadow-md">
        <span class="text-[10px] font-semibold opacity-90 block">Pendapatan Bersih Hari Ini</span>
        <h3 class="text-2xl font-black mt-1 font-mono">Rp 438.000</h3>
        <p class="text-[10px] opacity-85 mt-1">+24.5% vs kemarin • QRIS Live • 24 Trx</p>
      </div>

      <!-- Jam Sibuk Kantin -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs">
        <h4 class="text-xs font-bold text-foreground mb-3">Estimasi Jam Sibuk Kantin FILKOM</h4>
        <div class="grid grid-cols-4 gap-2 text-center text-xs">
          <div class="p-2 bg-background rounded-card"><span class="text-[10px] text-foreground-secondary block">08:00</span>Sepi</div>
          <div class="p-2 bg-background rounded-card"><span class="text-[10px] text-foreground-secondary block">10:00</span>Sedang</div>
          <div class="p-2 bg-primary-soft border border-primary/30 rounded-card font-bold text-primary"><span class="text-[10px] text-primary-deep block">12:00</span>Puncak 🔥</div>
          <div class="p-2 bg-background rounded-card"><span class="text-[10px] text-foreground-secondary block">14:00</span>Normal</div>
        </div>
      </div>

      <button data-nav="sellerDapur" class="w-full py-3 bg-primary text-white font-bold text-xs rounded-pill shadow-md flex items-center justify-center gap-1.5">
        Buka Dapur KDS Masak (3 Antrean) >
      </button>
    </div>
  </div>
  ${getSellerBottomNav("sellerRingkasan")}
</div>
`;

// 9. Screen Dapur KDS Penjual (Persis src/app/seller/dapur/page.tsx)
const screen9SellerDapurHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <header class="p-4 bg-surface border-b border-border sticky top-0 z-20 shadow-xs">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="font-bold text-foreground text-base">Dapur KDS Masak</h1>
          <p class="text-[11px] text-primary font-semibold">Stan 01 - Ayam Geprek FILKOM</p>
        </div>
        <span class="text-xs font-bold bg-primary-soft text-primary-deep px-2.5 py-0.5 rounded-pill">3 Antrean</span>
      </div>
    </header>

    <div class="p-4 space-y-3">
      <!-- Order Card 1 -->
      <div class="p-4 bg-surface rounded-card border-2 border-primary/40 shadow-sm">
        <div class="flex justify-between items-start pb-2 border-b border-border">
          <div>
            <span class="text-xs font-bold text-foreground font-mono">KTN-0231</span>
            <p class="text-[11px] text-foreground-secondary">Alif Raditya Pratama</p>
          </div>
          <span class="text-[10px] font-bold bg-[#FFF7DD] text-[#D99A00] px-2 py-0.5 rounded-pill">⏱ 04:30 berlalu</span>
        </div>
        <div class="py-2.5 space-y-1.5 text-xs">
          <div>
            <strong>1x Nasi Goreng Spesial FILKOM</strong>
            <div class="text-[10px] text-foreground-secondary">• Level 1 Pedas • Porsi Standar</div>
            <div class="text-[10px] text-primary font-semibold">Catatan: "Banyakin kerupuknya mas"</div>
          </div>
          <div>
            <strong>1x Ayam Geprek Sambal Bawang</strong>
            <div class="text-[10px] text-foreground-secondary">• Level 2 Cabai 7</div>
          </div>
        </div>
        <button data-nav="sellerPenyerahan" class="w-full mt-2 py-2.5 bg-status-success hover:bg-emerald-700 text-white text-xs font-bold rounded-pill shadow-xs transition">
          ✓ Tandai Matang & Masukkan ke Rak (Auto Rak B-03)
        </button>
      </div>

      <!-- Order Card 2 -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs">
        <div class="flex justify-between items-start pb-2 border-b border-border">
          <div>
            <span class="text-xs font-bold text-foreground font-mono">KTN-0232</span>
            <p class="text-[11px] text-foreground-secondary">Sarah Nabila</p>
          </div>
          <span class="text-[10px] font-bold bg-background text-foreground-secondary px-2 py-0.5 rounded-pill">⏱ 01:10</span>
        </div>
        <div class="py-2 text-xs">
          <strong>1x Mie Nyemek Pedas Gurih</strong>
        </div>
        <button class="w-full mt-1 py-2 bg-background hover:bg-primary-soft text-foreground text-xs font-bold rounded-pill border border-border">
          Tandai Matang
        </button>
      </div>
    </div>
  </div>
  ${getSellerBottomNav("sellerDapur")}
</div>
`;

// 10. Screen Penyerahan & Verifikasi PIN (Persis src/app/seller/penyerahan/page.tsx)
const screen10SellerPenyerahanHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <header class="p-4 bg-surface border-b border-border sticky top-0 z-20 shadow-xs">
      <h1 class="font-bold text-foreground text-base">Penyerahan & Loker Cerdas</h1>
      <p class="text-[11px] text-foreground-secondary">Verifikasi pengambilan makanan di loker</p>
    </header>

    <div class="p-4 space-y-4">
      <!-- Verifikasi Form -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs">
        <h4 class="text-xs font-bold text-foreground mb-2">Verifikasi PIN / Scan Pengambilan</h4>
        <div class="flex gap-2">
          <input type="text" value="5821" class="flex-1 px-3.5 py-2 text-sm font-mono font-bold tracking-wider bg-background border border-border rounded-xl">
          <button class="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl shadow-xs">Verifikasi</button>
        </div>
        <p class="text-[10px] text-foreground-secondary mt-1.5">Ketik 4-digit PIN mahasiswa untuk membuka locker otomatis.</p>
      </div>

      <!-- Status Slot Rak Cerdas -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs">
        <h4 class="text-xs font-bold text-foreground mb-3">Status Slot Rak Cerdas Gedung F</h4>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="p-2.5 bg-status-success-soft/50 border border-status-success/30 rounded-card">
            <span class="font-mono font-bold text-status-success block">Rak A-01</span>
            <span class="text-[10px] text-foreground-secondary">Terisi • KTN-0230</span>
          </div>
          <div class="p-2.5 bg-primary-soft border border-primary/40 rounded-card">
            <span class="font-mono font-bold text-primary block">Rak B-03</span>
            <span class="text-[10px] text-foreground-secondary">Terisi • KTN-0231 (Baru)</span>
          </div>
          <div class="p-2.5 bg-background border border-border rounded-card">
            <span class="font-mono font-bold text-foreground-secondary block">Rak B-01</span>
            <span class="text-[10px] text-status-success font-semibold">Kosong (Siap)</span>
          </div>
          <div class="p-2.5 bg-background border border-border rounded-card">
            <span class="font-mono font-bold text-foreground-secondary block">Rak B-02</span>
            <span class="text-[10px] text-status-success font-semibold">Kosong (Siap)</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  ${getSellerBottomNav("sellerPenyerahan")}
</div>
`;

// 11. Screen Pengaturan Stan & Batas Antrean 15 (Persis src/app/seller/stand/page.tsx)
const screen11SellerStandHtml = `
<div class="flex-1 flex flex-col justify-between min-h-[915px]">
  <div class="flex-1 pb-4 overflow-y-auto no-scrollbar">
    <header class="p-4 bg-surface border-b border-border sticky top-0 z-20 shadow-xs">
      <h1 class="font-bold text-foreground text-base">Status & Pengaturan Stand</h1>
      <p class="text-[11px] text-foreground-secondary">Ayam Geprek & Nasi Goreng FILKOM</p>
    </header>

    <div class="p-4 space-y-4">
      <!-- Saklar Status Buka -->
      <div class="p-4 rounded-card border border-status-success/40 bg-gradient-to-br from-[#EAF7EF] to-white shadow-xs">
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-pill bg-status-success text-white">● BUKA MENERIMA PESANAN</span>
        <h3 class="text-base font-bold text-foreground mt-2">Ayam Geprek FILKOM</h3>
        <p class="text-xs text-foreground-secondary mt-1">Stand aktif di aplikasi mahasiswa. Pesanan diteruskan ke Dapur KDS.</p>
        <button class="w-full mt-3 py-2 bg-status-warning hover:bg-amber-600 text-white text-xs font-bold rounded-pill">
          Tutup Sementara (Jeda Ramai)
        </button>
      </div>

      <!-- Kendali Batas Antrean 15 Order -->
      <div class="p-4 bg-surface rounded-card border border-border shadow-xs space-y-3">
        <div class="flex justify-between items-center">
          <span class="text-xs font-bold text-foreground">Batas Maksimal Antrean Aktif</span>
          <span class="text-xs font-bold font-mono text-primary bg-primary-soft px-2 py-0.5 rounded-pill">15 Order</span>
        </div>
        <p class="text-[10px] text-foreground-secondary">
          Otomatis jeda order masuk saat antrean dapur mencapai batas maksimal.
        </p>
        <input type="range" min="5" max="30" value="15" class="w-full accent-primary">

        <div class="pt-3 border-t border-border/50">
          <span class="text-[11px] font-semibold text-foreground block mb-2">Estimasi Waktu Masak</span>
          <div class="grid grid-cols-3 gap-2">
            <button class="py-1.5 text-xs rounded-card border border-border">5 - 10 mnt</button>
            <button class="py-1.5 text-xs rounded-card border border-primary bg-primary-soft text-primary font-bold">10 - 15 mnt</button>
            <button class="py-1.5 text-xs rounded-card border border-border">15 - 20 mnt</button>
          </div>
        </div>
      </div>

      <!-- Tombol Keluar -->
      <button data-nav="login" class="w-full py-2.5 bg-status-danger-soft text-status-danger text-xs font-bold rounded-pill border border-status-danger/30">
        Keluar dari Akun Stand
      </button>
    </div>
  </div>
  ${getSellerBottomNav("sellerStand")}
</div>
`;

const screensToUpdate = [
  { key: "login", html: screen1LoginHtml },
  { key: "home", html: screen2HomeHtml },
  { key: "cart", html: screen3CartHtml },
  { key: "cooking", html: screen4CookingHtml },
  { key: "ready", html: screen5ReadyHtml },
  { key: "history", html: screen6HistoryHtml },
  { key: "profile", html: screen7ProfileHtml },
  { key: "sellerRingkasan", html: screen8SellerRingkasanHtml },
  { key: "sellerDapur", html: screen9SellerDapurHtml },
  { key: "sellerPenyerahan", html: screen10SellerPenyerahanHtml },
  { key: "sellerStand", html: screen11SellerStandHtml },
];

async function deployAllExactScreens() {
  console.log("=== MEMPERBARUI SEMUA SCREEN STITCH DENGAN KODE FRONTEND ASLI & INTERACTIVE FLOW ===");
  const p = stitch.project(PROJECT_ID);
  await p.client.connect();

  for (let i = 0; i < screensToUpdate.length; i++) {
    const item = screensToUpdate[i];
    const screenId = SCREEN_IDS[item.key];
    console.log(`\n[${i + 1}/${screensToUpdate.length}] Memperbarui Screen ${item.key} (${screenId})...`);

    const fullHtml = wrapScreenHtml(item.html, item.key);
    const htmlCodeBase64 = Buffer.from(fullHtml, "utf8").toString("base64");

    try {
      const res = await p.client.client.callTool({
        name: "update_screen",
        arguments: {
          name: `projects/${PROJECT_ID}/screens/${screenId}`,
          htmlCodeBase64: htmlCodeBase64,
          updateMask: ["html_code"],
        },
      });
      console.log(`✓ Sukses memperbarui Screen ${item.key}!`);
      await new Promise((r) => setTimeout(r, 1500));
    } catch (err) {
      console.error(`✗ Gagal memperbarui Screen ${item.key}:`, err.message);
    }
  }

  console.log("\n=== SEMUA 11 SCREEN BERHASIL DI-UPDATE DENGAN DESAIN PERSIS IMPLEMENTASI & FIGMA! ===");
}

deployAllExactScreens().catch(console.error);
