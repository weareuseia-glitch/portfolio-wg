import styles from "../legal.module.css";

export const metadata = {
    title: "Politique de Confidentialité — Welman GBAGUIDI",
    description: "Politique de confidentialité et traitement des données personnelles.",
};

export default function ConfidentialitePage() {
    return (
        <div className={styles.legalPage}>
            <div className="container">
                <div className={styles.legalHeader}>
                    <p className="section-label">Document juridique</p>
                    <h1 className={styles.legalTitle}>Politique de Confidentialité</h1>
                    <p className={styles.legalDate}>Dernière mise à jour : Février 2025</p>
                </div>

                <div className={styles.legalContent}>
                    <section className={styles.legalSection}>
                        <h2>1. Collecte des données</h2>
                        <p>
                            Nous collectons uniquement les données personnelles que vous nous
                            fournissez volontairement via le formulaire de contact : nom,
                            adresse email, et le contenu de votre message. Aucune donnée n&apos;est
                            collectée à votre insu.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>2. Utilisation des données</h2>
                        <p>Les données collectées sont utilisées exclusivement pour :</p>
                        <ul>
                            <li>Répondre à vos demandes de contact</li>
                            <li>Vous fournir des informations sur nos services</li>
                            <li>Améliorer la qualité de notre site web</li>
                        </ul>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>3. Conservation des données</h2>
                        <p>
                            Vos données personnelles sont conservées pour une durée maximale de
                            3 ans à compter de votre dernier contact avec nous, sauf obligation
                            légale de conservation plus longue.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>4. Vos droits</h2>
                        <p>Vous disposez des droits suivants concernant vos données :</p>
                        <ul>
                            <li><strong>Droit d&apos;accès :</strong> obtenir une copie de vos données</li>
                            <li><strong>Droit de rectification :</strong> corriger vos données</li>
                            <li><strong>Droit à l&apos;effacement :</strong> supprimer vos données</li>
                            <li><strong>Droit à la portabilité :</strong> récupérer vos données</li>
                            <li><strong>Droit d&apos;opposition :</strong> vous opposer au traitement</li>
                        </ul>
                        <p>
                            Pour exercer ces droits, contactez-nous à : contact@welmangbaguidi.com
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>5. Sécurité</h2>
                        <p>
                            Nous mettons en œuvre des mesures de sécurité techniques et
                            organisationnelles appropriées pour protéger vos données
                            personnelles contre tout accès, modification, divulgation ou
                            destruction non autorisés.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
