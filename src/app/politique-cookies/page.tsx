import styles from "../legal.module.css";

export const metadata = {
    title: "Politique de Cookies — Welman GBAGUIDI",
    description: "Politique d'utilisation des cookies sur le site.",
};

export default function PolitiqueCookiesPage() {
    return (
        <div className={styles.legalPage}>
            <div className="container">
                <div className={styles.legalHeader}>
                    <p className="section-label">Document juridique</p>
                    <h1 className={styles.legalTitle}>Politique de Cookies</h1>
                    <p className={styles.legalDate}>Dernière mise à jour : Février 2025</p>
                </div>

                <div className={styles.legalContent}>
                    <section className={styles.legalSection}>
                        <h2>1. Qu&apos;est-ce qu&apos;un cookie ?</h2>
                        <p>
                            Un cookie est un petit fichier texte déposé sur votre terminal
                            (ordinateur, smartphone, tablette) lors de votre visite sur notre
                            site. Il permet de stocker des informations relatives à votre
                            navigation et d&apos;améliorer votre expérience utilisateur.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>2. Types de cookies utilisés</h2>
                        <ul>
                            <li>
                                <strong>Cookies essentiels :</strong> nécessaires au
                                fonctionnement du site (préférences, session).
                            </li>
                            <li>
                                <strong>Cookies analytiques :</strong> pour mesurer l&apos;audience
                                et comprendre comment les visiteurs utilisent le site (si
                                acceptés).
                            </li>
                        </ul>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>3. Gestion des cookies</h2>
                        <p>
                            Vous pouvez à tout moment modifier vos préférences de cookies via
                            la bannière de consentement ou les paramètres de votre navigateur.
                            La désactivation de certains cookies peut affecter votre expérience
                            de navigation.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>4. Durée de conservation</h2>
                        <p>
                            Les cookies sont conservés pour une durée maximale de 13 mois
                            conformément aux recommandations de la CNIL.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
