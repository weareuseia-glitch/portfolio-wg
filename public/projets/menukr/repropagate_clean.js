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

console.log('🧹 MenuKR - Nettoyage et Ré-propagation du Chatbot (Terre Brûlée)\n');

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
    const scriptMatch = indexContent.match(/<script>\s*\/\/ Cookie Consent Logic[\s\S]*?<\/script>/);
    if (!scriptMatch) throw new Error("Impossible de trouver le script JS dans index.html");
    const scriptContent = scriptMatch[0];

    const fullWidgetCode = `
    ${cookieHtml}

    ${chatbotHtml}

    ${scriptContent}`;

    console.log('✅ Code source extrait de index.html');

    // 2. Process each target file
    let updatedCount = 0;

    targetFiles.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (!fs.existsSync(filePath)) {
            console.log(`⚠️ ${file} n'existe pas`);
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');

        // === SCORCHED EARTH POLICY: REMOVE EVERYTHING RELATED TO CHATBOT ===

        // 1. Remove Logic Containers (Wrappers)
        content = content.replace(/<!-- Chatbot Widget -->[\s\S]*?<script>/g, '');
        content = content.replace(/<div id="chatbotWidget"[\s\S]*?<\/button>\s*<\/div>/g, '');
        content = content.replace(/<div id="chatbotWidget"[\s\S]*?<\/div>\s*<\/div>/g, '');
        content = content.replace(/<!-- Cookie Consent Banner -->[\s\S]*?<!-- Chatbot Widget -->/g, '');
        content = content.replace(/<div id="cookieConsent"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g, '');
        content = content.replace(/<div id="cookieConsent"[\s\S]*?<!-- Chatbot Widget -->/g, '');

        // 2. Remove Internal Organs (Orphans) - By ID
        // This cleans up "skinned" widgets
        content = content.replace(/<div[^>]*id="chatMessages"[^>]*>[\s\S]*?<\/div>/gi, '');
        content = content.replace(/<div[^>]*id="chatBubble"[^>]*>[\s\S]*?<\/div>/gi, ''); // Risky if nested, but usually fine
        content = content.replace(/<input[^>]*id="chatInput"[^>]*>/gi, '');
        content = content.replace(/<button[^>]*id="sendChatBtn"[^>]*>[\s\S]*?<\/button>/gi, '');
        content = content.replace(/<button[^>]*id="closeChatBtn"[^>]*>[\s\S]*?<\/button>/gi, '');
        content = content.replace(/<button[^>]*id="chatbotButton"[^>]*>[\s\S]*?<\/button>/gi, '');
        content = content.replace(/<span[^>]*id="chatBadge"[^>]*>[\s\S]*?<\/span>/gi, '');
        content = content.replace(/<button[^>]*id="acceptCookies"[^>]*>[\s\S]*?<\/button>/gi, '');
        content = content.replace(/<button[^>]*id="rejectCookies"[^>]*>[\s\S]*?<\/button>/gi, '');

        // 3. Remove Scripts (All Versions)
        content = content.replace(/<script>\s*\/\/ Cookie Consent Logic[\s\S]*?<\/script>/g, '');
        content = content.replace(/<script>\s*document\.addEventListener\('DOMContentLoaded', function\(\) \{\s*const chatbotButton[\s\S]*?<\/script>/g, '');
        content = content.replace(/<script>\s*mobileMenuBtn\.addEventListener\('click'[\s\S]*?const chatbotButton[\s\S]*?<\/script>/g, '');

        // Remove Raw JS Text (Ghost Code)
        content = content.replace(/\/\/ Cookie Consent Logic[\s\S]*?function hideBanner\(\) \{[\s\S]*?\}\s*\}\);/g, '');
        content = content.replace(/\/\/ Chatbot Widget Logic[\s\S]*?\}\);/g, '');

        // 4. Cleanup Layout
        content = content.replace(/(\s*\n)+<\/body>/, '\n</body>');

        // Remove empty divs that might remain (heuristic: empty divs with specific classes or inline styles? No, too risky. Just leave empty divs, they are invisible)

        // INJECT New Code
        const bodyCloseIndex = content.lastIndexOf('</body>');
        if (bodyCloseIndex !== -1) {
            const newContent = content.slice(0, bodyCloseIndex) + '\n' + fullWidgetCode + '\n' + content.slice(bodyCloseIndex);
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`✨ ${file} - Nettoyé (Terre Brûlée) et Mis à jour`);
            updatedCount++;
        } else {
            console.log(`❌ ${file} - Pas de balise body trouvée`);
        }
    });

    console.log(`\n🚀 Terminé ! ${updatedCount} fichiers synchronisés avec index.html`);

} catch (error) {
    console.error('ERREUR FATALE:', error.message);
}
