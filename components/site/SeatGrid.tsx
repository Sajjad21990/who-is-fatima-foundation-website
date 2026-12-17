import { impact, super20Remaining } from "@/lib/config/impact";

/** The twenty SUPER 20 seats, filled ones in red. */
export function SeatGrid() {
  return (
    <div
      role="img"
      aria-label={`${impact.super20Enrolled} of ${impact.super20Capacity} SUPER 20 seats are filled; ${super20Remaining} remain.`}
      className="grid grid-cols-10 gap-2 sm:gap-3"
    >
      {Array.from({ length: impact.super20Capacity }, (_, seat) => (
        <svg key={seat} viewBox="0 0 20 26" className="h-auto w-full" aria-hidden="true">
          <path
            d="M1,25 V9.7 C1,6.5 3.9,5 6.4,4 C8.2,3.3 9.5,2.1 10,1 C10.5,2.1 11.8,3.3 13.6,4 C16.1,5 19,6.5 19,9.7 V25 Z"
            className={seat < impact.super20Enrolled ? "fill-flame stroke-flame" : "fill-white stroke-crimson/35"}
            strokeWidth="1.25"
          />
        </svg>
      ))}
    </div>
  );
}
