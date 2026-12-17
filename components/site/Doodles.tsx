/**
 * Small hand-drawn accents placed around photos and cards. All are decorative
 * (hidden from assistive tech), take their colour from `currentColor`, and are
 * positioned by the caller through `className`. Pass `draw` to have the strokes
 * draw themselves on load.
 */
type DoodleProps = { className?: string; draw?: boolean; style?: React.CSSProperties };

function Doodle({ viewBox, paths, className = "", draw, style, fill = false }: DoodleProps & { viewBox: string; paths: string[]; fill?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none absolute ${className}`}
      style={style}
    >
      {paths.map((d) => (
        <path key={d} d={d} pathLength={draw ? 1 : undefined} className={draw ? "arc-draw" : undefined} />
      ))}
    </svg>
  );
}

/** Three short strokes fanning outward, like a spark. */
export function Sparks(props: DoodleProps) {
  return <Doodle {...props} viewBox="0 0 48 48" paths={["M31 36 L24 15", "M20 40 L5 29", "M40 28 L43 9"]} />;
}

/** A loose wavy line. */
export function Squiggle(props: DoodleProps) {
  return <Doodle {...props} viewBox="0 0 64 28" paths={["M4 18 C10 2, 18 30, 26 14 S42 2, 48 16 S58 22, 60 10"]} />;
}

/** The logo's dome, sketched as two quick outlines. */
export function DomeDoodle(props: DoodleProps) {
  return (
    <Doodle
      {...props}
      viewBox="0 0 64 52"
      paths={[
        "M4 48 C4 32 15 27 22 22 C28 18 30 10 32 4 C34 10 36 18 42 22 C49 27 60 32 60 48",
        "M16 48 C17 39 23 36 27 33 C30 31 31 28 32 24 C33 28 34 31 37 33 C41 36 47 39 48 48",
      ]}
    />
  );
}

/** A small outlined heart. */
export function HeartDoodle(props: DoodleProps) {
  return <Doodle {...props} viewBox="0 0 48 46" paths={["M24 41 C8 29 4 19 10 12 C15 7 22 9 24 16 C26 9 33 7 38 12 C44 19 40 29 24 41 Z"]} />;
}

/** A soft wave that carries one section's colour into the next. `flip` puts the fill on top. */
export function Wave({ from = "bg-paper", fill = "fill-blush", flip = false }: { from?: string; fill?: string; flip?: boolean }) {
  return (
    <div aria-hidden="true" className={`${from} ${flip ? "-mt-px" : "-mb-px"}`}>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className={`block h-8 w-full sm:h-12 lg:h-[70px] ${fill} ${flip ? "rotate-180" : ""}`}>
        <path d="M0,70 V38 C180,6 340,2 520,24 C720,48 860,58 1040,34 C1200,12 1330,10 1440,30 V70 Z" />
      </svg>
    </div>
  );
}
