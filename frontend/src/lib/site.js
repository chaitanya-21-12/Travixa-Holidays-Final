export const BRAND = {
    name: "Travixa Holidays",
    tagline: "Royal Rajasthan, Curated",
    email: "travel@travixaholidays.in",
    phoneDisplay: "+91 70230 99004",
    address: "61, Jai Dadi Nagar Vistar, Kalwar Road, Jaipur 302012",
    instagram: "https://instagram.com/travixxaholidays",
};

export const WHATSAPP_NUMBER = "917023099004";

export const waLink = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const GOOGLE_FORM_URL = "https://forms.google.com/placeholder-travixa-inquiry";

export const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
