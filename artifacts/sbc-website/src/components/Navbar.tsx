import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Show, useClerk } from "@clerk/react";
import sbcLogo from "@assets/SBC_logo_transparent_1779105703372.png";

const navLinks = [
  { href: "/", label: "Hem" },
  { href: "/om-beatboxing", label: "Om Beatboxing" },
  { href: "/boka", label: "Boka" },
  { href: "/shop", label: "Shop" },
  { href: "/presskit", label: "Presskit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { signOut } = useClerk();
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src={sbcLogo} alt="SBC Logo" className="h-10 w-auto" loading="eager" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Show when="signed-out">
              <Link
                href="/sign-in"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Logga in
              </Link>
            </Show>
            <Show when="signed-in">
              <Link
                href="/admin"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Admin
              </Link>
              <button
                type="button"
                onClick={() => signOut({ redirectUrl: basePath || "/" })}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Logga ut
              </button>
            </Show>
            <Link
              href="/boka"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Boka nu
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Stäng meny" : "Öppna meny"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 pt-2 border-t border-border flex flex-col gap-2">
              <Show when="signed-out">
                <Link
                  href="/sign-in"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  Logga in
                </Link>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/admin"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  Admin
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ redirectUrl: basePath || "/" })}
                  className="text-left text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Logga ut
                </button>
              </Show>
              <Link
                href="/boka"
                className="mt-1 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
                onClick={() => setOpen(false)}
              >
                Boka nu
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
