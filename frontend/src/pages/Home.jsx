import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useScroll, useTransform, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import PackageCard from "../components/PackageCard";
import Marquee from "../components/Marquee";
import InquiryModal from "../components/InquiryModal";
import CircuitBuilder from "../components/CircuitBuilder";
import { MaskedLine, Reveal, EASE } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Icons";
import Seo from "../components/Seo";
import { fetchPackages } from "../lib/api";
import { waLink } from "../lib/site";

import jaisalmerHeroImg from "../assets/destinations/36435933.jpg";
import udaipurLakeImg from "../assets/destinations/7195782.jpg";

const HERO_VIDEO = "https://videos.pexels.com/video-files/18983875/18983875-hd_1920_1080_25fps.mp4";
const HERO_VIDEO_ALT = "https://videos.pexels.com/video-files/15952967/15952967-hd_1920_1080_30fps.mp4";
const HERO_POSTER = jaisalmerHeroImg;

const PILLARS = [
    { n: "01", t: "Rajasthan-only, deeply local", d: "15 destinations — from Amber to Jawai — planned by people who drive these roads." },
    { n: "02", t: "Custom trips, not canned packages", d: "Your dates, your pace, your mix of forts, dunes and wildlife — never a fixed template." },
    { n: "03", t: "Honest, transparent pricing", d: "No rates on the site by design — every quote is built fresh for your group, dates and hotels." },
    { n: "04", t: "Safety-first, always", d: "Verified operators, permits checked, no promised sightings — only honest, on-ground advice." },
];

function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
    const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    return (
        <section ref={ref} data-testid="hero-section" className="relative flex min-h-screen flex-col justify-center overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 -bottom-40">
                <img
                    src={HERO_POSTER}
                    alt="Royal Rajasthan — Thar Desert & Heritage Tours by Travixa Holidays"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                />
                <motion.video
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.4, ease: EASE }}
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={HERO_POSTER}
                    className="absolute inset-0 h-full w-full object-cover"
                    data-testid="hero-video"
                >
                    <source src={HERO_VIDEO} type="video/mp4" />
                    <source src={HERO_VIDEO_ALT} type="video/mp4" />
                </motion.video>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-forest/75 via-forest/45 to-forest" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-r from-forest/55 via-transparent to-forest/30" aria-hidden="true" />

            <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto max-w-7xl px-4 pt-28 text-center sm:px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: 0.8, ease: EASE }}
                    className="inline-flex items-center gap-3 rounded-full border border-cream/25 bg-forest/55 px-5 py-2.5 text-cream backdrop-blur-md"
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-cream" data-testid="home-hero-eyebrow">
                        Travixa Holidays
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                </motion.div>
                <h1 className="mx-auto mt-6 max-w-5xl font-display text-6xl font-light leading-[1.02] tracking-tight text-cream sm:text-8xl lg:text-9xl" data-testid="home-hero-title">
                    <MaskedLine delay={0.3}>Royal <em className="text-brass">Rajasthan</em></MaskedLine>
                    <MaskedLine delay={0.45} className="mt-4 font-sans text-sm font-normal tracking-[0.06em] text-cream/85 sm:text-base lg:text-lg">
                        by <strong className="font-semibold text-cream">Travixa Holidays</strong> — Custom Tours &amp; Car Rentals
                    </MaskedLine>
                </h1>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85, duration: 0.8, ease: EASE }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                >
                    <Link
                        to="/packages"
                        data-testid="hero-explore-packages-btn"
                        className="group flex items-center gap-2.5 rounded-full bg-brass px-8 py-4 text-sm font-semibold text-forest transition-all hover:bg-brass-bright"
                    >
                        Explore
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <a
                        href={waLink("Hello Travixa Holidays! I'd like to plan a Rajasthan trip.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="hero-whatsapp-cta"
                        className="flex items-center gap-2.5 rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold text-cream backdrop-blur-sm transition-all hover:border-brass hover:text-brass"
                    >
                        <WhatsAppIcon className="h-4 w-4" />
                        Plan a Trip
                    </a>
                </motion.div>
            </motion.div>

            <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-cream/60">Scroll</span>
                <div className="h-12 w-px animate-scrollcue bg-brass" />
                <ChevronDown className="h-3.5 w-3.5 text-cream/50" />
            </div>
        </section>
    );
}

