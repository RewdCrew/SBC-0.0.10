import { Link } from "wouter";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-12 sm:mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
          <div className="col-span-2 md:col-span-2">
            <img src={sbcLogo} alt="SBC Logo" className="h-10 w-auto mb-4" loading="lazy" />
            <p className="text-sm text-muted-foreground max-w-xs">
              Swedish Beatbox Community samlar alla som älskar beatboxing i Sverige. Vi arrangerar events, tävlingar och workshops.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Sidor</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Hem" },
                { href: "/om-beatboxing", label: "Om Beatboxing" },
                { href: "/boka", label: "Boka" },
                { href: "/shop", label: "Shop" },
                { href: "/presskit", label: "Presskit" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Kontakt</h3>
            <a
              href="mailto:Swebeatbox@gmail.com"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Swebeatbox@gmail.com
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Juridiskt</h3>
            <ul className="space-y-2">
              {[
                { href: "/integritetspolicy", label: "Integritetspolicy" },
                { href: "/villkor", label: "Användarvillkor" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Swedish Beatbox Community. Alla rättigheter förbehållna.
          </p>
          <div className="flex items-center gap-4">
            {[
              { label: "YouTube", href: "https://www.youtube.com/@SwedishBeatboxCommunity" },
              { label: "Instagram", href: "https://www.instagram.com/swedishbeatboxcommunity/" },
              { label: "TikTok", href: "https://www.tiktok.com/@svenskbeatbox" },
              { label: "Facebook", href: "https://www.facebook.com/share/1HUHXxyhun/" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
