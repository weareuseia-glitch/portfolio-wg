"use client";

import SectionReveal from "@/components/SectionReveal";
import styles from "./about.module.css";

const timeline = [
    {
        year: "2020",
        title: "Début du parcours tech",
        description: "Premiers pas dans le développement web et découverte de l'écosystème JavaScript. Formation autodidacte intensive avec une passion croissante pour la résolution de problèmes complexes par le code.",
    },
    {
        year: "2021",
        title: "Spécialisation automatisation",
        description: "Découverte de n8n et début de la spécialisation en automatisation des processus métier. Premiers projets d'intégration API et de workflows automatisés pour des PME locales.",
    },
    {
        year: "2022",
        title: "Expansion vers l'IA",
        description: "Introduction à l'intelligence artificielle et au machine learning. Premiers projets de chatbots et d'analyse de données. Formation approfondie en Python et TensorFlow.",
    },
    {
        year: "2023",
        title: "Expert Full-Stack & IA",
        description: "Consolidation de l'expertise technique sur trois piliers : automatisation n8n, développement web full-stack et intelligence artificielle. Premiers projets d'envergure pour des entreprises internationales.",
    },
    {
        year: "2024",
        title: "Projets d'impact",
        description: "Déploiement de solutions à grande échelle : plateformes de paiement, systèmes de télémédecine, outils de gestion RH. Plus de 15 projets livrés avec un taux de satisfaction de 98%.",
    },
    {
        year: "2025",
        title: "Innovation continue",
        description: "Exploration des frontières de l'IA générative, des architectures RAG et de l'IoT. Développement de solutions de nouvelle génération pour l'Afrique de l'Ouest et au-delà.",
    },
];

const values = [
    {
        title: "Excellence technique",
        description: "Chaque projet est une opportunité de repousser les limites. Je ne me contente jamais du minimum viable — chaque solution est pensée pour la performance, la sécurité et la maintenabilité.",
    },
    {
        title: "Impact mesurable",
        description: "La technologie n'a de valeur que si elle résout un problème concret. Chaque projet est évalué par son impact réel : gains de temps, réduction des coûts, augmentation du chiffre d'affaires.",
    },
    {
        title: "Transparence totale",
        description: "Communication claire à chaque étape. Pas de jargon inutile, pas de surprises. Chaque décision technique est expliquée et documentée pour une collaboration efficace.",
    },
    {
        title: "Apprentissage permanent",
        description: "Le secteur tech évolue à une vitesse vertigineuse. Je consacre 20% de mon temps à l'apprentissage de nouvelles technologies, méthodologies et bonnes pratiques.",
    },
];

export default function AProposPage() {
    return (
        <>
            <section className={styles.pageHeader}>
                <div className="container">
                    <SectionReveal>
                        <p className="section-label">Profil personnel</p>
                        <h1 className={styles.pageTitle}>À propos</h1>
                        <p className={styles.pageDescription}>
                            Développeur passionné basé en Afrique de l&apos;Ouest, je conçois
                            des solutions techniques qui transforment la façon dont les
                            entreprises opèrent. Mon parcours allie une expertise technique
                            approfondie à une compréhension fine des enjeux business.
                        </p>
                    </SectionReveal>
                </div>
            </section>

            {/* Bio */}
            <section className={`section section-bordered`}>
                <div className="container">
                    <SectionReveal>
                        <div className={styles.bioGrid}>
                            <div className={styles.bioContent}>
                                <p className="section-label">Bio</p>
                                <h2 className="section-title">Welman GBAGUIDI</h2>
                                <p className={styles.bioText}>
                                    Je suis Welman GBAGUIDI, expert en automatisation n8n,
                                    intelligence artificielle et développement web. Depuis plus de
                                    5 ans, j&apos;accompagne les entreprises dans leur transformation
                                    numérique en concevant des solutions techniques robustes,
                                    performantes et élégantes.
                                </p>
                                <p className={styles.bioText}>
                                    Ma philosophie est simple : chaque ligne de code doit servir un
                                    objectif business clair. Je ne crois pas aux solutions
                                    génériques — chaque projet est une opportunité de créer quelque
                                    chose d&apos;unique, parfaitement adapté aux besoins spécifiques de
                                    chaque client.
                                </p>
                                <p className={styles.bioText}>
                                    Basé en Afrique de l&apos;Ouest, je travaille avec des clients
                                    locaux et internationaux, apportant une perspective unique qui
                                    combine expertise technique mondiale et compréhension profonde
                                    des réalités du marché africain.
                                </p>
                            </div>
                            <div className={styles.bioStats}>
                                <div className={styles.bioStat}>
                                    <span className={styles.bioStatNumber}>+5</span>
                                    <span className="mono-label">Années d&apos;expérience</span>
                                </div>
                                <div className={styles.bioStatDivider}></div>
                                <div className={styles.bioStat}>
                                    <span className={styles.bioStatNumber}>30+</span>
                                    <span className="mono-label">Projets livrés</span>
                                </div>
                                <div className={styles.bioStatDivider}></div>
                                <div className={styles.bioStat}>
                                    <span className={styles.bioStatNumber}>98%</span>
                                    <span className="mono-label">Satisfaction client</span>
                                </div>
                                <div className={styles.bioStatDivider}></div>
                                <div className={styles.bioStat}>
                                    <span className={styles.bioStatNumber}>24h</span>
                                    <span className="mono-label">Temps de réponse</span>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* Timeline */}
            <section className={`section section-bordered`}>
                <div className="container">
                    <SectionReveal>
                        <p className="section-label">Parcours</p>
                        <h2 className="section-title">Chronologie professionnelle</h2>
                    </SectionReveal>
                    <div className={styles.timeline}>
                        {timeline.map((item, i) => (
                            <SectionReveal key={i} delay={i * 0.05}>
                                <div className={styles.timelineItem}>
                                    <span className={styles.timelineYear}>{item.year}</span>
                                    <div className={styles.timelineLine}></div>
                                    <div className={styles.timelineContent}>
                                        <h3 className={styles.timelineTitle}>{item.title}</h3>
                                        <p className={styles.timelineDesc}>{item.description}</p>
                                    </div>
                                </div>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Valeurs */}
            <section className={`section section-bordered`}>
                <div className="container">
                    <SectionReveal>
                        <p className="section-label">Philosophie</p>
                        <h2 className="section-title">Mes valeurs</h2>
                    </SectionReveal>
                    <div className={styles.valuesGrid}>
                        {values.map((v, i) => (
                            <SectionReveal key={i} delay={i * 0.1}>
                                <div className={`card ${styles.valueCard}`}>
                                    <span className={styles.valueIndex}>{String(i + 1).padStart(2, "0")}</span>
                                    <h3 className={styles.valueTitle}>{v.title}</h3>
                                    <p className={styles.valueDesc}>{v.description}</p>
                                </div>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
