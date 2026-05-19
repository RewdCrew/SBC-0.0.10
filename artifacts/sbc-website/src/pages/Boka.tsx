import { useState } from "react";
import { useCreateBooking } from "@workspace/api-client-react";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const eventTypes = [
  "Företagsevent",
  "Bröllop",
  "Festival",
  "Skola / Workshop",
  "Privat fest",
  "Konsert",
  "Annat",
];

export default function Boka() {
  useSEO({
    title: "Boka SBC | Swedish Beatbox Community – Boka Beatboxare",
    description:
      "Boka Swedish Beatbox Community för ditt event! Vi uppträder på företagsevent, bröllop, festivaler, skolor och mer. Skicka en förfrågan idag.",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    location: "",
    eventDate: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        setError("");
      },
      onError: (err: any) => {
        setError(err?.message ?? "Något gick fel. Försök igen.");
      },
    },
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.phone || !form.eventType || !form.location || !form.eventDate) {
      setError("Alla obligatoriska fält måste fyllas i.");
      return;
    }
    createBooking.mutate({ data: form });
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Tack för din förfrågan!</h1>
          <p className="text-muted-foreground">
            Vi har mottagit din bokningsförfrågan och återkommer till dig inom 1–2 vardagar.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-3">Boka oss</h1>
        <p className="text-lg text-muted-foreground mb-10">
          Fyll i formuläret nedan så återkommer vi med en offert. Vi uppträder på allt från intima kvällar till stora festivaler.
        </p>

        {/* What we offer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {["Företagsevent", "Bröllop", "Festivaler", "Skolor"].map((t) => (
            <div key={t} className="rounded-lg border border-border bg-card px-3 py-2 text-center text-sm font-medium">
              {t}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                Namn <span className="text-primary">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Ditt namn eller organisation"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                E-post <span className="text-primary">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="din@email.se"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                Telefon <span className="text-primary">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="+46 70 000 00 00"
              />
            </div>
            <div>
              <label htmlFor="eventType" className="block text-sm font-medium mb-1.5">
                Typ av event <span className="text-primary">*</span>
              </label>
              <select
                id="eventType"
                name="eventType"
                required
                value={form.eventType}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Välj typ...</option>
                {eventTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium mb-1.5">
                Plats / Stad <span className="text-primary">*</span>
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                value={form.location}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="t.ex. Stockholm, Göteborg..."
              />
            </div>
            <div>
              <label htmlFor="eventDate" className="block text-sm font-medium mb-1.5">
                Datum <span className="text-primary">*</span>
              </label>
              <input
                id="eventDate"
                name="eventDate"
                type="date"
                required
                value={form.eventDate}
                onChange={handleChange}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1.5">
              Meddelande / Beskrivning av eventen
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              placeholder="Berätta mer om eventen, antal gäster, önskad show-längd, specifika önskemål..."
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-destructive text-sm rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={createBooking.isPending}
            className="w-full h-12 rounded-md bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createBooking.isPending ? "Skickar..." : "Skicka bokningsförfrågan"}
          </button>

          <p className="text-xs text-muted-foreground text-center">
            Genom att skicka formuläret godkänner du vår{" "}
            <a href="/integritetspolicy" className="text-primary hover:underline">integritetspolicy</a>.
          </p>
        </form>
      </div>
    </div>
  );
}
