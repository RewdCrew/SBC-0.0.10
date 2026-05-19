import { useSEO } from "@/hooks/useSEO";

export default function Integritetspolicy() {
  useSEO({
    title: "Integritetspolicy | SBC – Swedish Beatbox Community",
    description:
      "Läs Swedish Beatbox Communitys integritetspolicy och hur vi hanterar dina personuppgifter.",
  });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-extrabold mb-3">Integritetspolicy</h1>
      <p className="text-muted-foreground mb-10">Senast uppdaterad: Maj 2026</p>

      <div className="prose prose-invert max-w-none space-y-8">
        <section>
          <h2>1. Personuppgiftsansvarig</h2>
          <p>
            Swedish Beatbox Community (SBC) är personuppgiftsansvarig för de personuppgifter 
            som samlas in via denna webbplats.
          </p>
        </section>

        <section>
          <h2>2. Vilka uppgifter samlar vi in?</h2>
          <p>Vi samlar in följande personuppgifter:</p>
          <ul>
            <li><strong>Kontaktuppgifter:</strong> Namn, e-postadress och telefonnummer vid bokningsförfrågningar.</li>
            <li><strong>Eventinformation:</strong> Uppgifter om det event du bokar för.</li>
            <li><strong>Teknisk data:</strong> IP-adress, webbläsartyp och besöksdata för statistikändamål.</li>
          </ul>
        </section>

        <section>
          <h2>3. Varför samlar vi in uppgifterna?</h2>
          <p>Vi behandlar dina personuppgifter för att:</p>
          <ul>
            <li>Hantera din bokningsförfrågan och kontakta dig med svar.</li>
            <li>Förbättra vår webbplats och tjänster.</li>
            <li>Uppfylla rättsliga skyldigheter.</li>
          </ul>
        </section>

        <section>
          <h2>4. Laglig grund</h2>
          <p>
            Behandlingen av dina personuppgifter baseras på ditt samtycke (vid bokningsförfrågningar) 
            och berättigat intresse (för statistik och webbplatsutveckling).
          </p>
        </section>

        <section>
          <h2>5. Hur länge sparar vi uppgifterna?</h2>
          <p>
            Bokningsuppgifter sparas i 3 år. Teknisk data för statistik sparas i 12 månader. 
            Du kan när som helst begära radering av dina uppgifter.
          </p>
        </section>

        <section>
          <h2>6. Dina rättigheter</h2>
          <p>Enligt GDPR har du rätt att:</p>
          <ul>
            <li>Begära tillgång till dina personuppgifter.</li>
            <li>Begära rättelse av felaktiga uppgifter.</li>
            <li>Begära radering av dina uppgifter ("rätten att bli bortglömd").</li>
            <li>Begära begränsning av behandling.</li>
            <li>Invända mot behandling.</li>
            <li>Begära dataportabilitet.</li>
          </ul>
        </section>

        <section>
          <h2>7. Kontakt</h2>
          <p>
            Har du frågor om vår integritetspolicy eller vill utöva dina rättigheter? 
            Kontakta oss på{" "}
            <a href="mailto:integritet@sbcommunity.se" className="text-primary hover:underline">
              integritet@sbcommunity.se
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
