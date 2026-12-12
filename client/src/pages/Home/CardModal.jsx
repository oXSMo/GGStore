import React, { useState, useEffect } from 'react';

const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

  .material-symbols-outlined {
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

  /* Chamfer geometry styles */
  .clip-chamfer-btn {
    clip-path: polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px);
  }
  .clip-chamfer-card {
    clip-path: polygon(18px 0%, 100% 0%, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0% 100%, 0% 18px);
  }
  .clip-chamfer-badge {
    clip-path: polygon(6px 0%, 100% 0%, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0% 100%, 0% 6px);
  }
  
  .scanlines-overlay {
    background: linear-gradient(rgba(18, 16, 26, 0) 50%, rgba(0, 0, 0, 0.3) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 255, 0, 0.03));
    background-size: 100% 3px, 4px 100%;
    pointer-events: none;
  }

  /* Ambient Pulsing Glow Blobs */
  @keyframes pulseGlowBlue {
    0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.22; }
    50% { transform: scale(1.15) translate(-15px, 20px); opacity: 0.38; }
  }
  @keyframes pulseGlowRose {
    0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.2; }
    50% { transform: scale(1.2) translate(20px, -15px); opacity: 0.35; }
  }
  .ambient-glow-blue { animation: pulseGlowBlue 7s ease-in-out infinite; }
  .ambient-glow-rose { animation: pulseGlowRose 8.5s ease-in-out infinite; }

  .neon-text-glow { text-shadow: 0 0 10px rgba(0, 183, 255, 0.7), 0 0 25px rgba(225, 1, 129, 0.5); }
  .neon-rose-glow { text-shadow: 0 0 8px rgba(225, 1, 129, 0.8), 0 0 20px rgba(225, 1, 129, 0.4); }

  /* Telemetry Radar Beacon Pulse Ping */
  @keyframes radarPing {
    0% { transform: scale(0.9); opacity: 0.9; }
    70% { transform: scale(2.4); opacity: 0; }
    100% { transform: scale(2.6); opacity: 0; }
  }
  .radar-beacon { position: relative; }
  .radar-beacon::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 9999px;
    background: inherit;
    animation: radarPing 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
    pointer-events: none;
    z-index: 0;
  }

  /* Laser Shimmer & Complex Button Dynamics */
  @keyframes laserSheenSweep {
    0% { left: -160%; }
    25%, 100% { left: 200%; }
  }
  .cyber-btn {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .cyber-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -160%;
    width: 80%;
    height: 100%;
    background: linear-gradient(
      115deg,
      transparent 0%,
      rgba(255, 255, 255, 0.05) 20%,
      rgba(0, 220, 229, 0.75) 50%,
      rgba(255, 46, 151, 0.6) 70%,
      transparent 100%
    );
    transform: skewX(-25deg);
    pointer-events: none;
    z-index: 1;
    animation: laserSheenSweep 3.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
  .cyber-btn:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 0 25px rgba(0, 183, 255, 0.6), 0 0 45px rgba(225, 1, 129, 0.5) !important;
  }
  .cyber-btn:active {
    transform: translateY(1px) scale(0.96) !important;
    box-shadow: 0 0 12px rgba(0, 183, 255, 0.6) inset !important;
  }

  /* HUD Corner Micro-notches */
  .hud-notch {
    position: absolute;
    width: 4px;
    height: 4px;
    background: #00dce5;
    pointer-events: none;
    z-index: 2;
    opacity: 0.7;
    transition: all 0.25s ease;
  }
  .cyber-btn:hover .hud-notch {
    opacity: 1;
    background: #F9F871;
    box-shadow: 0 0 8px #F9F871;
  }
  .hud-notch-tl { top: 2px; left: 2px; }
  .hud-notch-br { bottom: 2px; right: 2px; }

  /* Accessibility: Reduced Motion Support */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
    .ambient-glow-blue, .ambient-glow-rose, .radar-beacon::before, .cyber-btn::before {
      animation: none !important;
    }
  }
