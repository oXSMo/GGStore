import React from "react";

const categories = [
  {
    id: "01",
    title: "CONSOLES",
    subtitle: "PS5 / XBOX",
    icon: "sports_esports",
    c: "0, 183, 255",
  },
  {
    id: "02",
    title: "GAMING PCS",
    subtitle: "PREBUILT RIGS",
    icon: "desktop_windows",
    c: "225, 1, 129",
  },
  {
    id: "03",
    title: "GPUS",
    subtitle: "RTX 40-SERIES",
    icon: "memory",
    c: "0, 220, 229",
  },
  {
    id: "04",
    title: "RAM",
    subtitle: "DDR5 RGB",
    icon: "developer_board",
    c: "139, 43, 255",
  },
  {
    id: "05",
    title: "SSD STORAGE",
    subtitle: "GEN4/5 NVME",
    icon: "storage",
    c: "0, 183, 255",
  },
  {
    id: "06",
    title: "KEYBOARDS",
    subtitle: "MAGNETIC RAW",
    icon: "keyboard",
    c: "255, 176, 203",
  },
  {
    id: "07",
    title: "PC CASES",
    subtitle: "DUAL CHAMBER",
    icon: "computer",
    c: "0, 220, 229",
  },
];

function CategoryCard({ id, title, subtitle, icon, c }) {
  return (
    <button
      className="w-40 max-w-52 min-w-0 shrink-0 cyber-btn group relative flex flex-col justify-center border border-[rgba(var(--c),0.4)] bg-[#0E0E1C]/80 p-2.5 text-left shadow-[0_0_8px_rgba(var(--c),0.15)] transition-all hover:border-[rgba(var(--c),1)] hover:bg-[#0E0E1C] hover:shadow-[0_0_18px_rgba(var(--c),0.45)] clip-chamfer-btn sm:w-44 md:w-48"
      style={{ "--c": c }}
    >
      <span className="hud-notch hud-notch-tl"></span>
      <span className="hud-notch hud-notch-br"></span>

      <div className="mb-1.5 flex w-full items-center justify-between px-0.5">
        <span className="font-['Space_Mono'] text-[8px] font-medium leading-3 tracking-[0.08em] text-[rgba(var(--c),0.7)]">
          [SYS_{id}]
        </span>
        <span className="w-1.5 animate-pulse  h-1.5 rounded-full transition-all bg-[rgba(var(--c),0.5)] group-hover:bg-[rgba(var(--c),1)] shadow-[0_0_8px_2px_rgba(var(--c),0.8)]"></span>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[rgba(var(--c),0.2)] bg-[#0d0d17]/90 text-[rgba(var(--c),1)] transition-transform group-hover:scale-110">
          <span className="material-symbols-outlined text-[17px]">{icon}</span>
        </div>
        <div className="min-w-0">
          <h3 className="font-['Space_Grotesk'] text-[11px] font-bold leading-tight tracking-wide text-white sm:text-xs">
            {title}
          </h3>
          <span className="mt-0.5 block font-['Space_Mono'] text-[8px] font-medium leading-3 tracking-[0.06em] text-[#A9A9C8] sm:text-[9px]">
            {subtitle}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function CyberDeckCategories() {
  return (
    <div className=" text-white m-0 p-0 selection:bg-[#e10181] selection:text-white font-['Inter']">
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      <style>{`
        .clip-chamfer-btn { clip-path: polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px); }
        .cyber-btn { position: relative; overflow: hidden; isolation: isolate; transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1); }
        .cyber-btn::before { content: ''; position: absolute; top: 0; left: -150%; width: 100%; height: 100%; background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.03) 25%, rgba(0, 220, 229, 0.45) 50%, rgba(225, 1, 129, 0.4) 65%, transparent 100%); transform: skewX(-25deg); transition: all 0.6s ease; pointer-events: none; z-index: 1; }
        .cyber-btn:hover::before { left: 170%; }
        .cyber-btn::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at center, rgba(0, 220, 229, 0.18) 0%, transparent 70%); opacity: 0; transition: opacity 0.3s ease; pointer-events: none; z-index: 0; }
        .cyber-btn:hover::after { opacity: 1; }
        .cyber-btn:active { transform: translateY(2px) scale(0.975); box-shadow: 0 0 8px rgba(0, 183, 255, 0.4) inset !important; }
        .hud-notch { position: absolute; width: 4px; height: 4px; background: #00dce5; pointer-events: none; z-index: 2; opacity: 0.6; transition: all 0.25s ease; }
        .cyber-btn:hover .hud-notch { opacity: 1; background: #F9F871; box-shadow: 0 0 6px #F9F871; }
        .hud-notch-tl { top: 2px; left: 2px; }
        .hud-notch-br { bottom: 2px; right: 2px; }
        .category-scroller { scrollbar-width: none; -ms-overflow-style: none; }
        .category-scroller::-webkit-scrollbar { display: none; }
      `}</style>

      <section
        className="relative  py-8 sm:py-12"
        id="categories"
      >
        <div className="mx-auto px-4 sm:px-6">
          <div className="mb-5 flex flex-col justify-between gap-3 md:mb-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2.5 h-0.5 bg-[#00b7ff]"></span>
                <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#87cfff] uppercase">
                  TACTICAL ARSENAL DECK
                </span>
              </div>
              <h2 className="font-['Space_Grotesk'] text-[21px] font-bold leading-7 tracking-wide text-white sm:text-[28px] sm:leading-9">
                CYBER DECK CATEGORIES
              </h2>
            </div>
            <div className="h-px flex-1 mx-6 bg-gradient-to-r from-[#00b7ff]/60 via-[#e10181]/40 to-transparent hidden md:block"></div>
            <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8]">
              [SYS // 07 OPERATIONAL SECTORS]
            </span>
          </div>

          <div
            className="category-scroller flex w-full flex-nowrap justify-start gap-3 overflow-x-auto pb-2"
            aria-label="Product categories"
            tabIndex={0}
          >
            {categories.map((card) => (
              <CategoryCard key={card.id} {...card} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
