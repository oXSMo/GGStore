import React from "react";

export default function WhyGGStore() {
  return (
    <>
      {/* Font & Custom Style Injections */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

          .gg-why-section .clip-chamfer-card {
            clip-path: polygon(18px 0%, 100% 0%, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0% 100%, 0% 18px);
          }

          .gg-why-section .material-symbols-outlined {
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

      <section className="gg-why-section py-20 relative  font-['Inter'] ">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Header Section */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-[#87cfff] font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium uppercase mb-3">
              <span className="material-symbols-outlined text-[16px]">
                shield_person
              </span>
              <span>CORE INTEGRITY PROTOCOL</span>
            </div>
            <h2 className="font-['Space_Grotesk'] text-[40px] leading-[48px] tracking-[0.06em] font-bold text-white mb-3">
              WHY THE PROS TRUST GG STORE
            </h2>
            <p className="font-['Inter'] text-[16px] leading-[24px] font-normal text-[#A9A9C8]">
              Engineered from the ground up for enthusiasts who require
              authentic parts, uncompromising performance, and zero downtime.
            </p>
          </div>

          {/* 3 HUD Terminal Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Module 1: Authentic Hardware */}
            <div className="bg-[#0E0E1C]/80 border border-[#87cfff]/40 clip-chamfer-card p-6 relative group hover:border-[#00b7ff] hover:shadow-[0_0_24px_rgba(0,183,255,0.35)] transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="w-12 h-12 rounded bg-[#00b7ff]/10 border border-[#00b7ff]/30 flex items-center justify-center text-[#00b7ff]">
                  <span className="material-symbols-outlined text-[28px]">
                    verified_user
                  </span>
                </span>
                <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8]">
                  PARAM // AUTH_01
                </span>
              </div>
              <h3 className="font-['Space_Grotesk'] text-[28px] leading-[36px] tracking-[0.04em] font-bold text-white mb-2 uppercase">
                AUTHENTIC HARDWARE
              </h3>
              <p className="font-['Inter'] text-[16px] leading-[24px] font-normal text-[#A9A9C8] leading-relaxed">
                100% Genuine components straight from verified global
                distributors. Every box is sealed with authentic serial numbers
                and official 2-year manufacturer warranties.
              </p>
              <div className="mt-4 pt-3 border-t border-[#87cfff]/20 flex items-center gap-2 text-[#87cfff] font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                <span>GUARANTEED FACTORY SEAL</span>
              </div>
            </div>

            {/* Module 2: Warp-Speed Dispatch */}
            <div className="bg-[#0E0E1C]/80 border border-[#e10181]/40 clip-chamfer-card p-6 relative group hover:border-[#e10181] hover:shadow-[0_0_24px_rgba(225,1,129,0.35)] transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="w-12 h-12 rounded bg-[#e10181]/10 border border-[#e10181]/30 flex items-center justify-center text-[#ffb0cb]">
                  <span className="material-symbols-outlined text-[28px]">
                    rocket_launch
                  </span>
                </span>
                <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8]">
                  PARAM // LOGISTICS_58
                </span>
              </div>
              <h3 className="font-['Space_Grotesk'] text-[28px] leading-[36px] tracking-[0.04em] font-bold text-white mb-2 uppercase">
                WARP-SPEED DISPATCH
              </h3>
              <p className="font-['Inter'] text-[16px] leading-[24px] font-normal text-[#A9A9C8] leading-relaxed">
                Lightning-fast and fully insured door-to-door delivery spanning
                all 58 Algerian Wilayas. Real-time SMS tracking updates and
                secure packaging protection.
              </p>
              <div className="mt-4 pt-3 border-t border-[#e10181]/20 flex items-center gap-2 text-[#ffb0cb] font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium">
                <span className="material-symbols-outlined text-[14px]">
                  local_shipping
                </span>
                <span>24H / 48H EXPRESS TRANSIT</span>
              </div>
            </div>

            {/* Module 3: Elite Tech Support */}
            <div className="bg-[#0E0E1C]/80 border border-[#00dce5]/40 clip-chamfer-card p-6 relative group hover:border-[#00dce5] hover:shadow-[0_0_24px_rgba(0,220,229,0.35)] transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="w-12 h-12 rounded bg-[#00dce5]/10 border border-[#00dce5]/30 flex items-center justify-center text-[#00dce5]">
                  <span className="material-symbols-outlined text-[28px]">
                    support_agent
                  </span>
                </span>
                <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#A9A9C8]">
                  PARAM // COMM_HUB
                </span>
              </div>
              <h3 className="font-['Space_Grotesk'] text-[28px] leading-[36px] tracking-[0.04em] font-bold text-white mb-2 uppercase">
                ELITE TECH SUPPORT
              </h3>
              <p className="font-['Inter'] text-[16px] leading-[24px] font-normal text-[#A9A9C8] leading-relaxed">
                Direct access to hardcore PC builders and gaming specialists.
                Quick hardware troubleshooting and setup guidance via direct
                WhatsApp, Discord, or phone.
              </p>
              <div className="mt-4 pt-3 border-t border-[#00dce5]/20 flex items-center gap-2 text-[#00dce5] font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium">
                <span className="material-symbols-outlined text-[14px]">
                  headset_mic
                </span>
                <span>ACTIVE 7 DAYS A WEEK</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
