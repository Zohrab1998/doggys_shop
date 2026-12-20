import { Paw } from "@/components/hero-decor";

// Faint paw prints, small and large, down both edges of every page. The same group of seven
// repeats every 1,100px, so long pages (home, shop) are covered as evenly as short ones; the
// box clips whatever runs past the end of the page.
const GROUP: { top: number; side: "left" | "right"; offset: number; size: number; turn: number; tone: "orange" | "blue" }[] = [
  { top: 60, side: "right", offset: 3, size: 54, turn: 24, tone: "orange" },
  { top: 200, side: "left", offset: 2, size: 96, turn: -18, tone: "blue" },
  { top: 380, side: "right", offset: 6, size: 30, turn: -32, tone: "blue" },
  { top: 540, side: "left", offset: 5, size: 44, turn: 30, tone: "orange" },
  { top: 700, side: "right", offset: 1.5, size: 110, turn: 14, tone: "orange" },
  { top: 860, side: "left", offset: 1.5, size: 28, turn: -8, tone: "blue" },
  { top: 990, side: "right", offset: 8, size: 64, turn: -24, tone: "blue" },
];
const GROUP_HEIGHT = 1100;
const REPEATS = 10;

/**
 * On wide screens it sits in front of section backgrounds (the homepage hero and the shop banner
 * used to hide it) but behind the header and footer. On phones it stays behind, so it never
 * covers product cards. Purely decorative and never catches clicks.
 */
export default function PawBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden lg:z-[5]">
      {Array.from({ length: REPEATS }, (_, r) =>
        GROUP.map((paw, i) => (
          <Paw
            key={`${r}-${i}`}
            className={`absolute ${paw.tone === "orange" ? "text-brand-orange/15" : "text-brand-blue/10"}`}
            style={{
              top: r * GROUP_HEIGHT + paw.top,
              [paw.side]: `${paw.offset}%`,
              width: paw.size,
              height: paw.size,
              transform: `rotate(${paw.turn}deg)`,
            }}
          />
        )),
      )}
    </div>
  );
}
