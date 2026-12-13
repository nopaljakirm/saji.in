"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useOrderStore } from "@/stores/orderStore";
import { ChevronRight, Sparkles, Box } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function ActiveOrderPill() {
  const [isMounted, setIsMounted] = useState(false);
  const { currentUser, buyerUser } = useAuthStore();
  const { getActiveOrdersForBuyer } = useOrderStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const activeBuyer = buyerUser || (currentUser?.role === "BUYER" ? currentUser : null);

  if (!isMounted || !activeBuyer || pathname.startsWith("/orders")) {
    return null;
  }

  const activeOrders = getActiveOrdersForBuyer(activeBuyer.id);
  if (activeOrders.length === 0) return null;

  // Jika lebih dari 1 pesanan aktif, tampilkan ringkasan gabungan
  if (activeOrders.length > 1) {
    const readyCount = activeOrders.filter((o) => o.status === "READY_IN_RACK").length;
    const cookingCount = activeOrders.filter((o) => o.status === "COOKING").length;

    return (
      <div
        onClick={() => router.push("/orders")}
        className="mx-4 mb-2 md:mx-0 md:mb-0 md:ml-auto md:mr-6 md:w-[360px] md:pointer-events-auto p-3 bg-white rounded-card shadow-md md:shadow-xl border border-border md:border-primary/25 cursor-pointer transition active:scale-[0.98] hover:border-primary/40 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-pill flex items-center justify-center shrink-0 ${
              readyCount > 0 ? "bg-status-success-soft text-status-success animate-pulse" : "bg-primary-soft text-primary"
            }`}
          >
            <span className="text-sm font-black">{activeOrders.length}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-foreground">
              {activeOrders.length} Pesanan Aktif
            </span>
            <p className="text-[11px] text-foreground-secondary mt-0.5">
              {cookingCount > 0 && `${cookingCount} dimasak`}
              {cookingCount > 0 && readyCount > 0 && " • "}
              {readyCount > 0 && `${readyCount} siap diambil`}
            </p>
          </div>
        </div>

        <div className="flex items-center text-primary font-bold text-xs gap-0.5">
          <span>Pantau</span>
          <ChevronRight size={16} />
        </div>
      </div>
    );
  }

  // Jika hanya 1 pesanan aktif, tampilkan detail spesifik
  const activeOrder = activeOrders[0];
  const isReady = activeOrder.status === "READY_IN_RACK";

  return (
    <div
      onClick={() => router.push(`/orders/${activeOrder.id}`)}
      className="mx-4 mb-2 md:mx-0 md:mb-0 md:ml-auto md:mr-6 md:w-[360px] md:pointer-events-auto p-3 bg-white rounded-card shadow-md md:shadow-xl border border-border md:border-primary/25 cursor-pointer transition active:scale-[0.98] hover:border-primary/40 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-pill flex items-center justify-center shrink-0 ${
            isReady ? "bg-status-success-soft text-status-success animate-pulse" : "bg-primary-soft text-primary"
          }`}
        >
          {isReady ? <Box size={20} /> : <Sparkles size={20} />}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-foreground">{activeOrder.id}</span>
            <span className="text-[10px] text-foreground-secondary">• {activeOrder.standName}</span>
          </div>
          <p className="text-xs font-semibold text-primary-deep mt-0.5">
            {isReady ? `Siap Diambil di ${activeOrder.rackSlot}!` : "Pesanan sedang dimasak di dapur..."}
          </p>
        </div>
      </div>

      <div className="flex items-center text-primary font-bold text-xs gap-0.5">
        <span>Pantau</span>
        <ChevronRight size={16} />
      </div>
    </div>
  );
}
