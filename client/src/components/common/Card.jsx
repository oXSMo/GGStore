import { useEffect, useRef, useState } from "react";

/* "485000" -> "485 000 DA" */
const formatDA = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DA`;

/* Short white flash on click */
function useRipple() {
  const [active, setActive] = useState(false);
  const timer = useRef(null);

  const trigger = () => {
    setActive(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(false), 400);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return [active, trigger];
}

/* ---------- inline SVG icons ---------- */
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const BoltIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
  </svg>
);

const CartIcon = () => (
  <svg
    className="shrink-0 text-[#87cfff] transition-colors group-hover/cta:text-white"
    width="18"
    height="18"
    {...svgProps}
  >
    <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.76L20 8H6.2" />
    <circle cx="9" cy="19.5" r="1.5" />
    <circle cx="17" cy="19.5" r="1.5" />
  </svg>
);

const ExpandIcon = () => (
  <svg
    className="text-[#00dce5] transition-colors group-hover/inspect:text-white"
    width="20"
    height="20"
    {...svgProps}
  >
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);

/*  //////! Reusable polygon clip-paths !\\\\\\  */
const CARD_CLIP =
  "[clip-path:polygon(18px_0%,100%_0%,100%_calc(100%-18px),calc(100%-18px)_100%,0%_100%,0%_18px)]";
const BADGE_CLIP =
  "[clip-path:polygon(8px_0%,100%_0%,calc(100%-8px)_100%,0%_100%)]";
const BTN_CLIP =
  "[clip-path:polygon(12px_0%,100%_0%,100%_calc(100%-12px),calc(100%-12px)_100%,0%_100%,0%_12px)]";

export function CyberpunkBeastCard({
  name = "CYBERPUNK BEAST V2",
  category = "PREBUILT SYSTEM",
  tag = "ULTRA RIG",
  specs = "RTX 4080 SUPER 16GB, Intel Core i9-14900KS, 64GB DDR5 6400MHz, 2TB Gen4 SSD, 360mm AIO Liquid Loop",
  image = "https://lh3.googleusercontent.com/aida-public/AB6AXuAQzuHyvsWkQ5NPbE7jYYAuWRAoJ5A1x7EcuistxMkMn7hfhkCi01tn-COgz0LBxgse60MiNykpz6zrf8h0mQAh7uV54U4_d70VYvUx96ERpAb0Zhd9mKDVNMLbXFLH3ONVJus5vuegQFYqcLtzCNgFRG6la01dCy-ueY8pXD9ZPz2TiwO5rEML40jYn85AbPbmH9OL1jZtMVpvNJjJezGRVXDxETODhqIHlqL2PtM",
  price = 485000,
  oldPrice = 570000,
  stockLabel = "IN STOCK",
  depot = "ALGIERS CENTRAL // READY TO DISPATCH",
  onAddToCart,
  onInspect,
}) {
  const [cartRipple, triggerCart] = useRipple();
  const [inspectRipple, triggerInspect] = useRipple();

  const discount =
    oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;

  return (
    /* Gradient border shell */
    <div
      className={`group/card relative w-full min-w-0 bg-gradient-to-br from-[#00b7ff] via-[#8B2BFF]/50 to-[#e10181] p-[1.5px] font-sans transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${CARD_CLIP}`}
    >
      {/* Card surface - tighter padding and gap */}
      <article
        className={`relative flex w-full min-w-0 flex-col gap-3 overflow-hidden border border-white/5 bg-[#0e0e1c]/95 p-3 backdrop-blur-xl sm:p-4.5 ${CARD_CLIP}`}
      >
        {/* Scanlines overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,220,229,0.04)_50%)] bg-[length:100%_4px] opacity-40" />

        {/* Telemetry */}
        <div className="relative z-10 flex select-none items-center justify-between pointer-events-none font-mono text-[9px] font-medium leading-[10px] tracking-[0.08em] text-[#A9A9C8]/60">
          <div className="flex items-center gap-1 text-[#87cfff]/80">
            <span className="inline-block h-1 w-1 animate-ping bg-[#87cfff] motion-reduce:animate-none" />
            <span>[SYS_NODE_01]</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>TERMINAL // 02</span>
            <span className="text-[#00dce5]">✚</span>
          </div>
        </div>

        {/* Image bay */}
        <div className="group/bay relative flex h-32 w-full items-center justify-center overflow-hidden rounded-[2px] border border-[#87cfff]/20 bg-[#0d0d17] sm:h-48 lg:h-64">
          {/* Badges */}

          <div className="absolute z-20 w-full h-fit top-3 px-2.5  flex  justify-between gap-2">
            {discount > 0 ? (
              <div
                className={`flex items-center gap-1 bg-[#F9F871] px-1.5 py-0.5 font-mono text-[8px] font-bold leading-3 tracking-[0.05em] text-[#0E0E1C] sm:px-2 sm:text-[9px] ${BADGE_CLIP}`}
              >
                <BoltIcon />
                <span>-{discount}% SALE</span>
              </div>
            ) : (
              <span />
            )}

            <div
              className={`flex items-center gap-1 border border-[#87cfff]/40 bg-[#292934] px-1.5 py-0.5 font-mono text-[8px] font-medium leading-3 tracking-[0.05em] text-[#87cfff] sm:px-2 sm:text-[9px] ${BADGE_CLIP}`}
            >
              <span className="inline-block h-1 w-1 bg-[#00dce5]" />
              <span>{tag}</span>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,220,229,0.25)_0%,rgba(139,43,255,0.15)_45%,transparent_75%)]" />
          <div className="pointer-events-none absolute left-1.5 top-1.5 h-1.5 w-1.5 border-l border-t border-[#00dce5]" />
          <div className="pointer-events-none absolute right-1.5 top-1.5 h-1.5 w-1.5 border-r border-t border-[#e10181]" />
          <div className="pointer-events-none absolute bottom-1.5 left-1.5 h-1.5 w-1.5 border-b border-l border-[#87cfff]" />
          <div className="pointer-events-none absolute bottom-1.5 right-1.5 h-1.5 w-1.5 border-b border-r border-[#00dce5]" />

          <img
            className="relative z-10 h-full w-full object-contain p-2 drop-shadow-[0_6px_12px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover/bay:scale-105 motion-reduce:group-hover/bay:scale-100"
            src={image}
            alt={name}
          />

          <div className="pointer-events-none absolute bottom-1 right-2 z-20 font-mono text-[8px] font-medium leading-[10px] tracking-[0.08em] text-[#A9A9C8]/40">
            SPEC_INDEX_REV4
          </div>
        </div>

        {/* Identity */}
        <div className="relative z-10 flex flex-col gap-1">
          <div className="flex items-center justify-between font-mono text-[9px] leading-3 tracking-[0.08em] text-[#A9A9C8]">
            <span className="font-bold text-[#00dce5]">{category}</span>
          </div>
          <h1 className="font-display py-1 text-sm font-bold uppercase leading-4 tracking-[0.04em] text-[#87cfff] transition-colors duration-200 group-hover/card:text-white sm:text-lg sm:leading-5">
            {name}
          </h1>
          <p className="border-l-2 border-[#87cfff]/40 py-0.5 pl-2 text-[10.5px] leading-snug text-[#bdc8d2da]">
            {specs}
          </p>
        </div>

        {/* Stock */}

        {/* Pricing */}
        <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-x-2 border-t border-[#87cfff]/20 pt-1.5">
          <div className="flex flex-col items-start py-1">
            <span className="font-mono text-[8px] font-bold leading-3 tracking-wider text-[#e10181]">
              TACTICAL RATE
            </span>
            <span className="font-mono pt-0.5 text-base font-bold leading-4.5 tracking-[0.04em] text-[#ffb0cb] drop-shadow-[0_0_8px_rgba(255,46,151,0.6)] sm:text-[22px]">
              {formatDA(price)}
            </span>
          </div>

          <div className="flex flex-col">
            {discount > 0 && (
              <>
                <span className="font-mono text-[8px] font-medium leading-3 tracking-wider text-[#A9A9C8]">
                  BASELINE VAL
                </span>
                <span className="font-mono text-xs font-medium leading-3.5 tracking-[0.05em] text-[#A9A9C8] line-through opacity-70">
                  {formatDA(oldPrice)}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="relative z-10 flex items-center gap-2 pt-0.5">
          <button
            type="button"
            className={`group/inspect relative flex-1 cursor-pointer border-0 bg-gradient-to-r from-[#00b7ff] via-[#8B2BFF] to-[#e10181] p-[1px] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white active:scale-98 ${BTN_CLIP}`}
            aria-label={`Show more about ${name}`}
            onClick={() => {
              triggerInspect();
              onInspect?.();
            }}
          >
            <span
              className={`flex h-10 w-full items-center justify-center gap-2 bg-[#0e0e1c]/95 px-3 transition-colors duration-200 group-hover/inspect:bg-transparent ${BTN_CLIP}`}
            >
              <ExpandIcon />
              <span className="font-display text-xs font-bold leading-4 tracking-[0.05em] text-white">
                SHOW MORE
              </span>
            </span>
            {inspectRipple && (
              <span className="pointer-events-none absolute inset-0 animate-pulse bg-white/10 motion-reduce:animate-none" />
            )}
          </button>
          <button
            type="button"
            className={`group/cta relative h-10 w-10 shrink-0 cursor-pointer border-0 bg-gradient-to-r from-[#00b7ff] via-[#8B2BFF] to-[#e10181] p-[1px] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white active:scale-98 ${BTN_CLIP}`}
            aria-label={`Add ${name} to Cart`}
            onClick={() => {
              triggerCart();
              onAddToCart?.();
            }}
          >
            <span
              className={`flex h-full w-full items-center justify-center bg-[#0e0e1c]/95 transition-colors duration-200 group-hover/cta:bg-transparent ${BTN_CLIP}`}
            >
              <CartIcon />
            </span>
            {cartRipple && (
              <span className="pointer-events-none absolute inset-0 animate-pulse bg-white/10 motion-reduce:animate-none" />
            )}
          </button>
        </div>
      </article>
    </div>
  );
}
