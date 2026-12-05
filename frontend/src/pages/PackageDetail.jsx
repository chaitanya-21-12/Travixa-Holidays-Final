import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, Clock, MapPin, Sparkles, Users } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import PackageCard from "../components/PackageCard";
import InquiryModal from "../components/InquiryModal";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Icons";
import { fetchPackage, fetchPackages } from "../lib/api";
import { waLink } from "../lib/site";

function Related({ pkg }) {
    const { data } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });
    const shared = (data || []).filter((p) => p.id !== pkg.id && p.tags.some((t) => pkg.tags.includes(t)));
    const list = (shared.length ? shared : (data || []).filter((p) => p.id !== pkg.id)).slice(0, 3);
    if (!list.length) return null;
    return (
        <section className="border-t border-forest/10 py-16 sm:py-24" data-testid="related-packages">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <Reveal>
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Keep exploring</p>
                    <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-forest sm:text-4xl">
                        More of <em className="text-brass">Rajasthan</em>
                    </h2>
                </Reveal>
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {list.map((p, i) => (
                        <Reveal key={p.id} delay={i * 0.08} className="h-full">
                            <PackageCard p={p} index={i} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function PackageDetail() {
    const { id } = useParams();
    const [modalOpen, setModalOpen] = useState(false);
    const { data: pkg, isLoading, isError } = useQuery({
        queryKey: ["package", id],
        queryFn: () => fetchPackage(id),
        retry: false,
    });

    if (isLoading) {
        return (
            <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-12" data-testid="package-detail-loading">
                <div className="aspect-[16/9] animate-pulse rounded-[2rem] bg-sand" />
                <div className="mt-8 h-10 w-2/3 animate-pulse rounded-xl bg-sand" />
                <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-sand" />
            </div>
        );
    }

    if (isError || !pkg) {
        return (
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 pb-24 pt-40 text-center sm:px-6 lg:px-12" data-testid="package-not-found">
                <h1 className="font-display text-4xl text-forest">This corner of Rajasthan has wandered off</h1>
                <p className="text-pine">The destination you're looking for doesn't exist (anymore).</p>
                <Link to="/packages" data-testid="back-to-packages-from-404" className="rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-brass-bright">
                    Browse All Destinations
                </Link>
            </div>
        );
    }

    const waText = `Hello Travixa Holidays! I'm planning a Rajasthan trip and ${pkg.name} caught my eye. Please share details and a custom quote.`;
    const itinerary = [
        { day: "Route", title: "Custom trip planning", description: "Day-by-day routes, drive times and hotel categories are finalised by our operations team for your exact dates — no canned itineraries." },
    ];

    return (
        <>
            <Seo
                title={`${pkg.name}, Rajasthan — Sightseeing & Custom Tours | Travixa Holidays`}
                description={`${pkg.tagline} Explore ${pkg.name} with Travixa Holidays — key attractions, bookable experiences and custom Rajasthan trips planned on WhatsApp.`}
                ogImage={pkg.image}
            />
            <article className="pb-16 pt-28 sm:pt-32" data-testid="package-detail-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Link to="/packages" data-testid="detail-back-link" className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-pine transition-colors hover:text-brass">
                        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                        All Destinations
                    </Link>

                    <Reveal>
                        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-brass" data-testid="detail-eyebrow">
                            {pkg.district} · Rajasthan
                        </p>
                        <h1 className="mt-4 max-w-3xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl" data-testid="detail-title">
                            {pkg.name}
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-relaxed text-pine sm:text-lg" data-testid="detail-tagline">{pkg.tagline}</p>
                    </Reveal>

                    <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-forest/10 py-4 text-sm text-pine" data-testid="detail-meta-strip">
                        <span className="flex items-center gap-2" data-testid="detail-duration"><Clock className="h-4 w-4 text-brass" />{pkg.suggested_stay}</span>
                        <span className="flex items-center gap-2" data-testid="detail-category"><MapPin className="h-4 w-4 text-brass" />{pkg.profile}</span>
                        <span className="flex items-center gap-2" data-testid="detail-best-time"><CalendarDays className="h-4 w-4 text-brass" />Best: {pkg.best_time}</span>
                    </div>

                    <Reveal className="mt-10">
                        <div className="overflow-hidden rounded-[2rem] border border-forest/10">
                            <img src={pkg.image} alt={pkg.name} className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]" />
                        </div>
                    </Reveal>

                    <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <section data-testid="detail-intro">
                                <p className="max-w-2xl text-base leading-relaxed text-pine sm:text-lg">{pkg.description}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {pkg.tags.map((t) => (
                                        <span key={t} className="rounded-full border border-brass/30 bg-forest/10 px-3.5 py-1.5 text-[11px] font-medium text-forest" data-testid={`detail-tag-${t.toLowerCase()}`}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <section className="mt-14" data-testid="detail-highlights">
                                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass">Places &amp; Heritage</p>
                                <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">
                                    Places you'll visit &amp; their history
                                </h2>
                                <div className="mt-6">
                                    {(pkg.attraction_details || pkg.attractions.map((name) => ({ name }))).map((item, i) => (
                                        <Reveal key={item.name} delay={i * 0.04}>
                                            <div className="flex items-start gap-4 border-t border-forest/10 py-5 last:border-b sm:gap-6">
                                                <span className="mt-1 shrink-0 font-mono text-xs text-brass">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                                        <h3 className="font-display text-lg font-medium text-forest sm:text-xl">
                                                            {item.name}
                                                        </h3>
                                                        {item.era && (
                                                            <span className="rounded-full border border-brass/30 bg-sand px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-pine">
                                                                {item.era}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {item.history && (
                                                        <p className="mt-2 text-sm leading-relaxed text-pine">
                                                            {item.history}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </Reveal>
                                    ))}
                                </div>
                            </section>

                            <section className="mt-14" data-testid="detail-activities">
                                <h2 className="font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">Bookable activities & experiences</h2>
                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {pkg.activities.map((a) => (
                                        <div key={a} className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-sand p-4 text-sm text-pine" data-testid={`detail-activity-${a.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}>
                                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                            {a}
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-5 text-xs leading-relaxed text-pine/80" data-testid="detail-safety-note">
                                    Safaris, ballooning, ropeways, boat rides and border access run subject to
                                    permits, season and authorized operators — sightings and operations are
                                    never promised. We verify everything for your dates before you commit.
                                </p>
                            </section>

                            {pkg.gallery.length > 1 && (
                                <section className="mt-14" data-testid="detail-gallery">
                                    <h2 className="font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">Postcards from {pkg.name}</h2>
                                    <div className="mt-6 grid grid-cols-2 gap-4">
                                        {pkg.gallery.map((g, i) => (
                                            <div key={g} className={`overflow-hidden rounded-2xl border border-forest/10 ${i === 0 ? "col-span-2" : ""}`}>
                                                <img src={g} alt={`${pkg.name} — photo ${i + 1}`} loading="lazy" className={`w-full object-cover transition-transform duration-700 hover:scale-[1.04] ${i === 0 ? "aspect-[2/1]" : "aspect-square"}`} />
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            <section className="mt-14" data-testid="detail-itinerary">
                                <h2 className="font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">Your trip, your way</h2>
                                <Accordion type="single" collapsible className="mt-6">
                                    {itinerary.map((it, i) => (
                                        <AccordionItem key={i} value={`day-${i}`} className="border-forest/10">
                                            <AccordionTrigger className="py-5 text-left text-forest hover:no-underline hover:text-brass data-[state=open]:text-brass" data-testid={`itinerary-day-${i + 1}-accordion`}>
                                                <span className="flex items-baseline gap-4 pr-4">
                                                    <span className="font-mono text-xs text-brass">{it.day}</span>
                                                    <span className="font-display text-lg sm:text-xl">{it.title}</span>
                                                </span>
                                            </AccordionTrigger>
                                            <AccordionContent className="pb-5">
                                                <p className="max-w-2xl pl-9 text-sm leading-relaxed text-pine">{it.description}</p>
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </section>
                        </div>

                        <aside className="lg:col-span-4">
                            <div className="sticky top-28 rounded-[1.6rem] bg-cream p-7 text-forest shadow-[0_24px_60px_rgba(0,0,0,0.4)]" data-testid="detail-sidebar-card">
                                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-pine/70">Pricing</p>
                                <p className="mt-2 font-display text-3xl font-semibold text-forest" data-testid="detail-price">Customised to you</p>
                                <p className="mt-1 text-xs leading-relaxed text-pine/70">
                                    Rates depend on your dates, group size and hotel category — we quote
                                    fresh for every enquiry.
                                </p>

                                <div className="mt-5 space-y-2 border-y border-forest/10 py-4 text-xs text-pine">
                                    <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-brass" />Suggested stay: {pkg.suggested_stay}</p>
                                    <p className="flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5 text-brass" />Best time: {pkg.best_time}</p>
                                    <p className="flex items-center gap-2"><Users className="h-3.5 w-3.5 text-brass" />Couples, families & small groups</p>
                                </div>

                                <a
                                    href={waLink(waText)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="package-whatsapp-inquire-btn"
                                    className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-forest py-4 text-sm font-semibold text-cream transition-all hover:bg-brass hover:text-forest"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    Enquire on WhatsApp
                                </a>
                                <button
                                    onClick={() => setModalOpen(true)}
                                    data-testid="google-form-open-modal-btn"
                                    className="mt-3 w-full rounded-full border border-forest/20 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-brass hover:text-brass"
                                >
                                    Fill Enquiry Form
                                </button>
                                <p className="mt-4 text-center text-[11px] leading-relaxed text-pine/70">
                                    No advance payment needed to enquire — we plan first, you decide later.
                                </p>
                            </div>
                        </aside>
                    </div>
                </div>
            </article>

            <Related pkg={pkg} />
            <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} pkg={pkg} />
        </>
    );
}
