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
        Jag började beatboxa 2008 och under sju års tid trodde jag att jag var den enda beatboxaren i Sverige.
        År 2015 reste jag tillsammans med min lillebror till Beatbox-VM, och där insåg jag något som förändrade allt:
        alla länder hade representanter och communities – utom Sverige.
      </p>

      {expanded && (
        <>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Då väcktes något inom mig. Vi behövde sätta Sverige på kartan. Jag insåg att om det skulle finnas
            en svensk beatboxscen och community, så behövde någon bygga den. Det blev starten på en dröm:
            att skapa det jag själv hade saknat i så många år.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Kort därefter hamnade jag, nästan av en slump, i en Messengergrupp med svenska beatboxare samtidigt
            som jag började arbeta på Fryshuset i Göteborg. Därifrån började resan på riktigt. 2017 arrangerade
            vi vårt första svenska mästerskap i beatbox, och steg för steg växte communityn från noll till över
            hundra aktiva medlemmar runt om i landet.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Idag är den svenska beatboxcommunityn större än någonsin, och nivån håller internationell klass.
            Jag är stolt över att ha varit med och byggt upp SBC, och det känns inspirerande att få fortsätta
            följa och bidra till beatboxens utveckling i Sverige.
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

          <h2>Beatboxing i Sverige</h2>
          <p>
            Sverige har en stark och växande beatboxscen. Swedish Beatbox Community grundades 2016 för att 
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
