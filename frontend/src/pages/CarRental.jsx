import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Car, Check, Fuel, MapPin, Phone, Shield, Users, ChevronDown, Search, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Icons";
import { createInquiry, fetchPackages } from "../lib/api";
import { waLink } from "../lib/site";

const VEHICLES = [
    { id: "hatchback", name: "Hatchback", examples: "Swift, i10, Baleno", seats: "4+1", rate: "₹10–12/km", best: "City & short trips" },
    { id: "sedan", name: "Sedan", examples: "Swift Dzire, Etios, Aura", seats: "4+1", rate: "₹12–14/km", best: "Couples & small families" },
    { id: "suv", name: "SUV", examples: "Innova, Ertiga, Marazzo", seats: "6+1", rate: "₹16–20/km", best: "Families & comfort" },
    { id: "crysta", name: "Innova Crysta", examples: "Innova Crysta, Hycross", seats: "6+1", rate: "₹20–26/km", best: "Premium & long routes" },
    { id: "tempo", name: "Tempo Traveller", examples: "12–17 seater", seats: "9–17", rate: "₹22–32/km", best: "Groups & tours" },
    { id: "luxury", name: "Luxury", examples: "Fortuner, Audi, BMW", seats: "4+1", rate: "On request", best: "Weddings & VIP" },
];

const inputCls =
    "w-full rounded-xl border border-forest/15 bg-forest/5 px-4 py-3 text-sm text-forest placeholder:text-pine/50 outline-none transition-colors focus:border-brass focus:ring-2 focus:ring-brass/25";
const labelCls = "mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-pine";

const INCLUDED = ["Professional driver & fuel", "Toll, parking & permits as quoted", "Well-maintained, sanitised vehicles", "24/7 on-trip support"];
const NOTE = "Final per-km rate depends on route, dates & vehicle — we quote a clear, all-inclusive price on WhatsApp before you confirm.";

