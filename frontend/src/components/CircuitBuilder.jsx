import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Plus, X, ArrowRight, ChevronDown, Search } from "lucide-react";
import { createInquiry } from "../lib/api";
import { waLink } from "../lib/site";
import { INTERESTS } from "./EnquiryForm";

const inputCls =
    "w-full rounded-xl border border-forest/15 bg-forest/5 px-4 py-3 text-sm text-forest placeholder:text-pine/50 outline-none transition-colors focus:border-brass focus:ring-2 focus:ring-brass/25";
const labelCls = "mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-pine";

function DestinationPicker({ destinations, selected, onToggle }) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return destinations;
        return destinations.filter(
            (d) =>
                d.name.toLowerCase().includes(q) ||
                (d.district && d.district.toLowerCase().includes(q))
        );
    }, [destinations, query]);

    return (
        <div className="relative" data-testid="circuit-picker">
            <button
                type="button"
                data-testid="circuit-destinations-trigger"
                onClick={() => setOpen((v) => !v)}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-forest/15 bg-forest/5 px-4 py-3.5 text-left text-sm text-forest transition-colors hover:border-brass/50"
            >
                <span className="flex items-center gap-2.5">
                    <Search className="h-4 w-4 text-brass" />
                    <span className="text-pine">
                        {selected.length === 0
                            ? "Add destinations to your trip..."
                            : `${selected.length} destination${selected.length === 1 ? "" : "s"} selected`}
                    </span>
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-pine transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-forest/15 bg-sand shadow-[0_24px_60px_rgba(0,0,0,0.5)]" data-testid="circuit-destinations-menu">
                    <div className="border-b border-forest/10 p-3">
                        <input
                            autoFocus
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search destinations..."
                            data-testid="circuit-destinations-search"
                            className="w-full rounded-lg border border-forest/10 bg-forest/10 px-3.5 py-2.5 text-sm text-forest placeholder:text-pine/50 outline-none focus:border-brass"
                        />
                    </div>
                    <div className="max-h-64 overflow-y-auto p-2">
                        {filtered.length === 0 && (
                            <p className="px-3 py-6 text-center text-sm text-pine">No destinations found</p>
                        )}
                        {filtered.map((d) => {
                            const active = selected.includes(d.id);
                            return (
                                <button
                                    type="button"
                                    key={d.id}
                                    data-testid={`circuit-add-${d.id}`}
                                    onClick={() => onToggle(d.id)}
                                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                                        active ? "bg-brass/15 text-forest" : "text-pine hover:bg-forest/5 hover:text-forest"
                                    }`}
                                >
                                    <span className="flex flex-col">
                                        <span className="font-medium text-forest">{d.name}</span>
                                        <span className="text-[11px] text-pine/70">{d.profile}</span>
                                    </span>
                                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                                        active ? "border-brass bg-brass text-forest" : "border-forest/20 text-pine"
                                    }`}>
                                        {active ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function CircuitBuilder({ destinations, selected, onToggle }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        travel_dates: "",
        pickup_point: "Jaipur",
        adults: "2",
        children: "0",
        interests: [],
        hotel_category: "4-Star Premium",
        special_requests: "",
    });
    const [sending, setSending] = useState(false);

    const chosen = destinations.filter((d) => selected.includes(d.id));
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
    const toggleInterest = (i) =>
        setForm((f) => ({
            ...f,
            interests: f.interests.includes(i) ? f.interests.filter((x) => x !== i) : [...f.interests, i],
        }));

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.phone.trim()) {
            toast.error("Please add your name and phone number");
            return;
        }
        if (chosen.length === 0) {
            toast.error("Add at least one destination to your trip");
            return;
        }
        setSending(true);
        try {
            await createInquiry({
                name: form.name,
                phone: form.phone,
                travel_dates: form.travel_dates || null,
                pickup_point: form.pickup_point,
                adults: parseInt(form.adults) || null,
                children: parseInt(form.children) || null,
                interests: form.interests.join(", ") || null,
                hotel_category: form.hotel_category,
                special_requests: form.special_requests || null,
                destination_ids: chosen.map((d) => d.id),
                destination_names: chosen.map((d) => d.name),
                source: "trip-planner",
            });
        } catch {
            /* enquiry still goes out via WhatsApp below */
        }
        const lines = [
            "Hello Travixa Holidays! I'd like to plan a Rajasthan trip.",
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Destinations: ${chosen.map((d) => d.name).join(" → ")}`,
            form.travel_dates && `Travel dates: ${form.travel_dates}`,
            `Starting from: ${form.pickup_point}`,
            `Guests: ${form.adults} adults, ${form.children} children`,
            form.interests.length && `Interests: ${form.interests.join(", ")}`,
            `Hotel preference: ${form.hotel_category}`,
            form.special_requests && `Notes: ${form.special_requests}`,
        ]
            .filter(Boolean)
            .join("\n");
        window.open(waLink(lines), "_blank", "noopener,noreferrer");
        toast.success("Opening WhatsApp with your trip plan");
        setSending(false);
    };

    return (
        <div className="rounded-[1.8rem] border border-brass/30 bg-sand p-6 sm:p-8" data-testid="circuit-builder">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">Trip Planner</p>
            <h3 className="mt-2 font-display text-2xl font-light text-forest">Build your Rajasthan trip</h3>
            <p className="mt-2 text-sm leading-relaxed text-pine">
                Pick destinations, share your dates — our team confirms drive times, suggested
                nights and the best route for your exact plan before any commitment.
            </p>

            <div className="mt-5">
                <DestinationPicker destinations={destinations} selected={selected} onToggle={onToggle} />
            </div>

            {chosen.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2" data-testid="circuit-chosen">
                    {chosen.map((d, i) => (
                        <span key={d.id} className="flex items-center gap-1.5 rounded-full border border-brass/40 bg-sand px-3.5 py-1.5 text-xs font-medium text-forest">
                            {i > 0 && <ArrowRight className="h-3 w-3 text-brass" />}
                            {d.name}
                            <button type="button" onClick={() => onToggle(d.id)} aria-label={`Remove ${d.name}`} className="text-pine transition-colors hover:text-brass" data-testid={`circuit-remove-${d.id}`}>
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </span>
                    ))}
                </div>
            )}

            <form onSubmit={submit} className="mt-6 space-y-5 border-t border-forest/10 pt-6" data-testid="circuit-form">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className={labelCls} htmlFor="cir-name">Name *</label>
                        <input id="cir-name" data-testid="circuit-name-input" className={inputCls} placeholder="Your name" value={form.name} onChange={set("name")} />
                    </div>
                    <div>
                        <label className={labelCls} htmlFor="cir-phone">Phone / WhatsApp *</label>
                        <input id="cir-phone" data-testid="circuit-phone-input" className={inputCls} placeholder="+91 ..." value={form.phone} onChange={set("phone")} />
                    </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label className={labelCls} htmlFor="cir-dates">Travel dates</label>
                        <input id="cir-dates" data-testid="circuit-dates-input" className={inputCls} placeholder="e.g. 12–20 Jan 2026" value={form.travel_dates} onChange={set("travel_dates")} />
                    </div>
                    <div>
                        <label className={labelCls} htmlFor="cir-start">Starting city</label>
                        <input id="cir-start" data-testid="circuit-start-input" className={inputCls} value={form.pickup_point} onChange={set("pickup_point")} />
                    </div>
                </div>
                <div>
                    <label className={labelCls}>Interests</label>
                    <div className="scrollbar-hide -mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible" data-testid="circuit-interests-group">
                        {INTERESTS.slice(0, 8).map((i) => (
                            <button
                                type="button"
                                key={i}
                                data-testid={`circuit-interest-${i.toLowerCase()}`}
                                onClick={() => toggleInterest(i)}
                                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                    form.interests.includes(i)
                                        ? "bg-brass text-forest"
                                        : "border border-forest/15 text-pine hover:border-brass/60 hover:text-forest"
                                }`}
                            >
                                {i}
                            </button>
                        ))}
                    </div>
                </div>
                <button
                    type="submit"
                    disabled={sending}
                    data-testid="circuit-submit-btn"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brass py-4 text-sm font-semibold uppercase tracking-[0.14em] text-forest transition-all hover:bg-brass-bright disabled:opacity-60"
                >
                    {sending ? "Opening WhatsApp..." : `Plan My Trip (${chosen.length} stop${chosen.length === 1 ? "" : "s"})`}
                </button>
                <p className="text-center text-[11px] leading-relaxed text-pine">
                    Route order, drive times and nights at each stop are confirmed by our team on
                    WhatsApp — never guessed by the site.
                </p>
            </form>
        </div>
    );
}
