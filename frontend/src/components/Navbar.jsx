import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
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

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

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
                className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                    scrolled || open
                        ? "border-b border-forest/10 bg-cream/90 backdrop-blur-xl"
                        : "border-b border-transparent bg-transparent"
                }`}
            >
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-12">
                    <Link to="/" data-testid="nav-logo-link" aria-label="Travixa Holidays home" className={scrolled || open ? "text-forest" : "text-forest"}>
                        <Logo />
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex">
                        {LINKS.map((l) => (
                            <NavLink
                                key={l.id}
                                to={l.to}
                                data-testid={`nav-${l.id}-link`}
                                className={({ isActive }) =>
                                    `group relative rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                                        isActive
                                            ? "text-brass"
                                            : scrolled
                                            ? "text-pine/80 hover:text-forest"
                                            : "text-cream/85 hover:text-cream"
                                    }`
                                }
                            >
                                <span className="relative z-10">{l.label}</span>
                                <span className={`absolute inset-0 scale-75 rounded-full opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 ${scrolled ? "bg-forest/10" : "bg-cream/15"}`} aria-hidden="true" />
                                <span className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-brass transition-all duration-300 group-hover:w-2/3" aria-hidden="true" />
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <a
                            href={waLink("Hello Travixa Holidays! I'd like to plan a trip.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="nav-whatsapp-cta"
                            className="hidden items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-forest shadow-sm transition-all hover:bg-brass-bright hover:shadow-md sm:flex"
                        >
                            <WhatsAppIcon className="h-4 w-4" />
                            Plan a Trip
                        </a>
                        <button
                            data-testid="nav-menu-toggle-btn"
                            onClick={() => setOpen((v) => !v)}
                            aria-label={open ? "Close menu" : "Open menu"}
                            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
                                open || scrolled ? "border-forest/25 text-forest" : "border-cream/30 text-cream"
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
                                className="border-b border-forest/10"
                            >
                                <NavLink
                                    to={l.to}
                                    data-testid={`mobile-nav-${l.id}-link`}
                                    className={({ isActive }) =>
                                        `block py-4 font-display text-4xl font-light ${isActive ? "italic text-brass" : "text-forest"}`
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
