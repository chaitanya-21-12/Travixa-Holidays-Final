const ITEMS = [
    "Royal Rajasthan, Curated",
    "Heritage Forts & Palaces",
    "Desert Dunes & Safaris",
    "Tiger Reserves & Bird Sanctuaries",
    "Custom Trips, Honest Pricing",
    "24/7 On-Ground Support",
];

function Row({ hidden }) {
    return (
        <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
            {ITEMS.map((item) => (
                <span key={item} className="flex items-center">
                    <span className="whitespace-nowrap px-7 font-editorial text-xl font-medium tracking-[0.04em] text-forest/85 sm:text-2xl">
                        {item}
                    </span>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                </span>
            ))}
        </div>
    );
}

export default function Marquee() {
    return (
        <div
            data-testid="editorial-marquee"
            className="overflow-hidden border-y border-forest/10 bg-sand py-4 sm:py-5"
        >
            <div className="flex w-max animate-marquee">
                <Row />
                <Row hidden />
            </div>
        </div>
    );
}
