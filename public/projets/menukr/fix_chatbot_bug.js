const fs = require('fs');
const path = require('path');

// List of HTML files to fix
const htmlFiles = [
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

console.log('🔧 MenuKR - Correction du bug chatbot\n');

let fixedCount = 0;
let errorCount = 0;

htmlFiles.forEach((filename) => {
    const filePath = path.join(__dirname, filename);

    try {
        let content = fs.readFileSync(filePath, 'utf8');

        // Check if file has the buggy pattern
        if (content.includes('if (!chatBubble || !chatbotButton)')) {

            // Fix 1: Remove the incorrect safety check inside toggleChat
            const buggyPattern = /function toggleChat\(\) \{[\s\S]*?if \(!chatBubble \|\| !chatbotButton\) \{[\s\S]*?console\.error\('Chat elements not found'\);[\s\S]*?return;[\s\S]*?\}[\s\S]*?isChatOpen = !isChatOpen;/g;

            const fixedToggleChat = `function toggleChat() {
                isChatOpen = !isChatOpen;`;

            content = content.replace(buggyPattern, fixedToggleChat);

            // Fix 2: Ensure elements are checked at initialization
            const initPattern = /(const chatbotButton = document\.getElementById\('chatbotButton'\);[\s\S]*?let isChatOpen = false;)/;

            if (initPattern.test(content)) {
                content = content.replace(initPattern, (match) => {
                    if (!match.includes('// Safety check')) {
                        return match + `

        // Safety check - ensure all elements exist
        if (!chatbotButton || !chatBubble || !closeChatBtn || !chatMessages || !chatInput || !sendChatBtn || !chatBadge) {
            console.error('MenuKR Chatbot: Some required elements are missing');
            return;
        }`;
                    }
                    return match;
                });
            }

            // Write fixed content
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ ${filename} - Bug corrigé`);
            fixedCount++;

        } else if (content.includes('id="chatbotWidget"')) {
            console.log(`⏭️  ${filename} - Chatbot présent, pas de bug détecté`);
        } else {
            console.log(`⚠️  ${filename} - Chatbot non trouvé`);
        }

    } catch (error) {
        console.log(`❌ ${filename} - Erreur: ${error.message}`);
        errorCount++;
    }
});

console.log(`\n✨ Correction terminée!`);
console.log(`   - ${fixedCount} fichier(s) corrigé(s)`);
console.log(`   - ${errorCount} erreur(s)`);
