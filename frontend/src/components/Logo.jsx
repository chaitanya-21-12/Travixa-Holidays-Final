export default function Logo({ light = false }) {
    return (
        <span className="inline-flex flex-col leading-none" data-testid="brand-logo">
            <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-brass" : "text-forest"}`}>
                Travixa
            </span>
            <span className={`pt-0.5 font-mono text-[9px] uppercase tracking-[0.4em] ${light ? "text-cream/80" : "text-pine"}`}>
                Holidays
            </span>
        </span>
    );
}
