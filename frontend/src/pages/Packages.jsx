import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { WhatsAppIcon } from "../components/Icons";
import PackageCard from "../components/PackageCard";
import CircuitBuilder from "../components/CircuitBuilder";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { fetchPackages } from "../lib/api";
import { waLink } from "../lib/site";

export default function Packages() {
    const [selected, setSelected] = useState([]);

    const { data, isLoading } = useQuery({
        queryKey: ["packages", "All"],
        queryFn: () => fetchPackages("All"),
    });

    const list = useMemo(() => data || [], [data]);

    const toggle = (id) =>
        setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

    return (
        <>
            <Seo
                title="Rajasthan Destinations — 15 Places to Explore | Travixa Holidays"
                description="Browse all 15 Rajasthan destinations — Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore & more. Pick your places & build your custom trip."
            />
            <section className="pb-10 pt-28 sm:pt-36" data-testid="packages-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Destinations</p>
                        <h1 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                            All of <em className="text-brass">Rajasthan.</em>
                        </h1>
                    </Reveal>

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
                </div>
            </section>

            <section className="pb-20 pt-10 sm:pb-28" data-testid="custom-trip-cta">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <CircuitBuilder destinations={list} selected={selected} onToggle={toggle} />
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="mt-8 flex flex-col items-center gap-5 rounded-[2rem] border border-forest/10 bg-sand px-6 py-12 text-center sm:px-12">
                            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Prefer to just talk?</p>
                            <p className="max-w-lg text-sm leading-relaxed text-pine">
                                Send us your dates and we'll suggest the smartest route ourselves.
                                Routes, drive times and nights are confirmed by our team on WhatsApp.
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