function ChapterEyebrow({ chapter, label }) {
    return (
        <div className="flex items-center gap-4">
            <span className="font-display text-sm italic text-brass">{chapter}</span>
            <span className="h-px w-10 bg-forest/20" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-pine/80">{label}</span>
        </div>
    );
}

function Featured() {
    const { data, isLoading } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });
    const list = (data || []).filter((p) => p.featured).slice(0, 4);

    return (
        <section className="py-16 sm:py-24 lg:py-28" data-testid="featured-section">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <Reveal>
                        <ChapterEyebrow chapter="Chapter 01" label="Choose Your Window" />
                        <h2 className="mt-4 font-display text-4xl font-light tracking-tight text-forest sm:text-5xl">
                            Where to <em className="text-brass">next?</em>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <Link
                            to="/packages"
                            data-testid="home-view-all-packages-btn"
                            className="group inline-flex items-center gap-2.5 rounded-full border border-forest/20 bg-sand/70 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-forest transition-all hover:border-brass hover:bg-brass"
                        >
                            View all packages
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                    </Reveal>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {isLoading
                        ? Array.from({ length: 4 }).map((_, i) => (
                              <div key={i} className="aspect-[4/5] animate-pulse rounded-[1.6rem] bg-sand" />
                          ))
                        : list.map((p, i) => (
                              <Reveal key={p.id} delay={i * 0.08} className="h-full">
                                  <PackageCard p={p} index={i} />
                              </Reveal>
                          ))}
                </div>
            </div>
        </section>
    );
}

