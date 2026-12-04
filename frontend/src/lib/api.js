import { DESTINATIONS } from "../data/destinations";

/**
 * Return static Rajasthan destinations, optionally filtered by tag.
 */
export const fetchPackages = async (tag = "All") => {
    if (!tag || tag === "All") {
        return DESTINATIONS;
    }
    return DESTINATIONS.filter((dest) => Array.isArray(dest.tags) && dest.tags.includes(tag));
};

/**
 * Return a single static destination by id, or throw if missing.
 */
export const fetchPackage = async (id) => {
    const found = DESTINATIONS.find((dest) => dest.id === id);
    if (!found) {
        throw new Error("Destination not found");
    }
    return found;
};

/**
 * Static-site no-op for inquiry submission; leads are dispatched via WhatsApp.
 */
export const createInquiry = async () => ({
    ok: true,
    inquiry_id:
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : String(Date.now()),
    created_at: new Date().toISOString(),
});
