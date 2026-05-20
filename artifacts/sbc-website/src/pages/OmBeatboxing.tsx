import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

function FounderBio() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col justify-center p-8 lg:p-12">
      <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Grundare</span>
      <h2 className="text-3xl font-extrabold mb-4">Johannes Gneben Aira</h2>
      <p className="text-muted-foreground leading-relaxed mb-4">
        Jag började beatboxa 2008. Och i sju år trodde jag att jag var den enda beatboxaren i hela Sverige.
        År 2015 bestämde jag mig för att åka till Beatbox-VM med min lillebror — och där och då insåg jag
        att alla länder i världen hade beatboxare, förutom Sverige. Det var då drömmen skapades.
      </p>

      {expanded && (
        <>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Vi måste sätta Sverige på kartan. Från och med nu måste jag skapa en community, jag måste bygga
            någonting i Sverige. Och det var då drömmen skapades, jag skulle bygga det jag saknat i så många år.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Sagt och gjort så hamnade jag lite av en slump in i en Messengergrupp med ett gäng svenska
            beatboxare och började jobba på Fryshuset i Göteborg. Och efter det var bollen i rullning.
            2017 hade vi vårt första svenska mästerskap. Och sakta men säkert hade vi byggt upp en community
            från noll till över hundra personer i hela landet.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Idag är communityn större än någonsin och nivån i Sverige är internationell. Jag är stolt över
            att vara en del av den här communityn och nyfiken och exalterad över vad framtiden har att ge.
          </p>
        </>
      )}

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-80 transition-opacity w-fit"
      >
        {expanded ? (
          <><ChevronUp className="h-4 w-4" /> Läs mindre</>
        ) : (
          <><ChevronDown className="h-4 w-4" /> Läs mer</>
        )}
      </button>
    </div>
  );
}

export default function OmBeatboxing() {
  useSEO({
    title: "Om Beatboxing | SBC – Swedish Beatbox Community",
    description:
      "Lär dig om beatboxingkonstens historia, tekniker och de svenska artister som format scenen. SBC – Swedish Beatbox Community.",
  });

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
              loading="lazy"
            />
            <img
              src="/gneben-stage.jpg"
              alt="Johannes Gneben Aira på scen"
              className="w-full h-full object-cover object-center aspect-[3/4]"
              loading="lazy"
            />
          </div>
          <FounderBio />
        </div>
      </div>

    </div>
  );
}
