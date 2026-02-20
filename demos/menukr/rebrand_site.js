const fs = require('fs');
const path = require('path');

// Target directory
const directory = 'c:\\Users\\USER\\OneDrive\\Desktop\\menukr';

// Read all HTML files
try {
    const files = fs.readdirSync(directory).filter(file => file.endsWith('.html'));

    files.forEach(file => {
        const filePath = path.join(directory, file);
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;

        console.log(`Processing ${file}...`);

        // 1. Remove Dark Mode globally
        content = content.replace(/<html class="dark"/g, '<html');

        // 2. Update Tailwind Config
        // Replaces the internal config object with the new White/Yellow theme
        // We look for the specific structure of the config we know exists
        const newConfig = `
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#FFD600",
                        "primary-glow": "#FFEA00",
                        "background-light": "#FFFFFF",
                        "background-dark": "#FFFFFF",
                        "surface-dark": "#FFFFFF",
                        "border-dark": "#E5E5E5",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"],
                        "body": ["Manrope", "sans-serif"]
                    },
                    borderRadius: { "DEFAULT": "0.5rem", "lg": "0.75rem", "xl": "1rem", "2xl": "1.5rem", "full": "9999px" },
                    backgroundImage: {
                        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                        'hero-glow': 'radial-gradient(circle at center, rgba(255, 214, 0, 0.15) 0%, rgba(255, 255, 255, 0) 70%)',
                        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)',
                    }
                },
            },
        }`;

        // Replace the config inside the script tag
        // We use a regex that matches the start of the config object until the closing brace of the script or config
        // Since formatting varies, we target the whole script tag content if possible, or key markers
        // The previous files have <script id="tailwind-config">... content ...</script>

        content = content.replace(
            /(<script id="tailwind-config">)([\s\S]*?)(<\/script>)/,
            `$1${newConfig}$3`
        );

        // 3. Global CSS Class Inversions (Dark -> Light)

        // Borders: White transparent borders -> Gray/Black transparent borders
        content = content.replace(/border-white\/10/g, 'border-gray-200');
        content = content.replace(/border-white\/20/g, 'border-gray-300');
        content = content.replace(/border-white\/5/g, 'border-gray-100');

        // Text: White -> Black
        // This is the most significant change.
        content = content.replace(/text-white\/80/g, 'text-gray-700');
        content = content.replace(/text-white\/60/g, 'text-gray-500');
        content = content.replace(/text-white/g, 'text-black');

        // Grays: Lighten the grays for light mode (gray-400 is too light on white)
        content = content.replace(/text-gray-400/g, 'text-gray-600');
        content = content.replace(/text-gray-300/g, 'text-gray-700');
        content = content.replace(/text-gray-500/g, 'text-gray-500'); // Neutral

        // Backgrounds: Dark hexes -> White/Light
        content = content.replace(/bg-white\/5/g, 'bg-gray-100');
        content = content.replace(/bg-white\/10/g, 'bg-gray-200');

        // Replace known dark hex codes
        // Footer & Body bg
        content = content.replace(/bg-\[#050508\]/g, 'bg-white');
        content = content.replace(/bg-\[#0a0a0f\]/g, 'bg-white');

        // Cards/Surfaces
        content = content.replace(/bg-\[#13131a\]/g, 'bg-white shadow-sm border border-gray-100');
        content = content.replace(/bg-surface-dark/g, 'bg-white'); // relying on changed tailwind config usually, but explicit class replacement helps

        // Dashboard Mockup specialized hexes
        content = content.replace(/bg-\[#0c0c12\]/g, 'bg-gray-50');
        content = content.replace(/bg-\[#181820\]/g, 'bg-white border border-gray-100');

        // Shadows: Update the Orange shadow to Yellow shadow
        // Orange RGB was 255,107,0
        // Yellow RGB is 255, 214, 0 (#FFD600)
        content = content.replace(/255,107,0/g, '255,214,0');

        // Glassmorphism adjustment
        // "glass" class usually has backdrop-blur. Ensure it looks good on white.
        // If "glass" is defined in CSS, we might need to update style.css. 
        // But assuming it's utility based or we can tweak usage:
        // Current usage: "glass border-b border-white/5" -> became "glass border-b border-gray-100".

        // Color Specifics
        // "text-slate-900" is fine (Blackish).
        // "text-slate-900 dark:text-white" -> "text-slate-900" (Dark mode removed). Correct.

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Updated ${file}`);
        } else {
            console.log(`⚠️ No changes needed for ${file}`);
        }
    });

    console.log("Rebranding Complete.");

} catch (err) {
    console.error("Error processing files:", err);
}
