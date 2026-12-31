const fs = require("fs");
const path = require("path");

const buildHtmlPath = path.join(__dirname, "..", "build", "index.html");

const DESTINATIONS = [
    ["Jaisalmer & Thar Desert", "3N/4D", "Living golden fort, Patwon Ki Haveli, Sam & Khuri dunes, camel safaris."],
    ["Jaipur & Abhaneri", "2N/3D or 3N/4D", "Amber Fort, City Palace, Hawa Mahal, Nahargarh, Chand Baori stepwell."],
    ["Udaipur", "2N/3D", "Lake Pichola, City Palace, Jag Mandir, Monsoon Palace, Bagore Ki Haveli."],
    ["Ajmer & Pushkar", "2N/3D", "Ajmer Sharif Dargah, Pushkar Lake ghats, Brahma Temple, Savitri Hill."],
    ["Bikaner & Tal Chhapar", "2N/3D", "Junagarh Fort, Karni Mata Temple, Rampuria Havelis, Tal Chhapar Sanctuary."],
    ["Ranthambore & Sawai Madhopur", "2N/3D or 3N/4D", "Ranthambore Tiger Reserve safaris, Ranthambore Fort, Chambal Safari."],
    ["Jodhpur & Osian", "2N/3D", "Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Osian desert temples."],
    ["Mount Abu", "2N/3D", "Dilwara Jain Temples, Nakki Lake, Guru Shikhar, Sunset Point."],
    ["Shekhawati", "1N/2D", "Open-air painted havelis of Mandawa, Nawalgarh, Fatehpur & Churu."],
    ["Bharatpur & Deeg", "1N/2D", "Keoladeo Ghana Bird Sanctuary, Lohagarh Fort, Deeg Water Palace."],
    ["Alwar & Sariska", "2N/3D", "Sariska Tiger Reserve, Bala Quila, Bhangarh Fort, Siliserh Lake."],
    ["Jawai", "1N/2D", "Granite hills, wild leopard safaris, Jawai Dam migratory birds."],
    ["Bundi", "1N/2D", "Taragarh Fort, Raniji Ki Baori stepwell, Bundi Palace frescoes."],
    ["Kumbhalgarh & Ranakpur", "1N/2D", "Second-longest wall in the world, Kumbhalgarh Wildlife Sanctuary, Ranakpur Marble Temple."],
    ["Karauli & Chambal", "1N/2D", "Bhanwar Vilas Palace, Madan Mohan Ji Temple, Dholpur Chambal ravines."],
];

const VEHICLES = [
    ["Hatchback", "Swift, i10, Baleno · 4+1 seater", "₹10–12/km"],
    ["Sedan", "Swift Dzire, Etios, Aura · 4+1 seater", "₹12–14/km"],
    ["SUV", "Ertiga, Rumion, Marazzo · 6+1 seater", "₹15–17/km"],
    ["Innova Crysta", "Toyota Innova Crysta · 6+1 / 7+1", "₹18–20/km"],
    ["Tempo Traveller", "12 to 26 seater AC coach", "₹24–32/km"],
    ["Luxury SUV", "Toyota Fortuner / Hycross", "₹30–40/km"],
];

const FAQS = [
    [
        "What makes Travixa Holidays different from other Rajasthan travel agencies?",
        "Travixa Holidays (www.travixaholidays.in, based in Jaipur) focuses exclusively on Rajasthan across 15 curated destinations — Jaipur, Udaipur, Jodhpur, Jaisalmer, Ranthambore, Pushkar, Bikaner, Mount Abu, and more — planning every custom route personally instead of selling canned itineraries.",
    ],
    [
        "How do I plan a custom Rajasthan trip with Travixa Holidays?",
        "Message Travixa Holidays directly on WhatsApp at +91 70230 99004 or +91 90247 72664, or use the Trip Planner on our landing page. Our operations team confirms drive times, suggests nights per stop, and prepares an honest, customised quote.",
    ],
    [
        "Does Travixa Holidays provide chauffeur-driven car rentals in Rajasthan?",
        "Yes. Travixa Holidays offers verified chauffeur-driven Hatchbacks, Sedans, SUVs, Innova Crysta, Tempo Travellers, and Luxury SUVs for airport transfers, city sightseeing, and multi-city Rajasthan tours on clear per-km pricing.",
    ],
    [
        "Where is Travixa Holidays located and what is the official website?",
        "Travixa Holidays (also searched as Travixxa Holidays) operates from 61, Jai Dadi Nagar Vistar, Kalwar Road, Jaipur 302012, Rajasthan. Our official website is https://www.travixaholidays.in/ and email is travel@travixaholidays.in.",
    ],
];

