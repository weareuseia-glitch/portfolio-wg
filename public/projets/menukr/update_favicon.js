const fs = require('fs');
const path = require('path');

const targetFiles = [
    'index.html',
    'cgu.html',
    'communaute.html',
    'confidentialite.html',
    'connexion.html',
    'contact.html',
    'cookies.html',
    'demo.html',
    'inscription.html',
    'legal.html',
    'partenaires.html',
    'ressources.html',
    'solutions.html',
    'tarifs.html',
    'tutoriels.html'
]; // cookie-chatbot-widgets.html is likely a component file not needing favicon, but good to check if it has head.

console.log('🖼️  MenuKR - Mise à jour du Favicon\n');

try {
    let updatedCount = 0;

    targetFiles.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ ${file} n'existe pas`);
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');

        // Regex to find the favicon link
        // Current: <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg" />
        // Target: <link rel="icon" type="image/png" href="assets/img/favicon.png" />

        const faviconRegex = /<link rel="icon"[^>]*href="[^"]*favicon\.svg"[^>]*\/?>/gi;
        const newFaviconTag = '<link rel="icon" type="image/png" href="assets/img/favicon.png" />';

        if (faviconRegex.test(content)) {
            const newContent = content.replace(faviconRegex, newFaviconTag);
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`✨ ${file} - Favicon mis à jour (SVG -> PNG)`);
            updatedCount++;
        } else {
            console.log(`ℹ️ ${file} - Pas de favicon.svg trouvé ou déjà à jour`);
            // Optional: Insert if missing but head exists? 
            // For now, only replace existing to avoid breaking fragments.
        }
    });

    console.log(`\n🚀 Terminé ! ${updatedCount} fichiers mis à jour.`);

} catch (error) {
    console.error('ERREUR:', error.message);
}
