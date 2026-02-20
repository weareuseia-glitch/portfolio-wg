"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Visible après 70% de la hauteur de viewport (fin de hero approx)
            if (window.scrollY > window.innerHeight * 0.7) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        // Check initial
        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.div
            className="scroll-progress-capsule"
            initial={{ opacity: 0, y: 20 }}
            animate={{
                opacity: isVisible ? 1 : 0,
                y: isVisible ? 0 : 20
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
                position: "fixed",
                bottom: "40px",
                left: "50%",
                x: "-50%", // Center framer motion transform
                width: "160px",
                height: "10px",
                background: "#000000",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "999px",
                zIndex: 90,
                padding: "2px",
                cursor: "pointer",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
            <motion.div
                style={{
                    scaleX,
                    transformOrigin: "left",
                    background: "#FFFFFF",
                    width: "100%",
                    height: "100%",
                    borderRadius: "999px",
                    boxShadow: "0 0 10px rgba(255, 255, 255, 0.5)"
                }}
            />
        </motion.div>
    );
}
