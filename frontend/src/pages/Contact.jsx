import { useState } from "react";
import { Mail, MapPin, Phone, Instagram } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import EnquiryForm from "../components/EnquiryForm";
import InquiryModal from "../components/InquiryModal";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Icons";
import { BRAND, GOOGLE_FORM_URL, waLink } from "../lib/site";

const FAQS = [
    {
        q: "How do I book a trip?",
        a: "There's no booking engine here — and that's deliberate. Simply message us on WhatsApp or fill the enquiry form. A trip designer replies personally, plans with you, and handles everything end to end.",
    },
    {
        q: "Are flights or trains included?",
        a: "For most group departures, travel to the base city is kept separate so you can join from anywhere. Everything on the ground — stays, transfers, activities and meals listed — is fully included.",
    },
    {
        q: "Can you customise a package for me?",
        a: "Absolutely. Every itinerary on this site can be reshaped around your dates, pace, budget and interests — private trips for families, honeymoons or friend circles are our favourite kind.",
    },
    {
        q: "When do I need to make a payment?",
        a: "Only after we've spoken and you're completely happy. We share a clear, itemised cost sheet on WhatsApp first — no advance is needed to enquire or to get a plan drafted.",
    },
];

export default function Contact() {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
        <Seo
            title="Contact Travixa Holidays — Plan Your Rajasthan Trip"
            description="Message Travixa Holidays on WhatsApp to plan a custom Rajasthan trip. Enquiry form, travel dates, group size and interests — replies are personal, not automated."
        />
        <section className="pb-24 pt-28 sm:pt-36" data-testid="contact-page">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <Reveal>
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Say Hello</p>
                    <h1 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                        Let's plan something <em className="text-brass">beautiful.</em>
                    </h1>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-pine">
                        WhatsApp is the fastest way to reach us — a real human replies, usually
                        within minutes. Prefer a form or email? Those work beautifully too.
                    </p>
                </Reveal>

                <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3" data-testid="contact-cards">
                    <Reveal>
                        <a
                            href={waLink("Hello Travixa Holidays! I'd like to plan a trip.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="contact-whatsapp-card"
                            className="group flex h-full flex-col justify-between rounded-[1.6rem] border border-forest/10 bg-sand p-8 transition-all hover:-translate-y-1 hover:border-brass/40"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brass/15 text-brass">
                                <WhatsAppIcon className="h-5 w-5" />
                            </span>
                            <div className="mt-6">
                                <h3 className="font-display text-2xl text-forest">WhatsApp</h3>
                                <p className="mt-1.5 text-sm text-pine">{BRAND.phoneDisplay}</p>
                                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brass">Chat now</p>
                            </div>
                        </a>
                    </Reveal>
                    <Reveal delay={0.08}>
                        <button
                            onClick={() => setModalOpen(true)}
                            data-testid="contact-google-form-btn"
                            className="group flex h-full w-full flex-col justify-between rounded-[1.6rem] border border-forest/10 bg-sand p-8 text-left transition-all hover:-translate-y-1 hover:border-brass/40"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sagedeep/20 text-sagedeep">
                                <MapPin className="h-5 w-5" />
                            </span>
                            <div className="mt-6">
                                <h3 className="font-display text-2xl text-forest">Enquiry Form</h3>
                                <p className="mt-1.5 text-sm text-pine">Share your dates and vibe — we'll reply with a plan.</p>
                                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brass">Open form</p>
                            </div>
                        </button>
                    </Reveal>
                    <Reveal delay={0.16}>
                        <a
                            href={`mailto:${BRAND.email}`}
                            data-testid="contact-email-card"
                            className="group flex h-full flex-col justify-between rounded-[1.6rem] border border-forest/10 bg-sand p-8 transition-all hover:-translate-y-1 hover:border-brass/40"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/10 text-forest">
                                <Mail className="h-5 w-5" />
                            </span>
                            <div className="mt-6">
                                <h3 className="font-display text-2xl text-forest">Email</h3>
                                <p className="mt-1.5 text-sm text-pine">{BRAND.email}</p>
                                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-brass">Write to us</p>
                            </div>
                        </a>
                    </Reveal>
                </div>

                <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12">
                    <Reveal className="lg:col-span-7">
                        <div className="rounded-[2rem] border border-brass/25 bg-sand p-8 sm:p-10" data-testid="contact-form-section">
                            <h2 className="font-display text-2xl font-light text-forest sm:text-3xl">
                                Or leave your details — <em className="text-brass">we'll call you.</em>
                            </h2>
                            <p className="mt-2 text-sm text-pine">
                                Submitting opens WhatsApp with your enquiry pre-typed. One tap, and
                                it's with us.
                            </p>
                            <div className="mt-8">
                                <EnquiryForm submitTestid="contact-submit-inquiry-btn" />
                            </div>
                        </div>
                    </Reveal>

                    <div className="lg:col-span-5" data-testid="contact-faq">
                        <Reveal>
                            <h2 className="font-display text-2xl font-light text-forest sm:text-3xl">Good to know</h2>
                        </Reveal>
                        <Accordion type="single" collapsible className="mt-6">
                            {FAQS.map((f, i) => (
                                <AccordionItem key={i} value={`faq-${i}`} className="border-forest/10">
                                    <AccordionTrigger className="py-4 text-left text-forest hover:no-underline hover:text-brass" data-testid={`contact-faq-${i + 1}`}>
                                        <span className="pr-4 text-sm font-medium">{f.q}</span>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <p className="pb-4 text-sm leading-relaxed text-pine">{f.a}</p>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        <div className="mt-8 space-y-3" data-testid="contact-phone-strip">
                            <div className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-sand p-5">
                                <Phone className="h-4 w-4 shrink-0 text-brass" />
                                <p className="text-sm text-pine">
                                    Call / WhatsApp: <span className="font-semibold text-forest">{BRAND.phoneDisplay}</span>
                                </p>
                            </div>
                            <div className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-sand p-5" data-testid="contact-address-strip">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                                <p className="text-sm leading-relaxed text-pine">{BRAND.address}</p>
                            </div>
                            <a
                                href={BRAND.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="contact-instagram-link"
                                className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-sand p-5 transition-colors hover:border-brass/50"
                            >
                                <Instagram className="h-4 w-4 shrink-0 text-brass" />
                                <p className="text-sm text-pine">
                                    Follow us: <span className="font-semibold text-forest">@travixxaholidays</span>
                                </p>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </section>
        </>
    );
}
