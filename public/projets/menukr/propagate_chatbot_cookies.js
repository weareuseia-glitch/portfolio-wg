const fs = require('fs');
const path = require('path');

// List of HTML files to update (exclude index.html and cookie-chatbot-widgets.html)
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

// Chatbot widget HTML (complete code from index.html)
const chatbotWidgetHTML = `
    <!-- Cookie Consent Banner -->
    <div id="cookieConsent" class="fixed bottom-0 left-0 right-0 z-50 transform translate-y-0 transition-transform duration-300 hidden">
        <div class="bg-black border-t-4 border-primary shadow-2xl">
            <div class="max-w-7xl mx-auto px-6 py-4">
                <div class="flex flex-col md:flex-row items-center justify-between gap-4">
                    <!-- Cookie Message -->
                    <div class="flex items-center gap-4 flex-1">
                        <span class="material-symbols-outlined text-primary text-3xl flex-shrink-0">cookie</span>
                        <div>
                            <p class="text-white font-medium mb-1">🍪 Nous utilisons des cookies</p>
                            <p class="text-gray-400 text-sm">Ce site utilise des cookies pour améliorer votre expérience. En continuant, vous acceptez notre <a href="cookies.html" class="text-primary hover:underline">politique de cookies</a>.</p>
                        </div>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="flex gap-3 flex-shrink-0">
                        <button id="rejectCookies" class="px-6 py-2.5 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300 font-medium text-sm">
                            Refuser
                        </button>
                        <button id="acceptCookies" class="px-6 py-2.5 bg-primary text-black rounded-lg hover:bg-yellow-400 transition-colors duration-300 font-bold text-sm shadow-lg">
                            Accepter
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Chatbot Widget -->
    <div id="chatbotWidget" class="fixed bottom-6 right-6 z-40">
        <!-- Chat Bubble Container -->
        <div id="chatBubble" class="absolute bottom-20 right-0 w-[380px] bg-white rounded-2xl shadow-2xl border-2 border-gray-200 overflow-hidden transform scale-0 origin-bottom-right transition-transform duration-300 opacity-0">
            <!-- Chat Header -->
            <div class="bg-primary p-4 flex items-center justify-between border-b-2 border-black">
                <div class="flex items-center gap-3">
                    <div class="size-10 bg-black rounded-full flex items-center justify-center">
                        <span class="material-symbols-outlined text-primary text-xl">support_agent</span>
                    </div>
                    <div>
                        <h3 class="font-bold text-black">MenuKR Assistant</h3>
                        <p class="text-xs text-black/70">En ligne • Réponse instantanée</p>
                    </div>
                </div>
                <button id="closeChatBtn" class="size-8 rounded-full hover:bg-black/10 flex items-center justify-center transition-colors">
                    <span class="material-symbols-outlined text-black">close</span>
                </button>
            </div>

            <!-- Chat Messages -->
            <div id="chatMessages" class="h-[400px] overflow-y-auto p-4 bg-gray-50">
                <!-- Welcome Message -->
                <div class="flex gap-3 mb-4">
                    <div class="size-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-black text-sm">smart_toy</span>
                    </div>
                    <div class="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[280px]">
                        <p class="text-sm text-gray-800">
                            👋 Bonjour! Je suis l'assistant virtuel MenuKR. Comment puis-je vous aider aujourd'hui?
                        </p>
                    </div>
                </div>

                <!-- Quick Questions -->
                <div class="mb-4">
                    <p class="text-xs text-gray-500 mb-2 px-2">Questions fréquentes :</p>
                    <div class="flex flex-col gap-2">
                        <button class="faq-btn text-left px-4 py-2.5 bg-white hover:bg-primary/10 rounded-xl text-sm text-gray-700 hover:text-black transition-colors border border-gray-200 hover:border-primary" data-question="Quels sont vos tarifs?">
                            💰 Quels sont vos tarifs?
                        </button>
                        <button class="faq-btn text-left px-4 py-2.5 bg-white hover:bg-primary/10 rounded-xl text-sm text-gray-700 hover:text-black transition-colors border border-gray-200 hover:border-primary" data-question="Comment fonctionne MenuKR?">
                            🤔 Comment fonctionne MenuKR?
                        </button>
                        <button class="faq-btn text-left px-4 py-2.5 bg-white hover:bg-primary/10 rounded-xl text-sm text-gray-700 hover:text-black transition-colors border border-gray-200 hover:border-primary" data-question="Puis-je avoir une démo?">
                            🎯 Puis-je avoir une démo?
                        </button>
                        <button class="faq-btn text-left px-4 py-2.5 bg-white hover:bg-primary/10 rounded-xl text-sm text-gray-700 hover:text-black transition-colors border border-gray-200 hover:border-primary" data-question="Contact support">
                            📞 Contacter le support
                        </button>
                    </div>
                </div>
            </div>

            <!-- Chat Input -->
            <div class="p-4 bg-white border-t-2 border-gray-200">
                <div class="flex gap-2">
                    <input type="text" id="chatInput" placeholder="Posez votre question..." class="flex-1 px-4 py-2.5 bg-gray-50 rounded-xl text-sm border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <button id="sendChatBtn" class="size-10 bg-primary hover:bg-yellow-400 rounded-xl flex items-center justify-center transition-colors shadow-lg">
                        <span class="material-symbols-outlined text-black">send</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- Chatbot Button with White Border -->
        <button id="chatbotButton" class="group relative size-16 bg-primary rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center animate-pulse hover:animate-none border-4 border-white">
            <!-- Glow Effect -->
            <div class="absolute inset-0 bg-primary rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            
            <!-- Icon -->
            <span class="material-symbols-outlined text-black text-3xl relative z-10 group-hover:scale-110 transition-transform">
                support_agent
            </span>
            
            <!-- Notification Badge -->
            <span id="chatBadge" class="absolute -top-1 -right-1 size-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                1
            </span>
        </button>
    </div>

    <script>
    // Cookie Consent Logic
    document.addEventListener('DOMContentLoaded', function() {
        const cookieConsent = document.getElementById('cookieConsent');
        const acceptBtn = document.getElementById('acceptCookies');
        const rejectBtn = document.getElementById('rejectCookies');
        
        // Check if user has already made a choice
        const cookieChoice = localStorage.getItem('cookieConsent');
        
        if (!cookieChoice) {
            // Show banner after 1 second
            setTimeout(() => {
                cookieConsent.classList.remove('hidden');
            }, 1000);
        }
        
        // Accept cookies
        acceptBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            hideBanner();
        });
        
        // Reject cookies
        rejectBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'rejected');
            hideBanner();
        });
        
        function hideBanner() {
            cookieConsent.classList.add('translate-y-full');
            setTimeout(() => {
                cookieConsent.classList.add('hidden');
            }, 300);
        }
    });

    // Chatbot Widget Logic
    document.addEventListener('DOMContentLoaded', function() {
        const chatbotButton = document.getElementById('chatbotButton');
        const chatBubble = document.getElementById('chatBubble');
        const closeChatBtn = document.getElementById('closeChatBtn');
        const chatMessages = document.getElementById('chatMessages');
        const chatInput = document.getElementById('chatInput');
        const sendChatBtn = document.getElementById('sendChatBtn');
        const chatBadge = document.getElementById('chatBadge');
        const faqButtons = document.querySelectorAll('.faq-btn');
        
        let isChatOpen = false;

        // FAQ Responses
        const responses = {
            "Quels sont vos tarifs?": "💰 Nos tarifs commencent à partir de 29 000 FCFA/mois pour le pack complet incluant : Menu digital, Concierge IA, Analytics et Identité visuelle unifiée. Consultez notre page <a href='tarifs.html' class='text-primary underline'>Tarifs</a> pour plus de détails!",
            "Comment fonctionne MenuKR?": "🚀 MenuKR est une plateforme tout-en-un pour digitaliser votre restaurant :\\n\\n✅ Menu digital dynamique\\n✅ Concierge IA 24/7\\n✅ Analytics en temps réel\\n✅ Branding professionnel\\n\\nTout est géré depuis un tableau de bord unique. Simple et puissant!",
            "Puis-je avoir une démo?": "🎯 Absolument! Nous serions ravis de vous montrer MenuKR en action. <a href='demo.html' class='text-primary underline'>Réservez une démo gratuite</a> ou contactez-nous au +229 XX XX XX XX pour un appel immédiat!",
            "Contact support": "📞 Notre équipe est disponible 24/7 :\\n\\n📧 Email: support@menukr.com\\n📱 WhatsApp: +229 XX XX XX XX\\n💬 Chat: Vous êtes déjà au bon endroit!\\n\\nComment pouvons-nous vous aider?"
        };

        // Toggle chat
        chatbotButton.addEventListener('click', function() {
            toggleChat();
        });

        closeChatBtn.addEventListener('click', function() {
            toggleChat();
        });

        function toggleChat() {
            isChatOpen = !isChatOpen;
            
            if (isChatOpen) {
                chatBubble.classList.remove('scale-0', 'opacity-0');
                chatBubble.classList.add('scale-100', 'opacity-100');
                chatbotButton.classList.remove('animate-pulse');
                chatBadge.style.display = 'none';
            } else {
                chatBubble.classList.add('scale-0', 'opacity-0');
                chatBubble.classList.remove('scale-100', 'opacity-100');
            }
        }

        // Handle FAQ buttons
        faqButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const question = this.dataset.question;
                sendMessage(question, true);
            });
        });

        // Handle send button
        sendChatBtn.addEventListener('click', function() {
            const message = chatInput.value.trim();
            if (message) {
                sendMessage(message, true);
                chatInput.value = '';
            }
        });

        // Handle Enter key
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatBtn.click();
            }
        });

        function sendMessage(message, isUser = true) {
            // Add user message
            if (isUser) {
                const userMsgDiv = document.createElement('div');
                userMsgDiv.className = 'flex gap-3 mb-4 justify-end';
                userMsgDiv.innerHTML = \`
                    <div class="bg-primary rounded-2xl rounded-tr-none p-3 shadow-sm max-w-[280px]">
                        <p class="text-sm text-black">\${message}</p>
                    </div>
                    <div class="size-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-primary text-sm">person</span>
                    </div>
                \`;
                chatMessages.appendChild(userMsgDiv);
            }

            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Show typing indicator
            const typingDiv = document.createElement('div');
            typingDiv.className = 'flex gap-3 mb-4';
            typingDiv.id = 'typingIndicator';
            typingDiv.innerHTML = \`
                <div class="size-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="material-symbols-outlined text-black text-sm">smart_toy</span>
                </div>
                <div class="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm">
                    <div class="flex gap-1">
                        <div class="size-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div class="size-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                        <div class="size-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                    </div>
                </div>
            \`;
            chatMessages.appendChild(typingDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulate response delay
            setTimeout(() => {
                document.getElementById('typingIndicator').remove();
                
                // Get response
                const response = responses[message] || "Merci pour votre message! Un membre de notre équipe vous répondra sous peu. Pour une assistance immédiate, appelez-nous au +229 XX XX XX XX. 😊";
                
                const botMsgDiv = document.createElement('div');
                botMsgDiv.className = 'flex gap-3 mb-4';
                botMsgDiv.innerHTML = \`
                    <div class="size-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-black text-sm">smart_toy</span>
                    </div>
                    <div class="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[280px]">
                        <p class="text-sm text-gray-800" style="white-space: pre-line">\${response}</p>
                    </div>
                \`;
                chatMessages.appendChild(botMsgDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1500);
        }
    });
    </script>
`;

console.log('🚀 MenuKR - Propagation du chatbot et cookie consent sur toutes les pages\n');

htmlFiles.forEach((filename) => {
    const filePath = path.join(__dirname, filename);

    try {
        let content = fs.readFileSync(filePath, 'utf8');

        // Check if chatbot already exists
        if (content.includes('id="chatbotWidget"')) {
            console.log(`⏭️  ${filename} - Chatbot déjà présent, ignoré`);
            return;
        }

        // Find closing </body> tag
        const bodyCloseRegex = /<\/body>/i;

        if (!bodyCloseRegex.test(content)) {
            console.log(`❌ ${filename} - Pas de balise </body> trouvée`);
            return;
        }

        // Insert chatbot widget before </body>
        content = content.replace(bodyCloseRegex, `${chatbotWidgetHTML}\n\n</body>`);

        // Write updated content
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ ${filename} - Chatbot et cookie consent ajoutés avec succès`);

    } catch (error) {
        console.log(`❌ ${filename} - Erreur: ${error.message}`);
    }
});

console.log('\n✨ Propagation terminée!');
