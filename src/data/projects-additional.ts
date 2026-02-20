import type { Project } from "./projects";

// 14 Projets Supplémentaires (7-20)
export const additionalProjects: Project[] = [
  // === AUTOMATISATION (4 projets supplémentaires) ===
  {
    id: "07",
    slug: "marketing-automation-suite",
    title: "Marketing Automation Suite Complète",
    description: "Suite complète d'automatisation marketing : email campaigns, lead nurturing, scoring et attribution multi-touch.",
    category: "Automatisation",
    year: "2026",
    thumbnail: "/projects/marketing-auto.png",
    images: ["/projects/marketing-full.png"],
    technologies: ["n8n", "HubSpot", "Mailchimp", "Google Analytics", "Segment", "Airtable"],
    features: [
      "Campagnes email automatisées",
      "Lead nurturing intelligent",
      "Attribution multi-touch",
      "A/B testing automatique"
    ],
    challenge: "Équipe marketing gérait manuellement 50+ campagnes avec taux conversion 2.3% et attribution floue.",
    solution: "Pipeline automatisé avec segmentation dynamique, personnalisation IA et tracking attribution complet.",
    results: [
      "Taux conversion 7.8% (+239%)",
      "Temps campagne réduit 90%",
      "ROI marketing +420%"
    ],
    renderType: "workflow",
    colors: {
      primary: "#ff6b6b",
      secondary: "#4ecdc4",
      accent: "#ffe66d",
      background: "#1a1a1a",
      text: "#ffffff"
    },
    screens: [
      {
        id: "w1",
        title: "Pipeline Marketing Automation",
        description: "Workflow complet de lead à conversion",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "trigger", label: "Lead Capture", icon: "▶", position: { x: 50, y: 200 }, color: "#ff6b6b" },
              { id: "2", type: "segment", label: "Segment", icon: "⚙", position: { x: 250, y: 150 }, color: "#4ecdc4" },
              { id: "3", type: "score", label: "Lead Score", icon: "⭐", position: { x: 250, y: 250 }, color: "#ffe66d" },
              { id: "4", type: "email", label: "Email Campaign", icon: "✉", position: { x: 450, y: 150 }, color: "#ff6b6b" },
              { id: "5", type: "nurture", label: "Nurture Flow", icon: "🌱", position: { x: 450, y: 250 }, color: "#4ecdc4" },
              { id: "6", type: "track", label: "Track Behavior", icon: "👁", position: { x: 650, y: 200 }, color: "#ffe66d" },
              { id: "7", type: "convert", label: "Convert", icon: "✓", position: { x: 850, y: 200 }, color: "#10b981" }
            ],
            connections: [
              { from: "1", to: "2" },
              { from: "1", to: "3" },
              { from: "2", to: "4" },
              { from: "3", to: "5" },
              { from: "4", to: "6" },
              { from: "5", to: "6" },
              { from: "6", to: "7" }
            ]
          }
        }
      }
    ]
  },

  {
    id: "08",
    slug: "social-media-scheduler",
    title: "Social Media Scheduler Multi-Plateformes",
    description: "Planification et publication automatique sur 10+ réseaux sociaux avec analytics et optimisation IA.",
    category: "Automatisation",
    year: "2026",
    thumbnail: "/projects/social-auto.png",
    images: ["/projects/social-full.png"],
    technologies: ["n8n", "Buffer", "Twitter API", "Instagram API", "LinkedIn API", "OpenAI"],
    features: [
      "Publication multi-plateformes",
      "Optimisation horaires IA",
      "Génération hashtags intelligents",
      "Analytics cross-platform"
    ],
    challenge: "Community manager passait 15h/semaine à publier manuellement sur 8 plateformes avec engagement faible.",
    solution: "Système automatisé avec IA pour timing optimal, génération contenu et adaptation format par plateforme.",
    results: [
      "Temps publication réduit 95%",
      "Engagement moyen +180%",
      "Portée organique +250%"
    ],
    renderType: "workflow",
    colors: {
      primary: "#1da1f2",
      secondary: "#e1306c",
      accent: "#0077b5",
      background: "#1a1a1a",
      text: "#ffffff"
    },
    screens: [
      {
        id: "w1",
        title: "Workflow Publication Social Media",
        description: "Automatisation complète multi-plateformes",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "schedule", label: "Schedule", icon: "⏰", position: { x: 50, y: 200 }, color: "#1da1f2" },
              { id: "2", type: "ai", label: "AI Optimize", icon: "🤖", position: { x: 250, y: 200 }, color: "#10b981" },
              { id: "3", type: "twitter", label: "Twitter", icon: "🐦", position: { x: 450, y: 100 }, color: "#1da1f2" },
              { id: "4", type: "instagram", label: "Instagram", icon: "📷", position: { x: 450, y: 200 }, color: "#e1306c" },
              { id: "5", type: "linkedin", label: "LinkedIn", icon: "💼", position: { x: 450, y: 300 }, color: "#0077b5" },
              { id: "6", type: "analytics", label: "Analytics", icon: "📊", position: { x: 650, y: 200 }, color: "#10b981" }
            ],
            connections: [
              { from: "1", to: "2" },
              { from: "2", to: "3" },
              { from: "2", to: "4" },
              { from: "2", to: "5" },
              { from: "3", to: "6" },
              { from: "4", to: "6" },
              { from: "5", to: "6" }
            ]
          }
        }
      }
    ]
  },

  {
    id: "09",
    slug: "invoice-billing-automation",
    title: "Invoice & Billing Automation System",
    description: "Automatisation complète facturation : génération, envoi, relances, paiements et comptabilité.",
    category: "Automatisation",
    year: "2025",
    thumbnail: "/projects/invoice-auto.png",
    images: ["/projects/invoice-full.png"],
    technologies: ["n8n", "Stripe", "QuickBooks", "Xero", "SendGrid", "Twilio"],
    features: [
      "Génération factures automatique",
      "Relances intelligentes",
      "Réconciliation paiements",
      "Export comptable"
    ],
    challenge: "PME perdait 20h/semaine en facturation manuelle avec 30% retards paiement et erreurs comptables.",
    solution: "Pipeline automatisé de génération à comptabilisation avec relances progressives et réconciliation auto.",
    results: [
      "Temps facturation réduit 92%",
      "Retards paiement -75%",
      "Erreurs comptables 0%"
    ],
    renderType: "workflow",
    colors: {
      primary: "#635bff",
      secondary: "#00c853",
      accent: "#ff9800",
      background: "#1a1a1a",
      text: "#ffffff"
    },
    screens: [
      {
        id: "w1",
        title: "Pipeline Facturation Complète",
        description: "De la génération au paiement automatisé",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "trigger", label: "Invoice Due", icon: "▶", position: { x: 50, y: 200 }, color: "#635bff" },
              { id: "2", type: "generate", label: "Generate PDF", icon: "📄", position: { x: 250, y: 200 }, color: "#00c853" },
              { id: "3", type: "send", label: "Send Email", icon: "✉", position: { x: 450, y: 150 }, color: "#ff9800" },
              { id: "4", type: "stripe", label: "Stripe", icon: "💳", position: { x: 450, y: 250 }, color: "#635bff" },
              { id: "5", type: "reminder", label: "Reminders", icon: "🔔", position: { x: 650, y: 150 }, color: "#ff9800" },
              { id: "6", type: "accounting", label: "QuickBooks", icon: "📊", position: { x: 650, y: 250 }, color: "#00c853" }
            ],
            connections: [
              { from: "1", to: "2" },
              { from: "2", to: "3" },
              { from: "2", to: "4" },
              { from: "3", to: "5" },
              { from: "4", to: "6" }
            ]
          }
        }
      }
    ]
  },

  {
    id: "10",
    slug: "data-backup-sync-system",
    title: "Data Backup & Sync System Enterprise",
    description: "Système de sauvegarde et synchronisation multi-cloud avec versioning, encryption et disaster recovery.",
    category: "Automatisation",
    year: "2026",
    thumbnail: "/projects/backup-auto.png",
    images: ["/projects/backup-full.png"],
    technologies: ["n8n", "AWS S3", "Google Drive", "Dropbox", "Backblaze", "Encryption"],
    features: [
      "Backup multi-cloud automatique",
      "Versioning intelligent",
      "Encryption AES-256",
      "Disaster recovery rapide"
    ],
    challenge: "Entreprise risquait perte données critiques avec backups manuels irréguliers et pas de disaster recovery.",
    solution: "Système automatisé avec backup incrémental multi-cloud, encryption bout-en-bout et tests recovery.",
    results: [
      "Backups automatiques 24/7",
      "Recovery time <15min",
      "Sécurité certifiée ISO 27001"
    ],
    renderType: "workflow",
    colors: {
      primary: "#ff9900",
      secondary: "#4285f4",
      accent: "#0061ff",
      background: "#1a1a1a",
      text: "#ffffff"
    },
    screens: [
      {
        id: "w1",
        title: "Workflow Backup Multi-Cloud",
        description: "Sauvegarde automatisée redondante",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "schedule", label: "Schedule", icon: "⏰", position: { x: 50, y: 200 }, color: "#ff9900" },
              { id: "2", type: "source", label: "Data Source", icon: "💾", position: { x: 250, y: 200 }, color: "#4285f4" },
              { id: "3", type: "encrypt", label: "Encrypt", icon: "🔐", position: { x: 450, y: 200 }, color: "#0061ff" },
              { id: "4", type: "aws", label: "AWS S3", icon: "☁", position: { x: 650, y: 100 }, color: "#ff9900" },
              { id: "5", type: "google", label: "Google Drive", icon: "G", position: { x: 650, y: 200 }, color: "#4285f4" },
              { id: "6", type: "backblaze", label: "Backblaze", icon: "B", position: { x: 650, y: 300 }, color: "#0061ff" },
              { id: "7", type: "verify", label: "Verify", icon: "✓", position: { x: 850, y: 200 }, color: "#10b981" }
            ],
            connections: [
              { from: "1", to: "2" },
              { from: "2", to: "3" },
              { from: "3", to: "4" },
              { from: "3", to: "5" },
              { from: "3", to: "6" },
              { from: "4", to: "7" },
              { from: "5", to: "7" },
              { from: "6", to: "7" }
            ]
          }
        }
      }
    ]
  },

  // === INTELLIGENCE ARTIFICIELLE (5 projets supplémentaires) ===
  {
    id: "11",
    slug: "ai-image-generator",
    title: "AI Image Generator Studio Pro",
    description: "Studio de génération d'images IA avec Stable Diffusion, DALL-E 3, contrôle avancé et édition post-génération.",
    category: "Intelligence Artificielle",
    year: "2026",
    thumbnail: "/projects/ai-image.png",
    images: ["/projects/ai-image-full.png"],
    technologies: ["Stable Diffusion", "DALL-E 3", "ControlNet", "Next.js", "FastAPI", "Redis"],
    features: [
      "Multi-modèles IA (SD, DALL-E)",
      "ControlNet pour précision",
      "Édition post-génération",
      "Batch generation"
    ],
    challenge: "Designers passaient 10h/semaine à créer visuels avec outils complexes et résultats imprévisibles.",
    solution: "Studio unifié avec contrôle précis via ControlNet, édition intelligente et génération batch optimisée.",
    results: [
      "Temps création réduit 80%",
      "Qualité images 4.8/5",
      "10k+ images générées/jour"
    ],
    renderType: "dashboard",
    colors: {
      primary: "#ec4899",
      secondary: "#8b5cf6",
      accent: "#f59e0b",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "d1",
        title: "Studio Génération",
        description: "Interface de création d'images IA",
        type: "interface",
        content: {
          dashboardUI: {
            header: {
              title: "AI Image Studio",
              actions: ["New Image", "Gallery", "Settings"]
            },
            sidebar: {
              items: [
                { label: "Generate", icon: "✨", active: true },
                { label: "Gallery", icon: "🖼" },
                { label: "Edit", icon: "✏" },
                { label: "Batch", icon: "⚡" },
                { label: "Models", icon: "🤖" },
                { label: "Settings", icon: "⚙" }
              ]
            },
            widgets: [
              {
                id: "w1",
                type: "metric",
                title: "Images générées",
                value: "12,847",
                size: "small"
              },
              {
                id: "w2",
                type: "metric",
                title: "Temps économisé",
                value: "520h",
                size: "small"
              },
              {
                id: "w3",
                type: "metric",
                title: "Qualité moyenne",
                value: "4.8/5",
                size: "small"
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "12",
    slug: "voice-assistant-platform",
    title: "Voice Assistant Platform Enterprise",
    description: "Plateforme d'assistant vocal IA avec reconnaissance multilingue, NLU avancé et intégrations business.",
    category: "Intelligence Artificielle",
    year: "2026",
    thumbnail: "/projects/voice-assistant.png",
    images: ["/projects/voice-full.png"],
    technologies: ["Whisper", "GPT-4", "ElevenLabs", "WebRTC", "Python", "Redis"],
    features: [
      "Reconnaissance vocale 95%+",
      "Support 40+ langues",
      "Réponses contextuelles",
      "Intégrations CRM/ERP"
    ],
    challenge: "Centre d'appels gérait 2000+ appels/jour avec temps attente 8min et satisfaction 3.2/5.",
    solution: "Assistant vocal IA avec compréhension contextuelle, routing intelligent et escalade humaine fluide.",
    results: [
      "Temps attente réduit à 30s",
      "80% appels résolus par IA",
      "Satisfaction 4.6/5"
    ],
    renderType: "chatbot",
    colors: {
      primary: "#10b981",
      secondary: "#3b82f6",
      accent: "#f59e0b",
      background: "#ffffff",
      text: "#1f2937"
    },
    screens: [
      {
        id: "c1",
        title: "Conversation Vocale",
        description: "Interaction avec assistant vocal",
        type: "interface",
        content: {
          chatUI: {
            messages: [
              {
                role: "user",
                content: "🎤 Je voudrais connaître le statut de ma commande #45892",
                timestamp: "10:15"
              },
              {
                role: "bot",
                content: "Bien sûr ! Je consulte votre commande #45892...\n\n✅ **Statut** : En livraison\n📦 **Transporteur** : DHL Express\n📍 **Position** : Centre de tri Paris\n⏰ **Livraison prévue** : Demain avant 18h\n\nVoulez-vous recevoir une notification quand le colis arrive ?",
                timestamp: "10:15",
                actions: ["Activer notifications", "Modifier adresse", "Contacter livreur"]
              },
              {
                role: "user",
                content: "🎤 Oui, active les notifications",
                timestamp: "10:16"
              },
              {
                role: "bot",
                content: "✅ Notifications activées !\n\nVous recevrez un SMS et un email dès que :\n• Le colis arrive dans votre ville\n• Le livreur est en route\n• La livraison est effectuée\n\nAutre chose pour vous aider ?",
                timestamp: "10:16",
                actions: ["Voir mes commandes", "Retourner un article", "Parler à un humain"]
              }
            ],
            inputPlaceholder: "Parlez ou tapez votre message...",
            suggestions: ["Suivre une commande", "Retourner un article", "Modifier mon compte"]
          }
        }
      }
    ]
  },

  {
    id: "13",
    slug: "sentiment-analysis-tool",
    title: "Sentiment Analysis Tool Real-Time",
    description: "Analyse de sentiment temps réel sur réseaux sociaux, avis clients et support avec alertes automatiques.",
    category: "Intelligence Artificielle",
    year: "2026",
    thumbnail: "/projects/sentiment.png",
    images: ["/projects/sentiment-full.png"],
    technologies: ["BERT", "GPT-4", "Python", "Kafka", "Elasticsearch", "Grafana"],
    features: [
      "Analyse temps réel multi-sources",
      "Détection émotions fines",
      "Alertes crises automatiques",
      "Dashboards insights"
    ],
    challenge: "Marque manquait crises réputationnelles avec analyse manuelle lente et incomplète des feedbacks.",
    solution: "Pipeline temps réel avec ML pour sentiment, détection anomalies et alertes automatiques équipes.",
    results: [
      "Détection crises <5min",
      "Précision sentiment 94%",
      "Temps réponse réduit 85%"
    ],
    renderType: "dashboard",
    colors: {
      primary: "#3b82f6",
      secondary: "#10b981",
      accent: "#ef4444",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "d1",
        title: "Dashboard Sentiment Analysis",
        description: "Vue temps réel des sentiments",
        type: "interface",
        content: {
          dashboardUI: {
            header: {
              title: "Sentiment Monitor",
              actions: ["Alerts", "Reports", "Settings"]
            },
            sidebar: {
              items: [
                { label: "Overview", icon: "📊", active: true },
                { label: "Social Media", icon: "📱" },
                { label: "Reviews", icon: "⭐" },
                { label: "Support", icon: "💬" },
                { label: "Alerts", icon: "🔔", badge: "3" },
                { label: "Reports", icon: "📈" }
              ]
            },
            widgets: [
              {
                id: "w1",
                type: "metric",
                title: "Sentiment Positif",
                value: "68%",
                size: "small"
              },
              {
                id: "w2",
                type: "metric",
                title: "Mentions/jour",
                value: "12,450",
                size: "small"
              },
              {
                id: "w3",
                type: "metric",
                title: "Alertes actives",
                value: "3",
                size: "small"
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "14",
    slug: "predictive-analytics-engine",
    title: "Predictive Analytics Engine ML",
    description: "Moteur d'analytics prédictif avec ML pour forecasting ventes, churn, demande et optimisation stocks.",
    category: "Intelligence Artificielle",
    year: "2026",
    thumbnail: "/projects/predictive.png",
    images: ["/projects/predictive-full.png"],
    technologies: ["TensorFlow", "Prophet", "XGBoost", "Python", "PostgreSQL", "Airflow"],
    features: [
      "Forecasting ventes précis",
      "Prédiction churn clients",
      "Optimisation stocks IA",
      "Recommandations actionnables"
    ],
    challenge: "E-commerce perdait 2M€/an en ruptures stock et surstock avec prévisions manuelles imprécises.",
    solution: "Modèles ML avec Prophet pour saisonnalité, XGBoost pour facteurs complexes et retraining automatique.",
    results: [
      "Précision prévisions 92%",
      "Ruptures stock -85%",
      "Économies 1.8M€/an"
    ],
    renderType: "dashboard",
    colors: {
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#10b981",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "d1",
        title: "Dashboard Prédictions",
        description: "Forecasting et insights ML",
        type: "interface",
        content: {
          dashboardUI: {
            header: {
              title: "Predictive Analytics",
              actions: ["New Model", "Reports", "Settings"]
            },
            sidebar: {
              items: [
                { label: "Dashboard", icon: "📊", active: true },
                { label: "Sales Forecast", icon: "📈" },
                { label: "Churn Prediction", icon: "⚠" },
                { label: "Inventory", icon: "📦" },
                { label: "Models", icon: "🤖" },
                { label: "Settings", icon: "⚙" }
              ]
            },
            widgets: [
              {
                id: "w1",
                type: "metric",
                title: "Précision modèles",
                value: "92%",
                size: "small"
              },
              {
                id: "w2",
                type: "metric",
                title: "Économies/mois",
                value: "150k€",
                size: "small"
              },
              {
                id: "w3",
                type: "metric",
                title: "Prédictions/jour",
                value: "50k+",
                size: "small"
              }
            ]
          }
        }
      }
    ]
  },

  {
    id: "15",
    slug: "ai-code-assistant",
    title: "AI Code Assistant IDE Integration",
    description: "Assistant de code IA intégré IDE avec autocomplétion contextuelle, refactoring et génération tests.",
    category: "Intelligence Artificielle",
    year: "2026",
    thumbnail: "/projects/code-assistant.png",
    images: ["/projects/code-full.png"],
    technologies: ["GPT-4", "CodeLlama", "Tree-sitter", "LSP", "TypeScript", "Rust"],
    features: [
      "Autocomplétion intelligente",
      "Refactoring automatique",
      "Génération tests unitaires",
      "Documentation auto"
    ],
    challenge: "Développeurs passaient 40% temps sur tâches répétitives : boilerplate, tests, documentation.",
    solution: "Assistant IA comprenant contexte complet codebase avec suggestions précises et génération code qualité.",
    results: [
      "Productivité +65%",
      "Couverture tests +80%",
      "Bugs production -45%"
    ],
    renderType: "dashboard",
    colors: {
      primary: "#0ea5e9",
      secondary: "#8b5cf6",
      accent: "#10b981",
      background: "#1e1e1e",
      text: "#ffffff"
    },
    screens: [
      {
        id: "d1",
        title: "Interface Code Assistant",
        description: "Assistant IA dans l'éditeur",
        type: "interface",
        content: {
          dashboardUI: {
            header: {
              title: "AI Code Assistant",
              actions: ["Settings", "Feedback", "Docs"]
            },
            sidebar: {
              items: [
                { label: "Autocomplete", icon: "⚡", active: true },
                { label: "Refactor", icon: "🔧" },
                { label: "Tests", icon: "✓" },
                { label: "Docs", icon: "📄" },
                { label: "Chat", icon: "💬" },
                { label: "Settings", icon: "⚙" }
              ]
            },
            widgets: [
              {
                id: "w1",
                type: "metric",
                title: "Suggestions/jour",
                value: "2,450",
                size: "small"
              },
              {
                id: "w2",
                type: "metric",
                title: "Temps économisé",
                value: "12h/sem",
                size: "small"
              },
              {
                id: "w3",
                type: "metric",
                title: "Acceptance rate",
                value: "78%",
                size: "small"
              }
            ]
          }
        }
      }
    ]
  },

  // === DÉVELOPPEMENT WEB (5 projets supplémentaires) ===
  {
    id: "16",
    slug: "elearning-platform",
    title: "E-Learning Platform Interactive",
    description: "Plateforme e-learning complète avec cours vidéo, quiz interactifs, tracking progression et certifications.",
    category: "Développement Web",
    year: "2026",
    thumbnail: "/projects/elearning.png",
    images: ["/projects/elearning-full.png"],
    technologies: ["Next.js 15", "Prisma", "PostgreSQL", "Mux", "Stripe", "AWS S3"],
    features: [
      "Cours vidéo HD streaming",
      "Quiz interactifs adaptatifs",
      "Tracking progression détaillé",
      "Certifications automatiques"
    ],
    challenge: "Centre formation perdait étudiants avec plateforme obsolète, taux complétion 35% et pas de mobile.",
    solution: "Plateforme moderne responsive avec vidéo optimisée, gamification et parcours personnalisés.",
    results: [
      "Taux complétion 78%",
      "Satisfaction 4.7/5",
      "Inscriptions +220%"
    ],
    renderType: "website",
    colors: {
      primary: "#8b5cf6",
      secondary: "#ec4899",
      accent: "#10b981",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "w1",
        title: "Page Cours",
        description: "Interface de cours vidéo interactive",
        type: "page",
        content: {
          websiteUI: {
            header: {
              logo: "LearnHub",
              menu: ["Cours", "Parcours", "Certifications", "Profil"]
            },
            hero: {
              title: "Développement Web Moderne",
              subtitle: "Maîtrisez React, Next.js et TypeScript avec des projets réels",
              cta: "Commencer le cours"
            },
            sections: [
              {
                type: "content",
                title: "Contenu du Cours",
                content: "12 modules • 45 vidéos • 8h de contenu • Certification incluse",
                items: [
                  "✓ Introduction à React et composants",
                  "✓ Hooks et gestion d'état",
                  "✓ Next.js et SSR/SSG",
                  "✓ TypeScript avancé",
                  "✓ Projet final complet"
                ]
              },
              {
                type: "features",
                title: "Ce que vous allez apprendre",
                content: "Compétences pratiques pour devenir développeur web expert",
                items: [
                  "🎯 Créer des applications React performantes",
                  "⚡ Optimiser avec Next.js 15",
                  "🔒 Sécuriser avec TypeScript",
                  "🚀 Déployer en production"
                ]
              }
            ],
            footer: {
              links: ["À propos", "Contact", "CGU", "Support"]
            }
          }
        }
      }
    ]
  },

  {
    id: "17",
    slug: "project-management-tool",
    title: "Project Management Tool Agile",
    description: "Outil de gestion de projet agile avec boards Kanban, sprints, time tracking et reporting avancé.",
    category: "Développement Web",
    year: "2026",
    thumbnail: "/projects/pm-tool.png",
    images: ["/projects/pm-full.png"],
    technologies: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "WebSocket", "Redis"],
    features: [
      "Boards Kanban/Scrum",
      "Time tracking automatique",
      "Reporting temps réel",
      "Intégrations Git/Slack"
    ],
    challenge: "Équipes tech utilisaient 5 outils différents avec perte d'info et visibilité projet fragmentée.",
    solution: "Plateforme unifiée avec boards flexibles, automation intelligente et intégrations natives.",
    results: [
      "Productivité équipe +45%",
      "Visibilité projet 100%",
      "Temps admin réduit 70%"
    ],
    renderType: "website",
    colors: {
      primary: "#3b82f6",
      secondary: "#8b5cf6",
      accent: "#10b981",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "w1",
        title: "Dashboard Projet",
        description: "Vue d'ensemble projet agile",
        type: "page",
        content: {
          websiteUI: {
            header: {
              logo: "TaskFlow",
              menu: ["Projets", "Équipe", "Rapports", "Intégrations"]
            },
            hero: {
              title: "Gérez vos projets avec agilité",
              subtitle: "Boards Kanban, sprints, time tracking et reporting dans un seul outil moderne",
              cta: "Essai gratuit 14 jours"
            },
            sections: [
              {
                type: "features",
                title: "Fonctionnalités Complètes",
                content: "Tout pour gérer vos projets efficacement",
                items: [
                  "📋 Boards Kanban personnalisables",
                  "⏱ Time tracking automatique",
                  "📊 Reporting temps réel",
                  "🔗 Intégrations GitHub/GitLab",
                  "💬 Collaboration temps réel",
                  "📈 Analytics avancés"
                ]
              },
              {
                type: "content",
                title: "Conçu pour les Équipes Agiles",
                content: "Interface intuitive, performance optimale, disponibilité 99.9%"
              }
            ],
            footer: {
              links: ["Pricing", "Docs", "API", "Support", "Status"]
            }
          }
        }
      }
    ]
  },

  {
    id: "18",
    slug: "crm-custom-platform",
    title: "CRM Custom Platform B2B",
    description: "CRM sur-mesure B2B avec pipeline ventes, automation marketing, analytics et intégrations natives.",
    category: "Développement Web",
    year: "2026",
    thumbnail: "/projects/crm-platform.png",
    images: ["/projects/crm-platform-full.png"],
    technologies: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "Redis", "Elasticsearch"],
    features: [
      "Pipeline ventes visuel",
      "Automation marketing",
      "Analytics 360°",
      "Intégrations natives"
    ],
    challenge: "PME B2B perdait deals avec CRM générique inadapté, processus vente complexe et pas d'automation.",
    solution: "CRM custom avec workflows métier spécifiques, automation intelligente et analytics actionnables.",
    results: [
      "Taux conversion +85%",
      "Cycle vente réduit 40%",
      "Chiffre affaires +2.5M€"
    ],
    renderType: "website",
    colors: {
      primary: "#6366f1",
      secondary: "#8b5cf6",
      accent: "#10b981",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "w1",
        title: "Landing Page CRM",
        description: "Présentation plateforme CRM",
        type: "page",
        content: {
          websiteUI: {
            header: {
              logo: "SalesPro CRM",
              menu: ["Fonctionnalités", "Tarifs", "Clients", "Démo"]
            },
            hero: {
              title: "Le CRM qui booste vos ventes B2B",
              subtitle: "Pipeline visuel, automation marketing et analytics pour maximiser votre croissance",
              cta: "Demander une démo"
            },
            sections: [
              {
                type: "features",
                title: "Tout pour Vendre Plus",
                content: "CRM complet adapté aux équipes commerciales B2B",
                items: [
                  "🎯 Pipeline ventes personnalisable",
                  "🤖 Automation marketing avancée",
                  "📊 Analytics et forecasting",
                  "📧 Email campaigns intégrés",
                  "📞 Téléphonie VoIP native",
                  "🔗 Intégrations 200+ apps"
                ]
              },
              {
                type: "content",
                title: "Résultats Mesurables",
                content: "Nos clients augmentent leur taux de conversion de 85% en moyenne"
              }
            ],
            footer: {
              links: ["À propos", "Contact", "Sécurité", "API", "Partenaires"]
            }
          }
        }
      }
    ]
  },

  {
    id: "19",
    slug: "booking-system",
    title: "Booking System Multi-Services",
    description: "Système de réservation en ligne multi-services avec calendrier temps réel, paiements et notifications.",
    category: "Développement Web",
    year: "2025",
    thumbnail: "/projects/booking.png",
    images: ["/projects/booking-full.png"],
    technologies: ["Next.js 15", "Prisma", "PostgreSQL", "Stripe", "Twilio", "Google Calendar"],
    features: [
      "Calendrier temps réel",
      "Paiements en ligne",
      "Notifications automatiques",
      "Gestion multi-services"
    ],
    challenge: "Salon beauté perdait 30% réservations avec système téléphonique et double bookings fréquents.",
    solution: "Plateforme réservation en ligne avec disponibilités temps réel, paiement sécurisé et rappels auto.",
    results: [
      "Réservations en ligne 85%",
      "No-shows réduits 75%",
      "Chiffre affaires +45%"
    ],
    renderType: "website",
    colors: {
      primary: "#ec4899",
      secondary: "#8b5cf6",
      accent: "#10b981",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "w1",
        title: "Page Réservation",
        description: "Interface de réservation en ligne",
        type: "page",
        content: {
          websiteUI: {
            header: {
              logo: "BookEasy",
              menu: ["Services", "Tarifs", "Équipe", "Contact", "Réserver"]
            },
            hero: {
              title: "Réservez votre rendez-vous en 2 clics",
              subtitle: "Choisissez votre service, votre créneau et payez en ligne. Simple et rapide.",
              cta: "Réserver maintenant"
            },
            sections: [
              {
                type: "features",
                title: "Nos Services",
                content: "Large gamme de prestations avec professionnels qualifiés",
                items: [
                  "💇 Coiffure et coupe",
                  "💅 Manucure et pédicure",
                  "💆 Soins du visage",
                  "💄 Maquillage professionnel",
                  "🧖 Massages relaxants",
                  "✨ Épilation"
                ]
              },
              {
                type: "content",
                title: "Réservation Facile",
                content: "Calendrier temps réel • Paiement sécurisé • Rappels SMS • Annulation gratuite 24h avant"
              }
            ],
            footer: {
              links: ["Mentions légales", "CGV", "Confidentialité", "Contact"]
            }
          }
        }
      }
    ]
  },

  {
    id: "20",
    slug: "marketplace-platform",
    title: "Marketplace Platform Multi-Vendeurs",
    description: "Plateforme marketplace complète avec gestion vendeurs, paiements split, reviews et analytics.",
    category: "Développement Web",
    year: "2026",
    thumbnail: "/projects/marketplace.png",
    images: ["/projects/marketplace-full.png"],
    technologies: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "Stripe Connect", "Algolia"],
    features: [
      "Gestion multi-vendeurs",
      "Paiements split automatiques",
      "Système reviews/ratings",
      "Search & filters avancés"
    ],
    challenge: "Entrepreneur voulait lancer marketplace mais développement custom estimé 18 mois et 500k€.",
    solution: "Plateforme marketplace clé-en-main avec toutes fonctionnalités essentielles et customisation facile.",
    results: [
      "Lancement en 3 mois",
      "200+ vendeurs actifs",
      "GMV 1.2M€ première année"
    ],
    renderType: "website",
    colors: {
      primary: "#f59e0b",
      secondary: "#8b5cf6",
      accent: "#10b981",
      background: "#ffffff",
      text: "#111827"
    },
    screens: [
      {
        id: "w1",
        title: "Homepage Marketplace",
        description: "Page d'accueil marketplace",
        type: "page",
        content: {
          websiteUI: {
            header: {
              logo: "MarketHub",
              menu: ["Catégories", "Vendeurs", "Deals", "Vendre", "Connexion"]
            },
            hero: {
              title: "Découvrez des milliers de produits uniques",
              subtitle: "Marketplace de créateurs et artisans avec livraison rapide et paiement sécurisé",
              cta: "Explorer les produits"
            },
            sections: [
              {
                type: "features",
                title: "Pourquoi MarketHub ?",
                content: "La marketplace qui met en avant les créateurs",
                items: [
                  "🎨 Produits uniques et artisanaux",
                  "⚡ Livraison rapide 48-72h",
                  "🔒 Paiement 100% sécurisé",
                  "⭐ Reviews vérifiés",
                  "💬 Support client réactif",
                  "🎁 Programme fidélité"
                ]
              },
              {
                type: "content",
                title: "Rejoignez 200+ Vendeurs",
                content: "Vendez vos créations facilement • Commission 8% • Paiements rapides • Outils marketing inclus"
              }
            ],
            footer: {
              links: ["Devenir vendeur", "Aide", "CGV", "Confidentialité", "Contact"]
            }
          }
        }
      }
    ]
  }
];
