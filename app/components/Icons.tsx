import type { IconName } from "@/lib/landing-content";

/** Simple outline icons (stroke = currentColor) for the feature cards. Decorative, so aria-hidden. */
const paths: Record<IconName, React.ReactNode> = {
  growth: (
    <>
      <path d="M5 38V26" />
      <path d="M16 38V18" />
      <path d="M27 38V22" />
      <path d="M38 38V8" />
      <path d="M4 42h38" />
    </>
  ),
  vaccine: (
    <>
      <path d="M30 6l12 12" />
      <path d="M34 10l-4 4" />
      <path d="M36 12L16 32l-6 2 2-6L32 8" />
      <path d="M10 34l-6 6" />
      <path d="M22 26l-4-4" />
      <path d="M27 21l-4-4" />
    </>
  ),
  food: (
    <>
      <path d="M24 14c-3-4-12-4-14 4-2 9 4 22 14 22s16-13 14-22c-2-8-11-8-14-4z" />
      <path d="M24 14c0-4 2-7 6-8" />
    </>
  ),
  mother: (
    <>
      <path d="M24 40S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 22-18 22z" />
      <path d="M12 24h7l3-6 4 10 3-4h7" />
    </>
  ),
  vault: (
    <>
      <path d="M24 4l16 6v12c0 10-7 17-16 20C15 39 8 32 8 22V10z" />
      <path d="M17 24l5 5 9-10" />
    </>
  ),
  voice: (
    <>
      <rect x="17" y="5" width="14" height="23" rx="7" />
      <path d="M10 24a14 14 0 0 0 28 0" />
      <path d="M24 38v6" />
      <path d="M17 44h14" />
    </>
  ),
};

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="44"
      height="44"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
