import styles from "../legal.module.css";

export const metadata = {
    title: "Mentions Légales — Welman GBAGUIDI",
    description: "Mentions légales du portfolio de Welman GBAGUIDI.",
};

export default function MentionsLegalesPage() {
    return (
        <div className={styles.legalPage}>
            <div className="container">
                <div className={styles.legalHeader}>
                    <p className="section-label">Document juridique</p>
                    <h1 className={styles.legalTitle}>Mentions Légales</h1>
                    <p className={styles.legalDate}>Dernière mise à jour : Février 2025</p>
                </div>

                <div className={styles.legalContent}>
                    <section className={styles.legalSection}>
                        <h2>1. Éditeur du site</h2>
                        <p>
                            Le présent site web est édité par <strong>Welman GBAGUIDI</strong>,
                            entrepreneur individuel spécialisé dans le développement web,
                            l&apos;automatisation et l&apos;intelligence artificielle.
                        </p>
                        <ul>
                            <li><strong>Responsable de la publication :</strong> Welman GBAGUIDI</li>
                            <li><strong>Email :</strong> contact@welmangbaguidi.com</li>
                            <li><strong>Localisation :</strong> Afrique de l&apos;Ouest</li>
                        </ul>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>2. Hébergement</h2>
                        <p>
                            Ce site est hébergé par <strong>Vercel Inc.</strong>, dont le siège
                            social est situé au 340 S Lemon Ave #4133, Walnut, CA 91789, USA.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>3. Propriété intellectuelle</h2>
                        <p>
                            L&apos;ensemble des contenus présents sur ce site (textes, images,
                            vidéos, graphismes, logos, icônes, code source) est protégé par le
                            droit d&apos;auteur et le droit de la propriété intellectuelle. Toute
                            reproduction, représentation, modification ou exploitation non
                            autorisée de tout ou partie des contenus est strictement interdite.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>4. Données personnelles</h2>
                        <p>
                            Les données personnelles collectées via le formulaire de contact
                            sont traitées conformément à notre{" "}
                            <a href="/confidentialite">politique de confidentialité</a>. Elles
                            ne sont en aucun cas cédées à des tiers sans votre consentement
                            explicite.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>5. Cookies</h2>
                        <p>
                            Ce site utilise des cookies essentiels pour son fonctionnement. Pour
                            plus d&apos;informations, consultez notre{" "}
                            <a href="/politique-cookies">politique de cookies</a>.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>6. Limitation de responsabilité</h2>
                        <p>
                            L&apos;éditeur s&apos;efforce de fournir des informations exactes et à jour.
                            Toutefois, il ne peut garantir l&apos;exactitude, la complétude ou
                            l&apos;actualité des informations diffusées sur ce site. L&apos;éditeur ne
                            saurait être tenu responsable des dommages directs ou indirects
                            résultant de l&apos;accès ou de l&apos;utilisation de ce site.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
