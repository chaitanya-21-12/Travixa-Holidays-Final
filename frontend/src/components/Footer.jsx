import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { BRAND, GOOGLE_FORM_URL, SECONDARY_WHATSAPP_NUMBER, waLink } from "../lib/site";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer data-testid="site-footer" className="border-t border-forest/10 bg-cream text-pine">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Logo />
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-pine/80">
                            Bespoke Rajasthan trips — forts, dunes, wildlife and living heritage,
                            planned with care and priced honestly for your dates.
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href={BRAND.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                data-testid="footer-instagram-link"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 transition-colors hover:border-brass hover:bg-brass hover:text-forest"
                            >
                                <Instagram className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-pine/50">Explore</p>
                        <ul className="mt-5 space-y-3 text-sm">
                            <li><Link to="/" data-testid="footer-home-link" className="transition-colors hover:text-brass">Home</Link></li>
                            <li><Link to="/packages" data-testid="footer-packages-link" className="transition-colors hover:text-brass">All Packages</Link></li>
                            <li><Link to="/about" data-testid="footer-about-link" className="transition-colors hover:text-brass">About Us</Link></li>
                            <li><Link to="/car-rental" data-testid="footer-car-rental-link" className="transition-colors hover:text-brass">Cars</Link></li>
                            <li><Link to="/contact" data-testid="footer-contact-link" className="transition-colors hover:text-brass">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-pine/50">Rajasthan</p>
                        <ul className="mt-5 space-y-3 text-sm">
                            <li><Link to="/packages" data-testid="footer-all-escapes-link" className="transition-colors hover:text-brass">All Destinations</Link></li>
                            <li><Link to="/packages?tag=Heritage" data-testid="footer-domestic-link" className="transition-colors hover:text-brass">Heritage</Link></li>
                            <li><Link to="/packages?tag=Desert" data-testid="footer-international-link" className="transition-colors hover:text-brass">Desert</Link></li>
                            <li><Link to="/packages?tag=Wildlife" data-testid="footer-wildlife-link" className="transition-colors hover:text-brass">Wildlife</Link></li>
                            <li><a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="footer-google-form-link" className="transition-colors hover:text-brass">Enquiry Form</a></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-pine/50">Talk to us</p>
                        <div className="mt-5 space-y-3 text-sm">
                            <a
                                href={waLink("Hello Travixa Holidays!")}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="footer-whatsapp-link"
                                className="flex items-center gap-2.5 transition-colors hover:text-brass"
                            >
                                <WhatsAppIcon className="h-4 w-4 text-brass" />
                                {BRAND.phoneDisplay}
                            </a>
                            <a
                                href={waLink("Hello Travixa Holidays!", SECONDARY_WHATSAPP_NUMBER)}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="footer-whatsapp-secondary-link"
                                className="flex items-center gap-2.5 transition-colors hover:text-brass"
                            >
                                <WhatsAppIcon className="h-4 w-4 text-brass" />
                                {BRAND.secondaryPhoneDisplay}
                            </a>
                            <a
                                href={`mailto:${BRAND.email}`}
                                data-testid="footer-email-link"
                                className="flex items-center gap-2.5 transition-colors hover:text-brass"
                            >
                                <Mail className="h-4 w-4 text-brass" />
                                {BRAND.email}
                            </a>
                            <p className="flex items-start gap-2.5 pt-2 text-xs leading-relaxed text-pine/50">
                                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass" />
                                {BRAND.address}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col justify-between gap-3 border-t border-forest/10 pt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-pine/50 sm:flex-row">
                    <span data-testid="footer-copyright">© {year} Travixa Holidays</span>
                    <span>
                        Crafted by{" "}
                        <a
                            href="https://chaitanya-portfolio-one.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-sm no-underline transition-colors hover:text-brass focus:outline-none focus-visible:ring-1 focus-visible:ring-brass/50"
                        >
                            @Chaitanya Aggarwal
                        </a>
                    </span>
                </div>
            </div>
        </footer>
    );
}
