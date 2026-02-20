"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Preloader.module.css";

export default function Preloader() {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                // Accelerate towards the end
                const increment = prev < 60 ? 3 : prev < 85 ? 5 : 8;
                return Math.min(prev + increment, 100);
            });
        }, 40);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            const timer = setTimeout(() => setLoading(false), 400);
            return () => clearTimeout(timer);
        }
    }, [progress]);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    className={styles.preloader}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                >
                    <div className={styles.preloaderContent}>
                        {/* Logo animation */}
                        <motion.div
                            className={styles.logoContainer}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <div className={styles.logoOuter}>
                                <div className={styles.logoInner}>
                                    <span className={styles.logoLetters}>WG</span>
                                </div>
                                {/* Spinning ring */}
                                <svg className={styles.spinRing} viewBox="0 0 100 100">
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="46"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.06)"
                                        strokeWidth="1"
                                    />
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="46"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.5)"
                                        strokeWidth="1.5"
                                        strokeDasharray={`${progress * 2.89} 289`}
                                        strokeLinecap="round"
                                        className={styles.progressCircle}
                                    />
                                </svg>
                            </div>
                        </motion.div>

                        {/* Progress info */}
                        <motion.div
                            className={styles.progressInfo}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <div className={styles.progressBar}>
                                <motion.div
                                    className={styles.progressFill}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div className={styles.progressMeta}>
                                <span className={styles.progressLabel}>Chargement</span>
                                <span className={styles.progressPercent}>{progress}%</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Background subtle grid */}
                    <div className={styles.bgGrid}></div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
