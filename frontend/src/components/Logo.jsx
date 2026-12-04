export const LogoMark = ({ className = "h-9 w-9" }) => (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <path
            d="M10 32 V21 C10 14.4 14.5 9.8 20 9.8 C25.5 9.8 30 14.4 30 21 V32"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
        />
        <circle cx="20" cy="19.5" r="4" fill="#C5A059" />
        <path d="M6 32 H34" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
);

export default function Logo({ light = false }) {
    return (
        <span className="flex items-center gap-2.5" data-testid="brand-logo">
            <span className={light ? "text-brass" : "text-forest"}>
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
