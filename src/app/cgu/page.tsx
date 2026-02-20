import styles from "../legal.module.css";

export const metadata = {
    title: "Conditions Générales d'Utilisation — Welman GBAGUIDI",
    description: "Conditions générales d'utilisation du site portfolio.",
};

export default function CGUPage() {
    return (
        <div className={styles.legalPage}>
            <div className="container">
                <div className={styles.legalHeader}>
                    <p className="section-label">Document juridique</p>
                    <h1 className={styles.legalTitle}>Conditions Générales d&apos;Utilisation</h1>
                    <p className={styles.legalDate}>Dernière mise à jour : Février 2025</p>
                </div>

                <div className={styles.legalContent}>
                    <section className={styles.legalSection}>
                        <h2>1. Objet</h2>
                        <p>
                            Les présentes conditions générales d&apos;utilisation (CGU) ont pour
                            objet de définir les modalités et conditions dans lesquelles les
                            utilisateurs peuvent accéder et utiliser le site web de Welman
                            GBAGUIDI.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>2. Accès au site</h2>
                        <p>
                            L&apos;accès au site est gratuit et ouvert à tout utilisateur disposant
                            d&apos;une connexion internet. L&apos;éditeur se réserve le droit de
                            suspendre ou d&apos;interrompre l&apos;accès au site pour des raisons de
                            maintenance ou d&apos;amélioration.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>3. Propriété intellectuelle</h2>
                        <p>
                            Tous les éléments du site (design, textes, code, images) sont
                            protégés par le droit de la propriété intellectuelle. Toute
                            reproduction non autorisée constitue une contrefaçon sanctionnée
                            par la loi.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>4. Responsabilité</h2>
                        <p>
                            L&apos;éditeur ne saurait être tenu responsable des dommages directs ou
                            indirects causés au matériel de l&apos;utilisateur lors de l&apos;accès au
                            site. L&apos;utilisateur s&apos;engage à accéder au site en utilisant un
                            matériel récent et exempt de virus.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>5. Liens hypertextes</h2>
                        <p>
                            Le site peut contenir des liens vers d&apos;autres sites web.
                            L&apos;éditeur n&apos;exerce aucun contrôle sur ces sites et décline toute
                            responsabilité quant à leur contenu.
                        </p>
                    </section>

                    <section className={styles.legalSection}>
                        <h2>6. Droit applicable</h2>
                        <p>
                            Les présentes CGU sont régies par le droit applicable dans la
                            juridiction de l&apos;éditeur. Tout litige relatif à l&apos;utilisation du
                            site sera soumis à la compétence des tribunaux compétents.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
