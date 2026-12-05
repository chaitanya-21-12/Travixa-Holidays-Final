import { Link } from "react-router-dom";
import jodhpurAboutImg from "../assets/destinations/797824.jpg";
import Marquee from "../components/Marquee";
import Seo from "../components/Seo";
import { Reveal } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Icons";
import { waLink } from "../lib/site";

const PILLARS = [
    { n: "01", t: "Curated, never crowded", d: "Small, hand-assembled groups so every journey feels personal — never a herd with flags." },
    { n: "02", t: "Stays with soul", d: "Houseboats, havelis, mountain domes and villas — every stay chosen as if we were travelling." },
    { n: "03", t: "Honest pricing", d: "One clear cost sheet, discussed openly on WhatsApp. No hidden fees, no fine-print surprises." },
    { n: "04", t: "Companions on the road", d: "A Travixa trip captain and local crew stay with you through every mile, meal and mishap." },
];

export default function About() {
    return (
        <>
            <Seo
                title="About Travixa Holidays — Rajasthan Travel, Done Deeply"
                description="Travixa Holidays plans bespoke Rajasthan trips only — 15 destinations, custom routes, honest quotes and verified operators, never canned packages."
            />
            <section className="pb-16 pt-28 sm:pb-24 sm:pt-36" data-testid="about-page">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <Reveal>
                                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Inside Travixa</p>
                                <h1 className="mt-4 font-display text-4xl font-light leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-6xl">
                                    We don't sell packages. We craft <em className="text-brass">Rajasthan stories worth retelling.</em>
                                </h1>
                            </Reveal>
                            <Reveal delay={0.15}>
                                <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-pine">
                                    <p>
                                        Travixa Holidays was born from one simple belief: Rajasthan
                                        deserves better than a checklist tour. So we focus on this one
                                        state — all 15 of its destinations, from Amber's ramparts to
                                        Jawai's granite hills — and we plan every route ourselves.
                                    </p>
                                    <p>
                                        We drive the roads, sleep in the stays, walk the lanes and verify
                                        every operator before your dates ever are. No canned itineraries,
                                        no published rates — just a custom trip, an honest quote and a
                                        team that knows Rajasthan by heart.
                                    </p>
                                </div>
                            </Reveal>
                        </div>
                        <Reveal delay={0.1} className="lg:col-span-5">
                            <div className="relative mx-auto max-w-md">
                                <div className="absolute -right-4 top-8 h-full w-full rounded-[12rem_12rem_1.25rem_1.25rem] border border-brass/30" aria-hidden="true" />
                                <div className="arch-frame relative overflow-hidden border border-forest/10">
                                    <img
                                        src={jodhpurAboutImg}
                                        alt="The blue lanes of Jodhpur below Mehrangarh"
                                        alt="The blue lanes of Jodhpur below Mehrangarh"
                                        loading="lazy"
                                        className="h-[460px] w-full object-cover sm:h-[560px]"
                                    />
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <Marquee />

            <section className="py-16 sm:py-24 lg:py-32" data-testid="about-pillars">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <h2 className="max-w-xl font-display text-3xl font-light tracking-tight text-forest sm:text-4xl lg:text-5xl">
                            Four things we <em className="text-brass">never compromise</em>
                        </h2>
                    </Reveal>
                    <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[1.6rem] border border-forest/10 bg-forest/5 sm:grid-cols-2">
                        {PILLARS.map((p, i) => (
                            <Reveal key={p.n} delay={i * 0.07} className="h-full">
                                <div className="flex h-full flex-col gap-3 bg-sand p-8 sm:p-10" data-testid={`about-pillar-${p.n}`}>
                                    <span className="font-mono text-xs text-brass">{p.n}</span>
                                    <h3 className="font-display text-2xl text-forest">{p.t}</h3>
                                    <p className="text-sm leading-relaxed text-pine">{p.d}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-20 sm:pb-28" data-testid="founders-note">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
                    <Reveal>
                        <div className="mx-auto max-w-3xl rounded-[2rem] border border-brass/25 bg-sand p-10 text-center sm:p-14">
                            <span className="font-display text-6xl leading-none text-brass" aria-hidden="true">"</span>
                            <p className="mt-2 font-display text-xl font-light italic leading-relaxed text-forest sm:text-2xl">
                                Somewhere between a houseboat in Alleppey and a dune in Jaisalmer, we
                                realised travel isn't about places — it's about who you're beside when
                                the light turns gold. That's the only thing we sell.
                            </p>
                            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-pine">
                                — The Travixa Family
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                            <a
                                href={waLink("Hello Travixa Holidays! I'd like to know more about your trips.")}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="about-whatsapp-cta"
                                className="flex items-center gap-2.5 rounded-full bg-brass px-7 py-4 text-sm font-semibold text-forest transition-all hover:bg-brass-bright"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Say Hello on WhatsApp
                            </a>
                            <Link
                                to="/packages"
                                data-testid="about-packages-cta"
                                className="rounded-full border border-cream/25 px-7 py-4 text-sm font-semibold text-forest transition-all hover:border-brass hover:text-brass"
                            >
                                See Our Escapes
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
