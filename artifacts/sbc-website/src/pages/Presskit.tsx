import { useListPresskitAssets } from "@workspace/api-client-react";
import { Download, Image, FileText, Music } from "lucide-react";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";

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

export default function Presskit() {
  const { data: assets, isLoading } = useListPresskitAssets();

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
            <li>Grundat: 2015</li>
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

      {/* Downloadable assets */}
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
    </div>
  );
}
