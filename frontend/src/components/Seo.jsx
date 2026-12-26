import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.travixaholidays.in";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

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
        const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
        const absoluteImage = toAbsoluteUrl(ogImage);

        if (title) document.title = title;
        if (description) setMeta("name", "description", description);
        setCanonical(canonicalUrl);
        setMeta("property", "og:url", canonicalUrl);
        setMeta("property", "og:title", title);
        setMeta("property", "og:description", description);
        setMeta("property", "og:image", absoluteImage);
        setMeta("name", "twitter:title", title);
        setMeta("name", "twitter:description", description);
        setMeta("name", "twitter:image", absoluteImage);
    }, [title, description, ogImage, pathname]);

    return null;
}
