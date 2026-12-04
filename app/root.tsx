import { useEffect, useState } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  useLocation,
} from "react-router";
import Nav from "~/components/layout/Nav";
import Cursor from "~/components/ui/Cursor";
import { LoadingScreen } from "~/components/ui/LoadingScreen";

/* ── Core styles ── */
import "~/styles/variables.css";
import "~/styles/base.css";
import "~/styles/animations.css";
import "~/styles/cursor.css";
import "~/styles/loading.css";
import "~/styles/nav.css";

/* ── Section styles ── */
import "~/styles/hero.css";
import "~/styles/about.css";
import "~/styles/projects.css";
import "~/styles/certificates.css";
import "~/styles/skills.css";
import "~/styles/contact.css";
import "~/styles/veloura.css";
import "~/styles/sword-mediaval.css";

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isProjectPage = location.pathname.startsWith("/projects/");

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>RENO — Game Tech &amp; 3D Creator</title>

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />

        <Meta />
        <Links />
      </head>
      <body className={isProjectPage ? "route-project" : "route-home"}>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const location = useLocation();
  const isProjectPage = location.pathname.startsWith("/projects/");

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  return (
    <>
      {!isProjectPage && <LoadingScreen />}
      <Cursor />
      {!isProjectPage && <Nav />}
      <Outlet />
    </>
  );
}
