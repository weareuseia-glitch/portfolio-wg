
const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname);
const targetCtaUrl = 'demo.html';
const targetCtaText = 'Visiter le restaurant démo';
const targetCtaIcon = 'restaurant'; // Material symbol

// CSS classes for the new button (Premium Yellow)
const buttonClasses = "bg-primary hover:bg-white text-black text-sm font-bold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-white/20 flex items-center gap-2";

// Function to replace Navigation CTAs
function replaceNavCtas(content) {
    // Regex matches the specific container div for Nav CTAs
    // target the div class="flex items-center gap-3" that contains "connexion.html"
    // This captures the whole block regardless of the second button type (a or button)
    const navCtaRegex = /<div class="flex items-center gap-3">\s*<a[^>]*href="[^"]*connexion\.html"[\s\S]*?<\/div>/gi;

    // Also handle case where "Commencer" might be different or order differs, 
    // but the provided snippet showed a specific structure.

    const newNavHtml = `<div class="flex items-center gap-3">
                <a href="${targetCtaUrl}" class="${buttonClasses}">
                    <span class="material-symbols-outlined text-lg">${targetCtaIcon}</span>
                    ${targetCtaText}
                </a>
            </div>`;

    return content.replace(navCtaRegex, newNavHtml);
}

// Function to replace Hero/Body CTAs
function replaceHeroCtas(content) {
    // This is riskier to automate strictly with regex for ALL "Commencer" buttons without breaking context.
    // However, usually Hero buttons are "Commencer" (inscription.html) and "Se connecter" or "Démo".
    // We will target specific known CTA blocks in index.html and potentially others.

    // Target: Index Hero "Commencer gratuitement" or similar -> "Visiter le restaurant démo"
    // Pattern: <a href="inscription.html" ... > ... Commencer ... </a>

    // We will replace anchors linking to inscription.html with the new CTA
    const inscriptionLinkRegex = /<a[^>]*href="inscription\.html"[^>]*class="[^"]*bg-primary[^"]*"[^>]*>\s*[\s\S]*?(Commencer|S'inscrire|Essayer)[\s\S]*?<\/a>/gi;

    const newHeroButton = `<a href="${targetCtaUrl}" class="${buttonClasses.replace('text-sm', 'text-base').replace('px-5 py-2.5', 'px-8 py-4')}">
                        <span class="material-symbols-outlined text-xl">${targetCtaIcon}</span>
                        ${targetCtaText}
                    </a>`;

    let newContent = content.replace(inscriptionLinkRegex, newHeroButton);

    // Also remove secondary "Connexion" or "Contact" buttons IF they are next to the main CTA in a hero context?
    // The user said "le bouton qui doit rester là". Implicitly singular. 
    // But replacing complex structures blindly is dangerous.
    // For now, replacing the MAIN "Commencer" button with "Visiter le restaurant démo" is the safest high-impact move.

    return newContent;
}

function processFiles() {
    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            return console.log('Unable to scan directory: ' + err);
        }

        files.forEach((file) => {
            if (path.extname(file) === '.html') {
                const filePath = path.join(directoryPath, file);
                fs.readFile(filePath, 'utf8', (err, data) => {
                    if (err) {
                        return console.log(err);
                    }

                    let result = replaceNavCtas(data);

                    // Only apply Hero replacement to index.html and solutions, tarifs, etc where relevant
                    // Actually, safely we can try on all, but only replacing specific inscription links.
                    result = replaceHeroCtas(result);

                    if (result !== data) {
                        fs.writeFile(filePath, result, 'utf8', (err) => {
                            if (err) return console.log(err);
                            console.log(`Updated: ${file}`);
                        });
                    } else {
                        // console.log(`No changes needed for: ${file}`);
                    }
                });
            }
        });
    });
}

processFiles();
