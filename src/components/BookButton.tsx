import { site } from "@/site.config";

const label = "Book a 30-minute pilot review";

/**
 * Shows "Coming soon" until site.bookingUrl is set, then becomes a real link.
 */
export function BookButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  const live = site.bookingUrl.length > 0;
  const base =
    size === "lg"
      ? "inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full px-7 py-4 text-base font-medium sm:text-lg"
      : "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium";

  if (live) {
    return (
      <a
        href={site.bookingUrl}
        className={`${base} bg-accent text-bg transition-opacity hover:opacity-90`}
      >
        {size === "lg" ? label : "Book a review"}
      </a>
    );
  }

  return (
    <span
      role="link"
      aria-disabled="true"
      className={`${base} cursor-not-allowed border border-accent/50 text-ink`}
    >
      <span>{size === "lg" ? label : "Book a review"}</span>
      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-accent">
        {size === "lg" ? (
          "Coming soon"
        ) : (
          <>
            <span className="sm:hidden">Soon</span>
            <span className="hidden sm:inline">Coming soon</span>
          </>
        )}
      </span>
    </span>
  );
}
