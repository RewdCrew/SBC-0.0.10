import { useListVideos } from "@workspace/api-client-react";

export default function OmBeatboxing() {
  const { data: videos, isLoading } = useListVideos();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold mb-4">Om Beatboxing</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Allt du behöver veta om konstformen som förändrade musikvärlden.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="prose prose-invert max-w-none">
          <h2>Vad är beatboxing?</h2>
          <p>
            Beatboxing är konsten att skapa musik med enbart munnen, läpparna, tungan och rösten. 
            Det är en form av vokal perkussion som härstammar från hip hop-kulturen på 1980-talet i New York.
          </p>
          <p>
            En beatboxare kan efterlikna trummor, bas, melodier, scratchljud och hela musikproduktioner — 
            allt från ett enda instrument: den mänskliga rösten.
          </p>

          <h2>Historien</h2>
          <p>
            Beatboxing uppstod som en del av hip hop-kulturen under tidigt 1980-tal. 
            Pionjärer som Doug E. Fresh, Biz Markie och Rahzel lade grunden för konstformen. 
            Under 2000-talet exploderade beatboxing globalt tack vare internet och tävlingar som 
            World Beatbox Championship.
          </p>

          <h2>Beatboxing i Sverige</h2>
          <p>
            Sverige har en stark och växande beatboxscen. Swedish Beatbox Community grundades för att 
            samla och lyfta svenska beatboxare, arrangera tävlingar och workshops, och visa Sverige 
            på den internationella scenen.
          </p>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-bold text-lg mb-4">Tävlingsformat</h3>
            <ul className="space-y-2">
              {[
                "Solo-tävlingar — en person mot en annan",
                "Tag team — två beatboxare samarbetar",
                "Crew battles — lag mot lag",
                "Loopstation — med hjälp av en loopstationsmaskin",
                "Showcase — fri uppvisning utan battle",
              ].map((item) => (
                <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-0.5">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Founder section */}
      <div className="mb-20 rounded-2xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="grid grid-cols-2">
            <img
              src="/gneben-portrait.jpg"
              alt="Johannes Gneben Aira"
              className="w-full h-full object-cover object-top aspect-[3/4]"
            />
            <img
              src="/gneben-stage.jpg"
              alt="Johannes Gneben Aira på scen"
              className="w-full h-full object-cover object-center aspect-[3/4]"
            />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Grundare</span>
            <h2 className="text-3xl font-extrabold mb-4">Johannes Gneben Aira</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Swedish Beatbox Community grundades av Johannes Gneben Aira — beatboxare, artist och eldsjäl 
              med en passion för att lyfta beatboxkulturen i Sverige. Med rötterna djupt i hip hop-scenen 
              startade han communityn för att skapa ett hem för alla som brinner för vokalmusik och kreativt skapande.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Under hans ledning har SBC vuxit till en aktiv gemenskap som arrangerar battles, workshops 
              och events över hela landet — och sätter Sverige på kartan inom internationell beatboxing.
            </p>
          </div>
        </div>
      </div>

      {/* Videos section */}
      <div>
        <h2 className="text-3xl font-bold mb-8">Videor</h2>
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-video rounded-xl bg-card animate-pulse" />
            ))}
          </div>
        )}
        {!isLoading && videos && videos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((v) => (
              <div key={v.id} className="overflow-hidden rounded-xl border border-border bg-card">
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
        )}
        {!isLoading && (!videos || videos.length === 0) && (
          <p className="text-muted-foreground text-center py-12">Inga videor att visa just nu.</p>
        )}
      </div>
    </div>
  );
}
