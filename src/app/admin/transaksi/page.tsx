"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useOrderStore } from "@/stores/orderStore";
import { useStandStore } from "@/stores/standStore";
import { Order, OrderStatus } from "@/types";
import BottomNav from "@/components/layout/BottomNav";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  Search,
  Store,
  Receipt,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";

export default function AdminTransaksiPage() {
  const router = useRouter();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { currentUser, adminUser, isHydrated, refundBuyerBalance } = useAuthStore();
  const { orders, updateOrderStatus, cancelOrder } = useOrderStore();
  const { stands } = useStandStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [standFilter, setStandFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");
  const [refundTarget, setRefundTarget] = useState<Order | null>(null);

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
        <span className="text-xs text-foreground-secondary">Memuat Transaksi Kantin...</span>
      </div>
    );
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.standName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStand = standFilter === "ALL" || order.standId === standFilter;
    const matchesStatus = statusFilter === "ALL" || order.status === statusFilter;
    return matchesSearch && matchesStand && matchesStatus;
  });

  const handleConfirmRefund = () => {
    if (!refundTarget) return;
    if (refundTarget.paymentMethod === "SAJIPAY") {
      refundBuyerBalance(refundTarget.buyerId, refundTarget.totalPrice);
    }
    cancelOrder(refundTarget.id, true);
    setRefundTarget(null);
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      <div className="flex-1 pb-6 overflow-y-auto no-scrollbar">
        <div className="max-w-6xl mx-auto w-full md:px-8 md:py-6">
          {/* Header */}
          <header className="p-4 md:px-0 md:pt-0 md:pb-4 bg-surface md:bg-transparent border-b border-border sticky md:static top-0 z-20 shadow-xs md:shadow-none">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h1 className="text-base md:text-xl font-bold text-foreground">
                  Semua Transaksi & Komplain
                </h1>
                <p className="text-[11px] md:text-xs text-foreground-secondary mt-0.5">
                  Pantau seluruh pesanan lintas stan dan lakukan intervensi refund bila diperlukan
                </p>
              </div>
              <span className="text-xs font-bold text-primary font-mono shrink-0">
                {filteredOrders.length} Transaksi
              </span>
            </div>

            {/* Search & Filter Stan */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <div className="relative md:col-span-7">
                <Search className="absolute left-3 top-2.5 text-foreground-secondary" size={14} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari ID pesanan, nama pembeli, atau stan..."
                  className="w-full pl-8 pr-3 py-2 text-xs bg-background md:bg-surface rounded-pill border border-border focus:outline-none focus:border-primary"
                />
              </div>

              <div className="md:col-span-5">
                <select
                  value={standFilter}
                  onChange={(e) => setStandFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-background md:bg-surface rounded-pill border border-border focus:outline-none focus:border-primary font-medium cursor-pointer"
                >
                  <option value="ALL">Semua Stan Kantin ({stands.length})</option>
                  {stands.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tab Status */}
            <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
              {[
                { key: "ALL", label: "Semua" },
                { key: "COOKING", label: "Dimasak" },
                { key: "READY_IN_RACK", label: "Di Rak" },
                { key: "COMPLETED", label: "Selesai" },
                { key: "CANCELLED", label: "Dibatalkan" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setStatusFilter(tab.key as "ALL" | OrderStatus)}
                  className={`px-3 py-1.5 rounded-pill text-[11px] font-semibold transition shrink-0 ${
                    statusFilter === tab.key
                      ? "bg-foreground text-white shadow-xs"
                      : "bg-background md:bg-surface border border-transparent md:border-border text-foreground-secondary hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </header>

          {/* Daftar Transaksi */}
          <div className="p-4 md:px-0 md:pt-5">
            {filteredOrders.length === 0 ? (
              <div className="p-8 text-center bg-surface rounded-card border border-border">
                <div className="w-12 h-12 bg-primary-soft text-primary rounded-full flex items-center justify-center mx-auto mb-2.5">
                  <Receipt size={22} />
                </div>
                <h3 className="text-sm font-bold text-foreground">Tidak Ada Transaksi Cocok</h3>
                <p className="text-xs text-foreground-secondary mt-1">
                  Ubah kata kunci pencarian atau filter stan untuk melihat riwayat lain.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-4 items-start">
                {filteredOrders.map((order) => {
                  const isActive =
                    order.status === "COOKING" ||
                    order.status === "READY_IN_RACK" ||
                    order.status === "PENDING_PAYMENT";

                  return (
                    <div
                      key={order.id}
                      className="p-4 bg-surface rounded-card border border-border shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between pb-2.5 border-b border-border/50">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-extrabold font-mono text-foreground">
                                {order.id}
                              </span>
                              <span className="text-[10px] font-semibold bg-background px-2 py-0.5 rounded-pill border border-border text-foreground-secondary">
                                {order.paymentMethod}
                              </span>
                            </div>
                            <p className="text-[11px] text-foreground font-semibold mt-1">
                              {order.buyerName}
                            </p>
                            <p className="text-[10px] text-foreground-secondary flex items-center gap-1 mt-0.5">
                              <Store size={11} className="text-primary" /> {order.standName} •{" "}
                              {order.createdAt}
                            </p>
                          </div>

                          <StatusBadge status={order.status} size="sm" />
                        </div>

                        <div className="py-2.5 space-y-1 text-[11px]">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span className="text-foreground">
                                {it.quantity}x {it.menuItem.name}
                              </span>
                              <span className="text-foreground-secondary font-mono">
                                Rp {(it.menuItem.price * it.quantity).toLocaleString("id-ID")}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-border/50 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] text-foreground-secondary block">
                            Total Tagihan
                          </span>
                          <span className="text-xs font-extrabold text-primary font-mono">
                            Rp {order.totalPrice.toLocaleString("id-ID")}
                          </span>
                        </div>

                        {isActive ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => updateOrderStatus(order.id, "COMPLETED")}
                              className="px-2.5 py-1.5 bg-status-success-soft hover:bg-status-success hover:text-white text-status-success text-[11px] font-bold rounded-pill border border-status-success/30 transition flex items-center gap-1"
                            >
                              <CheckCircle2 size={12} /> Selesai
                            </button>
                            <button
                              onClick={() => setRefundTarget(order)}
                              className="px-2.5 py-1.5 bg-status-danger-soft hover:bg-status-danger hover:text-white text-status-danger text-[11px] font-bold rounded-pill border border-status-danger/30 transition flex items-center gap-1"
                            >
                              <XCircle size={12} /> Batalkan & Refund
                            </button>
                          </div>
                        ) : (
                          order.rackSlot && (
                            <span className="text-[10px] font-mono text-foreground-secondary bg-background px-2 py-0.5 rounded border border-border">
                              Slot: {order.rackSlot}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />

      {/* Modal Konfirmasi Pembatalan & Refund Darurat */}
      {refundTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-[360px] bg-surface rounded-dialog p-5 shadow-2xl border border-border text-center space-y-3">
            <div className="w-12 h-12 bg-status-danger-soft text-status-danger rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              Batalkan & Refund Pesanan {refundTarget.id}?
            </h3>
            <p className="text-xs text-foreground-secondary leading-relaxed">
              Pesanan milik <strong>{refundTarget.buyerName}</strong> di{" "}
              <strong>{refundTarget.standName}</strong> akan dibatalkan secara paksa.
              {refundTarget.paymentMethod === "SAJIPAY"
                ? ` Saldo SajiPay Rp ${refundTarget.totalPrice.toLocaleString(
                    "id-ID"
                  )} akan dikembalikan.`
                : " Pembayaran QRIS akan ditandai refund."}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setRefundTarget(null)}
                className="py-2.5 bg-background hover:bg-foreground/5 text-foreground text-xs font-semibold rounded-pill border border-border"
              >
                Kembali
              </button>
              <button
                onClick={handleConfirmRefund}
                className="py-2.5 bg-status-danger hover:bg-red-700 text-white text-xs font-bold rounded-pill shadow-xs"
              >
                Ya, Batalkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
