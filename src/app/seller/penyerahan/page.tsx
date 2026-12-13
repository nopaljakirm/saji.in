"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useOrderStore } from "@/stores/orderStore";
import { useStandStore } from "@/stores/standStore";
import { Stand } from "@/types";
import BottomNav from "@/components/layout/BottomNav";
import {
  PackageCheck,
  Search,
  KeyRound,
  CheckCircle2,
  Box,
  AlertCircle,
  Store,
} from "lucide-react";

export default function SellerPenyerahanPage() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [inputCode, setInputCode] = useState("");
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const { currentUser, sellerUser, isHydrated, switchSellerStand } = useAuthStore();
  const { orders, updateOrderStatus } = useOrderStore();
  const { stands } = useStandStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const activeSeller = sellerUser || (currentUser?.role === "SELLER" ? currentUser : null);

  // Proteksi di dalam useEffect
  useEffect(() => {
    if (isMounted && isHydrated && !activeSeller) {
      router.replace("/login");
    }
  }, [isMounted, isHydrated, activeSeller, router]);

  if (!isMounted || !isHydrated || !activeSeller) {
    return (
      <div className="flex-1 flex flex-col justify-center items-center min-h-screen">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2" />
        <span className="text-xs text-foreground-secondary">Memuat Penyerahan...</span>
      </div>
    );
  }

  const currentStand = stands.find((s) => s.id === (activeSeller.standId || "stand-1")) || stands[0];

  // KETAT: Hanya pesanan di rak yang berasal dari stan aktif ini!
  const rackOrders = orders.filter(
    (o) => o.standId === currentStand.id && o.status === "READY_IN_RACK"
  );

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    const targetOrder = orders.find(
      (o) =>
        o.standId === currentStand.id &&
        (o.pickupPin === inputCode.trim() || o.id.toLowerCase() === inputCode.trim().toLowerCase()) &&
        o.status === "READY_IN_RACK"
    );

    if (targetOrder) {
      updateOrderStatus(targetOrder.id, "COMPLETED");
      setVerificationResult({
        success: true,
        message: `Pesanan ${targetOrder.id} (${targetOrder.buyerName}) berhasil diserahkan!`,
      });
      setInputCode("");
    } else {
      setVerificationResult({
        success: false,
        message: "PIN atau Nomor Pesanan tidak cocok dengan makanan di rak stan ini!",
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      <div className="flex-1 pb-6 overflow-y-auto no-scrollbar">
        <div className="max-w-6xl mx-auto w-full md:px-8 md:py-6">
          {/* Header */}
          <header className="p-4 md:px-0 md:pt-0 md:pb-4 bg-surface md:bg-transparent border-b border-border sticky md:static top-0 z-20 shadow-xs md:shadow-none">
            <div className="flex items-center justify-between">
              <div className="flex-1 mr-2">
                <div className="flex items-center gap-1.5 mb-1 md:hidden">
                  <Store size={13} className="text-primary shrink-0" />
                  <select
                    value={currentStand.id}
                    onChange={(e) => {
                      const chosen = stands.find((s) => s.id === e.target.value);
                      switchSellerStand(e.target.value, chosen?.name);
                    }}
                    className="bg-primary-soft text-primary-deep font-bold text-xs px-2 py-0.5 rounded-pill border border-primary/20 focus:outline-none cursor-pointer max-w-[220px] truncate"
                  >
                    {stands.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <h1 className="text-base md:text-xl font-bold text-foreground">
                  Verifikasi Penyerahan Loker
                </h1>
                <p className="hidden md:block text-xs text-foreground-secondary mt-0.5">
                  Konfirmasi pengambilan makanan di Smart Locker {currentStand.name}
                </p>
              </div>

              <div className="md:hidden w-8 h-8 rounded-full bg-primary-soft text-primary-deep font-bold text-xs flex items-center justify-center shrink-0">
                {currentStand.name.substring(0, 2).toUpperCase()}
              </div>
            </div>
          </header>

          <div className="p-4 md:px-0 md:pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Form Input Verifikasi PIN Mahasiswa */}
            <div className="lg:col-span-5 p-4 md:p-5 bg-surface rounded-card border border-border shadow-xs">
            <h2 className="text-xs font-bold text-foreground mb-1.5 flex items-center gap-1.5">
              <KeyRound size={14} className="text-primary" /> Input PIN / Scan Kode Pesanan
            </h2>
            <p className="text-[11px] text-foreground-secondary mb-3">
              Ketik 4 digit PIN mahasiswa atau kode antrean untuk mengonfirmasi pengambilan makanan:
            </p>

            <form onSubmit={handleVerify} className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Contoh: 5821 atau KTN-0231"
                  className="w-full px-3 py-2.5 text-sm font-mono uppercase bg-background rounded-card border border-border focus:outline-none focus:border-primary tracking-wider"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-primary hover:bg-primary-deep text-white font-bold text-xs rounded-pill shadow-xs transition active:scale-95 flex items-center justify-center gap-1.5"
              >
                <PackageCheck size={16} /> Verifikasi & Buka Kunci
              </button>
            </form>

            {/* Alert Hasil Verifikasi */}
            {verificationResult && (
              <div
                className={`mt-3 p-3 rounded-card text-xs flex items-center gap-2 ${
                  verificationResult.success
                    ? "bg-status-success-soft text-status-success border border-status-success/30 font-medium"
                    : "bg-status-danger-soft text-status-danger border border-status-danger/30 font-medium"
                }`}
              >
                {verificationResult.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{verificationResult.message}</span>
              </div>
            )}
          </div>

          {/* Inventaris Slot Rak Cerdas Saat Ini */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs md:text-sm font-bold text-foreground flex items-center gap-1.5">
                <Box size={14} className="text-primary" /> Makanan di Rak Cerdas Saat Ini
              </h3>
              <span className="text-[11px] font-semibold text-status-success">
                {rackOrders.length} Slot Terisi
              </span>
            </div>

            {rackOrders.length === 0 ? (
              <div className="p-6 text-center bg-surface rounded-card border border-border text-foreground-secondary text-xs">
                Tidak ada makanan yang sedang menunggu di rak.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 md:gap-3">
                {rackOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-3 bg-surface rounded-card border border-border shadow-xs flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono text-status-success">
                          {order.rackSlot}
                        </span>
                        <span className="text-xs font-bold text-foreground">
                          {order.id}
                        </span>
                      </div>
                      <p className="text-[11px] text-foreground-secondary mt-0.5">
                        {order.buyerName} • PIN: <strong className="font-mono">{order.pickupPin}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => updateOrderStatus(order.id, "COMPLETED")}
                      className="px-3 py-1 bg-status-success-soft hover:bg-status-success hover:text-white text-status-success font-bold text-[11px] rounded-pill border border-status-success/30 transition"
                    >
                      Serahkan
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