`;

export default function ProductModal() {
  const [qty, setQty] = useState(1);
  const [deployStatus, setDeployStatus] = useState('idle');

  useEffect(() => {
    // Inject CSS
    const styleTag = document.createElement('style');
    styleTag.innerHTML = customStyles;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  const handleDeploy = () => {
    setDeployStatus('deploying');
    setTimeout(() => {
      setDeployStatus('deployed');
    }, 500);
  };

  const handleQtyChange = (val) => {
    const newQty = qty + val;
    if (newQty >= 1 && newQty <= 10) {
      setQty(newQty);
    }
  };

  return (
    <div className="bg-[#06060F] text-white min-h-screen relative overflow-x-hidden selection:bg-[#e10181] selection:text-white flex items-center justify-center p-6 sm:p-10 font-['Inter']">
      
      {/* Atmospheric Scanline Simulation */}
      <div className="fixed inset-0 scanlines-overlay z-40"></div>
      
      {/* Deep Ambient Atmospheric Glow Wells */}
      <div className="fixed top-[-100px] left-1/4 w-[620px] h-[620px] bg-[#8B2BFF]/25 blur-[140px] pointer-events-none rounded-full z-0 ambient-glow-rose"></div>
      <div className="fixed bottom-[-120px] right-1/4 w-[520px] h-[520px] bg-[#00b7ff]/25 blur-[130px] pointer-events-none rounded-full z-0 ambient-glow-blue"></div>

      {/* ISOLATED INTERACTIVE CYBERPUNK HUD PRODUCT MODAL */}
      <main className="relative z-10 w-full flex items-center justify-center">
        
        {/* Modal Card Shell */}
        <div className="relative w-full max-w-4xl bg-[#0E0E1C]/95 border-2 border-[#00dce5]/70 clip-chamfer-card p-6 md:p-8 shadow-[0_0_50px_rgba(0,220,229,0.35),0_0_20px_rgba(225,1,129,0.3)] overflow-hidden">
          
          {/* Atmospheric Modal Gradients & Notches */}
          <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#e10181]/20 rounded-full blur-[70px] pointer-events-none ambient-glow-rose"></div>
          <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-[#00b7ff]/20 rounded-full blur-[70px] pointer-events-none ambient-glow-blue"></div>
          <div className="hud-notch hud-notch-tl !w-2 !h-2 !bg-[#00dce5] shadow-[0_0_8px_#00dce5]"></div>
          <div className="hud-notch hud-notch-br !w-2 !h-2 !bg-[#e10181] shadow-[0_0_8px_#e10181]"></div>

          {/* Modal Header Terminal Strip */}
          <div className="flex items-center justify-between border-b border-[#87cfff]/30 pb-3 mb-6 relative z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#e10181] radar-beacon"></span>
              <span className="font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium text-[#00dce5] tracking-wider font-bold uppercase">
                PREBUILT SYSTEM
              </span>
              <span className="text-[#A9A9C8] text-xs">//</span>
              <span className="font-['Space_Mono'] text-[11px] text-[#F9F871] font-bold uppercase">
                -15% SALE
              </span>
            </div>
            <button className="cyber-btn flex items-center gap-1.5 px-3 py-1 bg-[#0d0d17]/80 border border-[#87cfff]/40 hover:border-[#e10181] text-[#A9A9C8] hover:text-[#e10181] clip-chamfer-badge transition-colors font-['Space_Mono'] text-[11px] leading-[14px] tracking-[0.08em] font-medium active:scale-95">
              <span className="material-symbols-outlined text-[16px]">close</span>
              <span>ESC / ✕</span>
            </button>
          </div>

          {/* Modal Body Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start relative z-10">
            
            {/* Left: Visual & Telemetry Badges */}
            <div className="md:col-span-5 flex flex-col gap-3">
              <div className="relative w-full h-64 md:h-72 rounded bg-[#0d0d17]/90 border border-[#87cfff]/30 overflow-hidden flex items-center justify-center">
                <img 
                  alt="CYBERPUNK BEAST V2" 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=600&h=400" 
                />
                <div className="absolute top-3 left-3 bg-[#0E0E1C]/90 border border-[#00dce5]/70 clip-chamfer-badge px-2.5 py-0.5 text-[#00dce5] font-['Space_Mono'] text-[10px] shadow-[0_0_8px_rgba(0,220,229,0.5)] flex items-center gap-1 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00dce5] radar-beacon"></span>
                  IN STOCK // 58 WILAYAS EXPRESS
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-[#0d0d17]/80 border border-[#87cfff]/20 p-2 clip-chamfer-badge">
                  <span className="font-['Space_Mono'] text-[10px] text-[#A9A9C8] block uppercase">CERTIFICATION</span>
                  <span className="font-['Space_Mono'] text-xs text-[#87cfff] font-bold uppercase">100% FACTORY SEAL</span>
                </div>
                <div className="bg-[#0d0d17]/80 border border-[#87cfff]/20 p-2 clip-chamfer-badge">
                  <span className="font-['Space_Mono'] text-[10px] text-[#A9A9C8] block uppercase">DISPATCH TIMELINE</span>
                  <span className="font-['Space_Mono'] text-xs text-[#F9F871] font-bold uppercase">24H EXPRESS</span>
                </div>
              </div>
            </div>

            {/* Right: Product Name, Specs & Tactical Order CTA */}
            <div className="md:col-span-7 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl text-white tracking-wide mb-2 neon-text-glow leading-tight uppercase">
                  CYBERPUNK BEAST V2
                </h2>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-['Space_Mono'] text-2xl text-[#e10181] neon-rose-glow font-bold">
                    485 000 DA
                  </span>
                  <span className="font-['Space_Mono'] text-[11px] text-[#A9A9C8] line-through">
                    570 000 DA
                  </span>
                </div>

                {/* Technical Specs HUD Table */}
                <div className="mb-5">
                  <div className="text-[11px] font-['Space_Mono'] text-[#00dce5] uppercase tracking-wider mb-2 flex items-center gap-1.5 font-bold">
                    <span className="material-symbols-outlined text-[14px]">tune</span>
                    <span>TECHNICAL SPECIFICATIONS MATRIX:</span>
                  </div>
                  <div className="bg-[#0d0d17]/70 border border-[#87cfff]/25 rounded p-3 text-xs space-y-1.5 font-['Space_Mono'] max-h-44 overflow-y-auto pr-2">
                    {[
                      { key: "Processor", value: "Intel Core i9-14900K (24C / 32T up to 6.0GHz)" },
                      { key: "GPU", value: "NVIDIA RTX 4080 SUPER 16GB GDDR6X OC" },
                      { key: "RAM", value: "64GB (2x32GB) DDR5 6000MHz RGB" },
                      { key: "Storage", value: "2TB PCIe 4.0 NVMe M.2 (7400MB/s)" },
                      { key: "Cooling", value: "360mm ARGB Liquid AIO Extreme Cooler" },
                      { key: "Power Supply", value: "1000W 80+ Gold Fully Modular ATX 3.0" },
                      { key: "Warranty", value: "2-Year Official GG Store Warranty" }
                    ].map((spec, idx) => (
                      <div key={idx} className="flex justify-between items-center py-1 border-b border-[#87cfff]/10 last:border-0">
                        <span className="text-[#A9A9C8] font-medium">{spec.key}</span>
                        <span className="text-[#00dce5] text-right ml-2 font-bold">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity & Order Controls */}
              <div className="pt-4 border-t border-[#87cfff]/20 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="font-['Space_Mono'] text-xs text-[#A9A9C8]">QUANTITY:</span>
                    <div className="flex items-center bg-[#0d0d17] border border-[#87cfff]/40 clip-chamfer-badge">
                      <button 
                        onClick={() => handleQtyChange(-1)}
                        className="px-2.5 py-1 text-[#A9A9C8] hover:text-[#00dce5] transition-colors font-bold text-sm active:scale-95"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 font-['Space_Mono'] text-xs text-white font-bold">{qty}</span>
                      <button 
                        onClick={() => handleQtyChange(1)}
                        className="px-2.5 py-1 text-[#A9A9C8] hover:text-[#00dce5] transition-colors font-bold text-sm active:scale-95"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="font-['Space_Mono'] text-xs text-[#00dce5] flex items-center gap-1 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00dce5] radar-beacon"></span>
                    OFFICIAL 2-YEAR WARRANTY
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {/* Add to Cart / Confirm Deploy */}
                  <button 
                    onClick={handleDeploy}
                    disabled={deployStatus !== 'idle'}
                    className="cyber-btn clip-chamfer-btn bg-gradient-to-r from-[#00658f] via-[#004563] to-[#e10181] text-white font-['Space_Grotesk'] text-sm uppercase tracking-wider py-3 px-4 shadow-[0_0_18px_rgba(0,183,255,0.6)] flex items-center justify-center gap-2 active:scale-95 disabled:opacity-80"
                  >
                    <span className="hud-notch hud-notch-tl"></span>
                    <span className="hud-notch hud-notch-br"></span>
                    <span className={`material-symbols-outlined text-[18px] ${deployStatus === 'deploying' ? 'animate-spin' : ''}`}>
                      {deployStatus === 'deploying' ? 'sync' : deployStatus === 'deployed' ? 'done' : 'add_shopping_cart'}
                    </span>
                    <span className="relative z-10 font-bold">
                      {deployStatus === 'deploying' ? 'DEPLOYING...' : deployStatus === 'deployed' ? 'DEPLOYED TO CART!' : 'CONFIRM DEPLOY'}
                    </span>
                  </button>
                  
                  {/* WhatsApp Quick Order */}
                  <a 
                    href="https://wa.me/213555000000?text=Bonjour%20GG%20STORE%2C%20je%20souhaite%20commander%20%3A%20CYBERPUNK%20BEAST%20V2%20au%20prix%20de%20485%20000%20DA.%20Est-il%20disponible%20pour%20livraison%20%3F"
                    target="_blank" 
                    rel="noreferrer"
                    className="cyber-btn clip-chamfer-btn bg-[#25D366]/20 border border-[#25D366] hover:bg-[#25D366]/30 text-[#25D366] hover:text-white font-['Space_Grotesk'] text-sm uppercase tracking-wider py-3 px-4 shadow-[0_0_12px_rgba(37,211,102,0.3)] hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    <span className="hud-notch hud-notch-tl !bg-[#25D366]"></span>
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    <span className="relative z-10 font-bold">ORDER VIA WHATSAPP</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}