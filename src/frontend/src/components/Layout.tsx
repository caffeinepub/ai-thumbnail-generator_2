import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  /** Show minimal header with back navigation */
  compact?: boolean;
}

function Header({ compact }: { compact?: boolean }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header
      className="sticky top-0 z-40 bg-card border-b border-border shadow-card"
      data-ocid="app-header"
    >
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 transition-smooth hover:opacity-80 min-w-0"
          aria-label="AI Thumbnail Generator — Home"
        >
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 shadow-glow-red">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground text-sm tracking-tight leading-none truncate">
            ThumbGenius <span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Right slot — step indicator on non-home routes */}
        {!isHome && !compact && (
          <nav
            aria-label="Progress"
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <StepDot active={location.pathname === "/create"} label="Input" />
            <div className="w-4 h-px bg-border" />
            <StepDot active={location.pathname === "/result"} label="Result" />
          </nav>
        )}
      </div>
    </header>
  );
}

function StepDot({ active, label }: { active: boolean; label: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1",
        active ? "text-primary" : "text-muted-foreground",
      )}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          active ? "bg-primary" : "bg-border",
        )}
      />
      {label}
    </span>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="bg-card border-t border-border mt-auto py-4"
      data-ocid="app-footer"
    >
      <div className="max-w-2xl mx-auto px-4 text-center text-xs text-muted-foreground">
        © {year}.{" "}
        <a
          href={utmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors-fast underline-offset-2 hover:underline"
        >
          Built with love using caffeine.ai
        </a>
      </div>
    </footer>
  );
}

export function Layout({ children, className, compact }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header compact={compact} />
      <main className={cn("flex-1 flex flex-col", className)}>{children}</main>
      <Footer />
    </div>
  );
}
