import { useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import EnquiryForm from "./EnquiryForm";
import { GOOGLE_FORM_URL } from "../lib/site";

export default function InquiryModal({ open, onClose, pkg }) {
    useEffect(() => {
        if (window.__lenis) (open ? window.__lenis.stop() : window.__lenis.start());
    }, [open]);

    return (
        <Dialog open={open} onOpenChange={(v) => (v ? null : onClose())}>
            <DialogContent
                data-testid="inquiry-modal"
                className="max-h-[88vh] max-w-lg overflow-y-auto rounded-3xl border-forest/10 bg-sand p-6 sm:p-8"
            >
                <DialogHeader className="text-left">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brass">
                        {pkg ? "Package Enquiry" : "Trip Enquiry"}
                    </p>
                    <DialogTitle className="font-display text-2xl font-medium tracking-tight text-forest" data-testid="inquiry-modal-title">
                        {pkg ? pkg.title : "Let's plan your escape"}
                    </DialogTitle>
                    <DialogDescription className="text-sm leading-relaxed text-pine">
                        Share a few details — we'll open WhatsApp with everything pre-filled.
                        No advance payment needed to enquire.
                    </DialogDescription>
                </DialogHeader>

                <div className="mt-5">
                    <EnquiryForm pkg={pkg} onDone={onClose} submitTestid="modal-whatsapp-submit-btn" />
                </div>

                <div className="mt-6 border-t border-forest/10 pt-5 text-center">
                    <p className="text-xs text-pine">Prefer a form instead?</p>
                    <a
                        href={GOOGLE_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="google-form-open-modal-btn"
                        className="mt-2 inline-flex items-center justify-center rounded-full border border-forest/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:border-brass hover:text-brass"
                    >
                        Open Google Form
                    </a>
                </div>
            </DialogContent>
        </Dialog>
    );
}
