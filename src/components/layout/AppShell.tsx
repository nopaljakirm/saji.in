"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useOrderStore } from "@/stores/orderStore";
import { useCartStore } from "@/stores/cartStore";
import { useStandStore } from "@/stores/standStore";
import {
  Home,
  ShoppingCart,
  Clock,
  History,
  User,
  LayoutDashboard,
  ChefHat,
  PackageCheck,
  UtensilsCrossed,
  Store,
  Wallet,
  LogOut,
  MapPin,
  Box,
  Receipt,
  ShieldCheck,
} from "lucide-react";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { currentUser, buyerUser, sellerUser, adminUser, switchSellerStand, logout } = useAuthStore();
  const { getActiveOrdersForBuyer, orders } = useOrderStore();
  const { getTotalItems } = useCartStore();
  const { stands } = useStandStore();

  const isLoginRoute = pathname === "/login";
  const isSellerRoute = pathname.startsWith("/seller");
  const isAdminRoute = pathname.startsWith("/admin");

  const cartCount = isMounted ? getTotalItems() : 0;
  const activeBuyer = buyerUser || (currentUser?.role === "BUYER" ? currentUser : null);
  const activeOrders = isMounted && activeBuyer ? getActiveOrdersForBuyer(activeBuyer.id) : [];

  const activeSeller = sellerUser || (currentUser?.role === "SELLER" ? currentUser : null);
  const activeAdmin = adminUser || (currentUser?.role === "ADMIN" ? currentUser : null);
  const currentStandId = activeSeller?.standId || "stand-1";
  const currentStand = stands.find((s) => s.id === currentStandId) || stands[0];

  const pendingCookingCount = isMounted
    ? orders.filter((o) => o.standId === currentStandId && o.status === "COOKING").length
    : 0;
  const readyInRackCount = isMounted
    ? orders.filter((o) => o.standId === currentStandId && o.status === "READY_IN_RACK").length
    : 0;

  const occupiedLockersCount = isMounted
    ? orders.filter((o) => o.status === "READY_IN_RACK").length
    : 0;
  const activeGlobalOrdersCount = isMounted
    ? orders.filter((o) => o.status === "COOKING" || o.status === "READY_IN_RACK").length
    : 0;
  const openStandsCount = isMounted ? stands.filter((s) => s.isOpen).length : 0;

  const handleDashboardLogout = () => {
    logout();
    router.replace("/login");
  };

  // Halaman Login: Mobile dibingkai 430px, Desktop full canvas split layout
  if (isLoginRoute) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex justify-center">
        <div className="w-full max-w-[430px] md:max-w-none min-h-screen bg-[#F8F7F4] relative shadow-lg md:shadow-none flex flex-col border-x border-[#E8E5E0] md:border-x-0">
          {children}
        </div>
      </div>
    );
  }

  // Rute Dashboard Penjual (/seller/*) dan Admin (/admin/*): Mobile 430px + BottomNav, Desktop Left Sidebar
  if (isSellerRoute || isAdminRoute) {
    const navItems = isAdminRoute
      ? [
          {
            href: "/admin/ringkasan",
            label: "Ringkasan Kantin",
            icon: LayoutDashboard,
            badge: 0,
            badgeTone: "primary",
          },
          {
            href: "/admin/stan",
            label: "Kelola Stan",
            icon: Store,
            badge: isMounted ? stands.length : 0,
            badgeTone: "primary",
          },
          {
            href: "/admin/loker",
            label: "Smart Locker",
            icon: Box,
            badge: occupiedLockersCount,
            badgeTone: "success",
          },
          {
            href: "/admin/transaksi",
            label: "Semua Transaksi",
            icon: Receipt,
            badge: activeGlobalOrdersCount,
            badgeTone: "primary",
          },
        ]
      : [
          {
            href: "/seller/ringkasan",
            label: "Ringkasan",
            icon: LayoutDashboard,
            badge: 0,
            badgeTone: "primary",
          },
          {
            href: "/seller/dapur",
            label: "Dapur KDS",
            icon: ChefHat,
            badge: pendingCookingCount,
            badgeTone: "primary",
          },
          {
            href: "/seller/penyerahan",
            label: "Penyerahan Loker",
            icon: PackageCheck,
            badge: readyInRackCount,
            badgeTone: "success",
          },
          {
            href: "/seller/menu",
            label: "Menu & Stok",
            icon: UtensilsCrossed,
            badge: 0,
            badgeTone: "primary",
          },
          {
            href: "/seller/stand",
            label: "Pengaturan Stan",
            icon: Store,
            badge: 0,
            badgeTone: "primary",
          },
        ];

    const sidebarUser = isAdminRoute ? activeAdmin : activeSeller;

    return (
      <div className="min-h-screen bg-[#F8F7F4] flex justify-center md:block">
        <div className="w-full max-w-[430px] md:max-w-none min-h-screen bg-[#F8F7F4] relative shadow-lg md:shadow-none flex flex-col md:flex-row border-x border-[#E8E5E0] md:border-x-0">
          {/* Left Sidebar Khusus Desktop (>= md) */}
          <aside className="hidden md:flex md:flex-col md:w-64 lg:w-72 shrink-0 bg-surface border-r border-border sticky top-0 h-screen z-30">
            {/* Brand Header Sidebar */}
            <div className="p-5 border-b border-border flex items-center gap-3">
              <div
                className={`w-10 h-10 text-white rounded-card flex items-center justify-center shadow-sm shrink-0 ${
                  isAdminRoute ? "bg-foreground" : "bg-primary"
                }`}
              >
                {isAdminRoute ? <ShieldCheck size={20} /> : <UtensilsCrossed size={20} />}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-base text-foreground tracking-tight">Saji.in</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-pill ${
                      isAdminRoute
                        ? "bg-foreground text-white"
                        : "bg-primary-soft text-primary-deep"
                    }`}
                  >
                    {isAdminRoute ? "Admin" : "Mitra"}
                  </span>
                </div>
                <p className="text-[11px] text-foreground-secondary">
                  {isAdminRoute ? "Pengelola Kantin FILKOM" : "Dashboard Kantin FILKOM"}
                </p>
              </div>
            </div>

            {/* Kartu Status Sidebar (Admin Global Snapshot vs Seller Stand Switcher) */}
            {isMounted && isAdminRoute && (
              <div className="p-4 border-b border-border bg-background/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-foreground-secondary">
                    Status Ekosistem
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-pill bg-status-success-soft text-status-success">
                    Live Monitor
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="p-2 bg-surface rounded-card border border-border">
                    <span className="text-[10px] text-foreground-secondary block">Stan Buka</span>
                    <span className="text-xs font-extrabold text-foreground">
                      {openStandsCount}/{stands.length}
                    </span>
                  </div>
                  <div className="p-2 bg-surface rounded-card border border-border">
                    <span className="text-[10px] text-foreground-secondary block">Loker Terisi</span>
                    <span className="text-xs font-extrabold text-status-success">
                      {occupiedLockersCount}/12
                    </span>
                  </div>
                </div>
              </div>
            )}

            {isMounted && !isAdminRoute && currentStand && (
              <div className="p-4 border-b border-border bg-background/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-foreground-secondary">
                    Stan Aktif
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-pill ${
                      currentStand.isOpen
                        ? "bg-status-success-soft text-status-success"
                        : "bg-status-danger-soft text-status-danger"
                    }`}
                  >
                    {currentStand.isOpen ? "● Buka" : "● Tutup"}
                  </span>
                </div>

                <select
                  value={currentStand.id}
                  onChange={(e) => {
                    const chosen = stands.find((s) => s.id === e.target.value);
                    switchSellerStand(e.target.value, chosen?.name);
                  }}
                  className="w-full bg-surface text-foreground font-bold text-xs px-3 py-2 rounded-card border border-border focus:outline-none focus:border-primary cursor-pointer"
                >
                  {stands.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-foreground-secondary flex items-center gap-1 truncate">
                  <MapPin size={11} className="text-primary shrink-0" />
                  <span className="truncate">{currentStand.location}</span>
                </p>
              </div>
            )}

            {/* Menu Navigasi Sidebar */}
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-card text-xs transition ${
                      isActive
                        ? "bg-primary-soft text-primary-deep font-bold border border-primary/20 shadow-2xs"
                        : "text-foreground-secondary hover:bg-background hover:text-foreground font-medium"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className={isActive ? "text-primary" : ""} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge > 0 && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-pill text-white ${
                          item.badgeTone === "success" ? "bg-status-success" : "bg-primary"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Footer Akun */}
            <div className="p-4 border-t border-border bg-background/40 space-y-2.5">
              {isMounted && sidebarUser && (
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                      isAdminRoute
                        ? "bg-foreground text-white"
                        : "bg-primary-soft text-primary-deep"
                    }`}
                  >
                    {sidebarUser.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{sidebarUser.name}</p>
                    <p className="text-[10px] text-foreground-secondary truncate">
                      {sidebarUser.email}
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={handleDashboardLogout}
                className="w-full py-2 px-3 bg-status-danger-soft hover:bg-status-danger/20 text-status-danger text-xs font-bold rounded-pill border border-status-danger/25 transition flex items-center justify-center gap-1.5"
              >
                <LogOut size={14} />
                <span>Keluar Akun</span>
              </button>
            </div>
          </aside>

          {/* Konten Utama Dashboard */}
          <div className="flex-1 min-w-0 flex flex-col min-h-screen">{children}</div>
        </div>
      </div>
    );
  }

  // Rute Pembeli (Mahasiswa): Mobile tetap 430px + BottomNav, Desktop Top Navbar + Lebar Penuh
  const buyerNavLinks = [
    { href: "/", label: "Beranda", icon: Home, active: pathname === "/" },
    {
      href: "/orders",
      label: "Pesanan",
      icon: Clock,
      active: pathname.startsWith("/orders"),
      badge: activeOrders.length,
    },
    { href: "/history", label: "Riwayat", icon: History, active: pathname === "/history" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex justify-center md:block">
      <div className="w-full max-w-[430px] md:max-w-none min-h-screen bg-[#F8F7F4] relative shadow-lg md:shadow-none flex flex-col border-x border-[#E8E5E0] md:border-x-0">
        {/* Top Navbar Khusus Desktop (>= md) */}
        <header className="hidden md:block sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border shadow-2xs">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
            {/* Brand & Lokasi */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 bg-primary text-white rounded-card flex items-center justify-center shadow-xs">
                <UtensilsCrossed size={18} />
              </div>
              <div>
                <span className="font-black text-base text-foreground tracking-tight block leading-none">
                  Saji.in
                </span>
                <span className="text-[10px] font-semibold text-primary flex items-center gap-0.5 mt-0.5">
                  <MapPin size={10} /> Kantin Gedung F • FILKOM UB
                </span>
              </div>
            </Link>

            {/* Menu Utama Tengah */}
            <nav className="flex items-center gap-1.5">
              {buyerNavLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-pill text-xs font-semibold flex items-center gap-2 transition relative ${
                      link.active
                        ? "bg-primary-soft text-primary-deep font-bold"
                        : "text-foreground-secondary hover:text-foreground hover:bg-background"
                    }`}
                  >
                    <Icon size={16} className={link.active ? "text-primary" : ""} />
                    <span>{link.label}</span>
                    {link.badge && link.badge > 0 ? (
                      <span className="bg-status-warning text-white text-[10px] font-bold px-1.5 py-0.2 rounded-pill">
                        {link.badge}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            {/* Aksi Kanan: Saldo SajiPay, Keranjang, Profil */}
            <div className="flex items-center gap-2.5 shrink-0">
              {isMounted && activeBuyer && (
                <Link
                  href="/profile"
                  className="bg-primary-soft border border-primary/20 px-3 py-1.5 rounded-pill flex items-center gap-1.5 hover:bg-primary-soft/80 transition"
                  title="Saldo SajiPay Mahasiswa"
                >
                  <Wallet size={14} className="text-primary" />
                  <span className="text-xs font-bold text-primary-deep font-mono">
                    Rp {(activeBuyer.balance || 0).toLocaleString("id-ID")}
                  </span>
                </Link>
              )}

              <Link
                href="/cart"
                className={`px-3.5 py-2 rounded-pill text-xs font-bold flex items-center gap-1.5 border transition relative ${
                  pathname === "/cart"
                    ? "bg-primary text-white border-primary shadow-xs"
                    : "bg-background hover:bg-primary-soft/60 text-foreground border-border"
                }`}
              >
                <ShoppingCart size={15} />
                <span>Keranjang</span>
                {cartCount > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-pill font-extrabold ${
                      pathname === "/cart"
                        ? "bg-white text-primary"
                        : "bg-primary text-white"
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link
                href={activeBuyer ? "/profile" : "/login"}
                className={`px-3 py-1.5 rounded-pill text-xs font-semibold flex items-center gap-2 border transition ${
                  pathname === "/profile"
                    ? "bg-primary-soft border-primary/30 text-primary-deep font-bold"
                    : "bg-surface hover:bg-background border-border text-foreground"
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                  {isMounted && activeBuyer ? (
                    activeBuyer.name.substring(0, 1).toUpperCase()
                  ) : (
                    <User size={12} />
                  )}
                </div>
                <span className="max-w-[100px] truncate">
                  {isMounted && activeBuyer ? activeBuyer.name.split(" ")[0] : "Masuk"}
                </span>
              </Link>
            </div>
          </div>
        </header>

        {/* Konten Utama Pembeli */}
        <div className="flex-1 flex flex-col">{children}</div>
      </div>
    </div>
  );
}
