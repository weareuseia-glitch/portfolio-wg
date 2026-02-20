const fs = require('fs');
const path = require('path');

// Directory containing HTML files
const directory = __dirname;

// Files to modify (excluding index.html as it's already done)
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

// Testimonials section HTML to insert before footer
const testimonialsSection = `
        <!-- Testimonials Section - Infinite Scroll -->
        <section class="py-12 px-6 bg-black overflow-hidden">
            <div class="max-w-7xl mx-auto mb-8">
                <h2 class="text-3xl md:text-4xl font-bold text-center mb-3 text-white">Ils nous font confiance</h2>
                <p class="text-gray-400 text-center max-w-2xl mx-auto">Rejoignez les restaurateurs qui ont transformé leur activité avec MenuKR</p>
            </div>

            <!-- Testimonials Infinite Scroll Track -->
            <div class="infinite-scroll-container">
                <div class="infinite-scroll-track animate-scroll-ltr">
                    <!-- Original Testimonials -->
                    <!-- Testimonial 1 -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                JD
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Jean Dupont</h4>
                                <p class="text-sm text-gray-600">Restaurant Le Petit Paris</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"MenuKR a révolutionné notre gestion. Nos clients adorent le menu digital et le service est devenu beaucoup plus fluide."</p>
                    </div>

                    <!-- Testimonial 2 -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                SK
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Sarah Koné</h4>
                                <p class="text-sm text-gray-600">Café Saveurs d'Afrique</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"L'IA concierge nous a permis de gérer les réservations 24/7. Un investissement qui se rentabilise rapidement !"</p>
                    </div>

                    <!-- Testimonial 3 -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                MA
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Marc Assogba</h4>
                                <p class="text-sm text-gray-600">Brasserie La Jonction</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-gray-300">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"Les analytics sont incroyables. Je peux enfin prendre des décisions basées sur des données réelles."</p>
                    </div>

                    <!-- Testimonial 4 -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                FT
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Fatima Traoré</h4>
                                <p class="text-sm text-gray-600">Restaurant Chez Faty</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"Notre identité visuelle n'a jamais été aussi cohérente. MenuKR nous a donné une image vraiment professionnelle."</p>
                    </div>

                    <!-- Duplicated Testimonials for Seamless Loop -->
                    <!-- Testimonial 1 (Duplicate) -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                JD
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Jean Dupont</h4>
                                <p class="text-sm text-gray-600">Restaurant Le Petit Paris</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"MenuKR a révolutionné notre gestion. Nos clients adorent le menu digital et le service est devenu beaucoup plus fluide."</p>
                    </div>

                    <!-- Testimonial 2 (Duplicate) -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                SK
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Sarah Koné</h4>
                                <p class="text-sm text-gray-600">Café Saveurs d'Afrique</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"L'IA concierge nous a permis de gérer les réservations 24/7. Un investissement qui se rentabilise rapidement !"</p>
                    </div>

                    <!-- Testimonial 3 (Duplicate) -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                MA
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Marc Assogba</h4>
                                <p class="text-sm text-gray-600">Brasserie La Jonction</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-gray-300">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"Les analytics sont incroyables. Je peux enfin prendre des décisions basées sur des données réelles."</p>
                    </div>

                    <!-- Testimonial 4 (Duplicate) -->
                    <div class="w-[400px] flex-shrink-0 bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
                        <div class="flex items-center gap-3 mb-4">
                            <div class="size-12 rounded-full bg-primary flex items-center justify-center font-bold text-black">
                                FT
                            </div>
                            <div>
                                <h4 class="font-bold text-black">Fatima Traoré</h4>
                                <p class="text-sm text-gray-600">Restaurant Chez Faty</p>
                            </div>
                        </div>
                        <div class="flex gap-1 mb-3">
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                            <span class="text-primary">★</span>
                        </div>
                        <p class="text-gray-700 text-sm leading-relaxed">"Notre identité visuelle n'a jamais été aussi cohérente. MenuKR nous a donné une image vraiment professionnelle."</p>
                    </div>
                </div>
            </div>
        </section>
`;

let filesProcessed = 0;
let filesSkipped = 0;

htmlFiles.forEach(filename => {
    const filePath = path.join(directory, filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
        console.log(`⚠️  Skipping ${filename} - file not found`);
        filesSkipped++;
        return;
    }

    let content = fs.readFileSync(filePath, 'utf8');

    // Check if testimonials section already exists
    if (content.includes('Testimonials Section - Infinite Scroll')) {
        console.log(`⏭️  Skipping ${filename} - testimonials section already exists`);
        filesSkipped++;
        return;
    }

    // Find footer and insert testimonials before it
    const footerPattern = /(\s*)<!-- Footer -->(\s*)<footer/;

    if (footerPattern.test(content)) {
        content = content.replace(footerPattern, testimonialsSection + '\n$1<!-- Footer -->$2<footer');
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Added testimonials to ${filename}`);
        filesProcessed++;
    } else {
        console.log(`⚠️  Could not find footer in ${filename}`);
        filesSkipped++;
    }
});

console.log(`\n📊 Summary:`);
console.log(`✅ Files processed: ${filesProcessed}`);
console.log(`⏭️  Files skipped: ${filesSkipped}`);
console.log(`\n✨ Testimonials section has been added to all applicable pages!`);
