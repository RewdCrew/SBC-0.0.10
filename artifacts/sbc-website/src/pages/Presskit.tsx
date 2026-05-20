import { useListPresskitAssets } from "@workspace/api-client-react";
import { Download, Image, FileText, Music, X } from "lucide-react";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";
import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";

const assetTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "bild":
    case "foto":
    case "logotyp":
      return Image;
    case "biografi":
    case "text":
    case "dokument":
      return FileText;
    case "musik":
    case "ljud":
      return Music;
    default:
      return Download;
  }
};

const PRESSKIT_PHOTOS = [
  {
    src: "/presskit/BeatBox-SM-285_1779205084679.jpg",
    alt: "BeatBox SM — scenbild",
  },
  {
    src: "/presskit/BeatBox-SM-247_(1)_1779205084680.jpg",
    alt: "BeatBox SM — tävling",
  },
  {
    src: "/presskit/BeatBox-SM-168_1779205084680.jpg",
    alt: "BeatBox SM — uppträdande",
  },
  {
    src: "/presskit/BeatBox-SM-63_1779205084680.jpg",
    alt: "BeatBox SM — artist",
  },
  {
    src: "/presskit/Abbe_10_1779205084681.jpg",
    alt: "Abbe — beatboxare",
  },
  {
    src: "/presskit/Abbe_4_1779205084681.jpg",
    alt: "Abbe — uppträdande",
  },
  {
    src: "/presskit/Abbe_6_1779205084681.jpg",
    alt: "Abbe — scenbild",
  },
  {
    src: "/presskit/20190605_203529_1779205084682.jpg",
    alt: "SBC — evenemang",
  },
  {
    src: "/presskit/5ec0eb3a-195f-49a5-b0c0-0914cdfac40c_1779205084682.JPG",
    alt: "SBC — scenbild",
  },
  {
    src: "/presskit/4c049f28-de9b-4f3b-a2a8-2aeaa5ad5d2d_1779205084682.JPG",
    alt: "SBC — uppträdande",
  },
  {
    src: "/presskit/DSC_6305_1779205084683.jpg",
    alt: "SBC — artistfoto",
  },
  {
    src: "/presskit/DSC_6158_1779205084683.jpg",
    alt: "SBC — artistfoto",
  },
];

export default function Presskit() {
  useSEO({
    title: "Presskit | SBC – Swedish Beatbox Community",
    description:
      "Ladda ner pressmaterial, pressfoton och logotyper från Swedish Beatbox Community. Kontakta oss för intervjuer och medieförfrågningar.",
  });

  const { data: assets, isLoading } = useListPresskitAssets();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prevPhoto = () =>
    setLightbox((i) =>
      i !== null ? (i - 1 + PRESSKIT_PHOTOS.length) % PRESSKIT_PHOTOS.length : null
    );
  const nextPhoto = () =>
    setLightbox((i) =>
      i !== null ? (i + 1) % PRESSKIT_PHOTOS.length : null
    );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold mb-3">Presskit</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Presskitmaterial för journalister, bloggare och event-arrangörer.
        </p>
      </div>

      {/* Bio / description */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="prose prose-invert max-w-none">
          <h2>Om SBC</h2>
          <p>
            Swedish Beatbox Community (SBC) är Sveriges ledande organisation för beatboxing. 
            Vi grundades med målet att lyfta och förena alla som älskar beatboxing i Sverige.
          </p>
          <p>
            SBC arrangerar tävlingar, workshops och uppträdanden runt om i landet. 
            Våra artister har representerat Sverige i internationella tävlingar och 
            uppträtt inför publiker på tiotusentals personer.
          </p>
          <h3>Snabba fakta</h3>
          <ul>
            <li>Grundat: 2016</li>
            <li>Aktiva medlemmar: 200+</li>
            <li>Arrangerade events: 50+</li>
            <li>Nationella mästare: 12</li>
          </ul>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-8">
          <img src={sbcLogo} alt="SBC Logotyp" className="max-h-40 w-auto mb-4" loading="lazy" />
          <p className="text-sm text-muted-foreground text-center">
            Officiell logotyp. Kontakta oss för original-filer.
          </p>
        </div>
      </div>

      {/* Photo gallery */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-2">Pressfoton</h2>
        <p className="text-muted-foreground mb-6">
          Klicka på ett foto för att förstora det. Bilderna får användas fritt i redaktionella sammanhang med kreditering till Swedish Beatbox Community.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {PRESSKIT_PHOTOS.map((photo, index) => (
            <button
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <Image className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Downloadable assets from DB */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-4 animate-pulse">
              <div className="h-10 w-10 bg-muted rounded-lg mb-3" />
              <div className="h-4 bg-muted rounded w-3/4 mb-2" />
              <div className="h-3 bg-muted rounded w-1/2" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && assets && assets.length > 0 && (
        <>
          <h2 className="text-2xl font-bold mb-6">Nedladdningsbara filer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map((a) => {
              const Icon = assetTypeIcon(a.assetType);
              return (
                <a
                  key={a.id}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/50 hover:bg-card/80 transition-all group"
                >
                  <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm truncate">{a.title}</h3>
                      <Download className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0 group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{a.assetType}</p>
                    {a.description && (
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{a.description}</p>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </>
      )}

      {/* Contact */}
      <div className="mt-16 rounded-xl border border-border bg-card p-8">
        <h2 className="text-xl font-bold mb-2">Presskontakt</h2>
        <p className="text-muted-foreground mb-4">
          För presskontakt, intervjuförfrågningar eller ytterligare material:
        </p>
        <p className="text-sm font-semibold text-foreground mb-4">
          <a href="mailto:Swebeatbox@gmail.com" className="text-primary hover:underline">
            Swebeatbox@gmail.com
          </a>
        </p>
        <a
          href="mailto:Swebeatbox@gmail.com"
          className="inline-flex h-10 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Skicka mejl
        </a>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            onClick={closeLightbox}
            aria-label="Stäng"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl font-bold transition-colors"
            onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
            aria-label="Föregående"
          >
            ‹
          </button>

          {/* Image */}
          <div
            className="max-w-5xl max-h-[90vh] mx-16 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PRESSKIT_PHOTOS[lightbox].src}
              alt={PRESSKIT_PHOTOS[lightbox].alt}
              className="max-h-[85vh] max-w-full object-contain rounded-lg shadow-2xl"
            />
          </div>

          {/* Next */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl font-bold transition-colors"
            onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
            aria-label="Nästa"
          >
            ›
          </button>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {lightbox + 1} / {PRESSKIT_PHOTOS.length}
          </div>
        </div>
      )}
    </div>
  );
}
