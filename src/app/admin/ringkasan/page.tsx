"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useOrderStore } from "@/stores/orderStore";
import { useStandStore } from "@/stores/standStore";
import BottomNav from "@/components/layout/BottomNav";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  ShieldCheck,
  Store,
  Box,
  ChefHat,
  TrendingUp,
  ArrowRight,
  LogOut,
  Receipt,
  Sparkles,
} from "lucide-react";

export default function AdminRingkasanPage() {
  const router = useRouter();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { currentUser, adminUser, isHydrated, logout } = useAuthStore();
  const { orders, getActiveQueueForStand } = useOrderStore();
  const { stands } = useStandStore();

  const activeAdmin = adminUser || (currentUser?.role === "ADMIN" ? currentUser : null);

  useEffect(() => {
    if (isMounted && isHydrated && !activeAdmin) {
      router.replace("/login");
    }
  }, [isMounted, isHydrated, activeAdmin, router]);

  if (!isMounted || !isHydrated || !activeAdmin) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center min-h-screen">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2" />
        <span className="text-xs text-foreground-secondary">Memuat Dashboard Admin...</span>
      </div>
    );
  }

  const validOrders = orders.filter((o) => o.status !== "CANCELLED");
  const totalGlobalOmzet = validOrders.reduce((sum, o) => sum + o.totalPrice, 0);
  const platformRevenue = validOrders.length * 1000;
  const cookingCount = orders.filter((o) => o.status === "COOKING").length;
  const readyCount = orders.filter((o) => o.status === "READY_IN_RACK").length;
  const completedCount = orders.filter((o) => o.status === "COMPLETED").length;
  const cancelledCount = orders.filter((o) => o.status === "CANCELLED").length;
  const openStandsCount = stands.filter((s) => s.isOpen).length;

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      <div className="flex-1 pb-6 overflow-y-auto no-scrollbar">
        <div className="max-w-6xl mx-auto w-full md:px-8 md:py-6">
          {/* Header */}
          <header className="p-4 md:px-0 md:pt-0 md:pb-4 bg-surface md:bg-transparent border-b border-border sticky md:static top-0 z-20 shadow-xs md:shadow-none">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-0.5 md:hidden">
                  <ShieldCheck size={14} className="text-foreground" />
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-foreground text-white px-2 py-0.5 rounded-pill">
                    Admin Pengelola
                  </span>
                </div>
                <h1 className="text-base md:text-xl font-bold text-foreground">
                  Ringkasan Ekosistem Kantin
                </h1>
                <p className="text-[11px] md:text-xs text-foreground-secondary mt-0.5">
                  Monitoring omzet lintas stan, Smart Locker, dan arus transaksi FILKOM UB
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/admin/transaksi"
                  className="hidden md:flex px-4 py-2 bg-foreground hover:bg-black text-white font-bold text-xs rounded-pill shadow-xs transition items-center gap-2"
                >
                  <span>Pantau Semua Transaksi</span>
                  <ArrowRight size={14} />
                </Link>

                <button
                  onClick={handleLogout}
                  className="md:hidden p-2 bg-status-danger-soft text-status-danger rounded-full border border-status-danger/20"
                  title="Keluar Akun Admin"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </div>
          </header>

          <div className="p-4 md:px-0 md:pt-5 space-y-4 md:space-y-5">
            {/* 4 Kartu Metrik Global */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
              <div className="p-3.5 md:p-4 bg-surface rounded-card border border-border shadow-xs">
                <span className="text-[10px] md:text-xs text-foreground-secondary block">
                  Total Omzet Kantin
                </span>
                <div className="mt-1">
                  <span className="text-lg md:text-2xl font-black text-foreground font-mono">
                    Rp {totalGlobalOmzet.toLocaleString("id-ID")}
                  </span>
                </div>
                <span className="text-[10px] text-status-success font-semibold mt-1 block">
                  Dari {validOrders.length} transaksi valid
                </span>
              </div>

              <div className="p-3.5 md:p-4 bg-surface rounded-card border border-primary/30 shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] md:text-xs text-foreground-secondary block">
                    Biaya Layanan Locker
                  </span>
                  <Sparkles size={14} className="text-primary" />
                </div>
                <div className="mt-1">
                  <span className="text-lg md:text-2xl font-black text-primary font-mono">
                    Rp {platformRevenue.toLocaleString("id-ID")}
                  </span>
                </div>
                <span className="text-[10px] text-foreground-secondary mt-1 block">
                  Rp 1.000 × {validOrders.length} pesanan
                </span>
              </div>

              <Link
                href="/admin/stan"
                className="p-3.5 md:p-4 bg-surface rounded-card border border-border hover:border-primary/40 transition shadow-xs block"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] md:text-xs text-foreground-secondary block">
                    Stan Operasional
                  </span>
                  <Store size={14} className="text-primary" />
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-xl md:text-2xl font-black text-foreground">
                    {openStandsCount}/{stands.length}
                  </span>
                  <span className="text-[10px] text-status-success font-bold">Buka</span>
                </div>
                <span className="text-[10px] text-foreground-secondary mt-1 block">
                  Kelola status & kuota stan →
                </span>
              </Link>

              <Link
                href="/admin/loker"
                className="p-3.5 md:p-4 bg-surface rounded-card border border-status-success/30 hover:border-status-success transition shadow-xs block"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] md:text-xs text-foreground-secondary block">
                    Smart Locker Terisi
                  </span>
                  <Box size={14} className="text-status-success" />
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-xl md:text-2xl font-black text-status-success">
                    {readyCount}
                  </span>
                  <span className="text-[10px] text-foreground-secondary">/ 12 slot</span>
                </div>
                <span className="text-[10px] text-foreground-secondary mt-1 block">
                  {cookingCount} order sedang dimasak
                </span>
              </Link>
            </div>

            {/* Banner Status Siklus Pesanan Se-Kantin */}
            <div className="p-4 bg-gradient-to-r from-foreground to-neutral-800 text-white rounded-card shadow-md">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/75 flex items-center gap-1">
                    <TrendingUp size={12} className="text-primary" /> Distribusi Status Pesanan Hari Ini
                  </span>
                  <h3 className="text-sm md:text-base font-bold mt-1">
                    Total {orders.length} Pesanan Tercatat di Sistem
                  </h3>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div className="px-3 py-2 bg-white/10 rounded-card">
                    <span className="text-base font-black text-amber-300 block">{cookingCount}</span>
                    <span className="text-[10px] text-white/80">Dimasak</span>
                  </div>
                  <div className="px-3 py-2 bg-white/10 rounded-card">
                    <span className="text-base font-black text-emerald-300 block">{readyCount}</span>
                    <span className="text-[10px] text-white/80">Di Rak</span>
                  </div>
                  <div className="px-3 py-2 bg-white/10 rounded-card">
                    <span className="text-base font-black text-white block">{completedCount}</span>
                    <span className="text-[10px] text-white/80">Selesai</span>
                  </div>
                  <div className="px-3 py-2 bg-white/10 rounded-card">
                    <span className="text-base font-black text-red-300 block">{cancelledCount}</span>
                    <span className="text-[10px] text-white/80">Batal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-start">
              {/* Performa Masing-Masing Stan */}
              <div className="lg:col-span-7 bg-surface rounded-card border border-border shadow-xs p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xs md:text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Store size={15} className="text-primary" /> Performa Stan Kantin
                  </h2>
                  <Link href="/admin/stan" className="text-[11px] font-bold text-primary hover:underline">
                    Kelola Semua →
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {stands.map((stand) => {
                    const standValidOrders = validOrders.filter((o) => o.standId === stand.id);
                    const standOmzet = standValidOrders.reduce((s, o) => s + o.totalPrice, 0);
                    const liveQueue = getActiveQueueForStand(stand.id);

                    return (
                      <div
                        key={stand.id}
                        className="p-3 bg-background rounded-card border border-border/70 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="text-xs font-bold text-foreground truncate">{stand.name}</h3>
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-pill shrink-0 ${
                                stand.isOpen
                                  ? "bg-status-success-soft text-status-success"
                                  : "bg-status-danger-soft text-status-danger"
                              }`}
                            >
                              {stand.isOpen ? "Buka" : "Tutup"}
                            </span>
                          </div>
                          <p className="text-[10px] text-foreground-secondary mt-0.5">
                            {standValidOrders.length} transaksi • Antrean: {liveQueue}/{stand.maxQueue || 15}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-extrabold text-primary font-mono block">
                            Rp {standOmzet.toLocaleString("id-ID")}
                          </span>
                          <span className="text-[10px] text-foreground-secondary">★ {stand.rating}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Transaksi Terbaru Lintas Stan */}
              <div className="lg:col-span-5 bg-surface rounded-card border border-border shadow-xs p-4">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xs md:text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Receipt size={15} className="text-primary" /> Aktivitas Terbaru
                  </h2>
                  <Link
                    href="/admin/transaksi"
                    className="text-[11px] font-bold text-primary hover:underline"
                  >
                    Lihat Semua →
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {orders.slice(0, 4).map((order) => (
                    <div
                      key={order.id}
                      className="p-3 bg-background rounded-card border border-border/70 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold font-mono text-foreground">{order.id}</span>
                          <span className="text-[10px] text-foreground-secondary truncate">
                            • {order.buyerName}
                          </span>
                        </div>
                        <p className="text-[10px] text-foreground-secondary truncate mt-0.5">
                          {order.standName} • Rp {order.totalPrice.toLocaleString("id-ID")}
                        </p>
                      </div>
                      <StatusBadge status={order.status} size="sm" />
                    </div>
                  ))}
                </div>

                <Link
                  href="/admin/loker"
                  className="mt-4 w-full py-2.5 bg-primary-soft hover:bg-primary text-primary-deep hover:text-white font-bold text-xs rounded-pill transition flex items-center justify-center gap-1.5"
                >
                  <ChefHat size={14} /> Cek Status Smart Locker ({readyCount} Terisi)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
