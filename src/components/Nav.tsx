import { BookButton } from "./BookButton";

const links = [
  { href: "#tools", label: "Problem" },
  { href: "#why", label: "Why pilots stall" },
  { href: "#utility", label: "Example" },
  { href: "#defragmented", label: "Approach" },
  { href: "#review", label: "Pilot review" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a href="#top" className="font-serif text-base text-ink no-underline sm:text-lg">
          Defragmenting<span className="hidden text-accent sm:inline"> enterprise AI</span>
        </a>
        <ul className="hidden items-center gap-6 text-sm text-muted lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="no-underline transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="shrink-0">
          <BookButton size="sm" />
        </div>
      </nav>
    </header>
  );
}