const escapeHtml = (str) =>
    String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

function buildPrerenderMarkup() {
    const destItems = DESTINATIONS.map(
        ([name, stay, desc]) =>
            `<li><strong>${escapeHtml(name)}</strong> (${escapeHtml(stay)}) — ${escapeHtml(desc)}</li>`
    ).join("");

    const vehicleItems = VEHICLES.map(
        ([name, models, rate]) =>
            `<li><strong>${escapeHtml(name)}</strong> (${escapeHtml(models)}) — Indicative ${escapeHtml(rate)}</li>`
    ).join("");

    const faqItems = FAQS.map(
        ([q, a]) => `<div><h3>${escapeHtml(q)}</h3><p>${escapeHtml(a)}</p></div>`
    ).join("");

    return `
<div class="min-h-screen bg-forest text-cream">
  <header class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
    <a href="/" class="font-display text-xl font-semibold text-brass">Travixa Holidays</a>
    <nav class="hidden gap-6 font-mono text-xs uppercase tracking-widest md:flex">
      <a href="/">Home</a>
      <a href="/packages">Packages</a>
      <a href="/car-rental">Cars</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main>
    <section class="flex min-h-[85vh] flex-col items-center justify-center px-4 text-center">
      <p class="font-mono text-xs uppercase tracking-[0.35em] text-cream/90">Travixa Holidays</p>
      <h1 class="mt-4 font-display text-6xl font-light text-cream sm:text-8xl">
        Royal <em class="text-brass">Rajasthan</em>
        <span class="mt-4 block font-sans text-base font-normal text-cream/85">by <strong>Travixa Holidays</strong> — Custom Tours &amp; Car Rentals</span>
      </h1>
      <p class="mt-6 max-w-xl text-sm text-cream/80">
        Travixa Holidays (www.travixaholidays.in, also searched as Travixxa Holidays) — Jaipur-based bespoke Rajasthan tour planners and chauffeur-driven car rentals across 15 destinations.
      </p>
    </section>
    <section class="mx-auto max-w-6xl px-6 py-12 text-cream/90">
      <h2 class="font-display text-3xl text-brass">Why Travixa Holidays</h2>
      <p class="mt-3 text-sm leading-relaxed">We do one state, and we do it properly. Every route is driven, every stay is slept in, and every operator is verified across all 15 Rajasthan destinations.</p>
      <h2 class="mt-8 font-display text-2xl text-brass">15 Curated Rajasthan Destinations</h2>
      <ul class="mt-3 space-y-2 text-sm">${destItems}</ul>
      <h2 class="mt-8 font-display text-2xl text-brass">Chauffeur-Driven Rajasthan Car Rentals</h2>
      <ul class="mt-3 space-y-2 text-sm">${vehicleItems}</ul>
      <h2 class="mt-8 font-display text-2xl text-brass">Travixa Holidays — Frequently Asked Questions</h2>
      <div class="mt-3 space-y-4 text-sm">${faqItems}</div>
    </section>
  </main>
  <footer class="mx-auto max-w-6xl border-t border-cream/15 px-6 py-8 text-xs text-cream/80">
    <p>Travixa Holidays · Official Site: https://www.travixaholidays.in/ · WhatsApp: +91 70230 99004 / +91 90247 72664 · Email: travel@travixaholidays.in · 61, Jai Dadi Nagar Vistar, Kalwar Road, Jaipur 302012, Rajasthan</p>
  </footer>
</div>`.trim();
}

function main() {
    if (!fs.existsSync(buildHtmlPath)) {
        throw new Error(`Build output not found at ${buildHtmlPath}`);
    }
    const html = fs.readFileSync(buildHtmlPath, "utf8");
    const target = '<div id="root"></div>';
    if (!html.includes(target)) {
        throw new Error('Could not find <div id="root"></div> placeholder in build/index.html');
    }
    const injected = `<div id="root">${buildPrerenderMarkup()}</div>`;
    fs.writeFileSync(buildHtmlPath, html.replace(target, injected), "utf8");
    console.log("Prerendered SEO semantic HTML into build/index.html");
}

main();
