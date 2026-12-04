import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 30, className = "" }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
}

export function MaskedLine({ children, delay = 0, className = "" }) {
    return (
        <span className={`block overflow-hidden ${className}`}>
            <motion.span
                className="block will-change-transform"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, delay, ease: EASE }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export function MaskedHeading({ lines, className = "", delay = 0.15, step = 0.13 }) {
    return (
        <h1 className={className}>
            {lines.map((line, i) => (
                <MaskedLine key={i} delay={delay + i * step}>
                    {line}
                </MaskedLine>
            ))}
        </h1>
    );
}
