import { useState, useEffect } from "react";
import { Link } from "wouter";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";
import { Mail, CheckCircle, Lock, ArrowLeft } from "lucide-react";

type Status = "checking" | "available" | "locked" | "sending" | "done" | "error";

export default function AdminSetup() {
  const [status, setStatus] = useState<Status>("checking");
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetch("/api/admin/setup/status")
      .then((r) => r.json())
      .then((data) => {
        setStatus(data.setupComplete ? "locked" : "available");
      })
      .catch(() => setStatus("error"));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Okänt fel");
      setStatus("done");
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <img src={sbcLogo} alt="Swedish Beatbox Community" className="h-14 w-auto" loading="lazy" />
        </div>

        <div className="rounded-2xl border border-border bg-card p-8">
          {status === "checking" && (
            <p className="text-center text-muted-foreground">Kontrollerar status...</p>
          )}

          {status === "locked" && (
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                <Lock className="h-6 w-6 text-muted-foreground" />
              </div>
              <h1 className="text-xl font-bold">Setup redan genomförd</h1>
              <p className="text-sm text-muted-foreground">
                Det finns redan ett administratörskonto. Den här sidan är permanent stängd.
              </p>
              <Link
                to="/sign-in"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline mt-4"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Gå till inloggning
              </Link>
            </div>
          )}

          {(status === "available" || status === "sending") && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-bold mb-1">Skapa första adminkontot</h1>
                <p className="text-sm text-muted-foreground">
                  Ange din e-postadress. Du får ett mail med en länk för att logga in och
                  ställa in ditt konto. Den här sidan stängs automatiskt när ett konto skapats.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="din@email.se"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border border-input bg-background pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full h-10 rounded-md bg-primary text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                  {status === "sending" ? "Skickar inbjudan..." : "Skicka inbjudningslänk"}
                </button>
              </form>
            </div>
          )}

          {status === "done" && (
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-900/30">
                <CheckCircle className="h-6 w-6 text-green-400" />
              </div>
              <h1 className="text-xl font-bold">Inbjudan skickad!</h1>
              <p className="text-sm text-muted-foreground">
                Kolla din inkorg på <span className="text-foreground font-medium">{email}</span> och
                klicka på länken för att aktivera ditt konto.
              </p>
              <p className="text-xs text-muted-foreground">
                Den här sidan är nu stängd. Framtida adminkonton skapas via admin-panelen.
              </p>
            </div>
          )}

          {status === "error" && !errorMsg && (
            <div className="text-center space-y-4">
              <p className="text-sm text-destructive">Kunde inte kontrollera status. Försök igen.</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="text-sm text-primary hover:underline"
              >
                Ladda om
              </button>
            </div>
          )}

          {status === "error" && errorMsg && (
            <div className="space-y-4">
              <p className="text-sm text-destructive">{errorMsg}</p>
              <button
                type="button"
                onClick={() => setStatus("available")}
                className="text-sm text-primary hover:underline"
              >
                Försök igen
              </button>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Swedish Beatbox Community — Admin Setup
        </p>
      </div>
    </div>
  );
}
