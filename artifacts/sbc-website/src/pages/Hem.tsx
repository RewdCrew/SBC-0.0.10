import { Link } from "wouter";
import { useEffect, useState } from "react";
import { useListVideos, useListProducts, useListReviews, useCreateReview } from "@workspace/api-client-react";
import { ChevronRight, Music, Users, Zap, Calendar, Youtube, Instagram, Facebook, Star } from "lucide-react";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";
import { useSEO } from "@/hooks/useSEO";

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <button
          key={i}
          type={onChange ? "button" : "button"}
          onClick={() => onChange?.(i + 1)}
          className={`${onChange ? "cursor-pointer" : "cursor-default"}`}
          aria-label={`${i + 1} stjärnor`}
        >
          <Star
            className={`h-5 w-5 ${i < value ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewsSection() {
  const { data: reviews } = useListReviews();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const create = useCreateReview({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        setName("");
        setEventType("");
        setRating(5);
        setContent("");
        setOpen(false);
      },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;
    create.mutate({ data: { name, eventType: eventType || undefined, rating, content } });
  };

  if (!reviews || reviews.length === 0) {
    return (
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-3 sbc-text-gradient">Vad våra kunder säger</h2>
          <p className="text-muted-foreground mb-6">Inga recensioner ännu. Var den första!</p>
          {!submitted ? (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-primary px-5 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
            >
              <Star className="h-4 w-4" /> Lämna en recension
            </button>
          ) : (
            <p className="text-primary font-semibold">Tack! Din recension granskas innan publicering.</p>
          )}
          {open && !submitted && (
            <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-border bg-card p-6 text-left flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Ditt namn *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Anna Andersson"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Typ av event (valfritt)</label>
                <input
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="T.ex. Bröllop, Företagsevent, Festival"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Betyg *</label>
                <StarRating value={rating} onChange={setRating} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Din recension *</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Berätta om din upplevelse..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={create.isPending}
                className="h-10 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {create.isPending ? "Skickar…" : "Skicka recension"}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold mb-3 sbc-text-gradient">Vad våra kunder säger</h2>
          <p className="text-muted-foreground">Riktiga upplevelser från riktiga event.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
              <StarRating value={r.rating} />
              <p className="text-sm text-muted-foreground flex-1 leading-relaxed">"{r.content}"</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm">{r.name}</span>
                {r.eventType && (
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                    {r.eventType}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          {submitted ? (
            <p className="text-primary font-semibold">Tack! Din recension granskas innan publicering.</p>
          ) : (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-primary px-5 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
            >
              <Star className="h-4 w-4" /> Lämna en recension
            </button>
          )}

          {open && !submitted && (
            <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-border bg-card p-6 text-left flex flex-col gap-4 max-w-xl mx-auto">
              <div>
                <label className="block text-sm font-medium mb-1">Ditt namn *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Anna Andersson"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Typ av event (valfritt)</label>
                <input
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                  placeholder="T.ex. Bröllop, Företagsevent, Festival"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Betyg *</label>
                <StarRating value={rating} onChange={setRating} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Din recension *</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Berätta om din upplevelse..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={create.isPending}
                className="h-10 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {create.isPending ? "Skickar…" : "Skicka recension"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Hem() {
  useSEO({
    title: "Swedish Beatbox Community – SBC | Sveriges Beatboxorganisation",
    description:
      "SBC – Swedish Beatbox Community är Sveriges ledande organisation för beatboxing. Vi arrangerar tävlingar, workshops och uppträdanden. Boka oss för ditt event!",
  });

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "org-jsonld";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Swedish Beatbox Community",
      alternateName: ["SBC", "Svensk Beatbox Community"],
      url: "https://swedishbeatbox.se",
      logo: "https://swedishbeatbox.se/sbc-logo.png",
      description:
        "Swedish Beatbox Community (SBC) är Sveriges ledande organisation för beatboxing. Vi arrangerar tävlingar, workshops och uppträdanden runt om i landet.",
      email: "Swebeatbox@gmail.com",
      areaServed: "SE",
      foundingDate: "2015",
      sameAs: [
        "https://www.instagram.com/swedishbeatboxcommunity",
        "https://www.facebook.com/swedishbeatboxcommunity",
        "https://www.youtube.com/@SwedishBeatboxCommunity",
      ],
    });
    if (!document.getElementById("org-jsonld")) {
      document.head.appendChild(script);
    }
    return () => {
      document.getElementById("org-jsonld")?.remove();
    };
  }, []);

  const { data: videos } = useListVideos();
  const { data: products } = useListProducts({ active: true });

  const featuredVideos = videos?.filter((v) => v.featured).slice(0, 3) ?? videos?.slice(0, 3) ?? [];
  const featuredProducts = products?.slice(0, 3) ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        {/* Background video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <img src={sbcLogo} alt="Swedish Beatbox Community" className="h-20 w-auto mx-auto mb-8" loading="eager" />
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight sbc-text-gradient mb-6">
            Swedish Beatbox Community
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Vi förenar, lyfter och inspirerar alla som älskar beatboxing i Sverige. 
            Events, workshops, tävlingar och mycket mer.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/boka"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-8 text-base font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Boka oss <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              href="/om-beatboxing"
              className="inline-flex h-12 items-center gap-2 rounded-md border border-border px-8 text-base font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              Lär dig mer
            </Link>
          </div>
        </div>
      </section>

      {/* Featured videos — hardcoded */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold">Se oss i action</h2>
            <a
              href="https://www.youtube.com/@SwedishBeatboxCommunity"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Fler videos <ChevronRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { id: "7Z2_B1qr2-Q", start: null },
              { id: "xxA5XjcGpaM", start: null },
              { id: "UpmVnF-Atko", start: null },
              { id: "toYDDClnM_Y", start: 228 },
              { id: "stbuBNq5-Vo", start: 6 },
              { id: "43lh5x5y4eg", start: null },
            ].map(({ id, start }) => (
              <div key={id} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${id}${start ? `?start=${start}` : ""}`}
                    title={id}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Vad vi erbjuder</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Music, title: "Workshops", desc: "Lär dig beatboxingens grunder med erfarna instruktörer." },
              { icon: Users, title: "Community", desc: "Gå med i Sveriges mest aktiva beatboxgemenskap." },
              { icon: Zap, title: "Tävlingar", desc: "Delta i svenska och nordiska tävlingar." },
              { icon: Calendar, title: "Events", desc: "Uppträdanden, festivaler och jamssessions." },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      {featuredVideos.length > 0 && (
        <section className="py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold">Populära klipp</h2>
              <Link href="/om-beatboxing" className="text-sm text-primary hover:underline flex items-center gap-1">
                Se alla <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredVideos.map((v) => (
                <div key={v.id} className="overflow-hidden rounded-xl border border-border bg-background">
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${v.youtubeId}`}
                      title={v.title}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm">{v.title}</h3>
                    {v.description && (
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{v.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Shop preview */}
      {featuredProducts.length > 0 && (
        <section className="py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold">SBC Merch</h2>
              <Link href="/shop" className="text-sm text-primary hover:underline flex items-center gap-1">
                Se alla produkter <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredProducts.map((p) => (
                <div key={p.id} className="rounded-xl border border-border bg-card overflow-hidden">
                  {p.imageUrl && (
                    <div className="aspect-square bg-muted">
                      <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  )}
                  {!p.imageUrl && (
                    <div className="aspect-square bg-muted flex items-center justify-center">
                      <span className="text-4xl">👕</span>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                    <p className="mt-3 text-lg font-bold text-primary">{p.price.toFixed(0)} kr</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Social media */}
      <section className="relative py-24 overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">Sociala medier</span>
            <h2 className="text-4xl font-extrabold sbc-text-gradient mb-3">Häng med oss</h2>
            <p className="text-muted-foreground text-lg">Följ SBC för battles, nyheter och community-vibes.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              {
                label: "YouTube",
                handle: "@SwedishBeatboxCommunity",
                href: "https://www.youtube.com/@SwedishBeatboxCommunity",
                icon: Youtube,
                color: "text-red-500",
                ring: "hover:ring-red-500/40",
                glow: "hover:shadow-red-500/20",
              },
              {
                label: "Instagram",
                handle: "@swebeatbox",
                href: "https://www.instagram.com/swedishbeatboxcommunity/",
                icon: Instagram,
                color: "text-pink-400",
                ring: "hover:ring-pink-400/40",
                glow: "hover:shadow-pink-400/20",
              },
              {
                label: "TikTok",
                handle: "@svenskbeatbox",
                href: "https://www.tiktok.com/@svenskbeatbox",
                icon: null,
                color: "text-white",
                ring: "hover:ring-white/20",
                glow: "hover:shadow-white/10",
                tiktok: true,
              },
              {
                label: "Facebook",
                handle: "Swedish Beatbox Community",
                href: "https://www.facebook.com/share/1HUHXxyhun/",
                icon: Facebook,
                color: "text-blue-400",
                ring: "hover:ring-blue-400/40",
                glow: "hover:shadow-blue-400/20",
              },
              {
                label: "Discord",
                handle: "Gå med nu",
                href: "https://discord.gg/BvZrZxhH",
                icon: null,
                color: "text-indigo-400",
                ring: "hover:ring-indigo-400/40",
                glow: "hover:shadow-indigo-400/20",
                discord: true,
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center transition-all duration-200 hover:scale-105 hover:shadow-xl hover:border-transparent hover:ring-2 ${s.ring} ${s.glow}`}
              >
                <div className={`h-12 w-12 rounded-xl bg-background flex items-center justify-center ${s.color}`}>
                  {s.tiktok ? (
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
                    </svg>
                  ) : (s as any).discord ? (
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  ) : s.icon ? (
                    <s.icon className="h-6 w-6" />
                  ) : null}
                </div>
                <div>
                  <p className="font-bold text-sm">{s.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[110px]">{s.handle}</p>
                </div>
                <ChevronRight className={`h-4 w-4 ${s.color} opacity-0 group-hover:opacity-100 transition-opacity -mt-2`} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection />

      {/* CTA */}
      <section className="py-24 sbc-gradient">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold mb-4 sbc-text-gradient">Redo att boka?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Vi uppträder på allt från intima klubbkvällar till stora festivaler. Kontakta oss för att diskutera ditt event.
          </p>
          <Link
            href="/boka"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-8 text-base font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Skicka bokningsförfrågan <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