export default function CarRental() {
    const { data: destinations } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });
    const [vehicle, setVehicle] = useState(null);
    const [route, setRoute] = useState({ from: "Jaipur", to: "" });
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [form, setForm] = useState({ name: "", phone: "", travel_dates: "", guests: "4" });
    const [sending, setSending] = useState(false);

    const filtered = (destinations || []).filter(
        (d) => d.name.toLowerCase().includes(query.toLowerCase()) || (d.district || "").toLowerCase().includes(query.toLowerCase())
    );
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
                special_requests: `Car rental — ${vehicle ? vehicle.name : "vehicle TBD"}, ${route.from} → ${route.to || "destination TBD"}`,
                source: "car-rental",
            });
        } catch { /* still goes out via WhatsApp */ }
        const lines = [
            "Hello Travixa Holidays! I'd like to book a car.",
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            vehicle && `Vehicle: ${vehicle.name} (${vehicle.seats})`,
            `Route: ${route.from} → ${route.to || "To be decided"}`,
            form.travel_dates && `Travel dates: ${form.travel_dates}`,
            `Guests: ${form.guests}`,
        ].filter(Boolean).join("\n");
        window.open(waLink(lines), "_blank");
        toast.success("Opening WhatsApp with your car booking");
        setSending(false);
    };

    return (
        <>
            <Seo
                title="Car Rental in Rajasthan — Per KM Cabs & Tempo Traveller | Travixa Holidays"
                description="Book a car with driver across Rajasthan — hatchback to Innova Crysta & Tempo Traveller on clear per-km pricing. Airport transfers, outstation & full-day tours."
            />
            <section className="pb-16 pt-28 sm:pt-36" data-testid="car-rental-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Car Rental</p>
                        <h1 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                            Your ride, <em className="text-brass">across Rajasthan.</em>
                        </h1>
                        <p className="mt-5 max-w-lg text-base leading-relaxed text-pine">
                            Clean cars with experienced drivers, on transparent per-km pricing.
                            Airport transfers, outstation trips and full-day tours — pick your
                            vehicle and we'll quote the route.
                        </p>
                    </Reveal>

                    <div className="mt-14">
                        <Reveal>
                            <h2 className="font-display text-2xl font-light text-forest sm:text-3xl">Choose your vehicle</h2>
                        </Reveal>
                        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {VEHICLES.map((v) => {
                                const active = vehicle?.id === v.id;
                                return (
                                    <Reveal key={v.id} className="h-full">
                                        <button
                                            type="button"
                                            onClick={() => setVehicle(v)}
                                            data-testid={`vehicle-${v.id}`}
                                            className={`flex h-full w-full flex-col rounded-[1.4rem] border p-6 text-left transition-all ${
                                                active
                                                    ? "border-brass bg-brass/10 shadow-[0_12px_40px_rgba(197,160,89,0.15)]"
                                                    : "border-forest/10 bg-sand hover:border-brass/40"
                                            }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className={`flex h-11 w-11 items-center justify-center rounded-full ${active ? "bg-brass text-forest" : "bg-brass/15 text-brass"}`}>
                                                    <Car className="h-5 w-5" />
                                                </span>
                                                {active && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brass text-forest"><Check className="h-3.5 w-3.5" /></span>}
                                            </div>
                                            <h3 className="mt-4 font-display text-xl text-forest">{v.name}</h3>
                                            <p className="mt-1 text-xs text-pine/80">{v.examples}</p>
                                            <div className="mt-4 flex items-center gap-4 border-t border-forest/10 pt-4 text-xs">
                                                <span className="flex items-center gap-1.5 text-pine"><Users className="h-3.5 w-3.5 text-brass" />{v.seats}</span>
                                                <span className="flex items-center gap-1.5 font-semibold text-forest"><Fuel className="h-3.5 w-3.5 text-brass" />{v.rate}</span>
                                            </div>
                                            <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-brass">{v.best}</p>
                                        </button>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12">
                        <Reveal className="lg:col-span-7">
                            <div className="rounded-[1.8rem] border border-brass/30 bg-sand p-6 sm:p-8" data-testid="car-booking-form">
                                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">Book Your Ride</p>
                                <h3 className="mt-2 font-display text-2xl font-light text-forest">Tell us your route</h3>
                                <form onSubmit={submit} className="mt-6 space-y-5">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={labelCls} htmlFor="car-name">Name *</label>
                                            <input id="car-name" data-testid="car-name-input" className={inputCls} placeholder="Your name" value={form.name} onChange={set("name")} />
                                        </div>
                                        <div>
                                            <label className={labelCls} htmlFor="car-phone">Phone / WhatsApp *</label>
                                            <input id="car-phone" data-testid="car-phone-input" className={inputCls} placeholder="+91 ..." value={form.phone} onChange={set("phone")} />
                                        </div>
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={labelCls} htmlFor="car-from">Pickup city</label>
                                            <input id="car-from" data-testid="car-from-input" className={inputCls} value={route.from} onChange={(e) => setRoute((r) => ({ ...r, from: e.target.value }))} />
                                        </div>
                                        <div className="relative">
                                            <label className={labelCls} htmlFor="car-to">Drop destination</label>
                                            <button
                                                type="button"
                                                data-testid="car-to-trigger"
                                                onClick={() => setOpen((v) => !v)}
                                                className="flex w-full items-center justify-between gap-3 rounded-xl border border-forest/15 bg-forest/5 px-4 py-3 text-left text-sm text-forest transition-colors hover:border-brass/50"
                                            >
                                                <span className={route.to ? "text-forest" : "text-pine"}>{route.to || "Select destination"}</span>
                                                <ChevronDown className={`h-4 w-4 shrink-0 text-pine transition-transform ${open ? "rotate-180" : ""}`} />
                                            </button>
                                            {open && (
                                                <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-forest/15 bg-sand shadow-[0_24px_60px_rgba(0,0,0,0.5)]" data-testid="car-to-menu">
                                                    <div className="border-b border-forest/10 p-3">
                                                        <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." data-testid="car-to-search" className="w-full rounded-lg border border-forest/10 bg-forest/10 px-3.5 py-2.5 text-sm text-forest placeholder:text-pine/50 outline-none focus:border-brass" />
                                                    </div>
                                                    <div className="max-h-60 overflow-y-auto p-2">
                                                        {(filtered.length ? filtered : destinations || []).map((d) => (
                                                            <button
                                                                type="button"
                                                                key={d.id}
                                                                data-testid={`car-to-${d.id}`}
                                                                onClick={() => { setRoute((r) => ({ ...r, to: d.name })); setOpen(false); }}
                                                                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm text-pine transition-colors hover:bg-forest/5 hover:text-forest"
                                                            >
                                                                <MapPin className="h-3.5 w-3.5 text-brass" />
                                                                {d.name}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={labelCls} htmlFor="car-dates">Travel dates</label>
                                            <input id="car-dates" data-testid="car-dates-input" className={inputCls} placeholder="e.g. 12–15 Jan 2026" value={form.travel_dates} onChange={set("travel_dates")} />
                                        </div>
                                        <div>
                                            <label className={labelCls} htmlFor="car-guests">Guests</label>
                                            <select id="car-guests" data-testid="car-guests-select" className={inputCls} value={form.guests} onChange={set("guests")}>
                                                {["1", "2", "3", "4", "5", "6", "7-12", "12+"].map((n) => <option key={n} value={n} className="bg-forest text-cream">{n}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                    <button type="submit" disabled={sending} data-testid="car-submit-btn" className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brass py-4 text-sm font-semibold uppercase tracking-[0.14em] text-forest transition-all hover:bg-brass-bright disabled:opacity-60">
                                        {sending ? "Opening WhatsApp..." : `Book ${vehicle ? vehicle.name : "Car"} on WhatsApp`}
                                    </button>
                                </form>
                            </div>
                        </Reveal>

                        <div className="lg:col-span-5" data-testid="car-rental-info">
                            <Reveal>
                                <h2 className="font-display text-2xl font-light text-forest sm:text-3xl">What's included</h2>
                            </Reveal>
                            <ul className="mt-6 space-y-3">
                                {INCLUDED.map((i) => (
                                    <li key={i} className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-sand p-4 text-sm text-pine">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                        {i}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brass/25 bg-forest/5 p-4 text-xs leading-relaxed text-pine" data-testid="car-note">
                                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                {NOTE}
                            </div>
                            <a
                                href={waLink("Hello Travixa Holidays! I'd like a car rental quote for Rajasthan.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="car-quick-whatsapp"
                                className="mt-6 flex items-center justify-center gap-2.5 rounded-full border border-cream/25 py-4 text-sm font-semibold text-forest transition-all hover:border-brass hover:text-brass"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Quick Quote on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
