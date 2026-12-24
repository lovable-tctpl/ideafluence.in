import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation, resolveTheme, site, type Theme } from "@/lib/site";
import lightLogo from "@/assets/logo-light.png.asset.json";
import darkLogo from "@/assets/logo-dark.png.asset.json";

export function Brand({ theme = "light" }: { theme?: Theme }) {
  return (
    <Link to="/" aria-label="Ideafluence home" className="brand">
      <img
        className="brand-logo"
        src={theme === "dark" ? darkLogo.url : lightLogo.url}
        alt=""
        width="48"
        height="48"
      />
      <span className="min-w-0">
        <span className="brand-title block">IDEAFLUENCE</span>
        <span className="brand-tagline block">{site.tagline}</span>
      </span>
    </Link>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("ideafluence-theme");
    } catch {
      /* Restricted storage: use system preference. */
    }
    const initial = resolveTheme(saved, media.matches);
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    const onChange = () => {
      let preference: string | null = null;
      try {
        preference = localStorage.getItem("ideafluence-theme");
      } catch {
        /* System theme is still available. */
      }
      const next = resolveTheme(preference, media.matches);
      setTheme(next);
      document.documentElement.classList.toggle("dark", next === "dark");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("ideafluence-theme", next);
    } catch {
      /* Theme remains functional without storage. */
    }
  };
  const themeButton = (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  );
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <header className="border-b border-border">
        <div className="site-width site-header">
          <Brand theme={theme} />
          <nav aria-label="Main navigation" className="header-links">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="nav-link" activeOptions={{ exact: true }}>
                {item.label}
              </Link>
            ))}
            <span className="h-5 border-l border-border" />
            {themeButton}
            <Button asChild className="editorial-button">
              <Link to="/dialogues">
                Explore Dialogues <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <div className="mobile-controls flex shrink-0 items-center gap-1">
            {themeButton}
            <Button
              variant="ghost"
              size="icon"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menu && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-menu site-width"
          >
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenu(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer site-width">
        <div className="footer-grid">
          <div>
            <Brand theme={theme} />
            <p className="section-intro max-w-sm text-xs">
              An independent media and knowledge platform exploring ideas, intelligence, leadership,
              technology, business and society.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="footer-links">
            <span className="footer-title">Explore</span>
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="footer-links">
            <span className="footer-title">Find us</span>
            {[
              { label: "YouTube", url: site.youtubeUrl },
              { label: "LinkedIn", url: site.linkedinUrl },
              { label: "Instagram", url: site.instagramUrl },
              { label: "Spotify", url: null },
            ].map((platform) =>
              platform.url ? (
                <a
                  key={platform.label}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  {platform.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ) : (
                <span
                  key={platform.label}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  {platform.label}
                  <span className="text-[8px] uppercase">Coming soon</span>
                </span>
              ),
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ideafluence. All rights reserved.</span>
          <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">
            Privacy
          </Link>
          <span>Independent thinking. Meaningful perspectives.</span>
        </div>
      </footer>
    </>
  );
}
