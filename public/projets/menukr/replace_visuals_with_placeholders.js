const fs = require('fs');
const path = require('path');

const directory = 'c:\\Users\\USER\\OneDrive\\Desktop\\menukr';

// Placeholder HTML Template
const PLACEHOLDER_HTML = `
<div class="w-full h-full min-h-[200px] bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-primary transition-colors">
    <div class="text-center p-6">
        <span class="material-symbols-outlined text-gray-300 text-5xl mb-3 group-hover:text-primary transition-colors">image</span>
        <p class="text-gray-400 text-sm font-medium group-hover:text-gray-600 transition-colors">Emplacement image</p>
    </div>
</div>`;

try {
    const files = fs.readdirSync(directory).filter(file => file.endsWith('.html'));

    files.forEach(file => {
        const filePath = path.join(directory, file);
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;

        console.log(`Processing ${file}...`);

        // 1. Bento Grid - Identité Visuelle (Index)
        // Target: .absolute.right-[-50px]... containing the abstract visual
        // We replace the whole visual container with the placeholder, but positioned similarly?
        // Actually, the user wants "cadres pour les images".
        // The current visual is `absolute right-[-50px] ...`. 
        // If we put a placeholder there, it might look weird being off-screen.
        // Let's make it a relative block inside the card or position it better.
        // The card has `relative overflow-hidden`.
        // Let's replace the confusing abstract div with a positioned placeholder that fits nicely.

        // Regex for the abstract visual div in Index
        const abstractVisualRegex = /<div\s+class="absolute right-\[-50px\][\s\S]*?data-alt="Abstract colorful gradient blur representing visual identity"><\/div>\s*<\/div>/;

        if (content.match(abstractVisualRegex)) {
            // We replace it with a cleaner positioned placeholder
            const cleanerPlaceholder = `
             <div class="absolute right-0 top-1/2 -translate-y-1/2 w-[40%] h-[80%] pr-6 hidden md:block">
                ${PLACEHOLDER_HTML}
             </div>`;
            content = content.replace(abstractVisualRegex, cleanerPlaceholder);
        }

        // 2. Bento Grid - Interactive Menu (Index)
        // Target: bg-[url] wrapper
        // The structure is: <div class="absolute inset-0 bg-gray-100 ... opacity-40 ..."></div>
        // We want to remove this background image div and maybe put the placeholder *behind* or *as* the content?
        // Actually, the text is on top.
        // If we put a placeholder, it should probably be the background but cleaner.
        // "je veux tu places des cadres pour les images".
        // Let's replace the `absolute inset-0 ... bg-cover ...` div with the placeholder, but keep it absolute so text sits on top?
        // Or maybe putting a frame *next* to text?
        // Use a subtle placeholder background for the whole card?
        // User said: "tu places des cadres pour les images... on pourra ajouter de réellement image".
        // So a frame is best.
        // Let's replace the `absolute inset-0 bg-gray-100 ...` with an absolute inset placeholder.
        const menuVisualRegex = /<div class="absolute inset-0 bg-gray-100 flex items-center justify-center bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700"\s+data-alt="[^"]+"><\/div>/;
        const menuPlaceholder = `<div class="absolute inset-0 p-4 opacity-50">
            ${PLACEHOLDER_HTML}
        </div>`;
        content = content.replace(menuVisualRegex, menuPlaceholder);

        // 3. Bento Grid - AI Concierge (Index)
        // Target: The blur blob `<div class="absolute -right-10 -top-10 ... blur-3xl ..."></div>`
        const blurBlobRegex = /<div\s+class="absolute -right-10 -top-10 w-32 h-32 bg-primary\/30 rounded-full blur-3xl group-hover:bg-primary\/50 transition-colors">\s*<\/div>/;
        // Verify this regex matches new primary color... yes `bg-primary/30`.
        // Replace with a small top-right placeholder?
        content = content.replace(blurBlobRegex, `<div class="absolute right-4 top-4 w-24 h-24 opacity-50">${PLACEHOLDER_HTML.replace('min-h-[200px]', 'min-h-[80px]').replace('text-5xl', 'text-2xl')}</div>`);

        // 4. Bento Grid - Analytics Chart (Index)
        // This is a big block: `<!-- Mini Chart Graphic --> ... </div>`
        // We'll replace the whole `div class="w-full md:w-1/2 ..."` block.
        // Matches `<!-- Mini Chart Graphic -->` until the closing `</div>` of that block.
        // It ends with `</div>` then `</div>` of the flex parent.
        // Regex is hard for nested divs.
        // Let's use the comment and a generous match, or match the specific class `w-full md:w-1/2 bg-black/40`.
        // Wait, I updated it to `bg-black/40` in my thinking, but did I in file?
        // In the `view_file` (Step 379), line 368: `class="w-full md:w-1/2 bg-black/40 rounded-xl ..."`
        // Wait, `bg-black/40`? That sounds dark. The user wanted yellow/white.
        // Ah, in Step 339 I replaced `bg-black/20` etc with `bg-primary`.
        // But `bg-black/40` might have been missed if I only did `bg-black/10` `bg-black/20`.
        // Step 356 show it as: `class="w-full md:w-1/2 bg-black/40 ..."`
        // So it IS dark! Good thing we are replacing it.
        const chartRegex = /<!-- Mini Chart Graphic -->\s*<div\s+class="w-full md:w-1\/2 bg-black\/40[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;
        // We need to be careful about closing divs.
        // Pattern: starts with `<!-- Mini Chart Graphic -->`, consumes `<div ...>`, consumes content, ends with `</div>`.
        // Since we can't count nested divs easily with regex, let's try to match the *content* we know is there (the bars).
        // Or better: Replace the *known* internal structure of the chart.
        // Line 367-410 in visual.

        const chartBlockStart = '<!-- Mini Chart Graphic -->';
        const chartBlockEnd = '                        </div>\n                    </div>'; // Closing of mini chart div and its parent? No.
        // Let's rely on the start and the fact it ends before `<!-- Large Feature: Analytics -->` closing.
        // Or just target the `w-full md:w-1/2` div content.

        if (content.includes(chartBlockStart)) {
            // We can use a simpler strategy: Find the start of the chart diff, and the end (it has text "Revenus Hebdomadaires").
            // And replace that WHOLE div with the placeholder.
            // We will assume standard indentation/structure from the file view.

            // Let's try to reconstruct the regex to be safe.
            // It contains "Revenus Hebdomadaires".
            const chartRegexSafe = /<div class="w-full md:w-1\/2 bg-black\/40[\s\S]*?Revenus Hebdomadaires[\s\S]*?<\/div>\s*<\/div>/;
            // This keeps matching until the last div?
            // It's risky.

            // Alternative: Overwrite the known "chart bars" part with the placeholder.
            // The chart has many `bg-primary/20` bars.
            // Let's replace the whole `w-full md:w-1/2` container's *inner HTML* or the container itself.

            // Let's match the specific class string which is unique enough.
            const targetChartClass = 'w-full md:w-1/2 bg-black/40 rounded-xl border border-gray-100 p-4 flex flex-col gap-4';
            // We replace this class and its inner content with just the placeholder.
            // But we need to match the end of the div.

            // Using a specialized string replacement for the *entire block* found in step 379 lines 367-410.
            // I'll construct a large string match for safety.

            // Actually, since I have the `view_file` output, I can just grab a chunk of unique code from inside the chart to identify it,
            // and then replace the parent container.
            // But the user wants a placeholder `w-full md:w-1/2`.

            const placeholderDiv = `<div class="w-full md:w-1/2 h-64">${PLACEHOLDER_HTML}</div>`;

            // We will try to replace the known "chart header" + "bars container" pattern.
            // Patterns:
            // <span class="text-xs font-semibold text-gray-600 uppercase">Revenus Hebdomadaires</span>
            // ...
            // <div class="h-32 flex items-end gap-2 justify-between px-2">

            const chartContentRegex = /<div class="w-full md:w-1\/2 bg-black\/40[\s\S]*?<!-- Mini Chart Graphic -->/ // Backward? No.

            // Let's try a regex that matches the start and looks for the end of the bars.
            // The bars end with `</div>` many times.
            // Let's replace the whole container `w-full md:w-1/2 ...` with the placeholder.

            const chartContainerRegex = /<div\s+class="w-full md:w-1\/2 bg-black\/40[^"]*?"[\s\S]*?Revenus Hebdomadaires[\s\S]*?<\/div>\s*<\/div>/;
            // Still risky on the closing div.

            // PLAN B: Replace `bg-black/40` with `bg-white` and replace the *inner content* (chart bars) with the placeholder image.
            content = content.replace('bg-black/40', 'bg-white'); // Fix the background first

            // now replace the chart bars container
            const barsContainerRegex = /<div class="h-32 flex items-end gap-2 justify-between px-2">[\s\S]*?<\/div>\s*<\/div>/;
            // This matches the bars container and its closing div?
            // It has distinct `gap-2 justify-between`.

            const barsReplacement = `<div class="p-2">${PLACEHOLDER_HTML.replace('min-h-[200px]', 'h-48')}</div>`;

            // Replace the specific block of bars
            // We need to be sure we match the right one.
            if (content.includes('Revenus Hebdomadaires')) {
                // Replace the part *after* "Revenus Hebdomadaires" div
                // The bars container follows the header div.
                // We can replace the regex for `<div class="h-32 flex ...`
                content = content.replace(/<div class="h-32 flex items-end gap-2 justify-between px-2">[\s\S]*?<\/div>\s*<\/div>/, barsReplacement);

                // Also remove the "+24.5%" text if it's part of the chart data? 
                // User wants "cadres pour les images".
                // Maybe replace the *entire* text header too?
                // "Pilotage par la donnée" text is left (it's the Title of the card).
                // The Right side is the visual.
                // So we should replace the RIGHT SIDE completely.

                // Let's try to match from `<!-- Mini Chart Graphic -->` to the end of that table/chart.
                // The closing tag of that section (line 411 in view) is `</div>`.
                // It's the div before `<!-- Final CTA -->`.

                // Let's use string.indexOf to find the block and safe replace.
                const startMarker = '<!-- Mini Chart Graphic -->';
                const startIndex = content.indexOf(startMarker);
                if (startIndex !== -1) {
                    // Find the end of this div. It's indentation based in my head, but in string it's just tags.
                    // We know it ends before the next comment or div.
                    // Let's just blindly replace the `w-full md:w-1/2` div if we can find it.
                    // It is `class="w-full md:w-1/2 bg-black/40 ..."` (although I replaced black/40 in line above? No, regex failed? No I used replace strings).

                    // Helper function to find balanced closing div? Too complex for this snippet.

                    // Let's just replace the HEADER and CONTENT of that sub-card with the placeholder.
                    // We already replaced `bg-black/40` with `bg-white`.
                    // Now we replace `<div class="flex justify-between items-center mb-2">...Revenus Hebdomadaires...</div>` AND the bars.

                    const contentToZapRegex = /<div class="flex justify-between items-center mb-2">[\s\S]*?<\/div>\s*<\/div>/;
                    // This matches the header + content? 
                    // The header is 4 lines. The content is huge.
                    // The visual block ends with </div> covering the `w-full`.

                    // Valid Plan: Replace the innerHTML of `w-full md:w-1/2 ...`.
                    // We target `<div class="w-full md:w-1/2 bg-white ...">` (after my fix).
                    // And we replace everything until the next `</div></div>` sequence?

                    // Simpler: Just put the placeholder *over* it or delete the bars. 
                    // Re-using the regex:
                    const barsRegex = /<div class="h-32 flex items-end gap-2 justify-between px-2">[\s\S]*?<\/div>\s*<\/div>/;
                    content = content.replace(barsRegex, PLACEHOLDER_HTML.replace('min-h-[200px]', 'h-full min-h-[150px]'));

                    // Also remove "Revenus Hebdomadaires" header
                    content = content.replace(/<div class="flex justify-between items-center mb-2">[\s\S]*?Revenus Hebdomadaires[\s\S]*?<\/div>/, '');
                }
            }
        }

        // 5. Global Cleanup of any other `bg-[url('...')]` patterns
        const bgUrlRegex = /bg-\[url\('[^']+'\)\]/g;
        if (content.match(bgUrlRegex)) {
            // Replace the class with a safe class, and inject placeholder HTML if possible?
            // Replacing class `bg-[url...]` with `relative` and appending child is hard in regex.
            // But we can replace the class with `bg-gray-50 flex items-center justify-center` and hopes it has no other content?
            // If it has content, it breaks.
            // Most bg-urls had content.
            // Let's simple remove the bg-url class and ensure it has a border.
            content = content.replace(bgUrlRegex, 'bg-gray-50 border-2 border-dashed border-gray-200');
        }

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Visuals Replaced in ${file}`);
        }
    });

} catch (err) {
    console.error("Error:", err);
}
