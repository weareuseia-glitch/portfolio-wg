"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./CookieConsent.module.css";

type ConsentState = "all" | "essential" | "refused" | null;

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [analytics, setAnalytics] = useState(true);
    const [marketing, setMarketing] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("wg-cookie-consent");
        if (!consent) {
            const timer = setTimeout(() => setVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const saveConsent = (type: ConsentState) => {
        const preferences = {
            type,
            essential: true,
            analytics: type === "all" ? true : (type === "refused" ? false : analytics),
            marketing: type === "all" ? true : (type === "refused" ? false : marketing),
            timestamp: new Date().toISOString(),
        };
        localStorage.setItem("wg-cookie-consent", JSON.stringify(preferences));
        setVisible(false);
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className={styles.banner}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    >
                        {/* Header */}
                        <div className={styles.bannerHeader}>
                            <div className={styles.headerLeft}>
                                <h3 className={styles.bannerTitle}>
                                    Privacy / Data
                                </h3>
                                <p className={styles.bannerSubtitle}>
                                    Cookie Preferences
                                </p>
                            </div>
                        </div>

                        {/* Content */}
                        <div className={styles.bannerBody}>
                            <p className={styles.description}>
                                This site uses technical cookies for essential functions.
                                Optional cookies help us analyze site traffic and performance.
                            </p>

                            <button
                                className={styles.detailsToggle}
                                onClick={() => setShowDetails(!showDetails)}
                            >
                                {showDetails ? "[-] Close settings" : "[+] Configure choices"}
                            </button>

                            <AnimatePresence>
                                {showDetails && (
                                    <motion.div
                                        className={styles.categories}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                    >
                                        <div className={styles.category}>
                                            <div className={styles.categoryHeader}>
                                                <span className={styles.categoryName}>Essential</span>
                                                <span className={styles.categoryBadge}>Required</span>
                                            </div>
                                        </div>

                                        <div className={styles.category}>
                                            <div className={styles.categoryHeader}>
                                                <span className={styles.categoryName}>Analytics</span>
                                                <label className={styles.toggle}>
                                                    <input
                                                        type="checkbox"
                                                        checked={analytics}
                                                        onChange={(e) => setAnalytics(e.target.checked)}
                                                    />
                                                    <span className={styles.toggleSlider}></span>
                                                </label>
                                            </div>
                                        </div>

                                        <div className={styles.category}>
                                            <div className={styles.categoryHeader}>
                                                <span className={styles.categoryName}>Marketing</span>
                                                <label className={styles.toggle}>
                                                    <input
                                                        type="checkbox"
                                                        checked={marketing}
                                                        onChange={(e) => setMarketing(e.target.checked)}
                                                    />
                                                    <span className={styles.toggleSlider}></span>
                                                </label>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Actions */}
                        <div className={styles.bannerActions}>
                            {showDetails && (
                                <button
                                    onClick={() => saveConsent("essential")}
                                    className={styles.btnSave}
                                >
                                    Save Preferences
                                </button>
                            )}
                            <div className={styles.actionsRight}>
                                <button
                                    onClick={() => saveConsent("refused")}
                                    className={styles.btnRefuse}
                                >
                                    Refuse
                                </button>
                                <button
                                    onClick={() => saveConsent("all")}
                                    className={styles.btnAccept}
                                >
                                    Accept All
                                </button>
                            </div>
                            <Link href="/politique-cookies" className={styles.policyLink}>
                                Read Privacy Policy
                            </Link>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
