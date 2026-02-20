const fs = require('fs');
const path = require('path');

const directory = 'c:\\Users\\USER\\OneDrive\\Desktop\\menukr';

try {
    const files = fs.readdirSync(directory).filter(file => file.endsWith('.html'));

    files.forEach(file => {
        const filePath = path.join(directory, file);
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;

        console.log(`Processing ${file}...`);

        // 1. ICONS COLORS -> YELLOW
        // Replace bg-red-500/10, bg-orange-500/10, bg-purple-500/10, bg-blue-500/10 with bg-primary/10
        content = content.replace(/bg-red-500\/10/g, 'bg-primary/10');
        content = content.replace(/bg-orange-500\/10/g, 'bg-primary/10');
        content = content.replace(/bg-purple-500\/10/g, 'bg-primary/10');
        content = content.replace(/bg-blue-500\/10/g, 'bg-primary/10');
        content = content.replace(/bg-green-500\/10/g, 'bg-primary/10'); // Just in case

        // Replace text-red-400, text-orange-400, text-purple-400, text-blue-400 with text-black (or text-primary?)
        // User said "jaune purement". But text on white usually needs contrast.
        // However, "au lieu des couleurs présentes doivent être en jaune purement".
        // Let's use text-primary (Yellow) for the icons as requested.
        // But yellow text on white bg is hard to read.
        // The user says "on aura rien que du jaune, noir et du blanc".
        // Icons are graphic elements, so Yellow is fine.
        content = content.replace(/text-red-400/g, 'text-primary');
        content = content.replace(/text-orange-400/g, 'text-primary');
        content = content.replace(/text-purple-400/g, 'text-primary');
        content = content.replace(/text-blue-400/g, 'text-primary');
        content = content.replace(/text-green-500/g, 'text-primary'); // Checks in pricing table? careful.
        // "check" icons in pricing are usually green. User said "rien que du jaune, noir et du blanc".
        // So yes, green checks should become yellow checks.
        content = content.replace(/text-green-400/g, 'text-primary');

        // 2. FOOTER BACKGROUND -> YELLOW
        // Target <footer ... bg-white ...> -> <footer ... bg-primary ...>
        // Use regex for flexibility
        content = content.replace(/<footer([^>]*?)bg-white/g, '<footer$1bg-primary');
        content = content.replace(/<footer([^>]*?)bg-\[#050508\]/g, '<footer$1bg-primary'); // If any left

        // Footer text updates if bg is yellow?
        // Current text is gray-500/600. On yellow, black is better.
        // But doing this via regex globally inside footer is hard.
        // Let's assume text-black / text-gray-900 is readable enough or update common footer classes.
        // The footer usually has `text-gray-500`. Let's switch those to `text-black` globally? No, might affect other parts.
        // We will do a targeted replace for typical footer link classes if possible, but let's trust the "Black text" mandate.
        // Actually, if we change footer bg to primary, we should probably ensure text is black.
        // content = content.replace(/text-gray-500/g, 'text-black'); // Too risky globally.

        // 3. COMMENCER BUTTONS -> YELLOW BG, BLACK TEXT
        // The user says "le bouton Commencer maintenant doit avoir un fond jaune et un écrit noir".
        // They were likely typically `bg-white` or `bg-gray-100` in the new "white theme" or user perceived them as neutral.
        // We will force them.
        // Look for buttons with "Commencer" text? Hard in JS refactor.
        // Look for `bg-white` buttons that should be primary?
        // Or ensure `bg-primary` is everywhere.
        // In `index.html`: `bg-white text-black hover:bg-primary` (lines 433-435).
        // Change to `bg-primary text-black hover:bg-white`.
        content = content.replace(/class="([^"]*?)bg-white text-black hover:bg-primary([^"]*?)"/g, 'class="$1bg-primary text-black hover:bg-white$2"');

        // Also the "Commencer" nav button is `bg-primary`.
        // The "Commencer gratuit" in pricing is `bg-gray-100`.
        content = content.replace(/bg-gray-100 hover:bg-gray-200 text-black/g, 'bg-primary hover:bg-primary-glow text-black');

        // 4. REMOVE ILLUSTRATIONS -> PLACEHOLDERS
        // Bento grid images: `bg-[url('...')]`
        // Replace with `bg-gray-200` (or yellow/white pattern) and a placeholder icon.
        // We'll replace the style/class that sets the image.
        content = content.replace(/bg-\[url\('[^']+'\)\]/g, 'bg-gray-100 flex items-center justify-center');

        // Add a placeholder text/icon inside?
        // The div usually is empty self-closing or has content.
        // If it was `bg-[url]`, it might be an empty div.
        // We can't easily inject content inside the div with regex replace of class.
        // But `bg-gray-100` is a "clean case" as requested.

        // Remove glass-card complex fake UI in Hero?
        // User: "retires toutes les illustrations présentes et que tu laisses places à des cases prêtes à recevoir des images"
        // The fake UI in Hero (lines 117-210 in index) is 100 lines of code. 
        // Replacing that with a placeholder div is safer.
        // We can match the comment `<!-- Hero Visual / Dashboard Preview -->` and the following `div`.
        // This is tricky with regex multiline.

        if (content.includes('<!-- Hero Visual / Dashboard Preview -->')) {
            // Try to identify the block. It starts with the comment and ends ... somewhere.
            // It's safer to not delete it blindly unless we are sure.
            // But we can try to replace the content of the "perspective-1000" container?

            // Let's replace the inner HTML of the Hero Visual with a simple placeholder.
            const heroVisualRegex = /(<!-- Hero Visual \/ Dashboard Preview -->\s*<div class="mt-12 max-w-6xl mx-auto relative perspective-1000">)[\s\S]*?(<\/div>\s*<\/div>)/;
            const heroPlaceholder = `$1
                <div class="w-full aspect-video bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
                    <div class="text-center">
                         <span class="material-symbols-outlined text-gray-300 text-6xl mb-4">image</span>
                         <p class="text-gray-400 font-medium">Espace pour illustration (Hero)</p>
                    </div>
                </div>
             $2`;
            content = content.replace(heroVisualRegex, heroPlaceholder);
        }

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Finalized ${file}`);
        }
    });

    console.log("Branding Finalization Complete.");

} catch (err) {
    console.error("Error:", err);
}
