"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Footer.module.css";

const footerLinks = {
    navigation: [
        { label: "Accueil", href: "/" },
        { label: "Projets", href: "/projets" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
    ],
    legal: [
        { label: "Mentions légales", href: "/mentions-legales" },
        { label: "Confidentialité", href: "/confidentialite" },
        { label: "Cookies", href: "/politique-cookies" },
        { label: "CGU", href: "/cgu" },
    ],
    social: [
        { label: "GitHub", href: "https://github.com/Welman123-Pro" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/welman-gbaguidi-005959226" },
        { label: "Facebook", href: "https://www.facebook.com/welmangbaguidi/" },
        { label: "Pinterest", href: "https://www.pinterest.com/welmangbaguidi/" },
    ],
};

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerTop}>
                <div className="container">
                    <div className={styles.footerGrid}>
                        {/* Marque */}
                        <div className={styles.footerBrand}>
                            <div className={styles.brandMark}>
                                <span className={styles.brandLogo}>WG</span>
                                <span className={styles.brandDot}></span>
                            </div>
                            <p className={styles.brandTagline}>
                                Expert en automatisation, intelligence artificielle et
                                développement web. Solutions techniques sur mesure pour
                                transformer les processus métier.
                            </p>
                        </div>

                        {/* Navigation */}
                        <div className={styles.footerColumn}>
                            <h4 className={styles.columnTitle}>
                                <span className={styles.columnIndex}>01</span>
                                Navigation
                            </h4>
                            <ul className={styles.columnList}>
                                {footerLinks.navigation.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className={styles.footerLink}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Légal */}
                        <div className={styles.footerColumn}>
                            <h4 className={styles.columnTitle}>
                                <span className={styles.columnIndex}>02</span>
                                Légal
                            </h4>
                            <ul className={styles.columnList}>
                                {footerLinks.legal.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className={styles.footerLink}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Social */}
                        <div className={styles.footerColumn}>
                            <h4 className={styles.columnTitle}>
                                <span className={styles.columnIndex}>03</span>
                                Réseau
                            </h4>
                            <ul className={styles.columnList}>
                                {footerLinks.social.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className={styles.footerLink}>
                                            {link.label}
                                            <span className={styles.linkArrow}>↗</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.footerBottom}>
                <div className="container">
                    <div className={styles.bottomInner}>
                        <p className={styles.copyright} style={{ width: '100%', textAlign: 'center' }}>
                            <span className="mono-label">
                                2026 WELMAN GBAGUIDI
                            </span>
                        </p>

                    </div>
                </div>
            </div>
        </footer>
    );
}
