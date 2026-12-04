import { Link } from "react-router-dom";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { waLink } from "../lib/site";

export default function PackageCard({ p, index = 0 }) {
    return (
        <div
            data-testid={`package-card-${p.id}`}
            className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-cream text-forest shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(197,160,89,0.18)]"
        >
            <Link to={`/packages/${p.id}`} data-testid={`package-image-link-${p.id}`} className="relative block aspect-[4/3] overflow-hidden">
                <img
                    src={p.image}
                    alt={p.name}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-forest/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream backdrop-blur-sm" data-testid={`package-badge-${p.id}`}>
                    {p.profile?.split("·")[0]?.trim() || p.district}
                </span>
                <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-forest/70 px-3.5 py-1.5 text-[11px] font-medium text-cream backdrop-blur-md">
                    <Clock className="h-3 w-3" />
                    {p.suggested_stay}
                </span>
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <Link to={`/packages/${p.id}`} className="flex-1">
                    <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-forest transition-colors group-hover:text-brass sm:text-2xl">
                        {p.name}
                    </h3>
                </Link>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-pine/80" data-testid={`package-location-${p.id}`}>
                    <MapPin className="h-3.5 w-3.5 text-brass" />
                    {p.district} · Rajasthan
                </p>
                <p className="mt-3 text-sm leading-relaxed text-pine">{p.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="rounded-full border border-forest/10 bg-forest/[0.04] px-3 py-1 text-[11px] text-pine">
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-auto flex items-end justify-between border-t border-forest/10 pt-5">
                    <div className="pt-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-pine/70">Pricing</p>
                        <p className="mt-0.5 font-display text-lg font-medium text-forest" data-testid={`package-price-${p.id}`}>On enquiry</p>
                        <p className="text-[11px] text-pine/70">customised to your dates & group</p>
                    </div>
                    <div className="flex items-center gap-2 pt-4">
                        <a
                            href={waLink(`Hello Travixa Holidays! I'm planning a Rajasthan trip and ${p.name} caught my eye. Please share details and a custom quote.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Enquire on WhatsApp about ${p.name}`}
                            data-testid={`card-whatsapp-btn-${p.id}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition-all hover:border-brass hover:bg-brass"
                        >
                            <WhatsAppIcon className="h-4 w-4" />
                        </a>
                        <Link
                            to={`/packages/${p.id}`}
                            data-testid={`card-view-details-btn-${p.id}`}
                            className="flex h-10 items-center gap-1.5 rounded-full bg-forest px-4 text-xs font-semibold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-brass hover:text-forest"
                        >
                            Explore
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
