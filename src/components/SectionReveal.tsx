"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SectionRevealProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

export default function SectionReveal({
    children,
    delay = 0,
    className = "",
}: SectionRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{
                duration: 0.7,
                delay,
                ease: [0.23, 1, 0.32, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
