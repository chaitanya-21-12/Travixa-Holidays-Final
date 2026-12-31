import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.travixaholidays.in";
const HOME_URL = `${SITE_URL}/`;
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;
const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1";
const NOINDEX_ROBOTS = "noindex, follow";

function setMeta(attr, key, content) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    if (content) el.setAttribute("content", content);
    else el.remove();
}

function setCanonical(href) {
    let el = document.head.querySelector('link[rel="canonical"]');
    if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", "canonical");
        document.head.appendChild(el);
    }
    el.setAttribute("href", href);
}

function toAbsoluteUrl(src) {
    if (!src) return DEFAULT_OG_IMAGE;
    if (/^https?:\/\//i.test(src)) return src;
    return `${SITE_URL}${src.startsWith("/") ? src : `/${src}`}`;
}

export default function Seo({ title, description, ogImage }) {
    const { pathname } = useLocation();

    useEffect(() => {
        const isHome = pathname === "/";
        const canonicalUrl = isHome ? HOME_URL : `${SITE_URL}${pathname}`;
        const absoluteImage = toAbsoluteUrl(ogImage);

        if (title) document.title = title;
        if (description) setMeta("name", "description", description);
        setMeta("name", "robots", isHome ? INDEX_ROBOTS : NOINDEX_ROBOTS);
        setCanonical(canonicalUrl);
        setMeta("property", "og:url", isHome ? HOME_URL : canonicalUrl);
        setMeta("property", "og:title", title);
        setMeta("property", "og:description", description);
        setMeta("property", "og:image", absoluteImage);
        setMeta("name", "twitter:title", title);
        setMeta("name", "twitter:description", description);
        setMeta("name", "twitter:image", absoluteImage);
    }, [title, description, ogImage, pathname]);

    return null;
}
