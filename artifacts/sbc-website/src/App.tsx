import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, useAuth, useClerk } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { Switch, Route, Redirect, useLocation, Router as WouterRouter } from "wouter";
import { QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "./lib/queryClient";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hem from "./pages/Hem";
import OmBeatboxing from "./pages/OmBeatboxing";
import Boka from "./pages/Boka";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Presskit from "./pages/Presskit";
import AdminDashboard from "./pages/AdminDashboard";
import AdminSetup from "./pages/AdminSetup";
import Integritetspolicy from "./pages/Integritetspolicy";
import Villkor from "./pages/Villkor";
import NotFound from "./pages/not-found";

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/sbc-logo.png`,
  },
  variables: {
    colorPrimary: "hsl(354 80% 50%)",
    colorForeground: "hsl(0 0% 93%)",
    colorMutedForeground: "hsl(240 4% 58%)",
    colorDanger: "hsl(0 72% 51%)",
    colorBackground: "hsl(240 6% 10%)",
    colorInput: "hsl(240 8% 20%)",
    colorInputForeground: "hsl(0 0% 93%)",
    colorNeutral: "hsl(240 8% 18%)",
    fontFamily: "Inter, system-ui, sans-serif",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-[hsl(240_6%_10%)] rounded-2xl w-[440px] max-w-full overflow-hidden border border-[hsl(240_8%_18%)]",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-[hsl(0_0%_93%)]",
    headerSubtitle: "text-[hsl(240_4%_58%)]",
    socialButtonsBlockButtonText: "text-[hsl(0_0%_93%)]",
    formFieldLabel: "text-[hsl(0_0%_93%)]",
    footerActionLink: "text-[hsl(354_80%_60%)]",
    footerActionText: "text-[hsl(240_4%_58%)]",
    dividerText: "text-[hsl(240_4%_58%)]",
    identityPreviewEditButton: "text-[hsl(354_80%_60%)]",
    formFieldSuccessText: "text-green-400",
    alertText: "text-[hsl(0_0%_93%)]",
    logoBox: "flex justify-center",
    logoImage: "h-10 w-auto",
    socialButtonsBlockButton: "border-[hsl(240_8%_18%)] bg-[hsl(240_6%_14%)] hover:bg-[hsl(240_6%_18%)]",
    formButtonPrimary: "bg-[hsl(354_80%_50%)] hover:opacity-90",
    formFieldInput: "bg-[hsl(240_8%_20%)] border-[hsl(240_8%_24%)] text-[hsl(0_0%_93%)]",
    footerAction: "!hidden",
    dividerLine: "bg-[hsl(240_8%_18%)]",
    alert: "border-[hsl(354_80%_30%)] bg-[hsl(354_80%_10%)]",
    otpCodeFieldInput: "bg-[hsl(240_8%_20%)] border-[hsl(240_8%_24%)] text-[hsl(0_0%_93%)]",
    formFieldRow: "",
    main: "",
  },
};

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 gap-4">
      <a
        href="/"
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        ← Tillbaka till startsidan
      </a>
      <SignIn routing="path" path={`${basePath}/sign-in`} />
    </div>
  );
}

function HomeRedirect() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (isSignedIn) {
    return <Redirect to="/admin" />;
  }

  return (
    <PublicLayout>
      <Hem />
    </PublicLayout>
  );
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (prevUserIdRef.current !== undefined && prevUserIdRef.current !== userId) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, qc]);

  return null;
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Switch>
      <Route path="/" component={HomeRedirect} />
      <Route path="/om-beatboxing">
        <PublicLayout><OmBeatboxing /></PublicLayout>
      </Route>
      <Route path="/boka">
        <PublicLayout><Boka /></PublicLayout>
      </Route>
      <Route path="/shop">
        <PublicLayout><Shop /></PublicLayout>
      </Route>
      <Route path="/shop/:id">
        <PublicLayout><ProductDetail /></PublicLayout>
      </Route>
      <Route path="/presskit">
        <PublicLayout><Presskit /></PublicLayout>
      </Route>
      <Route path="/integritetspolicy">
        <PublicLayout><Integritetspolicy /></PublicLayout>
      </Route>
      <Route path="/villkor">
        <PublicLayout><Villkor /></PublicLayout>
      </Route>
      <Route path="/admin/setup" component={AdminSetup} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
    </>
  );
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      localization={{
        signIn: {
          start: {
            title: "Välkommen tillbaka",
            subtitle: "Logga in på ditt konto",
          },
        },
        signUp: {
          start: {
            title: "Skapa konto",
            subtitle: "Kom igång idag",
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <AppRoutes />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
