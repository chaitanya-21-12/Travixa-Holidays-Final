import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { waLink } from "../lib/site";
import { EASE } from "./Reveal";

const LINKS = [
    { to: "/", label: "Home", id: "home" },
    { to: "/packages", label: "Packages", id: "packages" },
    { to: "/car-rental", label: "Cars", id: "car-rental" },
    { to: "/about", label: "About", id: "about" },
    { to: "/contact", label: "Contact", id: "contact" },
];

const LIGHT_HEADER_ROUTES = ["/packages", "/car-rental", "/about", "/contact"];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();
    const hasDarkHero = !LIGHT_HEADER_ROUTES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
    const useLightNavText = hasDarkHero && !scrolled && !open;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        if (window.__lenis) (open ? window.__lenis.stop() : window.__lenis.start());
        document.body.style.overflow = open ? "hidden" : "";
    }, [open]);

    return (
        <>
            <header
                data-testid="main-navbar"
                className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
            >
                <div
                    className={`pointer-events-auto mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border px-4 transition-all duration-300 sm:px-6 ${
                        useLightNavText
                            ? "border-cream/20 bg-forest/45 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl"
                            : "border-forest/10 bg-cream/90 shadow-[0_10px_35px_rgba(30,47,39,0.08)] backdrop-blur-xl"
                    }`}
                >
                    <Link to="/" data-testid="nav-logo-link" aria-label="Travixa Holidays home" className={useLightNavText ? "text-cream" : "text-forest"}>
                        <Logo light={useLightNavText} />
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex">
                        {LINKS.map((l) => (
                            <NavLink
                                key={l.id}
                                to={l.to}
                                end={l.to === "/"}
                                data-testid={`nav-${l.id}-link`}
                                className={({ isActive }) =>
                                    `rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-200 ${
                                        isActive
                                            ? useLightNavText
                                                ? "bg-cream text-forest shadow-sm"
                                                : "bg-forest text-cream shadow-sm"
                                            : useLightNavText
                                            ? "text-cream/80 hover:bg-cream/10 hover:text-cream"
                                            : "text-pine hover:bg-forest/5 hover:text-forest"
                                    }`
                                }
                            >
                                {l.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2.5">
                        <a
                            href={waLink("Hello Travixa Holidays! I'd like to plan a trip.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="nav-whatsapp-cta"
                            className="hidden items-center gap-1.5 rounded-full bg-brass px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-forest shadow-sm transition-all hover:bg-brass-bright hover:shadow-md sm:flex"
                        >
                            Enquire
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <button
                            data-testid="nav-menu-toggle-btn"
                            onClick={() => setOpen((v) => !v)}
                            aria-label={open ? "Close menu" : "Open menu"}
                            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
                                useLightNavText ? "border-cream/30 text-cream" : "border-forest/25 text-forest"
                            }`}
                        >
                            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        data-testid="mobile-menu"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="fixed inset-0 z-40 flex flex-col bg-forest px-6 pb-10 pt-28 md:hidden"
                    >
                        {LINKS.map((l, i) => (
                            <motion.div
                                key={l.id}
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.08 + i * 0.07, duration: 0.6, ease: EASE }}
                                className="border-b border-cream/15"
                            >
                                <NavLink
                                    to={l.to}
                                    end={l.to === "/"}
                                    data-testid={`mobile-nav-${l.id}-link`}
                                    className={({ isActive }) =>
                                        `block py-4 font-display text-4xl font-light transition-colors ${isActive ? "italic text-brass" : "text-cream hover:text-brass"}`
                                    }
                                >
                                    {l.label}
                                </NavLink>
                            </motion.div>
                        ))}
                        <motion.a
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
                            href={waLink("Hello Travixa Holidays! I'd like to plan a trip.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="mobile-nav-whatsapp-cta"
                            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brass py-4 text-base font-semibold text-forest"
                        >
                            <WhatsAppIcon className="h-5 w-5" />
                            Plan a Trip on WhatsApp
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
