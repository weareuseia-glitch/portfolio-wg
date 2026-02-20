/* ===================================
   WATSPUB — Script (CDC)
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- Sticky Header (frosted glass on scroll) ---
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 10);
        }, { passive: true });
    }

    // --- Mobile Menu ---
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // --- Fade Up on Scroll (Intersection Observer) ---
    const fadeEls = document.querySelectorAll('.fade-up');
    if (fadeEls.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        fadeEls.forEach(el => observer.observe(el));
    }

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if (sections.length && navLinks.length) {
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const top = section.offsetTop - 100;
                if (window.scrollY >= top) current = section.getAttribute('id');
            });
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) link.classList.add('active');
            });
        }, { passive: true });
    }

    // --- Smooth Scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Waitlist Modal ---
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        // Open
        document.querySelectorAll('[data-open-waitlist]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
            });
        });
        // Close on X
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
        // Close on backdrop
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
        // Form submit
        const form = modal.querySelector('.waitlist-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = form.querySelector('input');
                if (input && input.value.includes('@')) {
                    form.innerHTML = '<p style="color:var(--color-primary); font-weight:700; font-size:1rem;">Vous etes sur la liste !</p>';
                }
            });
        }
    }

    // --- Cookie Consent ---
    const cookieBanner = document.querySelector('.cookie-banner');
    if (cookieBanner && !localStorage.getItem('watsPubCookies')) {
        setTimeout(() => cookieBanner.classList.add('active'), 2000);
        cookieBanner.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', () => {
                localStorage.setItem('watsPubCookies', 'true');
                cookieBanner.classList.remove('active');
            });
        });
    }

    // --- Chatbot Widget ---
    const chatToggle = document.querySelector('.chatbot-toggle');
    const chatWindow = document.querySelector('.chatbot-window');
    const chatClose = document.querySelector('.chat-close');
    const chatForm = document.querySelector('.chat-form');
    const chatBody = document.querySelector('.chat-body');

    if (chatToggle && chatWindow) {
        const toggleChat = () => {
            chatWindow.classList.toggle('active');
            if (chatWindow.classList.contains('active')) {
                setTimeout(() => chatWindow.querySelector('input')?.focus(), 300);
            }
        };
        chatToggle.addEventListener('click', toggleChat);
        if (chatClose) chatClose.addEventListener('click', () => chatWindow.classList.remove('active'));

        if (chatForm) {
            chatForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = chatForm.querySelector('input');
                const message = input.value.trim();
                if (!message) return;

                // User msg
                const userMsg = document.createElement('div');
                userMsg.className = 'chat-msg user';
                userMsg.textContent = message;
                chatBody.appendChild(userMsg);
                input.value = '';
                chatBody.scrollTop = chatBody.scrollHeight;

                // Bot reply
                setTimeout(() => {
                    const botMsg = document.createElement('div');
                    botMsg.className = 'chat-msg bot';
                    botMsg.textContent = "Merci pour votre message ! Un conseiller WatsPub vous répondra ici dès qu'il sera disponible.";
                    chatBody.appendChild(botMsg);
                    chatBody.scrollTop = chatBody.scrollHeight;
                }, 1000);
            });
        }
    }

});
