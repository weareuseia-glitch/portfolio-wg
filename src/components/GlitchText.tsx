"use client";

import { useState, useEffect } from "react";
import styles from "./GlitchText.module.css";

interface GlitchTextProps {
    titles: string[];
}

export default function GlitchText({ titles }: GlitchTextProps) {
    const [index, setIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(300);

    useEffect(() => {
        const handleTyping = () => {
            const fullText = titles[index];

            if (!isDeleting) {
                setDisplayText(fullText.substring(0, displayText.length + 1));
                setTypingSpeed(150);
            } else {
                setDisplayText(fullText.substring(0, displayText.length - 1));
                setTypingSpeed(75);
            }

            if (!isDeleting && displayText === fullText) {
                setTimeout(() => setIsDeleting(true), 4000);
            } else if (isDeleting && displayText === "") {
                setIsDeleting(false);
                setIndex((prev) => (prev + 1) % titles.length);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, index, titles, typingSpeed]);

    return (
        <span className={styles.glitchContainer}>
            <span className={styles.text} data-text={displayText}>
                {displayText}
            </span>
            <span className={styles.cursor}>|</span>
        </span>
    );
}
