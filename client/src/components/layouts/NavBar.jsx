import { useEffect, useRef, useState } from "react";

const DEFAULT_LINKS = [
  { label: "Home", href: "#" },
  { label: "Store", href: "#store" },
  { label: "Categories", href: "#categories" },
  { label: "Deals", href: "#deals" },
  { label: "Contact", href: "#contact" },
];

const SEARCH_CLIP =
  "[clip-path:polygon(12px_0%,100%_0%,100%_calc(100%-12px),calc(100%-12px)_100%,0%_100%,0%_12px)]";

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

const SearchIcon = () => (
  <svg className="shrink-0 text-[#87cfff]" width="18" height="18" {...svgProps}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const BellIcon = () => (
  <svg width="24" height="24" {...svgProps}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

const CartIcon = () => (
  <svg width="24" height="24" {...svgProps}>
    <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.76L20 8H6.2" />
    <circle cx="9" cy="19.5" r="1.5" />
    <circle cx="17" cy="19.5" r="1.5" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" {...svgProps}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export function GGNavbar({
  links = DEFAULT_LINKS,
  initialActive = "Home",
  cartCount = 3,
  hasNotifications = true,
  searchPlaceholder = "QUERY HARDWARE...",
  onSearch,
  onNavigate,
  onNotificationsClick,
  onCartClick,
}) {
  const [active, setActive] = useState(initialActive);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      // Always visible near the very top; otherwise show only on scroll up
      if (currentY <= 10) {
        setVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 70) {
        setVisible(false);
        setMenuOpen(false);
      } else if (currentY < lastScrollY.current) {
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (link) => {
    setActive(link.label);
    setMenuOpen(false);
    onNavigate?.(link);
  };

  const renderLinks = () =>
    links.map((link) => {
      const isActive = active === link.label;
      return (
        <a
          key={link.label}
          href={link.href}
          aria-current={isActive ? "page" : undefined}
          onClick={() => go(link)}
          className={`font-mono text-[14px] leading-[18px] font-medium tracking-[0.05em] no-underline transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#00dce5] ${
            isActive
              ? "text-[#00dce5] pb-1 border-b-2 border-[#00dce5]"
              : "text-[#A9A9C8] hover:text-white"
          }`}
        >
          {link.label}
        </a>
      );
    });

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#0e0e1c]/80 backdrop-blur-md text-[#87cfff] border-b border-[#87cfff]/30 shadow-[0_0_16px_rgba(0,183,255,0.25)] font-mono transition-transform duration-300 ease-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between w-full max-w-[1200px] mx-auto px-6 py-4">
        {/* brand */}
        <a
          href="#"
          aria-label="GG Store home"
          className="flex items-center gap-1 font-display text-[28px] leading-[36px] font-bold tracking-[0.05em] no-underline"
        >
          <span className="text-[#e10181] [text-shadow:0_0_8px_rgba(225,1,129,0.8),0_0_20px_rgba(225,1,129,0.4)]">
            GG
          </span>
          <span className="text-[#00b7ff] [text-shadow:0_0_8px_rgba(0,220,229,0.8),0_0_20px_rgba(0,183,255,0.4)]">
            STORE
          </span>
          <span className="w-1.5 h-1.5 ml-1 rounded-full bg-[#00dce5] animate-ping motion-reduce:animate-none" />
        </a>

        {/* desktop links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {renderLinks()}
        </nav>

        {/* actions */}
        <div className="flex items-center gap-4">
          <div
            className={`hidden lg:flex items-center px-3 py-1.5 bg-[#0E0E1C] border border-[#87cfff]/40 transition-colors duration-150 focus-within:border-[#e10181] ${SEARCH_CLIP}`}
          >
            <SearchIcon />
            <input
              type="text"
              placeholder={searchPlaceholder}
              aria-label="Search hardware"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSearch?.(query);
              }}
              className="w-36 px-2 bg-transparent border-0 outline-none text-white font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] placeholder:text-[#A9A9C8] placeholder:opacity-100"
            />
          </div>

          <button
            type="button"
            aria-label="Notifications"
            onClick={onNotificationsClick}
            className="relative flex items-center p-2 bg-transparent border-0 cursor-pointer text-[#A9A9C8] hover:text-[#87cfff] transition-[color,transform] duration-150 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#00dce5]"
          >
            <BellIcon />
            {hasNotifications && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#e10181] shadow-[0_0_6px_#e10181]" />
            )}
          </button>

          <button
            type="button"
            aria-label={`Cart, ${cartCount} items`}
            onClick={onCartClick}
            className="relative flex items-center p-2 bg-transparent border-0 cursor-pointer text-[#A9A9C8] hover:text-[#00dce5] transition-[color,transform] duration-150 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#00dce5]"
          >
            <CartIcon />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 rounded-full bg-[#e10181] border border-white/20 shadow-[0_0_10px_rgba(225,1,129,0.8)] text-white font-mono text-[11px] leading-[14px] font-bold tracking-[0.08em]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="relative flex md:hidden items-center p-2 bg-transparent border-0 cursor-pointer text-[#A9A9C8] hover:text-[#87cfff] transition-[color,transform] duration-150 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#00dce5]"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* mobile dropdown (below 768px) */}
      {menuOpen && (
        <nav
          className="flex md:hidden flex-col items-start gap-4 px-6 pt-4 pb-5 border-t border-[#87cfff]/15"
          aria-label="Mobile"
        >
          {renderLinks()}
        </nav>
      )}
    </header>
  );
}

/* Default export = navbar on its dark page with scrollable content to test sticky behavior */
export default function Showcase() {
  return (
    <div className="min-h-[200vh] bg-[#0d0d17] text-white">
      <GGNavbar />
    </div>
  );
}
