import { useSEO } from "@/hooks/useSEO";

export default function Villkor() {
  useSEO({
    title: "Användarvillkor | SBC – Swedish Beatbox Community",
    description:
      "Läs användarvillkoren för Swedish Beatbox Communitys webbplats och tjänster.",
  });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-extrabold mb-3">Användarvillkor</h1>
      <p className="text-muted-foreground mb-10">Senast uppdaterad: Maj 2026</p>

      <div className="prose prose-invert max-w-none space-y-8">
        <section>
          <h2>1. Allmänt</h2>
          <p>
            Dessa användarvillkor gäller för din användning av Swedish Beatbox Communitys webbplats 
            och tjänster. Genom att använda webbplatsen godkänner du dessa villkor.
          </p>
        </section>

        <section>
          <h2>2. Tjänsternas syfte</h2>
          <p>
            Webbplatsen tillhandahåller information om SBC, möjlighet att skicka bokningsförfrågningar 
            samt tillgång till presskit och shopprodukter.
          </p>
        </section>

        <section>
          <h2>3. Bokningsförfrågningar</h2>
          <p>
            En skickad bokningsförfrågan är inte bindande förrän SBC har bekräftat bokningen skriftligen. 
            SBC förbehåller sig rätten att avböja bokningar.
          </p>
        </section>

        <section>
          <h2>4. Immateriella rättigheter</h2>
          <p>
            Allt innehåll på webbplatsen — inklusive texter, bilder, logotyper och videor — 
            tillhör SBC eller respektive rättighetsinnehavare och är skyddat av upphovsrätt. 
            Kopiering eller reproduktion utan skriftligt tillstånd är förbjuden.
          </p>
        </section>

        <section>
          <h2>5. Ansvarsbegränsning</h2>
          <p>
            SBC är inte ansvarigt för eventuella skador som uppstår till följd av användning av 
            webbplatsen. Webbplatsen tillhandahålls "som den är" utan garantier av något slag.
          </p>
        </section>

        <section>
          <h2>6. Ändringar av villkoren</h2>
          <p>
            SBC förbehåller sig rätten att uppdatera dessa villkor. Väsentliga ändringar meddelas 
            via webbplatsen. Fortsatt användning efter ändring innebär att du godkänner de nya villkoren.
          </p>
        </section>

        <section>
          <h2>7. Tillämplig lag</h2>
          <p>
            Dessa villkor styrs av svensk rätt. Tvister ska i första hand lösas i samförstånd, 
            och i andra hand av svensk domstol.
          </p>
        </section>

        <section>
          <h2>8. Kontakt</h2>
          <p>
            Frågor om användarvillkoren kan skickas till{" "}
            <a href="mailto:Swebeatbox@gmail.com" className="text-primary hover:underline">
              Swebeatbox@gmail.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