function Inside() {
    return (
        <section className="border-y border-forest/10 bg-sand py-16 sm:py-24 lg:py-32" data-testid="inside-section">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-12">
                <Reveal className="relative order-2 lg:order-1 lg:col-span-5">
                    <div className="relative ml-auto max-w-md">
                        <div className="arch-frame relative overflow-hidden border border-forest/10">
                            <img
                                src={udaipurLakeImg}
                                alt="Lake Pichola and the City Palace at Udaipur"
                                loading="lazy"
                                className="h-[420px] w-full object-cover sm:h-[520px]"
                            />
                        </div>
                        <div className="absolute -bottom-8 -left-8 hidden w-44 overflow-hidden rounded-2xl border border-brass/30 shadow-2xl sm:block">
                            <img
                                src={jaisalmerHeroImg}
                                alt="The golden fort of Jaisalmer"
                                loading="lazy"
                                className="h-56 w-full object-cover"
                            />
                        </div>
                    </div>
                </Reveal>
                <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-6">
                    <Reveal>
                        <ChapterEyebrow chapter="Chapter 02" label="Why Travixa Holidays" />
                        <h2 className="mt-4 max-w-lg font-display text-3xl font-light leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            Rajasthan, <em className="text-brass">edited</em> with care.
                        </h2>
                        <p className="mt-5 max-w-md text-sm leading-relaxed text-pine sm:text-base">
                            At Travixa Holidays (travixaholidays.in), we do one state and we do
                            it properly. Every route is driven, every stay is slept in, every
                            operator is verified — before your dates ever are.
                        </p>
                    </Reveal>
                    <div className="mt-10">
                        {PILLARS.map((p, i) => (
                            <Reveal key={p.n} delay={i * 0.08}>
                                <div className="flex gap-6 border-t border-forest/10 py-6 last:border-b" data-testid={`pillar-${p.n}`}>
                                    <span className="font-mono text-xs text-brass">{p.n}</span>
                                    <div>
                                        <h3 className="font-display text-xl text-forest sm:text-2xl">{p.t}</h3>
                                        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-pine/90">{p.d}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

const BENTO_SPANS = [
    "md:col-span-8 md:row-span-2",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
];

function DestinationBento() {
    const { data } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });
    const tiles = (data || []).slice(0, 6);

    return (
        <section className="py-16 sm:py-24 lg:py-32" data-testid="destination-bento">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <Reveal>
                    <ChapterEyebrow chapter="Chapter 03" label="Signature Circuits" />
                    <h2 className="mt-4 max-w-xl font-display text-3xl font-light tracking-tight text-forest sm:text-4xl lg:text-5xl">
                        One state, <em className="text-brass">fifty stories</em>
                    </h2>
                </Reveal>
                <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-[230px_230px_260px]">
                    {tiles.map((p, i) => (
                        <Reveal key={p.id} delay={i * 0.06} className={`${BENTO_SPANS[i] || "md:col-span-4"} h-full`}>
                            <Link
                                to={`/packages/${p.id}`}
                                data-testid={`bento-tile-${p.id}`}
                                className="group relative block h-64 w-full overflow-hidden rounded-[1.4rem] border border-forest/10 md:h-full"
                            >
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" aria-hidden="true" />
                                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-6">
                                    <div>
                                        <h3 className="font-display text-2xl font-light text-cream sm:text-3xl">{p.name}</h3>
                                        <p className="mt-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/80">
                                            <MapPin className="h-3 w-3 text-brass" />
                                            {p.suggested_stay}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-cream/20 px-3.5 py-1.5 text-xs font-semibold text-cream backdrop-blur-md">
                                        On enquiry
                                    </span>
                                </div>
                                <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-forest/60 text-cream opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                                    <ArrowUpRight className="h-4 w-4" />
                                </span>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

function CircuitSection() {
    const { data } = useQuery({ queryKey: ["packages", "All"], queryFn: () => fetchPackages("All") });
    const [selected, setSelected] = useState(["jaipur", "udaipur"]);
    const toggle = (id) =>
        setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

    return (
        <section className="border-y border-forest/10 bg-moss py-16 sm:py-24 lg:py-32" data-testid="circuit-section">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-12">
                <div className="lg:col-span-5">
                    <Reveal>
                        <ChapterEyebrow chapter="Chapter 04" label="Tour Builder" />
                        <h2 className="mt-4 font-display text-3xl font-light leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            Stitch your own <em className="text-brass">Rajasthan journey.</em>
                        </h2>
                        <p className="mt-5 max-w-md text-sm leading-relaxed text-pine sm:text-base">
                            Pick the places that call to you — Amber's ramparts, Jaisalmer's dunes,
                            Ranthambore's tigers — and tell us when. Our team confirms
                            drive times, suggests nights at each stop and maps the smartest route
                            for your exact dates, before you commit to anything.
                        </p>
                        <ul className="mt-7 space-y-3 text-sm text-pine">
                            <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-brass" />Drive times verified by ops, never guessed</li>
                            <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-brass" />Suggested nights per stop, matched to your pace</li>
                            <li className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-brass" />One custom quote — no published rates, no pressure</li>
                        </ul>
                    </Reveal>
                </div>
                <Reveal delay={0.1} className="lg:col-span-7">
                    <CircuitBuilder destinations={data || []} selected={selected} onToggle={toggle} />
                </Reveal>
            </div>
        </section>
    );
}

function Spotlight() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

    return (
        <section ref={ref} data-testid="spotlight-section" className="relative h-[68vh] overflow-hidden sm:h-[76vh]">
            <motion.img
                style={{ y }}
                src={jaisalmerHeroImg}
                alt="The golden fort of Jaisalmer above the desert"
                loading="lazy"
                className="absolute -top-[12%] left-0 h-[124%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-forest/55" aria-hidden="true" />
            <div className="absolute inset-0" style={{ boxShadow: "inset 0 0 180px 50px rgba(30,47,39,0.85)" }} aria-hidden="true" />
            <div className="relative z-10 flex h-full items-center justify-center px-6">
                <Reveal>
                    <p className="mx-auto max-w-3xl text-center font-display text-2xl font-light italic leading-relaxed text-cream sm:text-4xl">
                        "Rajasthan is not a place you see. It's a story that slowly reads you back."
                    </p>
                </Reveal>
            </div>
        </section>
    );
}

const HOME_FAQS = [
    {
        q: "What makes Travixa Holidays different from other Rajasthan travel agencies?",
        a: "Travixa Holidays (www.travixaholidays.in, based in Jaipur) focuses exclusively on Rajasthan across 15 curated destinations — Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore, Pushkar, Bikaner, Mount Abu, and more — planning every custom route personally instead of selling canned itineraries.",
    },
    {
        q: "How do I plan a custom Rajasthan trip with Travixa Holidays?",
        a: "Message Travixa Holidays directly on WhatsApp at +91 70230 99004 or +91 90247 72664, or use the Trip Planner on our landing page. Our operations team confirms drive times, suggests nights per stop, and prepares an honest, customised quote.",
    },
    {
        q: "Does Travixa Holidays provide chauffeur-driven car rentals in Rajasthan?",
        a: "Yes. Travixa Holidays offers verified chauffeur-driven Hatchbacks, Sedans, SUVs, Innova Crysta, Tempo Travellers, and Luxury SUVs for airport transfers, city sightseeing, and multi-city Rajasthan tours on clear per-km pricing.",
    },
    {
        q: "Where is Travixa Holidays located and what is the official website?",
        a: "Travixa Holidays (also searched as Travixxa Holidays) operates from 61, Jai Dadi Nagar Vistar, Kalwar Road, Jaipur 302012, Rajasthan. Our official website is https://www.travixaholidays.in/ and email is travel@travixaholidays.in.",
    },
];

function HomeFaq() {
    return (
        <section className="border-t border-forest/10 bg-sand py-16 sm:py-24" data-testid="home-faq-section">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
                <Reveal>
                    <ChapterEyebrow chapter="Chapter 05" label="Travixa Holidays · FAQ" />
                    <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-forest sm:text-4xl">
                        Questions before you <em className="text-brass">set off</em>
                    </h2>
                </Reveal>
                <div className="mt-10 rounded-[1.8rem] border border-forest/10 bg-cream px-6 py-2 sm:px-8">
                    <Accordion type="single" collapsible>
                        {HOME_FAQS.map((item, i) => (
                            <AccordionItem key={i} value={`home-faq-${i}`} className="border-forest/10">
                                <AccordionTrigger className="py-5 text-left font-display text-lg font-normal text-forest hover:no-underline hover:text-brass sm:text-xl">
                                    {item.q}
                                </AccordionTrigger>
                                <AccordionContent className="pb-5 text-sm leading-relaxed text-pine">
                                    {item.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}

function CtaBand() {
    const [modalOpen, setModalOpen] = useState(false);
    return (
        <section className="py-16 sm:py-24 lg:py-32" data-testid="home-cta-section">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2rem] bg-cream px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
                        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-forest/10" aria-hidden="true" />
                        <div className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full border border-forest/10" aria-hidden="true" />
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Start the conversation</p>
                        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-light leading-tight text-forest sm:text-5xl">
                            Tell us your dates. We'll draw the <em className="text-brass">map.</em>
                        </h2>
                        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-pine sm:text-base">
                            One WhatsApp message — our Rajasthan specialists reply with a route,
                            a plan and an honest quote. No booking engine, no pressure.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                            <a
                                href={waLink("Hello Travixa Holidays! I'd like to plan a Rajasthan trip.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="home-cta-whatsapp-btn"
                                className="flex items-center gap-2.5 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-cream transition-all hover:bg-brass hover:text-forest"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Chat on WhatsApp
                            </a>
                            <button
                                onClick={() => setModalOpen(true)}
                                data-testid="home-cta-google-form-btn"
                                className="rounded-full border border-forest/25 px-7 py-4 text-sm font-semibold text-forest transition-all hover:border-brass hover:text-brass"
                            >
                                Fill Enquiry Form
                            </button>
                        </div>
                    </div>
                </Reveal>
            </div>
            <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
        </section>
    );
}

export default function Home() {
    return (
        <>
            <Seo
                title="Travixa Holidays — Rajasthan Tours & Car Rentals"
                description="Travixa Holidays (Jaipur) — bespoke Rajasthan tours, custom circuits & chauffeur-driven car rentals across 15 destinations. Plan your trip on WhatsApp."
                ogImage={jaisalmerHeroImg}
            />
            <Hero />
            <Marquee />
            <Featured />
            <Inside />
            <DestinationBento />
            <CircuitSection />
            <Spotlight />
            <HomeFaq />
            <CtaBand />
        </>
    );
}
