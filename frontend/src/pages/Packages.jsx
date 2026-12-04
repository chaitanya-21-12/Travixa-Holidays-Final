import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { WhatsAppIcon } from "../components/Icons";
import PackageCard from "../components/PackageCard";
import CircuitBuilder from "../components/CircuitBuilder";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { fetchPackages } from "../lib/api";
import { waLink } from "../lib/site";

const FILTERS = [
    { key: "All", label: "All", id: "all" },
    { key: "Heritage", label: "Heritage", id: "heritage" },
    { key: "Desert", label: "Desert", id: "desert" },
    { key: "Wildlife", label: "Wildlife", id: "wildlife" },
    { key: "Nature", label: "Nature", id: "nature" },
    { key: "Religious", label: "Religious", id: "religious" },
    { key: "Adventure", label: "Adventure", id: "adventure" },
    { key: "Rural", label: "Rural", id: "rural" },
    { key: "Food", label: "Food", id: "food" },
    { key: "Craft", label: "Craft", id: "craft" },
    { key: "Birding", label: "Birding", id: "birding" },
    { key: "Family", label: "Family", id: "family" },
    { key: "Couple", label: "Couple", id: "couple" },
    { key: "Weekend", label: "Weekend", id: "weekend" },
];

export default function Packages() {
    const [params] = useSearchParams();
    const initial = params.get("tag");
    const tag = FILTERS.some((f) => f.key === initial) ? initial : "All";
    const [selected, setSelected] = useState([]);

    const { data, isLoading } = useQuery({
        queryKey: ["packages", tag],
        queryFn: () => fetchPackages(tag),
    });

    const list = useMemo(() => data || [], [data]);
    const { data: allData } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });

    const toggle = (id) =>
        setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

    return (
        <>
            <Seo
                title="Rajasthan Destinations — 15 Places to Explore | Travixa Holidays"
                description="Browse all 15 Rajasthan destinations — Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore & more. Filter by heritage, desert, wildlife & build your custom trip."
            />
            <section className="pb-10 pt-28 sm:pt-36" data-testid="packages-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Destinations</p>
                        <h1 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                            All of <em className="text-brass">Rajasthan.</em>
                        </h1>
                        <p className="mt-5 max-w-lg text-base leading-relaxed text-pine">
                            15 destinations — every fort, dune, lake and forest. Filter by what you
                            love, and we'll build the trip around it. Prices are always customised
                            to your dates and group.
                        </p>
                    </Reveal>

                    <div className="mt-8 border-y border-forest/10 py-4">
                        <div className="flex items-center gap-4">
                            <div
                                className="scrollbar-hide -mx-4 flex flex-1 flex-nowrap items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0"
                                data-testid="destination-filters"
                            >
                                {FILTERS.map((f) => (
                                    <button
                                        key={f.id}
                                        data-testid={`filter-${f.id}-btn`}
                                        onClick={() => window.history.replaceState(null, "", f.key === "All" ? "/packages" : `/packages?tag=${f.key}`)}
                                        className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all ${
                                            tag === f.key
                                                ? "bg-brass text-forest"
                                                : "border border-forest/15 text-pine hover:border-brass hover:text-brass"
                                        }`}
                                    >
                                        {f.label}
                                    </button>
                                ))}
                            </div>
                            <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-pine lg:block" data-testid="packages-count">
                                {list.length} destinations
                            </span>
                        </div>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {isLoading
                            ? Array.from({ length: 6 }).map((_, i) => (
                                  <div key={i} className="aspect-[4/5] animate-pulse rounded-[1.6rem] bg-sand" />
                              ))
                            : list.map((p, i) => (
                                  <Reveal key={p.id} delay={(i % 3) * 0.08} className="h-full">
                                      <PackageCard p={p} index={i} />
                                  </Reveal>
                              ))}
                    </div>

                    {!isLoading && list.length === 0 && (
                        <p className="py-20 text-center text-pine" data-testid="packages-empty-state">
                            No destinations in this filter yet — check back soon.
                        </p>
                    )}
                </div>
            </section>

            <section className="pb-20 pt-10 sm:pb-28" data-testid="custom-trip-cta">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <CircuitBuilder destinations={allData || []} selected={selected} onToggle={toggle} />
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="mt-8 flex flex-col items-center gap-5 rounded-[2rem] border border-forest/10 bg-sand px-6 py-12 text-center sm:px-12">
                            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Prefer to just talk?</p>
                            <p className="max-w-lg text-sm leading-relaxed text-pine">
                                Skip the filters — send us your dates and we'll suggest the smartest
                                route ourselves. Routes, drive times and nights are confirmed by our
                                team on WhatsApp.
                            </p>
                            <a
                                href={waLink("Hello Travixa Holidays! I want a custom Rajasthan trip. Here's what I have in mind:")}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="custom-trip-whatsapp-btn"
                                className="flex items-center gap-2.5 rounded-full bg-brass px-7 py-4 text-sm font-semibold text-forest transition-all hover:bg-brass-bright"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Start a Custom Trip
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
