import { Link } from "react-router-dom";
import { ArrowUpRight, Fuel, Users } from "lucide-react";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { VEHICLES } from "../data/vehicles";

export default function CarRental() {
    return (
        <>
            <Seo
                title="Car Rental in Rajasthan — Per KM Cabs & Tempo Traveller | Travixa Holidays"
                description="Book a car with driver across Rajasthan — hatchback to Innova Crysta & Tempo Traveller on clear per-km pricing. Airport transfers, outstation & full-day tours."
            />
            <section className="pb-20 pt-28 sm:pb-28 sm:pt-36" data-testid="car-rental-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Car Rental</p>
                        <h1 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                            Your ride, <em className="text-brass">across Rajasthan.</em>
                        </h1>
                        <p className="mt-5 max-w-lg text-base leading-relaxed text-pine">
                            Clean cars with experienced drivers, on transparent per-km pricing.
                            Open any vehicle to check details, inclusions, and send your route enquiry.
                        </p>
                    </Reveal>

                    <div className="mt-14">
                        <Reveal>
                            <h2 className="font-display text-2xl font-light text-forest sm:text-3xl">Choose your vehicle</h2>
                        </Reveal>

                        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {VEHICLES.map((v, i) => (
                                <Reveal key={v.id} delay={(i % 3) * 0.06} className="h-full">
                                    <Link
                                        to={`/car-rental/${v.id}`}
                                        data-testid={`vehicle-${v.id}`}
                                        className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-forest/12 bg-sand/85 p-2.5 text-left shadow-[0_10px_30px_rgba(30,47,39,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-[0_20px_45px_rgba(30,47,39,0.1)]"
                                    >
                                        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2rem] bg-cream">
                                            <img
                                                src={v.image}
                                                alt={`${v.name} — ${v.examples}`}
                                                loading={i < 3 ? "eager" : "lazy"}
                                                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                            />
                                            <span className="absolute left-3 top-3 rounded-full border border-cream/25 bg-forest/70 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cream backdrop-blur-md">
                                                {v.best}
                                            </span>
                                        </div>

                                        <div className="px-2 pt-3.5">
                                            <h3 className="font-display text-2xl font-light tracking-tight text-forest transition-colors group-hover:text-brass">
                                                {v.name}
                                            </h3>
                                            <p className="mt-0.5 text-xs text-pine/80">{v.examples}</p>
                                        </div>

                                        {/* Ticket notch divider */}
                                        <div className="relative my-3 flex h-4 items-center px-1" aria-hidden="true">
                                            <span className="absolute -left-[21px] h-5 w-5 rounded-full border border-forest/12 bg-cream" />
                                            <span className="w-full border-t border-dashed border-forest/15" />
                                            <span className="absolute -right-[21px] h-5 w-5 rounded-full border border-forest/12 bg-cream" />
                                        </div>

                                        <div className="mt-auto flex items-center justify-between gap-3 px-2 pb-1.5">
                                            <div className="flex items-center gap-3.5 text-xs">
                                                <span className="flex items-center gap-1 text-pine">
                                                    <Users className="h-3.5 w-3.5 text-brass" />
                                                    {v.seats}
                                                </span>
                                                <span className="flex items-center gap-1 font-semibold text-forest">
                                                    <Fuel className="h-3.5 w-3.5 text-brass" />
                                                    {v.rate}
                                                </span>
                                            </div>

                                            <span
                                                data-testid={`vehicle-details-${v.id}`}
                                                className="inline-flex h-9 items-center gap-1 rounded-full border border-forest/20 bg-cream/85 px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-forest transition-all group-hover:border-brass group-hover:bg-brass"
                                            >
                                                Explore
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </span>
                                        </div>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
