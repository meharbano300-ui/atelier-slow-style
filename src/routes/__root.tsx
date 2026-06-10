import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { ShopProvider } from "@/lib/shop-store";
import { UserProvider } from "@/lib/user-store";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-eyebrow text-gold mb-6">Error 404</p>
        <h1 className="text-display text-7xl text-ink">Lost in the Atelier</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you seek has been moved or never existed.
        </p>
        <a href="/" className="mt-8 btn-luxe btn-luxe-hover inline-flex">Return Home</a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-display text-4xl text-ink">A moment of pause</h1>
        <p className="mt-3 text-sm text-muted-foreground">Something didn't load. Please try again.</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 btn-luxe btn-luxe-hover"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Maison Vera, A House of Quiet Luxury" },
      { name: "description", content: "Maison Vera is a luxury house of couture, jewelry, leather and fragrance, composed in Milan, Geneva and Paris." },
      { name: "author", content: "Maison Vera" },
      { property: "og:title", content: "Maison Vera, A House of Quiet Luxury" },
      { property: "og:description", content: "Maison Vera is a luxury house of couture, jewelry, leather and fragrance, composed in Milan, Geneva and Paris." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Maison Vera, A House of Quiet Luxury" },
      { name: "twitter:description", content: "Maison Vera is a luxury house of couture, jewelry, leather and fragrance, composed in Milan, Geneva and Paris." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/db934900-3321-464c-8e09-6f951db698b1/id-preview-2c283a33--410b500d-a779-46d6-bea8-cdf7be919879.lovable.app-1780703626830.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/db934900-3321-464c-8e09-6f951db698b1/id-preview-2c283a33--410b500d-a779-46d6-bea8-cdf7be919879.lovable.app-1780703626830.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='10' fill='%230d0d0d'/><text x='32' y='44' text-anchor='middle' font-family='Georgia,serif' font-style='italic' font-size='38' fill='%23c9a84c'>V</text><circle cx='32' cy='32' r='28' fill='none' stroke='%23c9a84c' stroke-width='1.2'/></svg>",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <ShopProvider>
          <Navbar />
          <main className="min-h-screen">
            <Outlet />
          </main>
          <Footer />
          <Toaster position="bottom-right" />
        </ShopProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}
