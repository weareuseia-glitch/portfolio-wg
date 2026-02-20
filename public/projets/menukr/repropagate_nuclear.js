const fs = require('fs');
const path = require('path');

// Source of truth
const sourceFile = 'index.html';

// List of files to update
const targetFiles = [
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
    'tutoriels.html',
    'cookie-chatbot-widgets.html'
];

console.log('☢️  MenuKR - Propagation Nucléaire (Footer Truncation)\n');

try {
    // 1. Extract correct code from index.html
    const indexContent = fs.readFileSync(path.join(__dirname, sourceFile), 'utf8');

    // Extract Cookie Consent HTML
    const cookieHtmlMatch = indexContent.match(/<!-- Cookie Consent Banner -->[\s\S]*?<!-- Chatbot Widget -->/);
    if (!cookieHtmlMatch) throw new Error("Impossible de trouver le code Cookie Consent dans index.html");
    const cookieHtml = cookieHtmlMatch[0].replace('<!-- Chatbot Widget -->', '').trim();

    // Extract Chatbot HTML
    const chatbotHtmlMatch = indexContent.match(/<!-- Chatbot Widget -->[\s\S]*?<script>/);
    if (!chatbotHtmlMatch) throw new Error("Impossible de trouver le code Chatbot HTML dans index.html");
    const chatbotHtml = chatbotHtmlMatch[0].replace('<script>', '').trim();

    // Extract JS Logic
    // Using a more robust match that captures specific start/end comments if possible, 
    // or just the block we know is there.
    // In index.html, the script block contains "// Cookie Consent Logic"
    const scriptBlockMatch = indexContent.match(/<script>\s*\/\/ Cookie Consent Logic[\s\S]*?<\/script>/);
    if (!scriptBlockMatch) throw new Error("Impossible de trouver le script JS dans index.html");
    const scriptContent = scriptBlockMatch[0];

    // Standard Scripts that should follow the footer
    const standardScripts = `
    </main>

    <script src="assets/js/script.js"></script>
    `;

    const fullInjection = `
    ${standardScripts}

    ${cookieHtml}

    ${chatbotHtml}

    ${scriptContent}
</body>
</html>`;

    console.log('✅ Payloads extraits de index.html');

    // 2. Process each target file
    let updatedCount = 0;

    targetFiles.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ ${file} n'existe pas`);
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');

        // FIND THE FOOTER
        // We look for the closing footer tag.
        // We use the LAST index to be safe IF valid content has footer? 
        // NO, we want to remove garbage appended at the end.
        // If the file is duplicated (HTML appended to HTML), lastIndexOf finds the very last one.
        // But we want to preserve the ORIGINAL page content.
        // The original page content ends with the FIRST footer (usually).
        // Let's assume the valid footer is the first one found from the end? 
        // Or straightforward: The previous "garbage" didn't contain footer tags (it was widget guts).
        // So finding </footer> likely finds the valid one.

        const footerTag = '</footer>';
        const footerIndex = content.lastIndexOf(footerTag);

        if (footerIndex !== -1) {
            // Truncate immediately after footer
            const truncatePoint = footerIndex + footerTag.length;
            const truncatedContent = content.substring(0, truncatePoint);

            // Append the fresh injection
            const newContent = truncatedContent + fullInjection;

            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`✨ ${file} - Reconstruit (Footer Truncation)`);
            updatedCount++;
        } else {
            console.log(`❌ ${file} - Pas de balise footer trouvée - SKIP`);
            // Fallback for cookie-chatbot-widgets.html which might not have footer
            if (file === 'cookie-chatbot-widgets.html') {
                // specific handling or ignore
            }
        }
    });

    console.log(`\n🚀 Terminé ! ${updatedCount} fichiers reconstruits.`);

} catch (error) {
    console.error('ERREUR FATALE:', error.message);
}
