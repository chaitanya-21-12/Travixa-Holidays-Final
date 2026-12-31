import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, ArrowUpRight, Briefcase, Check, ChevronDown, Fuel, MapPin, Shield, Sparkles, Users } from "lucide-react";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Icons";
import { createInquiry, fetchPackages } from "../lib/api";
import { waLink } from "../lib/site";
import { INCLUDED_FEATURES, RENTAL_NOTE, VEHICLES } from "../data/vehicles";

const inputCls =
    "w-full rounded-xl border border-forest/15 bg-cream/80 px-4 py-3 text-sm text-forest placeholder:text-pine/50 outline-none transition-colors focus:border-brass focus:ring-2 focus:ring-brass/25";
const labelCls = "mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-pine";

export default function CarDetail() {
    const { id } = useParams();
    const vehicle = VEHICLES.find((v) => v.id === id);
    const { data: destinations } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });
    const [form, setForm] = useState({ name: "", phone: "", from: "Jaipur", to: "", travel_dates: "", guests: "4" });
    const [destOpen, setDestOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [sending, setSending] = useState(false);

    useEffect(() => {
        setDestOpen(false);
    }, [id]);

    const filtered = (destinations || []).filter(
        (d) => d.name.toLowerCase().includes(query.toLowerCase()) || (d.district || "").toLowerCase().includes(query.toLowerCase())
    );

    if (!vehicle) {
        return (
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 pb-24 pt-40 text-center sm:px-6 lg:px-12" data-testid="car-not-found">
                <h1 className="font-display text-4xl text-forest">This vehicle isn't in our garage</h1>
                <p className="text-pine">The car category you're looking for doesn't exist.</p>
                <Link to="/car-rental" className="rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-brass-bright">
                    Browse All Vehicles
                </Link>
            </div>
        );
    }

    const others = VEHICLES.filter((v) => v.id !== vehicle.id).slice(0, 3);
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim()) {
            toast.error("Please add your name and phone number");
            return;
        }
        setSending(true);
        try {
            await createInquiry({
                name: form.name,
                phone: form.phone,
                travel_dates: form.travel_dates || null,
                travelers: form.guests,
                special_requests: `Car rental — ${vehicle.name} (${vehicle.examples}), ${form.from} → ${form.to || "TBD"}`,
                source: "car-detail",
            });
        } catch {
            /* enquiry still goes out via WhatsApp */
        }
        const lines = [
            `Hello Travixa Holidays! I'd like to book a ${vehicle.name}.`,
            `Models: ${vehicle.examples} (${vehicle.seats})`,
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Route: ${form.from} → ${form.to || "To be decided"}`,
            form.travel_dates && `Travel dates: ${form.travel_dates}`,
            `Guests: ${form.guests}`,
        ]
            .filter(Boolean)
            .join("\n");
        window.open(waLink(lines), "_blank", "noopener,noreferrer");
        toast.success("Opening WhatsApp with your vehicle enquiry");
        setSending(false);
    };

    const quickWaText = `Hello Travixa Holidays! I'm interested in hiring a ${vehicle.name} (${vehicle.examples}) for a Rajasthan trip. Please share availability and a custom quote.`;

    return (
        <>
            <Seo
                title={`${vehicle.name} Rental in Rajasthan (${vehicle.rate}) | Travixa Holidays`}
                description={`Hire a chauffeur-driven ${vehicle.name} (${vehicle.examples}) in Rajasthan — ${vehicle.seats} seater, ${vehicle.rate}. ${vehicle.tagline}`}
                ogImage={vehicle.image}
            />
            <article className="pb-16 pt-28 sm:pt-32" data-testid="car-detail-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Link
                        to="/car-rental"
                        data-testid="car-detail-back-link"
                        className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-pine transition-colors hover:text-brass"
                    >
                        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                        All Vehicles
                    </Link>

                    <Reveal>
                        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
                            Car Rental · {vehicle.best}
                        </p>
                        <h1 className="mt-4 max-w-3xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl" data-testid="car-detail-title">
                            {vehicle.name}
                        </h1>
                        <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-pine/80">
                            {vehicle.examples}
                        </p>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-pine sm:text-lg">
                            {vehicle.tagline}
                        </p>
                    </Reveal>

                    <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-forest/10 py-4 text-sm text-pine">
                        <span className="flex items-center gap-2"><Users className="h-4 w-4 text-brass" />{vehicle.seats} seating</span>
                        <span className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-brass" />{vehicle.luggage}</span>
                        <span className="flex items-center gap-2 font-semibold text-forest"><Fuel className="h-4 w-4 text-brass" />{vehicle.rate}</span>
                        <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brass" />{vehicle.minKmPerDay}</span>
                    </div>

                    <Reveal className="mt-10">
                        <div className="overflow-hidden rounded-[2rem] border border-forest/10 bg-sand">
                            <img
                                src={vehicle.image}
                                alt={`${vehicle.name} — ${vehicle.examples}`}
                                className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
                            />
                        </div>
                    </Reveal>

                    <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <section>
                                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass">Overview</p>
                                <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">
                                    Built for Rajasthan roads
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-pine sm:text-lg">
                                    {vehicle.description}
                                </p>
                            </section>

                            <section className="mt-14">
                                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass">Features</p>
                                <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">
                                    Comfort &amp; specifications
                                </h2>
                                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {vehicle.highlights.map((h) => (
                                        <div key={h} className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-sand p-4 text-sm text-pine">
                                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                            <span>{h}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className="mt-14">
                                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass">Recommended Drives</p>
                                <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">
                                    Ideal Rajasthan routes
                                </h2>
                                <div className="mt-6">
                                    {vehicle.idealRoutes.map((r, i) => (
                                        <Reveal key={r} delay={i * 0.04}>
                                            <div className="flex items-baseline gap-5 border-t border-forest/10 py-4 last:border-b">
                                                <span className="font-mono text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
                                                <p className="text-base text-pine">{r}</p>
                                            </div>
                                        </Reveal>
                                    ))}
                                </div>
                            </section>

                            <section className="mt-14">
                                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass">Transparency</p>
                                <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-forest sm:text-3xl">
                                    What's included
                                </h2>
                                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {INCLUDED_FEATURES.map((item) => (
                                        <li key={item} className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-sand p-4 text-sm text-pine">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brass/25 bg-sand/70 p-4 text-xs leading-relaxed text-pine">
                                    <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                    <span>{RENTAL_NOTE}</span>
                                </div>
                            </section>
                        </div>

                        <aside className="lg:col-span-4">
                            <div className="sticky top-28 rounded-[1.6rem] border border-forest/12 bg-sand p-6 text-forest shadow-[0_18px_50px_rgba(30,47,39,0.08)] sm:p-7" data-testid="car-detail-sidebar">
                                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brass">Tell Us Your Route</p>
                                <p className="mt-1.5 font-display text-3xl font-semibold text-forest">{vehicle.rate}</p>
                                <p className="mt-1 text-xs text-pine/80">{vehicle.minKmPerDay} · Chauffeur driven</p>

                                <form onSubmit={submit} className="mt-6 space-y-4 border-t border-forest/10 pt-5" data-testid="car-booking-form">
                                    <div>
                                        <label className={labelCls} htmlFor="cd-name">Name *</label>
                                        <input id="cd-name" data-testid="car-name-input" className={inputCls} placeholder="Your name" value={form.name} onChange={set("name")} />
                                    </div>
                                    <div>
                                        <label className={labelCls} htmlFor="cd-phone">Phone / WhatsApp *</label>
                                        <input id="cd-phone" data-testid="car-phone-input" className={inputCls} placeholder="+91 ..." value={form.phone} onChange={set("phone")} />
                                    </div>
                                    <div>
                                        <label className={labelCls} htmlFor="cd-from">Pickup city</label>
                                        <input id="cd-from" data-testid="car-from-input" className={inputCls} value={form.from} onChange={set("from")} />
                                    </div>
                                    <div className="relative">
                                        <label className={labelCls}>Drop destination</label>
                                        <button
                                            type="button"
                                            data-testid="car-to-trigger"
                                            onClick={() => setDestOpen((v) => !v)}
                                            className="flex w-full items-center justify-between gap-3 rounded-xl border border-forest/15 bg-cream/80 px-4 py-3 text-left text-sm text-forest transition-colors hover:border-brass/50"
                                        >
                                            <span className={form.to ? "text-forest" : "text-pine/70"}>{form.to || "Select destination"}</span>
                                            <ChevronDown className={`h-4 w-4 shrink-0 text-pine transition-transform ${destOpen ? "rotate-180" : ""}`} />
                                        </button>
                                        {destOpen && (
                                            <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-forest/15 bg-cream shadow-[0_20px_50px_rgba(30,47,39,0.18)]" data-testid="car-to-menu">
                                                <div className="border-b border-forest/10 p-3">
                                                    <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." data-testid="car-to-search" className="w-full rounded-lg border border-forest/15 bg-sand px-3.5 py-2 text-sm text-forest placeholder:text-pine/50 outline-none focus:border-brass" />
                                                </div>
                                                <div className="max-h-56 overflow-y-auto p-2">
                                                    {(filtered.length ? filtered : destinations || []).map((d) => (
                                                        <button
                                                            type="button"
                                                            key={d.id}
                                                            data-testid={`car-to-${d.id}`}
                                                            onClick={() => { setForm((f) => ({ ...f, to: d.name })); setDestOpen(false); }}
                                                            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-pine transition-colors hover:bg-sand hover:text-forest"
                                                        >
                                                            <MapPin className="h-3.5 w-3.5 text-brass" />
                                                            {d.name}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className={labelCls} htmlFor="cd-dates">Travel dates</label>
                                            <input id="cd-dates" data-testid="car-dates-input" className={inputCls} placeholder="12–16 Jan" value={form.travel_dates} onChange={set("travel_dates")} />
                                        </div>
                                        <div>
                                            <label className={labelCls} htmlFor="cd-guests">Guests</label>
                                            <select id="cd-guests" data-testid="car-guests-select" className={inputCls} value={form.guests} onChange={set("guests")}>
                                                {["1", "2", "3", "4", "5", "6", "7-12", "12+"].map((n) => <option key={n} value={n}>{n}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={sending}
                                        data-testid="car-submit-btn"
                                        className="flex w-full items-center justify-center gap-2 rounded-full bg-brass py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition-all hover:bg-brass-bright disabled:opacity-60"
                                    >
                                        {sending ? "Opening WhatsApp..." : `Book ${vehicle.name} on WhatsApp`}
                                    </button>
                                </form>

                                <a
                                    href={waLink(quickWaText)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-forest/20 bg-cream/80 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-brass hover:bg-brass"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    Quick Chat on WhatsApp
                                </a>
                            </div>
                        </aside>
                    </div>
                </div>
            </article>

            <section className="border-t border-forest/10 py-16 sm:py-24" data-testid="other-vehicles">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Compare Fleet</p>
                        <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-forest sm:text-4xl">
                            Other vehicles in <em className="text-brass">our fleet</em>
                        </h2>
                    </Reveal>
                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {others.map((o, i) => (
                            <Reveal key={o.id} delay={i * 0.08} className="h-full">
                                <Link
                                    to={`/car-rental/${o.id}`}
                                    className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-forest/12 bg-sand/85 p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-[0_20px_45px_rgba(30,47,39,0.1)]"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2rem]">
                                        <img src={o.image} alt={o.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" aria-hidden="true" />
                                        <span className="absolute left-3 top-3 rounded-full border border-cream/25 bg-forest/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream backdrop-blur-md">
                                            {o.best}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-2 px-3 py-3.5">
                                        <div>
                                            <h3 className="font-display text-xl font-medium text-forest group-hover:text-brass">{o.name}</h3>
                                            <p className="text-xs text-pine">{o.seats} · {o.rate}</p>
                                        </div>
                                        <span className="inline-flex h-9 items-center gap-1 rounded-full border border-forest/20 bg-cream px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors group-hover:border-brass group-hover:bg-brass">
                                            View <ArrowUpRight className="h-3.5 w-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
