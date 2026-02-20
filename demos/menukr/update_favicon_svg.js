const fs = require('fs');
const path = require('path');

// List of file to update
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
];

console.log('🖼️  MenuKR - Vérification du Favicon (SVG)\n');

try {
    let updatedCount = 0;

    targetFiles.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ ${file} n'existe pas`);
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');

        // We kept the file as favicon.svg, so we just need to ensure the link points to it correctly.
        // It might already be correct in index.html, but let's enforce uniformity.

        // Regex to find any favicon link (png, ico, svg)
        const faviconRegex = /<link rel="icon"[^>]*href="[^"]*"[^>]*\/?>/gi;
        const newFaviconTag = '<link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg" />';

        // Check if it's already correct
        if (!content.includes(newFaviconTag)) {
            if (faviconRegex.test(content)) {
                const newContent = content.replace(faviconRegex, newFaviconTag);
                fs.writeFileSync(filePath, newContent, 'utf8');
                console.log(`✨ ${file} - Lien Favicon mis à jour/corrigé`);
                updatedCount++;
            } else {
                // Insert in head if missing (naive insert before </head>)
                const headEnd = content.indexOf('</head>');
                if (headEnd !== -1) {
                    const newContent = content.slice(0, headEnd) + '    ' + newFaviconTag + '\n' + content.slice(headEnd);
                    fs.writeFileSync(filePath, newContent, 'utf8');
                    console.log(`➕ ${file} - Favicon ajouté`);
                    updatedCount++;
                }
            }
        } else {
            // Already correct
            // console.log(`✓ ${file} - OK`);
        }
    });

    console.log(`\n🚀 Terminé ! ${updatedCount} fichiers mis à jour.`);

} catch (error) {
    console.error('ERREUR:', error.message);
}
