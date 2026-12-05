import hatchbackImg from "../assets/cars/hatchback.jpg";
import sedanImg from "../assets/cars/sedan.jpg";
import suvImg from "../assets/cars/suv.jpg";
import crystaImg from "../assets/cars/crysta.jpg";
import tempoImg from "../assets/cars/tempo.jpg";
import luxuryImg from "../assets/cars/luxury.jpg";

// Fleet catalog for Rajasthan car rentals & dedicated vehicle detail pages using local bundled assets
export const VEHICLES = [
    {
        id: "hatchback",
        name: "Hatchback",
        examples: "Swift, i10, Baleno",
        seats: "4+1",
        luggage: "2 medium bags",
        rate: "₹10–12/km",
        minKmPerDay: "250 km/day outstation avg.",
        best: "City & short trips",
        tagline: "Nimble, fuel-efficient rides built for walled-city lanes and quick weekend hops.",
        description:
            "Ideal for solo travellers, couples, or light packers exploring Jaipur, Pushkar, Ajmer, or short inter-city drives. Easy to park near old-city bazaars and heritage havelis where larger vehicles struggle to manoeuvre.",
        image: hatchbackImg,
        highlights: [
            "Dual-zone / fast-cooling cabin AC for Rajasthan afternoons",
            "Compact footprint for old Jaipur, Jodhpur & Udaipur lanes",
            "Experienced local chauffeur familiar with city parking & ghats",
            "Clean interiors with bottled water & first-aid kit on board",
        ],
        idealRoutes: [
            "Jaipur full-day fort & bazaar sightseeing",
            "Jaipur ↔ Ajmer & Pushkar weekend return",
            "Udaipur city lakes & Sajjangarh transfers",
            "Airport / railway station pick-up & drop",
        ],
    },
    {
        id: "sedan",
        name: "Sedan",
        examples: "Swift Dzire, Etios, Aura",
        seats: "4+1",
        luggage: "3 suitcases",
        rate: "₹12–14/km",
        minKmPerDay: "250 km/day outstation avg.",
        best: "Couples & small families",
        tagline: "Smooth highway cruising with a separate boot for multi-city Rajasthan circuits.",
        description:
            "Our most popular choice for couples and families of three to four on 3–7 day Rajasthan itineraries. A proper enclosed boot keeps luggage out of sight while offering steady comfort across expressways between Jaipur, Jodhpur, and Udaipur.",
        image: sedanImg,
        highlights: [
            "Separate spacious boot for 2–3 full-size suitcases",
            "Comfortable rear legroom for 4–6 hour highway stretches",
            "Silent cabin & rear AC vents on select models",
            "Verified highway driver with outstation route experience",
        ],
        idealRoutes: [
            "Jaipur → Pushkar → Udaipur heritage loop",
            "Jodhpur ↔ Jaisalmer desert highway drive",
            "Jaipur → Ranthambore wildlife transfer",
            "Golden Triangle (Delhi – Agra – Jaipur)",
        ],
    },
    {
        id: "suv",
        name: "SUV",
        examples: "Innova, Ertiga, Marazzo",
        seats: "6+1",
        luggage: "4 bags (roof carrier optional)",
        rate: "₹16–20/km",
        minKmPerDay: "250 km/day outstation avg.",
        best: "Families & comfort",
        tagline: "High-clearance suspension and 6-passenger flexibility for hills, forests, and highways.",
        description:
            "Built for families of four to six who want generous legroom and elevated seating across Rajasthan's diverse terrain—from the winding Aravalli passes near Kumbhalgarh and Mount Abu to Ranthambore and Jawai forest approaches.",
        image: suvImg,
        highlights: [
            "Flexible 6+1 seating with dedicated rear-row AC vents",
            "Higher ground clearance for Aravalli hills & village tracks",
            "Optional roof-top luggage carrier for extended circuits",
            "Balanced ride suspension for senior citizens & kids",
        ],
        idealRoutes: [
            "Udaipur → Kumbhalgarh → Ranakpur → Jodhpur",
            "Jaipur → Bikaner → Jaisalmer → Jodhpur circuit",
            "Mount Abu & Sirohi hill-station climbs",
            "Family trips to Ranthambore & Sariska",
        ],
    },
    {
        id: "crysta",
        name: "Innova Crysta",
        examples: "Innova Crysta, Hycross",
        seats: "6+1",
        luggage: "4–5 suitcases",
        rate: "₹20–26/km",
        minKmPerDay: "250 km/day outstation avg.",
        best: "Premium & long routes",
        tagline: "The gold standard of Indian highway touring—captain seats, plush ride, zero fatigue.",
        description:
            "When you're covering 1,200+ km across Rajasthan's grand circuit, the Toyota Innova Crysta (or Hycross) makes every 5-hour drive feel effortless. Captain seats in the middle row, whisper-quiet cabin insulation, and rock-solid stability make it our #1 recommendation for long tours.",
        image: crystaImg,
        highlights: [
            "Plush captain seats with armrests & deep recline",
            "Powerful climate control tailored for peak desert sun",
            "Superior cabin insulation & effortless highway overtaking",
            "Dedicated senior chauffeurs trained for bespoke itineraries",
        ],
        idealRoutes: [
            "Complete 10-day Royal Rajasthan Grand Circuit",
            "Jaipur → Jodhpur → Jaisalmer → Udaipur multi-stop tour",
            "Udaipur → Jawai leopard country → Mount Abu",
            "Executive & NRI family heritage journeys",
        ],
    },
    {
        id: "tempo",
        name: "Tempo Traveller",
        examples: "12–17 seater",
        seats: "9–17",
        luggage: "Dedicated rear & roof bay",
        rate: "₹22–32/km",
        minKmPerDay: "250 km/day outstation avg.",
        best: "Groups & tours",
        tagline: "Travel together without splitting cars—pushback recliner seats, wide aisle, high roof.",
        description:
            "Designed for extended families, friend circles, and corporate offsites travelling as one group. Stand-up cabin height, individual AC vents, charging ports, and panoramic windows let everyone share the road together instead of coordinating two separate cabs.",
        image: tempoImg,
        highlights: [
            "1x1 / 2x1 pushback Maharaja recliner seating options",
            "High roof interior with full standing headroom & wide aisle",
            "Large enclosed rear boot + weatherproof roof luggage rack",
            "Individual reading lights, AC vents & USB charging points",
        ],
        idealRoutes: [
            "Group heritage tours across Jaipur, Pushkar & Udaipur",
            "Wedding guest airport & venue shuttles",
            "College, corporate & photography club desert expeditions",
            "Shekhawati & Bikaner cultural circuit for larger families",
        ],
    },
    {
        id: "luxury",
        name: "Luxury",
        examples: "Fortuner, Audi, BMW",
        seats: "4+1",
        luggage: "3–4 suitcases",
        rate: "On request",
        minKmPerDay: "Custom city & outstation packages",
        best: "Weddings & VIP",
        tagline: "Flagship SUVs and German sedans for palace weddings, VIP guests, and bespoke arrivals.",
        description:
            "Arrive in unmistakable style at Udaipur's lakeside palaces, Jaipur's heritage forts, or Jodhpur's grand venues. Available for wedding baraat & VIP guest hospitality, executive delegations, and private luxury circuits with uniformed, etiquette-trained chauffeurs.",
        image: luxuryImg,
        highlights: [
            "Immaculate late-model Fortuner, BMW, Audi & Mercedes fleet",
            "Uniformed, English-speaking chauffeur protocol",
            "Custom floral ribboning available on request for weddings",
            "Priority airport tarmac-gate pickup coordination & concierge",
        ],
        idealRoutes: [
            "Royal palace wedding guest transfers in Udaipur & Jaipur",
            "VIP corporate & diplomatic travel across Rajasthan",
            "Private luxury hotel-to-hotel transfers (Oberoi, Taj, Aman)",
            "Special anniversary & celebration city drives",
        ],
    },
];

export const INCLUDED_FEATURES = [
    "Professional driver & fuel",
    "Toll, parking & permits as quoted",
    "Well-maintained, sanitised vehicles",
    "24/7 on-trip support",
];

export const RENTAL_NOTE =
    "Final per-km rate depends on route, dates & vehicle — we quote a clear, all-inclusive price on WhatsApp before you confirm.";
