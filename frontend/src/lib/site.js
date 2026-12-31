export const BRAND = {
    name: "Travixa Holidays",
    tagline: "Royal Rajasthan, Curated",
    email: "travel@travixaholidays.in",
    phoneDisplay: "+91 70230 99004",
    secondaryPhoneDisplay: "+91 90247 72664",
    address: "61, Jai Dadi Nagar Vistar, Kalwar Road, Jaipur 302012",
    instagram: "https://instagram.com/travixxaholidays",
};

export const WHATSAPP_NUMBER = "917023099004";
export const SECONDARY_WHATSAPP_NUMBER = "919024772664";

export const waLink = (text, number = WHATSAPP_NUMBER) =>
    `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const GOOGLE_FORM_URL = "https://forms.google.com/placeholder-travixa-inquiry";

export const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
