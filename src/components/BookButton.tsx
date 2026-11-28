import { site } from "@/site.config";

const label = "Book a 30-minute pilot review";

/**
 * Shows "Coming soon" until site.bookingUrl is set, then becomes a real link.
 * Large: the portfolio's filled coral button. Small: its outlined nav button.
 */
export function BookButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  const live = site.bookingUrl.length > 0;

  if (size === "sm") {
    if (live) {
      return (
        <a href={site.bookingUrl} className="btn-outline no-underline">
          Book a review
        </a>
      );
    }
    return (
      <span role="link" aria-disabled="true" className="btn-outline cursor-not-allowed">
        Book a review
        <span className="font-semibold uppercase tracking-[0.13em] text-accent">
          <span className="sm:hidden">Soon</span>
          <span className="hidden sm:inline">Coming soon</span>
        </span>
      </span>
    );
  }

  if (live) {
    return (
      <a href={site.bookingUrl} className="btn-primary no-underline">
        {label}
        <Arrow />
      </a>
    );
  }

  return (
    <span role="link" aria-disabled="true" className="btn-primary flex-wrap justify-center cursor-not-allowed">
      {label}
      <span className="rounded-[2px] bg-bg/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.13em]">
        Coming soon
      </span>
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M6 18 18 6M6 6h12v12" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
