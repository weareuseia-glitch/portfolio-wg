const fs = require('fs');
const path = require('path');

// File to modify
const filePath = path.join(__dirname, 'index.html');

// Read the file
let content = fs.readFileSync(filePath, 'utf8');

// Global replacements for all animated cards in "Une suite technologique unifiée"
const replacements = [
    // Change all card backgrounds from black to white
    [/bg-\[#121212\]/g, 'bg-white'],

    // Change all white text to black
    [/text-white/g, 'text-black'],

    // Change all gray-400 text to gray-600 for better readability on white
    [/text-gray-400/g, 'text-gray-600'],

    // Change borders from white/10 to gray-200 for visibility on white
    [/border-white\/10/g, 'border-gray-200'],

    // Update icon backgrounds to be more visible on white cards
    [/bg-blue-500\/10/g, 'bg-primary/10'],
    [/bg-green-500\/10/g, 'bg-primary/10'],

    // Change icon colors to yellow (primary)
    [/text-blue-400/g, 'text-primary'],
    [/text-green-400/g, 'text-primary'],

    // Update the purple gradient background to be lighter
    [/from-purple-900\/40/g, 'from-primary/10'],
    [/from-green-900\/20/g, 'from-primary/10'],

    // Fix restaurant icon to remain white on its blue background
    [/bg-\[#4338ca\] flex items-center justify-center mb-4 backdrop-blur-md shadow-lg">\s*<span class="material-symbols-outlined text-black">/g,
        'bg-primary flex items-center justify-center mb-4 backdrop-blur-md shadow-lg">\n                                    <span class="material-symbols-outlined text-black">'],

    // Update placeholder backgrounds to be more visible
    [/bg-gray-50\/5/g, 'bg-gray-100'],
    [/border-dashed border-white\/10/g, 'border-dashed border-gray-300'],
    [/text-gray-500/g, 'text-gray-400'],
];

// Apply all replacements
replacements.forEach(([pattern, replacement]) => {
    content = content.replace(pattern, replacement);
});

// Write back
fs.writeFileSync(filePath, content, 'utf8');

console.log('✅ Successfully converted Bento Grid cards to white theme with yellow icons');
