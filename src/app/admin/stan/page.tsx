"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useStandStore } from "@/stores/standStore";
import { useOrderStore } from "@/stores/orderStore";
import { Stand } from "@/types";
import BottomNav from "@/components/layout/BottomNav";
import {
  Store,
  Plus,
  Search,
  Edit3,
  Power,
  Trash2,
  X,
  MapPin,
  Users,
} from "lucide-react";

export default function AdminStanPage() {
  const router = useRouter();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const { currentUser, adminUser, isHydrated } = useAuthStore();
  const { stands, toggleStandOpen, addStand, updateStand, deleteStand, getMenusByStand } =
    useStandStore();
  const { getActiveQueueForStand } = useOrderStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "OPEN" | "CLOSED">("ALL");

  // Modal Tambah Stan
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("Kantin Gedung F - Lantai 1");
  const [newCategory, setNewCategory] = useState("Makanan Berat");
  const [newEstTime, setNewEstTime] = useState("10 - 15 mnt");
  const [newMaxQueue, setNewMaxQueue] = useState(15);

  // Modal Edit Stan
  const [editingStand, setEditingStand] = useState<Stand | null>(null);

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
        <span className="text-xs text-foreground-secondary">Memuat Data Stan...</span>
      </div>
    );
  }

  const filteredStands = stands.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" || (statusFilter === "OPEN" ? s.isOpen : !s.isOpen);
    return matchesSearch && matchesStatus;
  });

  const handleAddStand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    addStand({
      id: `stand-${Date.now()}`,
      name: newName.trim(),
      location: newLocation.trim() || "Kantin Gedung F - FILKOM UB",
      image:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      estimatedTime: newEstTime,
      isOpen: true,
      queueLength: 0,
      maxQueue: Number(newMaxQueue) || 15,
      category: newCategory,
    });

    setNewName("");
    setIsAddOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStand) return;
    updateStand(editingStand.id, {
      name: editingStand.name,
      location: editingStand.location,
      category: editingStand.category,
      estimatedTime: editingStand.estimatedTime,
      maxQueue: Number(editingStand.maxQueue) || 15,
    });
    setEditingStand(null);
  };

  return (
    <div className="flex-1 flex flex-col justify-between min-h-screen">
      <div className="flex-1 pb-6 overflow-y-auto no-scrollbar">
        <div className="max-w-6xl mx-auto w-full md:px-8 md:py-6">
          {/* Header */}
          <header className="p-4 md:px-0 md:pt-0 md:pb-4 bg-surface md:bg-transparent border-b border-border sticky md:static top-0 z-20 shadow-xs md:shadow-none">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div>
                <h1 className="text-base md:text-xl font-bold text-foreground">
                  Manajemen Mitra & Stan
                </h1>
                <p className="text-[11px] md:text-xs text-foreground-secondary mt-0.5">
                  Tambah, ubah detail, atau kontrol status buka/tutup setiap stan kantin
                </p>
              </div>

              <button
                onClick={() => setIsAddOpen(true)}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-primary hover:bg-primary-deep text-white font-bold text-xs rounded-pill shadow-xs transition flex items-center gap-1.5 shrink-0"
              >
                <Plus size={14} /> Tambah <span className="hidden md:inline">Stan</span>
              </button>
            </div>

            <div className="md:flex md:items-center md:justify-between md:gap-4">
              <div className="relative md:w-80">
                <Search className="absolute left-3 top-2.5 text-foreground-secondary" size={14} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama stan atau lokasi..."
                  className="w-full pl-8 pr-3 py-2 text-xs bg-background md:bg-surface rounded-pill border border-border focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex gap-2 mt-2.5 md:mt-0">
                {[
                  { key: "ALL", label: `Semua (${stands.length})` },
                  { key: "OPEN", label: `Buka (${stands.filter((s) => s.isOpen).length})` },
                  { key: "CLOSED", label: `Tutup (${stands.filter((s) => !s.isOpen).length})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setStatusFilter(tab.key as "ALL" | "OPEN" | "CLOSED")}
                    className={`px-3 py-1.5 rounded-pill text-[11px] font-semibold transition ${
                      statusFilter === tab.key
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

          {/* Daftar Stan */}
          <div className="p-4 md:px-0 md:pt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 md:gap-4">
            {filteredStands.map((stand) => {
              const liveQueue = getActiveQueueForStand(stand.id);
              const menuCount = getMenusByStand(stand.id).length;

              return (
                <div
                  key={stand.id}
                  className="bg-surface rounded-card border border-border shadow-xs overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-28">
                      <img
                        src={stand.image}
                        alt={stand.name}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-pill shadow-xs ${
                          stand.isOpen
                            ? "bg-status-success text-white"
                            : "bg-status-danger text-white"
                        }`}
                      >
                        {stand.isOpen ? "● Buka" : "● Tutup"}
                      </span>
                      <span className="absolute top-2.5 right-2.5 bg-black/65 text-white text-[10px] font-bold px-2 py-0.5 rounded-pill">
                        {stand.category}
                      </span>
                    </div>

                    <div className="p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-foreground leading-snug">
                          {stand.name}
                        </h3>
                        <span className="text-xs font-bold text-primary shrink-0">★ {stand.rating}</span>
                      </div>
                      <p className="text-[11px] text-foreground-secondary flex items-center gap-1 mt-1">
                        <MapPin size={12} className="text-primary shrink-0" />
                        <span className="truncate">{stand.location}</span>
                      </p>

                      <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-border/50 text-[11px]">
                        <div className="p-2 bg-background rounded-card">
                          <span className="text-foreground-secondary block text-[10px]">
                            Antrean Aktif
                          </span>
                          <span className="font-bold text-foreground flex items-center gap-1 mt-0.5">
                            <Users size={12} className="text-primary" />
                            {liveQueue} / {stand.maxQueue || 15}
                          </span>
                        </div>
                        <div className="p-2 bg-background rounded-card">
                          <span className="text-foreground-secondary block text-[10px]">
                            Total Menu
                          </span>
                          <span className="font-bold text-foreground flex items-center gap-1 mt-0.5">
                            <Store size={12} className="text-primary" />
                            {menuCount} Menu
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-3.5 pb-3.5 pt-1 flex items-center gap-2">
                    <button
                      onClick={() => toggleStandOpen(stand.id)}
                      className={`flex-1 py-2 px-3 rounded-pill text-[11px] font-bold transition flex items-center justify-center gap-1.5 ${
                        stand.isOpen
                          ? "bg-status-warning-soft hover:bg-status-warning hover:text-white text-[#D99A00] border border-[#D99A00]/30"
                          : "bg-status-success-soft hover:bg-status-success hover:text-white text-status-success border border-status-success/30"
                      }`}
                    >
                      <Power size={13} />
                      <span>{stand.isOpen ? "Nonaktifkan" : "Buka Stan"}</span>
                    </button>

                    <button
                      onClick={() => setEditingStand(stand)}
                      className="p-2 bg-background hover:bg-foreground/5 text-foreground rounded-pill border border-border transition"
                      title="Edit Stan"
                    >
                      <Edit3 size={14} />
                    </button>

                    {stands.length > 1 && (
                      <button
                        onClick={() => deleteStand(stand.id)}
                        className="p-2 text-status-danger hover:bg-status-danger-soft rounded-pill border border-status-danger/25 transition"
                        title="Hapus Stan"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav />

      {/* Modal Tambah Stan */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleAddStand}
            className="w-full max-w-[390px] bg-surface rounded-dialog p-5 shadow-2xl border border-border space-y-3.5"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-border">
              <h3 className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <Plus size={16} className="text-primary" /> Daftarkan Stan Kantin Baru
              </h3>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="p-1 rounded-full text-foreground-secondary hover:bg-background"
              >
                <X size={16} />
              </button>
            </div>

            <div>
              <label className="text-[11px] font-bold text-foreground block mb-1">Nama Stan</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Bakso Malang Mas Andi"
                className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-foreground block mb-1">Lokasi Stan</label>
              <input
                type="text"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">Kategori</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-2 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
                >
                  <option value="Makanan Berat">Makanan Berat</option>
                  <option value="Aneka Kuah">Aneka Kuah</option>
                  <option value="Minuman">Minuman</option>
                  <option value="Camilan">Camilan</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">
                  Batas Antrean
                </label>
                <input
                  type="number"
                  min={5}
                  max={30}
                  value={newMaxQueue}
                  onChange={(e) => setNewMaxQueue(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-foreground block mb-1">
                Estimasi Masak
              </label>
              <input
                type="text"
                value={newEstTime}
                onChange={(e) => setNewEstTime(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-primary hover:bg-primary-deep text-white font-bold text-xs rounded-pill shadow-xs transition"
            >
              Simpan & Aktifkan Stan
            </button>
          </form>
        </div>
      )}

      {/* Modal Edit Stan */}
      {editingStand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-[390px] bg-surface rounded-dialog p-5 shadow-2xl border border-border space-y-3.5"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-border">
              <h3 className="font-bold text-foreground text-sm">Edit Stan Kantin</h3>
              <button
                type="button"
                onClick={() => setEditingStand(null)}
                className="p-1 rounded-full text-foreground-secondary hover:bg-background"
              >
                <X size={16} />
              </button>
            </div>

            <div>
              <label className="text-[11px] font-bold text-foreground block mb-1">Nama Stan</label>
              <input
                type="text"
                value={editingStand.name}
                onChange={(e) => setEditingStand({ ...editingStand, name: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-foreground block mb-1">Lokasi</label>
              <input
                type="text"
                value={editingStand.location}
                onChange={(e) => setEditingStand({ ...editingStand, location: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">Kategori</label>
                <select
                  value={editingStand.category}
                  onChange={(e) => setEditingStand({ ...editingStand, category: e.target.value })}
                  className="w-full px-2 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary"
                >
                  <option value="Makanan Berat">Makanan Berat</option>
                  <option value="Aneka Kuah">Aneka Kuah</option>
                  <option value="Minuman">Minuman</option>
                  <option value="Camilan">Camilan</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-foreground block mb-1">
                  Batas Antrean
                </label>
                <input
                  type="number"
                  min={5}
                  max={30}
                  value={editingStand.maxQueue || 15}
                  onChange={(e) =>
                    setEditingStand({ ...editingStand, maxQueue: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-xs bg-background rounded-card border border-border focus:outline-none focus:border-primary font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-primary hover:bg-primary-deep text-white font-bold text-xs rounded-pill shadow-xs transition"
            >
              Simpan Perubahan
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
