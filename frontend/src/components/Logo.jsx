export const LogoMark = ({ className = "h-9 w-9" }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <path
            d="M20 2.5 L20.95 5.1 L23.5 6 L20.95 6.9 L20 9.5 L19.05 6.9 L16.5 6 L19.05 5.1 Z"
            fill="#C5A059"
        />
        <polygon
            points="25,9.5 32.5,17 32.5,27.5 25,35 15,35 7.5,27.5 7.5,17 15,9.5"
            stroke="#C5A059"
            strokeWidth="1.8"
            strokeLinejoin="round"
        />
        <path
            d="M14.5 16.5 H25.5 M20 16.5 V29 M17.5 29 H22.5 M14.5 16.5 V18.5 M25.5 16.5 V18.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default function Logo({ light = false }) {
    return (
        <span className="flex items-center gap-2.5" data-testid="brand-logo">
            <span className={light ? "text-cream" : "text-forest"}>
                <LogoMark />
            </span>
            <span className="leading-none">
                <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-brass" : "text-forest"}`}>
                    Travixa
                </span>
                <span className={`block pt-0.5 font-mono text-[9px] uppercase tracking-[0.4em] ${light ? "text-cream/80" : "text-pine"}`}>
                    Holidays
                </span>
            </span>
        </span>
    );
}
