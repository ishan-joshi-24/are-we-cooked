import Link from "next/link";
import { Flame } from "lucide-react";

export function NavHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex shrink-0 items-center gap-1.5">
          <Flame className="h-5 w-5 text-orange-500" />
          <span className="text-base font-bold tracking-tight sm:text-lg">
            Are We Cooked?
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-6">
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>
          <Link
            href="/professions"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Professions
          </Link>
          <Link
            href="/about"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
