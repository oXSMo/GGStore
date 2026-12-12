import React from "react";

export default function GGStoreFooter() {
  return (
    <>
      {/* Font & Custom Style Injections */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

          .gg-footer .clip-chamfer-badge {
            clip-path: polygon(6px 0%, 100% 0%, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0% 100%, 0% 6px);
          }

          .gg-footer .neon-rose-glow {
            text-shadow: 0 0 8px rgba(225, 1, 129, 0.8), 0 0 20px rgba(225, 1, 129, 0.4);
          }
          
          .gg-footer .neon-cyan-glow {
            text-shadow: 0 0 8px rgba(0, 220, 229, 0.8), 0 0 20px rgba(0, 183, 255, 0.4);
          }

          .gg-footer .radar-beacon {
            position: relative;
          }
          
          .gg-footer .radar-beacon::before {
            content: '';
            position: absolute;
            inset: -2px;
            border-radius: 9999px;
            background: inherit;
            animation: radarPing 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
            pointer-events: none;
            z-index: 0;
          }

          @keyframes radarPing {
            0% { transform: scale(0.9); opacity: 0.9; }
            70% { transform: scale(2.4); opacity: 0; }
            100% { transform: scale(2.6); opacity: 0; }
          }

          .gg-footer .material-symbols-outlined {
            font-family: 'Material Symbols Outlined';
            font-weight: normal;
            font-style: normal;
            font-size: 24px;
            line-height: 1;
            letter-spacing: normal;
            text-transform: none;
            display: inline-block;
            white-space: nowrap;
            word-wrap: normal;
            direction: ltr;
            -webkit-font-smoothing: antialiased;
          }
        `}
      </style>

      <footer
        className="gg-footer bg-[#0d0d17] text-[#00dce5] docked full-width relative border-t border-[#87cfff]/40 shadow-[0_-8px_24px_rgba(0,183,255,0.15)] z-20 font-['Inter']"
        id="contact"
      >
        <div className="w-full px-6 py-12 max-w-[1200px] mx-auto flex flex-col gap-8">
          {/* Top Grid in Terminal Style */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#87cfff]/20">
            {/* Brand & Mission Column */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2 font-['Space_Grotesk'] text-[20px] leading-[28px] tracking-[0.03em] font-semibold text-[#e10181]">
                <span className="text-[#e10181] neon-rose-glow">GG</span>
                <span className="text-[#00b7ff] neon-cyan-glow">STORE</span>
                <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#00dce5] px-2 py-0.5 border border-[#00dce5]/40 clip-chamfer-badge ml-2">
                  DZ HUB
                </span>
              </div>
              <p className="font-['Inter'] text-[14px] leading-[20px] font-normal text-[#A9A9C8] max-w-sm">
                Algeria's premier high-performance hardware depot. Specializing
                in bespoke liquid-cooled gaming rigs, flagship graphics cards,
                and competitive peripherals.
              </p>
              <div className="flex items-center gap-4 text-[#A9A9C8] pt-2">
                <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium flex items-center gap-1.5 text-[#00dce5] font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#00dce5] radar-beacon"></span>
                  ALL SYSTEMS OPERATIONAL
                </span>
              </div>
            </div>

            {/* Links Column */}
            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-white uppercase tracking-wider mb-2 border-b border-[#87cfff]/30 pb-1">
                NAVIGATION INDEX
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Hardware Catalog", href: "#store" },
                  { label: "System Configurator", href: "#categories" },
                  { label: "Deals & Clearance", href: "#deals" },
                  { label: "Telemetry & Support", href: "#contact" },
                  { label: "Dispatch Protocol", href: "#dispatch" },
                  { label: "Privacy Policy", href: "#privacy" },
                ].map((link, idx) => (
                  <a
                    key={idx}
                    className="text-[#A9A9C8] hover:text-[#87cfff] font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium transition-colors duration-200 hover:drop-shadow-[0_0_8px_rgba(0,220,229,0.6)]"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Comms & Dispatch Badges */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-white uppercase tracking-wider mb-2 border-b border-[#87cfff]/30 pb-1">
                COMMS TERMINAL
              </span>
              <div className="flex flex-col gap-2 font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium">
                <a
                  className="text-[#A9A9C8] hover:text-[#00dce5] flex items-center gap-2"
                  href="https://wa.me/213555000000"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="material-symbols-outlined text-[16px] text-[#00dce5]">
                    chat
                  </span>
                  <span>WhatsApp: +213 555-GG-STORE</span>
                </a>
                <a
                  className="text-[#A9A9C8] hover:text-[#ffb0cb] flex items-center gap-2"
                  href="#"
                >
                  <span className="material-symbols-outlined text-[16px] text-[#ffb0cb]">
                    photo_camera
                  </span>
                  <span>Instagram: @ggstore.dz</span>
                </a>
                <div className="text-[#A9A9C8] flex items-center gap-2 pt-1">
                  <span className="material-symbols-outlined text-[16px] text-[#F9F871]">
                    pin_drop
                  </span>
                  <span>Algiers / Oran / Constantine Hubs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Status & Copyright Strip */}
          <div className="flex flex-col md:flex-row items-center justify-between text-[#A9A9C8] font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium gap-4">
            <div>
              © 2025 GG STORE. ALL SYSTEMS OPERATIONAL. HIGH-PERFORMANCE GAMING
              RIGS & GEAR.
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[#87cfff] font-bold">
                PAYMENT: CASH ON DELIVERY / EDDAHABIA / CIB
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
