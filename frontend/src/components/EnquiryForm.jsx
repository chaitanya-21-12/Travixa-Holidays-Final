import { useState } from "react";
import { toast } from "sonner";
import { createInquiry } from "../lib/api";
import { waLink } from "../lib/site";

const inputCls =
    "w-full rounded-xl border border-forest/15 bg-forest/5 px-4 py-3 text-sm text-forest placeholder:text-pine/50 outline-none transition-colors focus:border-brass focus:ring-2 focus:ring-brass/25";
const labelCls = "mb-1.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-pine";

export const INTERESTS = ["Heritage", "Desert", "Wildlife", "Nature", "Religious", "Adventure", "Rural", "Food", "Craft", "Birding", "Family", "Couple", "Weekend"];
export const HOTEL_CATEGORIES = ["3-Star Comfort", "4-Star Premium", "5-Star Luxury", "Heritage Haveli / Palace", "Mix of stays"];

const selectCls =
    "w-full appearance-none rounded-xl border border-forest/15 bg-forest/5 px-4 py-3 pr-10 text-sm text-forest outline-none transition-colors focus:border-brass focus:ring-2 focus:ring-brass/25 [background-image:linear-gradient(45deg,transparent_50%,#A3B8AD_50%),linear-gradient(135deg,#A3B8AD_50%,transparent_50%)] [background-position:calc(100%-18px)_50%,calc(100%-13px)_50%] [background-size:5px_5px] [background-repeat:no-repeat]";

function SelectGroup({ label, id, options, value, onChange, testId }) {
    return (
        <div>
            <label className={labelCls} htmlFor={id}>{label}</label>
            <div className="relative">
                <select id={id} data-testid={testId} className={selectCls} value={value} onChange={(e) => onChange(e.target.value)}>
                    {options.map((o) => (
                        <option key={o} value={o} className="bg-forest text-cream">{o}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default function EnquiryForm({ pkg, onDone, submitTestid = "enquiry-whatsapp-submit-btn" }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        travel_dates: "",
        adults: "2",
        children: "0",
        interests: [],
        hotel_category: "4-Star Premium",
        pickup_point: "",
        language: "Hindi / English",
        special_requests: "",
    });
    const [sending, setSending] = useState(false);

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
                email: form.email || null,
                travel_dates: form.travel_dates || null,
                adults: parseInt(form.adults) || null,
                children: parseInt(form.children) || null,
                interests: form.interests.join(", ") || null,
                hotel_category: form.hotel_category,
                pickup_point: form.pickup_point || null,
                language: form.language,
                special_requests: form.special_requests || null,
                destination_ids: pkg ? [pkg.id] : [],
                destination_names: pkg ? [pkg.name] : [],
                source: "whatsapp",
            });
        } catch {
            /* enquiry still goes out via WhatsApp below */
        }
        const lines = [
            "Hello Travixa Holidays! I'd like to plan a Rajasthan trip.",
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            form.email && `Email: ${form.email}`,
            pkg && `Destination: ${pkg.name}`,
            form.travel_dates && `Travel dates: ${form.travel_dates}`,
            `Guests: ${form.adults} adults, ${form.children} children`,
            form.interests.length && `Interests: ${form.interests.join(", ")}`,
            `Hotel preference: ${form.hotel_category}`,
            form.pickup_point && `Pickup city: ${form.pickup_point}`,
            form.special_requests && `Notes: ${form.special_requests}`,
        ]
            .filter(Boolean)
            .join("\n");
        window.open(waLink(lines), "_blank", "noopener,noreferrer");
        toast.success("Opening WhatsApp with your enquiry");
        setSending(false);
        onDone?.();
    };

    return (
        <form onSubmit={submit} className="space-y-5" data-testid="enquiry-form">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className={labelCls} htmlFor="enq-name">Name *</label>
                    <input id="enq-name" data-testid="enquiry-name-input" className={inputCls} placeholder="Your name" value={form.name} onChange={set("name")} />
                </div>
                <div>
                    <label className={labelCls} htmlFor="enq-phone">Phone / WhatsApp *</label>
                    <input id="enq-phone" data-testid="enquiry-phone-input" className={inputCls} placeholder="+91 ..." value={form.phone} onChange={set("phone")} />
                </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className={labelCls} htmlFor="enq-email">Email</label>
                    <input id="enq-email" data-testid="enquiry-email-input" type="email" className={inputCls} placeholder="you@example.com" value={form.email} onChange={set("email")} />
                </div>
                <div>
                    <label className={labelCls} htmlFor="enq-dates">Travel dates / month</label>
                    <input id="enq-dates" data-testid="enquiry-dates-input" className={inputCls} placeholder="e.g. 12–18 Jan 2026" value={form.travel_dates} onChange={set("travel_dates")} />
                </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                <SelectGroup label="Adults" id="enq-adults" options={["1", "2", "3", "4", "5", "6+"]} value={form.adults} onChange={(v) => setForm((f) => ({ ...f, adults: v }))} testId="enquiry-adults-select" />
                <SelectGroup label="Children" id="enq-children" options={["0", "1", "2", "3", "4+"]} value={form.children} onChange={(v) => setForm((f) => ({ ...f, children: v }))} testId="enquiry-children-select" />
            </div>
            <SelectGroup
                label="Interests"
                id="enq-interests"
                options={INTERESTS}
                value={form.interests[0] || ""}
                onChange={(v) => setForm((f) => ({ ...f, interests: v ? [v] : [] }))}
                testId="enquiry-interests-select"
            />
            <div className="grid gap-4 sm:grid-cols-2">
                <SelectGroup label="Hotel preference" id="enq-hotel" options={HOTEL_CATEGORIES} value={form.hotel_category} onChange={(v) => setForm((f) => ({ ...f, hotel_category: v }))} testId="enquiry-hotel-select" />
                <div>
                    <label className={labelCls} htmlFor="enq-pickup">Starting / pickup city</label>
                    <input id="enq-pickup" data-testid="enquiry-pickup-input" className={inputCls} placeholder="e.g. Jaipur / Delhi" value={form.pickup_point} onChange={set("pickup_point")} />
                </div>
            </div>
            <div>
                <label className={labelCls} htmlFor="enq-notes">Special requests</label>
                <textarea id="enq-notes" data-testid="enquiry-notes-input" rows="3" className={`${inputCls} resize-none`} placeholder="Honeymoon, senior travellers, dietary needs, photography focus..." value={form.special_requests} onChange={set("special_requests")} />
            </div>
            <button
                type="submit"
                disabled={sending}
                data-testid={submitTestid}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-brass py-4 text-sm font-semibold uppercase tracking-[0.14em] text-forest transition-all hover:bg-brass-bright disabled:opacity-60"
            >
                {sending ? "Opening WhatsApp..." : "Send Enquiry on WhatsApp"}
            </button>
        </form>
    );
}
