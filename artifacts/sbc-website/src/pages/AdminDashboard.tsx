import { useState, useEffect } from "react";
import { useClerk, useUser } from "@clerk/react";
import { Redirect } from "wouter";
import {
  useListBookings,
  useUpdateBooking,
  useDeleteBooking,
  useListProducts,
  useCreateProduct,
  useDeleteProduct,
  useUpdateProduct,
  useListVideos,
  useCreateVideo,
  useDeleteVideo,
  useGetAnalyticsStats,
  useSubscribePush,
  useUnsubscribePush,
  useTestPush,
  useListReviews,
  useListPendingReviews,
  useApproveReview,
  useDeleteReview,
  useUpdateReview,
} from "@workspace/api-client-react";
import {
  LayoutDashboard,
  Calendar,
  ShoppingBag,
  Video,
  BarChart2,
  LogOut,
  ChevronDown,
  ChevronUp,
  Trash2,
  Check,
  X,
  Plus,
  RefreshCw,
  Users,
  Mail,
  Clock,
  Bell,
  BellOff,
  Star,
  MessageSquare,
  Pencil,
} from "lucide-react";

type Tab = "oversikt" | "bokningar" | "produkter" | "videor" | "statistik" | "anvandare" | "recensioner";

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

function BookingsTab() {
  const { data: bookings, refetch } = useListBookings({});
  useEffect(() => { const id = setInterval(refetch, 30_000); return () => clearInterval(id); }, [refetch]);
  const updateBooking = useUpdateBooking({ mutation: { onSuccess: () => refetch() } });
  const deleteBooking = useDeleteBooking({ mutation: { onSuccess: () => refetch() } });
  const [expanded, setExpanded] = useState<number | null>(null);

  const statusColor = (s: string) => {
    if (s === "confirmed") return "text-green-400";
    if (s === "rejected") return "text-red-400";
    return "text-yellow-400";
  };

  const statusLabel = (s: string) => {
    if (s === "confirmed") return "Bekräftad";
    if (s === "rejected") return "Avvisad";
    return "Väntar";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Bokningsförfrågningar</h2>
        <button type="button" onClick={() => refetch()} className="p-2 text-muted-foreground hover:text-foreground">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>
      {!bookings?.length && (
        <p className="text-muted-foreground text-center py-12">Inga bokningsförfrågningar ännu.</p>
      )}
      <div className="space-y-3">
        {bookings?.map((b) => (
          <div key={b.id} className="rounded-xl border border-border bg-card overflow-hidden">
            <button
              type="button"
              className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/30 transition-colors"
              onClick={() => setExpanded(expanded === b.id ? null : b.id)}
            >
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-semibold text-sm">{b.name}</div>
                  <div className="text-xs text-muted-foreground">{b.eventType} — {b.eventDate} — {b.location}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-semibold ${statusColor(b.status)}`}>
                  {statusLabel(b.status)}
                </span>
                {expanded === b.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </div>
            </button>
            {expanded === b.id && (
              <div className="border-t border-border p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-muted-foreground">E-post: </span>{b.email}</div>
                  <div><span className="text-muted-foreground">Telefon: </span>{b.phone}</div>
                  <div><span className="text-muted-foreground">Skickat: </span>{new Date(b.createdAt).toLocaleDateString("sv-SE")}</div>
                </div>
                {b.message && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Meddelande:</p>
                    <p className="text-sm bg-muted/30 rounded p-2">{b.message}</p>
                  </div>
                )}
                <div className="flex items-center gap-2 pt-2">
                  {b.status !== "confirmed" && (
                    <button
                      type="button"
                      onClick={() => updateBooking.mutate({ id: b.id, data: { status: "confirmed" } })}
                      className="inline-flex h-8 items-center gap-1.5 rounded-md bg-green-700/20 px-3 text-xs font-semibold text-green-400 hover:bg-green-700/30 transition-colors"
                    >
                      <Check className="h-3.5 w-3.5" /> Bekräfta
                    </button>
                  )}
                  {b.status !== "rejected" && (
                    <button
                      type="button"
                      onClick={() => updateBooking.mutate({ id: b.id, data: { status: "rejected" } })}
                      className="inline-flex h-8 items-center gap-1.5 rounded-md bg-red-700/20 px-3 text-xs font-semibold text-red-400 hover:bg-red-700/30 transition-colors"
                    >
                      <X className="h-3.5 w-3.5" /> Avvisa
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm("Ta bort denna bokningsförfrågan?")) {
                        deleteBooking.mutate({ id: b.id });
                        setExpanded(null);
                      }
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md bg-destructive/20 px-3 text-xs font-semibold text-destructive hover:bg-destructive/30 transition-colors ml-auto"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Ta bort
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const emptyProductForm = { name: "", description: "", price: "", images: [""], active: true };

function ImageUrlList({ images, onChange }: { images: string[]; onChange: (imgs: string[]) => void }) {
  const inputCls = "flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground font-medium">Bilder (URL:er)</p>
      {images.map((url, i) => (
        <div key={i} className="flex gap-2 items-center">
          <input
            placeholder={`Bild-URL ${i + 1}`}
            value={url}
            onChange={(e) => { const next = [...images]; next[i] = e.target.value; onChange(next); }}
            className={inputCls}
          />
          {images.length > 1 && (
            <button type="button" onClick={() => onChange(images.filter((_, j) => j !== i))} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...images, ""])}
        className="inline-flex h-7 items-center gap-1 rounded-md border border-dashed border-border px-3 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors"
      >
        <Plus className="h-3 w-3" /> Lägg till bild
      </button>
    </div>
  );
}

function ProductsTab() {
  const { data: products, refetch } = useListProducts({});
  const createProduct = useCreateProduct({ mutation: { onSuccess: () => { refetch(); setForm(emptyProductForm); setAdding(false); } } });
  const deleteProduct = useDeleteProduct({ mutation: { onSuccess: () => refetch() } });
  const updateProduct = useUpdateProduct({ mutation: { onSuccess: () => { refetch(); setEditingId(null); setForm(emptyProductForm); } } });
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyProductForm);

  function buildPayload(f: typeof emptyProductForm) {
    const images = f.images.filter((u) => u.trim() !== "");
    return { name: f.name, description: f.description, price: parseFloat(f.price), images, imageUrl: images[0] ?? undefined, active: f.active };
  }

  function startEdit(p: { id: number; name: string; description?: string | null; price: number; images: string[]; imageUrl?: string | null; active: boolean }) {
    setEditingId(p.id);
    setAdding(false);
    const images = p.images?.length ? p.images : (p.imageUrl ? [p.imageUrl] : [""]);
    setForm({ name: p.name, description: p.description ?? "", price: String(p.price), images, active: p.active });
  }

  const inputCls = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Produkter</h2>
        <button
          type="button"
          onClick={() => { setAdding(!adding); setEditingId(null); setForm(emptyProductForm); }}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" /> Ny produkt
        </button>
      </div>

      {adding && (
        <form className="mb-6 rounded-xl border border-border bg-card p-4 space-y-3" onSubmit={(e) => { e.preventDefault(); createProduct.mutate({ data: buildPayload(form) }); }}>
          <p className="text-sm font-semibold text-muted-foreground">Ny produkt</p>
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Namn *" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputCls} />
            <input placeholder="Pris (kr) *" required type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} className={inputCls} />
          </div>
          <input placeholder="Beskrivning" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputCls} />
          <ImageUrlList images={form.images} onChange={(imgs) => setForm((f) => ({ ...f, images: imgs }))} />
          <div className="flex gap-2">
            <button type="submit" disabled={createProduct.isPending} className="h-8 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
              {createProduct.isPending ? "Sparar..." : "Spara"}
            </button>
            <button type="button" onClick={() => setAdding(false)} className="h-8 rounded-md border border-border px-4 text-xs font-semibold hover:bg-secondary">Avbryt</button>
          </div>
        </form>
      )}

      {!products?.length && <p className="text-muted-foreground text-center py-12">Inga produkter ännu.</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products?.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-card p-4">
            {editingId === p.id ? (
              <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); updateProduct.mutate({ id: p.id, data: buildPayload(form) }); }}>
                <p className="text-xs font-semibold text-muted-foreground mb-1">Redigera produkt</p>
                <input placeholder="Namn *" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputCls} />
                <div className="grid grid-cols-2 gap-2">
                  <input placeholder="Pris (kr) *" required type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} className={inputCls} />
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={form.active} onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))} className="rounded" />
                    Aktiv
                  </label>
                </div>
                <input placeholder="Beskrivning" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputCls} />
                <ImageUrlList images={form.images} onChange={(imgs) => setForm((f) => ({ ...f, images: imgs }))} />
                <div className="flex gap-2">
                  <button type="submit" disabled={updateProduct.isPending} className="h-8 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
                    {updateProduct.isPending ? "Sparar..." : "Spara"}
                  </button>
                  <button type="button" onClick={() => setEditingId(null)} className="h-8 rounded-md border border-border px-4 text-xs font-semibold hover:bg-secondary">Avbryt</button>
                </div>
              </form>
            ) : (
              <>
                {(p.images?.length > 0 || p.imageUrl) && (
                  <div className="w-full aspect-square rounded-lg mb-3 overflow-hidden bg-muted">
                    <img src={p.images?.[0] ?? p.imageUrl ?? ""} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}
                {p.images?.length > 1 && (
                  <p className="text-xs text-muted-foreground mb-2">{p.images.length} bilder</p>
                )}
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{p.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold text-primary">{p.price.toFixed(0)} kr</span>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => startEdit(p)} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors" title="Redigera">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => { if (confirm("Ta bort produkten?")) deleteProduct.mutate({ id: p.id }); }} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors" title="Ta bort">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function VideosTab() {
  const { data: videos, refetch } = useListVideos();
  const createVideo = useCreateVideo({ mutation: { onSuccess: () => { refetch(); setForm({ title: "", youtubeId: "", description: "", featured: false }); setAdding(false); } } });
  const deleteVideo = useDeleteVideo({ mutation: { onSuccess: () => refetch() } });
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: "", youtubeId: "", description: "", featured: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Videor</h2>
        <button
          type="button"
          onClick={() => setAdding(!adding)}
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" /> Lägg till video
        </button>
      </div>

      {adding && (
        <form
          className="mb-6 rounded-xl border border-border bg-card p-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            createVideo.mutate({ data: form });
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Titel *"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              placeholder="YouTube Video ID *"
              required
              value={form.youtubeId}
              onChange={(e) => setForm((f) => ({ ...f, youtubeId: e.target.value }))}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <input
            placeholder="Beskrivning (valfritt)"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              className="h-4 w-4 accent-primary"
            />
            Visa som utvald video
          </label>
          <div className="flex gap-2">
            <button type="submit" disabled={createVideo.isPending} className="h-8 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50">
              {createVideo.isPending ? "Sparar..." : "Spara"}
            </button>
            <button type="button" onClick={() => setAdding(false)} className="h-8 rounded-md border border-border px-4 text-xs font-semibold hover:bg-secondary">
              Avbryt
            </button>
          </div>
        </form>
      )}

      {!videos?.length && <p className="text-muted-foreground text-center py-12">Inga videor ännu.</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos?.map((v) => (
          <div key={v.id} className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${v.youtubeId}`}
                title={v.title}
                className="h-full w-full"
                allowFullScreen
              />
            </div>
            <div className="p-3 flex items-center justify-between">
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{v.title}</p>
                {v.featured && <span className="text-xs text-primary">Utvald</span>}
              </div>
              <button
                type="button"
                onClick={() => { if (confirm("Ta bort videon?")) deleteVideo.mutate({ id: v.id }); }}
                className="p-1.5 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatistikTab() {
  const { data: stats, isLoading } = useGetAnalyticsStats({ days: 30 });

  if (isLoading) return <div className="text-center py-12 text-muted-foreground">Laddar statistik...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Statistik (senaste 30 dagarna)</h2>
      {!stats ? (
        <p className="text-muted-foreground text-center py-12">Ingen data ännu.</p>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Totala sidvisningar" value={stats.totalPageViews} />
            <StatCard label="Unika sidor besökta" value={stats.uniquePages} />
          </div>
          {stats.topPages.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold mb-4">Populäraste sidor</h3>
              <div className="space-y-2">
                {stats.topPages.map((p) => (
                  <div key={p.page} className="flex items-center gap-3">
                    <span className="text-sm flex-1 truncate text-muted-foreground">{p.page}</span>
                    <span className="text-sm font-semibold">{p.views} visningar</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

type AdminUser = {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  createdAt: number;
  lastSignInAt: number | null;
};

function AnvandareTab() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  const fetchUsers = () => {
    setLoadingUsers(true);
    fetch("/api/admin/users", { credentials: "include" })
      .then((r) => r.json())
      .then((data) => {
        setUsers(Array.isArray(data) ? data : []);
        setLoadingUsers(false);
      })
      .catch(() => setLoadingUsers(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const sendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Okänt fel");
      setStatus("sent");
      setEmail("");
      setTimeout(() => setStatus("idle"), 4000);
      fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Användare & Inbjudningar</h2>

      {/* Invite form */}
      <div className="rounded-xl border border-border bg-card p-5 mb-8">
        <h3 className="font-semibold mb-1">Bjud in ny administratör</h3>
        <p className="text-sm text-muted-foreground mb-4">
          En inbjudningslänk skickas till e-postadressen. Personen kan sedan logga in och
          administrera sajten.
        </p>
        <form onSubmit={sendInvite} className="flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[220px]">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="email"
              required
              placeholder="namn@exempel.se"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
              className="w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50 whitespace-nowrap"
          >
            {status === "sending" ? "Skickar..." : "Skicka inbjudan"}
          </button>
        </form>
        {status === "sent" && (
          <p className="mt-3 text-sm text-green-400 flex items-center gap-1.5">
            <Check className="h-4 w-4" /> Inbjudan skickad!
          </p>
        )}
        {status === "error" && (
          <p className="mt-3 text-sm text-destructive flex items-center gap-1.5">
            <X className="h-4 w-4" /> {errorMsg}
          </p>
        )}
      </div>

      {/* User list */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Befintliga användare</h3>
        <button type="button" onClick={fetchUsers} className="p-2 text-muted-foreground hover:text-foreground">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {loadingUsers ? (
        <p className="text-muted-foreground text-sm text-center py-8">Laddar...</p>
      ) : !users.length ? (
        <p className="text-muted-foreground text-sm text-center py-8">Inga användare ännu.</p>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          {users.map((u, i) => (
            <div
              key={u.id}
              className={`flex items-center gap-4 px-4 py-3 ${i !== users.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary uppercase">
                {(u.firstName?.[0] ?? u.email[0])}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {u.firstName || u.lastName
                    ? `${u.firstName ?? ""} ${u.lastName ?? ""}`.trim()
                    : u.email}
                </p>
                <p className="text-xs text-muted-foreground truncate">{u.email}</p>
              </div>
              <div className="text-right flex-shrink-0 hidden sm:block">
                {u.lastSignInAt ? (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(u.lastSignInAt).toLocaleDateString("sv-SE")}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">Aldrig inloggad</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RecensionerTab() {
  const { data: pending, refetch: refetchPending } = useListPendingReviews();
  const { data: approved, refetch: refetchApproved } = useListReviews();
  const refetch = () => { refetchPending(); refetchApproved(); };
  const approve = useApproveReview({ mutation: { onSuccess: () => refetch() } });
  const remove = useDeleteReview({ mutation: { onSuccess: () => refetch() } });
  const update = useUpdateReview({ mutation: { onSuccess: () => { refetch(); setEditing(null); } } });
  const [editing, setEditing] = useState<null | { id: number; name: string; eventType: string; rating: number; content: string }>(null);

  const stars = (n: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-3.5 w-3.5 ${i < n ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`} />
    ));

  const ReviewRow = ({ r, showApprove }: { r: { id: number; name: string; eventType: string; rating: number; content: string; createdAt: string; approved: boolean }; showApprove: boolean }) => (
    <div className={`rounded-xl border bg-card p-5 ${r.approved ? "border-green-800/30" : "border-border"}`}>
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-semibold">{r.name}</span>
            {r.eventType && <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">{r.eventType}</span>}
            <div className="flex gap-0.5">{stars(r.rating)}</div>
            {r.approved && <span className="text-xs text-green-500 font-medium">● Publicerad</span>}
          </div>
          <p className="text-sm text-muted-foreground mb-1 line-clamp-4">{r.content}</p>
          <p className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString("sv-SE")}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0 flex-wrap">
          {showApprove && (
            <button type="button" onClick={() => approve.mutate({ id: r.id })} disabled={approve.isPending}
              className="inline-flex items-center gap-1.5 h-8 rounded-md bg-green-600 hover:bg-green-700 px-3 text-sm font-medium text-white disabled:opacity-50">
              <Check className="h-4 w-4" /> Godkänn
            </button>
          )}
          <button type="button" onClick={() => setEditing({ id: r.id, name: r.name, eventType: r.eventType, rating: r.rating, content: r.content })}
            className="inline-flex items-center gap-1.5 h-8 rounded-md border border-border hover:bg-secondary px-3 text-sm font-medium disabled:opacity-50">
            <Pencil className="h-3.5 w-3.5" /> Redigera
          </button>
          <button type="button" onClick={() => remove.mutate({ id: r.id })} disabled={remove.isPending}
            className="inline-flex items-center gap-1.5 h-8 rounded-md bg-destructive hover:opacity-90 px-3 text-sm font-medium text-destructive-foreground disabled:opacity-50">
            <Trash2 className="h-4 w-4" /> Radera
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
            <h3 className="text-lg font-bold">Redigera recension</h3>
            <div className="flex flex-col gap-3">
              <input className="input-base" placeholder="Namn" value={editing.name} onChange={e => setEditing(v => v && ({ ...v, name: e.target.value }))} />
              <input className="input-base" placeholder="Eventtyp (valfri)" value={editing.eventType} onChange={e => setEditing(v => v && ({ ...v, eventType: e.target.value }))} />
              <div className="flex gap-1">
                {[1,2,3,4,5].map(n => (
                  <button key={n} type="button" onClick={() => setEditing(v => v && ({ ...v, rating: n }))}>
                    <Star className={`h-5 w-5 ${n <= editing.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`} />
                  </button>
                ))}
              </div>
              <textarea className="input-base min-h-[100px] resize-none" placeholder="Innehåll" value={editing.content} onChange={e => setEditing(v => v && ({ ...v, content: e.target.value }))} />
            </div>
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setEditing(null)} className="h-9 px-4 rounded-md border border-border text-sm hover:bg-secondary">Avbryt</button>
              <button type="button" disabled={update.isPending} onClick={() => update.mutate({ id: editing.id, data: { name: editing.name, eventType: editing.eventType, rating: editing.rating, content: editing.content } })}
                className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 disabled:opacity-50">
                {update.isPending ? "Sparar…" : "Spara"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Recensioner att godkänna</h2>
        <button type="button" onClick={() => refetch()} className="p-2 text-muted-foreground hover:text-foreground">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {!pending || pending.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <MessageSquare className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">Inga väntande recensioner.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {pending.map(r => <ReviewRow key={r.id} r={r} showApprove={true} />)}
        </div>
      )}

      <div className="mt-10">
        <h2 className="text-xl font-bold mb-6">Godkända recensioner</h2>
        {!approved || approved.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <MessageSquare className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Inga godkända recensioner ännu.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {approved.map(r => <ReviewRow key={r.id} r={r} showApprove={false} />)}
          </div>
        )}
      </div>
    </div>
  );
}

const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined;

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  return Uint8Array.from([...rawData].map((c) => c.charCodeAt(0))) as Uint8Array<ArrayBuffer>;
}

function isIos() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}
function isInStandaloneMode() {
  return ("standalone" in navigator && (navigator as { standalone?: boolean }).standalone === true) ||
    window.matchMedia("(display-mode: standalone)").matches;
}

function PushNotificationCard() {
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">(
    typeof Notification !== "undefined" ? Notification.permission : "unsupported"
  );
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<string | null>(null);
  const subscribeMutation = useSubscribePush();
  const unsubscribeMutation = useUnsubscribePush();
  const testPushMutation = useTestPush();

  const swSupported = "serviceWorker" in navigator && "PushManager" in window;
  const notifSupported = permission !== "unsupported";
  const isSupported = notifSupported && swSupported;

  // iOS requires PWA (standalone) mode for push
  const iosNotPwa = isIos() && !isInStandaloneMode();

  useEffect(() => {
    if (!isSupported || iosNotPwa) return;
    navigator.serviceWorker.ready.then((reg) => {
      reg.pushManager.getSubscription().then((sub) => {
        setSubscribed(!!sub);
      });
    });
  }, [isSupported, iosNotPwa]);

  const handleEnable = async () => {
    if (!isSupported) return;
    if (!VAPID_PUBLIC_KEY) {
      setError("Push-notiser är inte konfigurerade på servern (VAPID-nyckel saknas). Kontakta administratören.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const perm = await Notification.requestPermission();
      setPermission(perm);
      if (perm !== "granted") { setLoading(false); return; }
      let reg: ServiceWorkerRegistration;
      try {
        reg = await navigator.serviceWorker.ready;
      } catch {
        throw new Error("Service worker kunde inte aktiveras. Testa att ladda om sidan.");
      }
      let sub: PushSubscription;
      try {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
        });
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        if (msg.includes("permission") || msg.includes("denied")) {
          throw new Error("Notiser är blockerade i webbläsarens inställningar.");
        }
        if (isIos() && !isInStandaloneMode()) {
          throw new Error("På iPhone/iPad måste du installera sidan som en app (Dela → Lägg till på hemskärmen) för att aktivera notiser.");
        }
        throw new Error("Push-prenumerationen misslyckades. Kontrollera att sidan laddats via HTTPS och försök igen.");
      }
      const json = sub.toJSON();
      await subscribeMutation.mutateAsync({
        data: {
          endpoint: sub.endpoint,
          keys: { p256dh: json.keys!.p256dh, auth: json.keys!.auth },
        },
      });
      setSubscribed(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Något gick fel. Försök igen.");
    } finally {
      setLoading(false);
    }
  };

  const handleDisable = async () => {
    if (!isSupported) return;
    setLoading(true);
    setError(null);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        await unsubscribeMutation.mutateAsync({ data: { endpoint: sub.endpoint } });
        await sub.unsubscribe();
      }
      setSubscribed(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Kunde inte avaktivera notiser.");
    } finally {
      setLoading(false);
    }
  };

  if (!isSupported) {
    return (
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-3 mb-2">
          <BellOff className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-sm">Push-notiser</h3>
        </div>
        <p className="text-xs text-muted-foreground">
          {isIos()
            ? "På iPhone/iPad behöver du installera sidan som en app (tryck Dela → Lägg till på hemskärmen) och sedan öppna den därifrån för att aktivera push-notiser."
            : "Din webbläsare stöder inte push-notiser."}
        </p>
      </div>
    );
  }

  if (iosNotPwa) {
    return (
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-3 mb-2">
          <BellOff className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-sm">Push-notiser</h3>
        </div>
        <p className="text-xs text-muted-foreground">
          På iPhone/iPad måste du installera sidan som en app för att aktivera push-notiser:
        </p>
        <ol className="mt-2 text-xs text-muted-foreground list-decimal list-inside space-y-1">
          <li>Tryck på delningsikonen <span className="font-mono bg-secondary px-1 rounded">⎙</span> i Safari</li>
          <li>Välj <strong>Lägg till på hemskärmen</strong></li>
          <li>Öppna appen och aktivera notiser härifrån</li>
        </ol>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-3 mb-2">
        <Bell className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-sm">Push-notiser vid nya bokningar</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        {subscribed
          ? "Du får notiser direkt på den här enheten när en ny bokningsförfrågan skickas in."
          : "Aktivera för att få en notis på den här enheten när någon skickar in en bokningsförfrågan."}
      </p>
      {error && (
        <p className="text-xs text-red-400 mb-3">{error}</p>
      )}
      {permission === "denied" ? (
        <p className="text-xs text-red-400">
          Du har blockerat notiser för den här sidan. Ändra det i webbläsarens inställningar och ladda om sidan.
        </p>
      ) : subscribed ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDisable}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary transition-colors disabled:opacity-50"
          >
            <BellOff className="h-3.5 w-3.5" />
            {loading ? "Avaktiverar..." : "Stäng av notiser"}
          </button>
          <button
            type="button"
            onClick={async () => {
              setTestResult(null);
              try {
                const result = await testPushMutation.mutateAsync();
                setTestResult(`Skickad till ${result.sent} enhet${result.sent !== 1 ? "er" : ""}${result.failed ? `, ${result.failed} misslyckades` : ""}.`);
              } catch {
                setTestResult("Misslyckades – kontrollera loggarna på Render.");
              }
            }}
            disabled={testPushMutation.isPending}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-xs font-semibold hover:bg-secondary transition-colors disabled:opacity-50"
          >
            <Bell className="h-3.5 w-3.5" />
            {testPushMutation.isPending ? "Skickar..." : "Skicka testnotis"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleEnable}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          <Bell className="h-3.5 w-3.5" />
          {loading ? "Aktiverar..." : "Aktivera notiser"}
        </button>
      )}
      {testResult && (
        <p className="text-xs text-muted-foreground mt-2">{testResult}</p>
      )}
    </div>
  );
}

function OversiktTab() {
  const { data: bookings, refetch: refetchBookings } = useListBookings({});
  useEffect(() => { const id = setInterval(refetchBookings, 30_000); return () => clearInterval(id); }, [refetchBookings]);
  const { data: products } = useListProducts({});
  const { data: videos } = useListVideos();

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Översikt</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Bokningsförfrågningar" value={bookings?.length ?? 0} sub={`${bookings?.filter((b) => b.status === "pending").length ?? 0} väntar`} />
        <StatCard label="Produkter" value={products?.length ?? 0} sub={`${products?.filter((p) => p.active).length ?? 0} aktiva`} />
        <StatCard label="Videor" value={videos?.length ?? 0} />
        <StatCard label="Bekräftade bokningar" value={bookings?.filter((b) => b.status === "confirmed").length ?? 0} />
      </div>

      {/* Pending bookings */}
      {bookings?.filter((b) => b.status === "pending").length ? (
        <div className="rounded-xl border border-yellow-900/30 bg-yellow-900/10 p-4 mb-6">
          <p className="text-sm font-semibold text-yellow-400 mb-2">
            {bookings.filter((b) => b.status === "pending").length} bokningsförfrågningar väntar på svar
          </p>
          <p className="text-xs text-muted-foreground">Gå till Bokningar-fliken för att hantera dem.</p>
        </div>
      ) : null}

      <PushNotificationCard />
    </div>
  );
}

export default function AdminDashboard() {
  const { isSignedIn, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [tab, setTab] = useState<Tab>("oversikt");
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Laddar...</div>
      </div>
    );
  }

  if (!isSignedIn) {
    return <Redirect to="/sign-in" />;
  }

  const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "oversikt", label: "Översikt", icon: LayoutDashboard },
    { id: "bokningar", label: "Bokningar", icon: Calendar },
    { id: "produkter", label: "Produkter", icon: ShoppingBag },
    { id: "videor", label: "Videor", icon: Video },
    { id: "statistik", label: "Statistik", icon: BarChart2 },
    { id: "anvandare", label: "Användare", icon: Users },
    { id: "recensioner", label: "Recensioner", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold">Admin Dashboard</h1>
        <button
          type="button"
          onClick={() => signOut({ redirectUrl: basePath || "/" })}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="h-4 w-4" /> Logga ut
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 overflow-x-auto pb-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {tab === "oversikt" && <OversiktTab />}
        {tab === "bokningar" && <BookingsTab />}
        {tab === "produkter" && <ProductsTab />}
        {tab === "videor" && <VideosTab />}
        {tab === "statistik" && <StatistikTab />}
        {tab === "anvandare" && <AnvandareTab />}
        {tab === "recensioner" && <RecensionerTab />}
      </div>
    </div>
  );
}
