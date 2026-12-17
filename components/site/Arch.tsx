import Image from "next/image";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

/**
 * Crop shapes shared across the site: the pointed arch from the logo and the
 * soft organic shapes. Coordinates are fractions of the element's box, so one
 * definition fits any size. Rendered once in the root layout; apply with the
 * `.arch`, `.blob-1`, `.blob-2`, `.card-cut` and `.panel-cut` classes.
 */
export function ShapeDefs() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
      <defs>
        <clipPath id="wf-arch" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V.36 C0,.23 .16,.165 .3,.125 C.4,.095 .47,.05 .5,0 C.53,.05 .6,.095 .7,.125 C.84,.165 1,.23 1,.36 V1 Z" />
        </clipPath>
        <clipPath id="wf-blob-1" clipPathUnits="objectBoundingBox">
          <path d="M.06,.32 C.02,.14 .16,.03 .34,.05 C.5,.07 .6,0 .78,.04 C.94,.08 1,.24 .97,.42 C.95,.58 1,.74 .9,.88 C.8,1 .62,.96 .46,.97 C.3,.98 .14,1 .06,.86 C-.01,.72 .1,.52 .06,.32 Z" />
        </clipPath>
        <clipPath id="wf-blob-2" clipPathUnits="objectBoundingBox">
          <path d="M.1,.14 C.24,0 .5,.06 .68,.03 C.86,0 .98,.12 .97,.32 C.96,.5 1,.68 .93,.84 C.84,1 .62,.95 .44,.97 C.26,.99 .08,.98 .03,.8 C-.02,.62 .05,.46 .03,.32 C.02,.24 .04,.2 .1,.14 Z" />
        </clipPath>
        {/* Photo on the right of a card, with a soft left edge. */}
        <clipPath id="wf-card-cut" clipPathUnits="objectBoundingBox">
          <path d="M.24,0 H1 V1 H.32 C.12,.9 0,.7 .08,.5 C.14,.32 .08,.14 .24,0 Z" />
        </clipPath>
        {/* Colour panel on the left of a banner, with a soft right edge. */}
        <clipPath id="wf-panel-cut" clipPathUnits="objectBoundingBox">
          <path d="M0,0 H.8 C.92,.12 1,.3 .94,.5 C.88,.72 .98,.88 .84,1 H0 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** A photo cropped to one of the site shapes. `className` must size and position it (relative or absolute). */
export function ShapedPhoto({
  src,
  alt,
  sizes,
  preload,
  settle = false,
  position = "center",
  shape = "arch",
  className = "",
}: {
  shape?: "arch" | "blob-1" | "blob-2" | "card-cut";
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  /** Ease the photo into place as it scrolls into view. */
  settle?: boolean;
  position?: string;
  className?: string;
}) {
  return (
    <div className={`${shape} overflow-hidden bg-rose ${className}`}>
      <ImageWithFallback
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${settle ? "settle-on-scroll" : ""}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

/**
 * A wide, shallow dome point that opens a dark section in place of a straight
 * edge. Place it as the first child of the section it introduces; `from` is the
 * background colour of the section above.
 */
export function DomeEdge({ from = "bg-paper", fill = "fill-oxblood" }: { from?: string; fill?: string }) {
  return (
    <div aria-hidden="true" className={`${from} -mb-px`}>
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className={`block h-12 w-full sm:h-20 lg:h-[110px] ${fill}`}>
        <path d="M0,110 C330,110 560,96 640,62 C690,40 710,18 720,0 C730,18 750,40 800,62 C880,96 1110,110 1440,110 Z" />
      </svg>
    </div>
  );
}

/**
 * The dome from the logo, without the wordmark. /logo-mark.png is cut from
 * /logo.png, whose stacked wordmark is unreadable at header size. `light` turns it white for
 * dark backgrounds, where the logo's own dark red edge would disappear.
 */
export function LogoMark({ width = 56, light = false }: { width?: number; light?: boolean }) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={1100}
      height={616}
      sizes={`${width}px`}
      style={{ width, height: "auto" }}
      className={`block shrink-0 ${light ? "brightness-0 invert" : ""}`}
    />
  );
}
