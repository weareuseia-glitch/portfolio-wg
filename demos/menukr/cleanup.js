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

        // 1. HERO CLEANUP (Only index.html)
        if (file === 'index.html') {
            // Remove the placeholder visual in Hero
            // Pattern: <div class="mt-12 max-w-6xl mx-auto relative h-[500px]"> ... </div>
            // We need to match the whole block including closing divs.
            // It has distinct class `h-[500px]`.
            const heroVisualRegex = /<div class="mt-12 max-w-6xl mx-auto relative h-\[500px\]">[\s\S]*?<!-- Fixed height for hero visual -->[\s\S]*?<\/div>\s*<\/div>/;
            // The comment is inside?
            // " <div class="mt-12 ..."> <!-- Fixed height ... -->"
            // Let's match the start tag + comment, then content, then closing.
            // The closing is `</div></div>` (one for inner, one for outer).

            // Let's use a simpler match if finding the end is hard.
            // We can replace the *known* content of the placeholder with empty string.
            // Inner content: `<div class="w-full h-full bg-gray-50 ...`

            // Let's try to match the *Outer* div start and remove the whole line/block?
            if (content.includes('<!-- Fixed height for hero visual -->')) {
                // Finds the block using the unique comment
                // The comment is on the same line as the opening div in my previous view.
                // We will replace that whole logical block.
                // Regex: 
                // <div class="mt-12 ..."> <!-- ... -->
                //    <div ...>
                //       ...
                //    </div>
                // </div>

                // Since I wrote it, I know the structure.
                const heroRegex = /<div class="mt-12 max-w-6xl mx-auto relative h-\[500px\]">[\s\S]*?<\/div>\s*<\/div>/;
                content = content.replace(heroRegex, '');
                // Also clean up any loose `<div class="mt-12 ...` if regex missed
            }
        }

        // 2. FOOTER TEXT -> BLACK
        // Find footer block
        const footerRegex = /(<footer[\s\S]*?<\/footer>)/;
        const match = content.match(footerRegex);

        if (match) {
            let footerContent = match[0];
            let originalFooter = footerContent;

            // Replace text colors inside footer
            // text-white -> text-black
            footerContent = footerContent.replace(/text-white/g, 'text-black');

            // text-gray-xxx -> text-black
            footerContent = footerContent.replace(/text-gray-\d+/g, 'text-black');

            // text-slate-xxx -> text-black (just in case)
            footerContent = footerContent.replace(/text-slate-\d+/g, 'text-black');

            // Update the content if changed
            if (footerContent !== originalFooter) {
                content = content.replace(originalFooter, footerContent);
            }
        }

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Cleaned ${file}`);
        }
    });

    console.log("Cleanup Complete.");

} catch (err) {
    console.error("Error:", err);
}
