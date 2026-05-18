import { Link } from "wouter";
import { useListVideos, useListProducts } from "@workspace/api-client-react";
import { ChevronRight, Music, Users, Zap, Calendar } from "lucide-react";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";

export default function Hem() {
  const { data: videos } = useListVideos();
  const { data: products } = useListProducts({ active: true });

  const featuredVideos = videos?.filter((v) => v.featured).slice(0, 3) ?? videos?.slice(0, 3) ?? [];
  const featuredProducts = products?.slice(0, 3) ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center sbc-gradient">
        <div className="absolute inset-0 sbc-hero-gradient pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 text-center">
          <img src={sbcLogo} alt="Swedish Beatbox Community" className="h-20 w-auto mx-auto mb-8" />
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight sbc-text-gradient mb-6">
            Sveriges<br />Beatboxgemenskap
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

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Vad vi erbjuder</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Music, title: "Workshops", desc: "Lär dig beatboxingens grunder med erfarna instruktörer." },
              { icon: Users, title: "Community", desc: "Gå med i Sveriges mest aktiva beatboxgemenskap." },
              { icon: Zap, title: "Tävlingar", desc: "Delta i och vinn svenska och nordiska mästerskap." },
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
                      <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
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
