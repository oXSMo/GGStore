import React from "react";

const marqueeItems = [
  { text: "100% ORIGINAL GEAR", icon: "verified", color: "#00b7ff" },
  {
    text: "EXPRESS 58 WILAYAS DELIVERY",
    icon: "local_shipping",
    color: "#00dce5",
  },
  { text: "2-YEAR OFFICIAL WARRANTY", icon: "security", color: "#ffb0cb" },
];

// How many times the item set repeats inside ONE group.
// Each group is also stretched to at least 100% of the container width,
// so zooming out never leaves an empty gap.
const REPEATS = 4;

// Higher = slower. Change this single value to adjust the speed.
const DURATION = "40s";

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="belt-marquee-group" aria-hidden={hidden || undefined}>
      {Array.from({ length: REPEATS }).flatMap((_, round) =>
        marqueeItems.map((item) => (
          <div
            key={`${round}-${item.text}`}
            className="flex shrink-0 items-center gap-3 px-8 border-r border-white/10"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ color: item.color }}
            >
              {item.icon}
            </span>
            <span className="font-['Space_Mono'] text-[13px] leading-[18px] font-bold tracking-widest text-[#E2E2E2] uppercase whitespace-nowrap">
              {item.text}
            </span>
          </div>
        )),
      )}
    </div>
  );
}

export default function BeltMarquee() {
  return (
    <div className="w-full bg-[#0A0A0F] border-y border-white/10 py-3 overflow-hidden">
      <style>{`
        .belt-marquee {
          display: flex;
          overflow: hidden;
          user-select: none;
          --belt-duration: ${DURATION};
        }

        /* Two identical groups sit side by side.
           Each one slides left by exactly its own width, so when the
           animation restarts the picture is identical = seamless loop. */
        .belt-marquee-group {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-around;
          min-width: 100%;
          animation: belt-scroll var(--belt-duration) linear infinite;
          will-change: transform;
        }

        @keyframes belt-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-100%); }
        }

        /* Pause on hover (delete this rule if you don't want it) */
        .belt-marquee:hover .belt-marquee-group {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .belt-marquee-group { animation: none; }
        }
      `}</style>

      <div className="belt-marquee">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
