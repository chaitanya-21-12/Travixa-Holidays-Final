import { useEffect } from "react";
import { useLocation } from "react-router-dom";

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

export default function Seo({ title, description, ogImage }) {
    const { pathname } = useLocation();

    useEffect(() => {
        if (title) document.title = title;
        if (description) setMeta("name", "description", description);
        setMeta("property", "og:title", title);
        setMeta("property", "og:description", description);
        setMeta("name", "twitter:title", title);
        setMeta("name", "twitter:description", description);
        if (ogImage) {
            setMeta("property", "og:image", ogImage);
            setMeta("name", "twitter:image", ogImage);
        }
    }, [title, description, ogImage, pathname]);

    return null;
}
