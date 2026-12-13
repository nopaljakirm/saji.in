"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useOrderStore } from "@/stores/orderStore";
import BottomNav from "@/components/layout/BottomNav";
import {
  Box,
  Unlock,
  CheckCircle2,
  XCircle,
  KeyRound,
  Store,
  User,
} from "lucide-react";

const STANDARD_LOCKER_SLOTS = [
  "Rak A-01",
  "Rak A-02",
  "Rak A-03",
  "Rak A-04",
  "Rak B-01",
  "Rak B-02",
  "Rak B-03",
  "Rak B-04",
  "Rak C-01",
  "Rak C-02",
  "Rak C-03",
  "Rak C-04",
];

export default function AdminLokerPage() {
  const router = useRouter();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { currentUser, adminUser, isHydrated, refundBuyerBalance } = useAuthStore();
  const { orders, updateOrderStatus, cancelOrder } = useOrderStore();

  const [filterMode, setFilterMode] = useState<"ALL" | "OCCUPIED" | "EMPTY">("ALL");
  const [actionBanner, setActionBanner] = useState<string | null>(null);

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
        <span className="text-xs text-foreground-secondary">Memuat Status Loker...</span>
      </div>
    );
  }

  const rackOrders = orders.filter((o) => o.status === "READY_IN_RACK");
  const extraSlots = rackOrders
    .map((o) => o.rackSlot)
    .filter((slot): slot is string => !!slot && !STANDARD_LOCKER_SLOTS.includes(slot));
  const allSlots = [...STANDARD_LOCKER_SLOTS, ...Array.from(new Set(extraSlots))];

  const slotItems = allSlots.map((slot) => ({
    slot,
    order: rackOrders.find((o) => o.rackSlot === slot) || null,
  }));

  const occupiedCount = slotItems.filter((s) => !!s.order).length;
  const emptyCount = slotItems.length - occupiedCount;

  const displayedSlots = slotItems.filter((item) => {
    if (filterMode === "OCCUPIED") return !!item.order;
    if (filterMode === "EMPTY") return !item.order;
    return true;
  });

  const handleForceComplete = (slot: string, orderId: string) => {
    updateOrderStatus(orderId, "COMPLETED");
    setActionBanner(`Loker ${slot} dibuka paksa & pesanan ${orderId} ditandai selesai.`);
  };

  const handleForceCancel = (slot: string, orderId: string, buyerId: string, totalPrice: number, paymentMethod: "QRIS" | "SAJIPAY") => {
    if (paymentMethod === "SAJIPAY") {
      refundBuyerBalance(buyerId, totalPrice);
    }
    cancelOrder(orderId, true);
    setActionBanner(
      `Loker ${slot} dikosongkan & pesanan ${orderId} dibatalkan${
        paymentMethod === "SAJIPAY" ? " (saldo SajiPay dikembalikan)" : ""
      }.`
    );
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      <div className="flex-1 pb-6 overflow-y-auto no-scrollbar">
        <div className="max-w-6xl mx-auto w-full md:px-8 md:py-6">
          {/* Header */}
          <header className="p-4 md:px-0 md:pt-0 md:pb-4 bg-surface md:bg-transparent border-b border-border sticky md:static top-0 z-20 shadow-xs md:shadow-none">
            <div className="md:flex md:items-center md:justify-between md:gap-4">
              <div>
                <h1 className="text-base md:text-xl font-bold text-foreground">
                  Monitoring Smart Locker
                </h1>
                <p className="text-[11px] md:text-xs text-foreground-secondary mt-0.5">
                  Pantau ketersediaan 12 slot rak Kantin Gedung F dan buka paksa loker bila ada kendala
                </p>
              </div>

              <div className="flex gap-2 mt-3 md:mt-0">
                {[
                  { key: "ALL", label: `Semua (${slotItems.length})` },
                  { key: "OCCUPIED", label: `Terisi (${occupiedCount})` },
                  { key: "EMPTY", label: `Kosong (${emptyCount})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setFilterMode(tab.key as "ALL" | "OCCUPIED" | "EMPTY")}
                    className={`px-3 py-1.5 rounded-pill text-[11px] font-semibold transition ${
                      filterMode === tab.key
                        ? "bg-foreground text-white shadow-xs"
                        : "bg-background md:bg-surface border border-transparent md:border-border text-foreground-secondary hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </header>

          <div className="p-4 md:px-0 md:pt-5 space-y-4">
            {actionBanner && (
              <div className="p-3 bg-status-success-soft border border-status-success/30 rounded-card text-xs text-status-success font-semibold flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0" />
                  {actionBanner}
                </span>
                <button
                  onClick={() => setActionBanner(null)}
                  className="text-[11px] underline shrink-0"
                >
                  Tutup
                </button>
              </div>
            )}

            {/* Grid Slot Loker */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {displayedSlots.map(({ slot, order }) => (
                <div
                  key={slot}
                  className={`p-4 rounded-card border shadow-xs flex flex-col justify-between transition ${
                    order
                      ? "bg-status-success-soft/25 border-status-success/40"
                      : "bg-surface border-border"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between pb-2.5 border-b border-border/50">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-card flex items-center justify-center ${
                            order
                              ? "bg-status-success text-white"
                              : "bg-background text-foreground-secondary"
                          }`}
                        >
                          <Box size={16} />
                        </div>
                        <span className="text-sm font-extrabold font-mono text-foreground">
                          {slot}
                        </span>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-pill ${
                          order
                            ? "bg-status-success text-white"
                            : "bg-background text-foreground-secondary border border-border"
                        }`}
                      >
                        {order ? "Terisi" : "Kosong"}
                      </span>
                    </div>

                    {order ? (
                      <div className="mt-3 space-y-1.5 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold font-mono text-foreground">{order.id}</span>
                          <span className="font-mono font-bold text-primary-deep bg-primary-soft px-2 py-0.5 rounded flex items-center gap-1">
                            <KeyRound size={11} /> PIN: {order.pickupPin}
                          </span>
                        </div>
                        <p className="text-foreground flex items-center gap-1.5 font-medium truncate">
                          <User size={12} className="text-foreground-secondary shrink-0" />
                          <span className="truncate">{order.buyerName}</span>
                        </p>
                        <p className="text-foreground-secondary flex items-center gap-1.5 truncate">
                          <Store size={12} className="text-primary shrink-0" />
                          <span className="truncate">{order.standName}</span>
                        </p>
                      </div>
                    ) : (
                      <div className="py-5 text-center">
                        <p className="text-xs font-semibold text-foreground-secondary">
                          Slot Tersedia
                        </p>
                        <p className="text-[10px] text-foreground-secondary/80 mt-0.5">
                          Siap menerima pesanan dari dapur stan
                        </p>
                      </div>
                    )}
                  </div>

                  {order && (
                    <div className="mt-3 pt-2.5 border-t border-border/50 flex gap-2">
                      <button
                        onClick={() => handleForceComplete(slot, order.id)}
                        className="flex-1 py-1.5 px-2 bg-status-success hover:bg-emerald-700 text-white text-[11px] font-bold rounded-pill transition flex items-center justify-center gap-1"
                      >
                        <Unlock size={12} /> Buka Paksa
                      </button>
                      <button
                        onClick={() =>
                          handleForceCancel(
                            slot,
                            order.id,
                            order.buyerId,
                            order.totalPrice,
                            order.paymentMethod
                          )
                        }
                        className="p-1.5 bg-status-danger-soft hover:bg-status-danger hover:text-white text-status-danger rounded-pill border border-status-danger/25 transition"
                        title="Kosongkan Loker & Refund"
                      >
                        <XCircle size={15} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
