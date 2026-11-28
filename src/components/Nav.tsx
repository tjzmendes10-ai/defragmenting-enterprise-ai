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
    <header className="site-header sticky top-0 z-50 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
      >
        <a
          href="#top"
          className="font-heading text-[17px] font-bold tracking-[-0.04em] text-ink no-underline sm:text-lg"
        >
          Defragmenting<span className="hidden sm:inline"> enterprise AI</span>
        </a>
        <ul className="hidden items-center gap-7 text-[11px] text-nav-link lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="no-underline transition-colors hover:text-mint">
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
