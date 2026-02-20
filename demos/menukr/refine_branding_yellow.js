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

        // Replace Gray backgrounds with Primary Yellow (Pure Yellow)
        // Targeted grays: gray-50, gray-100, gray-200, and transparent blacks used as gray

        // Backgrounds
        content = content.replace(/bg-gray-50/g, 'bg-primary');
        content = content.replace(/bg-gray-100/g, 'bg-primary');
        content = content.replace(/bg-gray-200/g, 'bg-primary');
        content = content.replace(/bg-black\/5/g, 'bg-primary');
        content = content.replace(/bg-black\/10/g, 'bg-primary');
        content = content.replace(/bg-black\/20/g, 'bg-primary');

        // Borders? 
        // If we have a white card on a yellow background, we might want to remove border-gray-100 or make it border-white/20?
        // But let's stick to user request: "refais sortir chaque endroit où se trouve le blanc"
        // White cards on Yellow background will pop naturally.

        // Pills/Badges which were bg-gray-100 are now bg-primary.
        // If text was text-gray-700, on Yellow it should be text-black for better contrast?
        // Let's force text-black if we inject bg-primary?
        // It's hard to do contextually with regex.
        // But "bg-gray-100" usually comes with "text-gray-700".
        // Let's try to catch "bg-gray-100 text-gray-700" -> "bg-primary text-black".

        content = content.replace(/bg-gray-100 text-gray-700/g, 'bg-primary text-black');

        // Check for specific "white transparent" artifacts if any left
        content = content.replace(/from-white/g, 'from-black'); // Gradients text
        content = content.replace(/to-white\/60/g, 'to-black/60');

        // Specific fix for "Une suite technologique unifiée" section which was bg-black/20
        // Already covered by general regex, but ensure it works.

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Refined ${file}`);
        }
    });

    console.log("Branding Refinement Complete.");

} catch (err) {
    console.error("Error:", err);
}
