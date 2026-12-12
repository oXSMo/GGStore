import React from "react";

export default function HeroSection() {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden px-0 text-white selection:bg-[#e10181] selection:text-white font-['Inter'] sm:px-4 xl:px-6">
      {/* Fonts & Icons */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      {/* Preserved Custom CSS Effects */}
      <style>{`
        .clip-chamfer-btn { clip-path: polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px); }
        .clip-chamfer-badge { clip-path: polygon(6px 0%, 100% 0%, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0% 100%, 0% 6px); }
        .neon-text-glow { text-shadow: 0 0 10px rgba(0, 183, 255, 0.7), 0 0 25px rgba(225, 1, 129, 0.5); }
        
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
      `}</style>

      <div className="flex min-w-0 max-w-4xl flex-col gap-6 sm:gap-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-[#00dce5]/40 bg-[#0E0E1C]/70 px-3 py-1 clip-chamfer-badge w-fit shadow-[0_0_12px_rgba(0,220,229,0.2)]">
          <span className="w-2 h-2 rounded-full bg-[#e10181] animate-pulse"></span>
          <span className="font-['Space_Mono'] text-[9px] leading-[14px] font-medium tracking-wider text-[#00dce5] uppercase sm:text-[11px]">
            ALGERIA'S APEX GAMING RIG ARCHITECTURE
          </span>
        </div>

        {/* Title */}
        <h1 className="font-['Space_Grotesk'] text-4xl leading-[0.95] font-bold tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-[86px]">
          LEVEL UP <br />
          <span className="bg-gradient-to-r from-[#00b7ff] via-[#00dce5] to-[#e10181] bg-clip-text text-transparent neon-text-glow">
            YOUR SETUP
          </span>
        </h1>

        {/* Description */}
        <p className="max-w-xl text-base leading-7 text-[#A9A9C8] sm:text-lg">
          Consoles, gaming PCs, and parts at the best prices. High-frequency
          compute, extreme thermal liquid architectures, and custom
          military-grade components.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-3 sm:gap-5">
          {/* Shop Now Button */}
          <a
            href="#store"
            className="cyber-btn clip-chamfer-btn flex items-center gap-2 border border-[#87cfff]/40 bg-gradient-to-r from-[#00b7ff] via-[#00dce5] to-[#e10181] px-5 py-3 text-base leading-7 font-semibold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(0,183,255,0.7)] hover:border-[#F9F871] hover:shadow-[0_0_35px_rgba(225,1,129,0.9),0_0_15px_rgba(0,220,229,0.8)] group sm:gap-3 sm:px-8 sm:py-3.5 sm:text-xl"
          >
            <span className="hud-notch hud-notch-tl"></span>
            <span className="hud-notch hud-notch-br"></span>
            <span className="relative z-10 tracking-widest font-bold">
              SHOP NOW
            </span>
            <span className="material-symbols-outlined text-[20px] relative z-10 group-hover:rotate-12 group-hover:scale-110 transition-transform">
              bolt
            </span>
          </a>

          {/* Categories Button */}
          <a
            href="#categories"
            className="cyber-btn clip-chamfer-btn flex items-center gap-1.5 border-2 border-[#00dce5]/70 bg-[#0E0E1C]/70 px-4 py-3 text-base leading-7 font-semibold tracking-wider text-[#00dce5] uppercase shadow-[0_0_14px_rgba(0,220,229,0.35)] hover:border-[#00dce5] hover:bg-[#00dce5]/20 hover:text-white hover:shadow-[0_0_24px_rgba(0,220,229,0.7)] group sm:gap-2 sm:px-7 sm:py-3.5 sm:text-xl"
          >
            <span className="hud-notch hud-notch-tl"></span>
            <span className="hud-notch hud-notch-br"></span>
            <span className="relative z-10 tracking-widest">CATEGORIES</span>
            <span className="material-symbols-outlined text-[18px] text-[#00dce5] group-hover:translate-x-1 transition-transform relative z-10">
              chevron_right
            </span>
          </a>
        </div>

        {/* Telemetry HUD */}
        <div className="mt-4 grid max-w-lg grid-cols-1 gap-3 border-t border-[#87cfff]/20 pt-6 sm:grid-cols-3">
          <div>
            <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8] block">
              SYSTEM LATENCY
            </span>
            <span className="font-['Space_Mono'] text-[14px] leading-[18px] tracking-[0.06em] font-medium text-[#00dce5]">
              0.12 MS
            </span>
          </div>
          <div>
            <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8] block">
              CATALOG STATUS
            </span>
            <span className="font-['Space_Mono'] text-[14px] leading-[18px] tracking-[0.06em] font-medium text-[#ffb0cb]">
              ACTIVE PROTOCOL
            </span>
          </div>
          <div>
            <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8] block">
              WILAYAS REACH
            </span>
            <span className="font-['Space_Mono'] text-[14px] leading-[18px] tracking-[0.06em] font-medium text-[#F9F871]">
              58 / 58 READY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
