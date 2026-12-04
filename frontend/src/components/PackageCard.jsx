import { Link } from "react-router-dom";
import { Clock, ArrowUpRight, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { waLink } from "../lib/site";

export default function PackageCard({ p, index = 0 }) {
    const badge = p.profile?.split("·")[0]?.trim() || p.district;
    const primaryTag = p.tags?.[0] || "Rajasthan";
    const attractionsLine = (p.attractions || []).slice(0, 3).join(" · ");

    return (
        <div
            data-testid={`package-card-${p.id}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-forest/12 bg-sand/85 p-2.5 text-forest shadow-[0_12px_36px_rgba(30,47,39,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brass/50 hover:shadow-[0_22px_50px_rgba(30,47,39,0.12)]"
        >
            <Link
                to={`/packages/${p.id}`}
                data-testid={`package-image-link-${p.id}`}
                className="relative block aspect-[4/4.3] overflow-hidden rounded-[1.2rem]"
            >
                <img
                    src={p.image}
                    alt={p.name}
                    loading={index < 4 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-forest/10"
                    aria-hidden="true"
                />

                <span
                    className="absolute left-3.5 top-3.5 rounded-full border border-cream/25 bg-forest/45 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-cream backdrop-blur-md"
                    data-testid={`package-badge-${p.id}`}
                >
                    {badge}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 text-cream">
                    <p
                        className="flex items-center gap-1.5 font-mono text-[11px] text-cream/85"
                        data-testid={`package-location-${p.id}`}
                    >
                        <Clock className="h-3 w-3 text-brass" />
                        <span>{p.suggested_stay}</span>
                        <span className="text-cream/45">·</span>
                        <span>{primaryTag}</span>
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-light leading-tight tracking-tight text-cream transition-colors group-hover:text-brass sm:text-[1.65rem]">
                        {p.name}
                    </h3>
                    {attractionsLine && (
                        <p className="mt-1.5 truncate font-mono text-[10px] uppercase tracking-[0.15em] text-cream/75">
                            {attractionsLine}
                        </p>
                    )}
                </div>
            </Link>

            {/* Perforated ticket divider with left & right cutouts */}
            <div className="relative my-3 flex h-4 items-center px-1" aria-hidden="true">
                <span className="absolute -left-[21px] h-5 w-5 rounded-full border border-forest/12 bg-cream" />
                <span className="w-full border-t border-dashed border-forest/15" />
                <span className="absolute -right-[21px] h-5 w-5 rounded-full border border-forest/12 bg-cream" />
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 px-2 pb-1.5">
                <div>
                    <p className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-pine/75">
                        <Sparkles className="h-2.5 w-2.5 text-brass" />
                        Pricing
                    </p>
                    <p
                        className="mt-0.5 font-display text-lg font-medium leading-tight text-forest"
                        data-testid={`package-price-${p.id}`}
                    >
                        On enquiry
                    </p>
                </div>

                <div className="flex items-center gap-1.5">
                    <a
                        href={waLink(`Hello Travixa Holidays! I'm planning a Rajasthan trip and ${p.name} caught my eye. Please share details and a custom quote.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire on WhatsApp about ${p.name}`}
                        data-testid={`card-whatsapp-btn-${p.id}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/15 bg-cream/80 text-forest transition-all hover:border-brass hover:bg-brass"
                    >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                    </a>
                    <Link
                        to={`/packages/${p.id}`}
                        data-testid={`card-view-details-btn-${p.id}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-forest/20 bg-cream/80 px-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-forest transition-all hover:border-brass hover:bg-brass hover:text-forest"
                    >
                        Explore
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
