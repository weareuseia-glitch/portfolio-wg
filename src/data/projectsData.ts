import type { Project } from "./projects";

// Partie 1: Projets d'Automatisation (1-7)
export const automationProjects: Project[] = [
  {
    id: "01",
    slug: "plateforme-crm-automation",
    title: "Plateforme CRM Automation Complète",
    description: "Système d'automatisation CRM avec synchronisation multi-canaux, scoring automatique et workflows intelligents.",
    category: "Automatisation",
    year: "2026",
    thumbnail: "/projects/crm-automation.png",
    images: ["/projects/crm-full.png"],
    technologies: ["n8n", "HubSpot", "Salesforce", "PostgreSQL", "Redis"],
    features: [
      "Synchronisation bidirectionnelle CRM",
      "Lead scoring automatique avec IA",
      "Enrichissement de données en temps réel",
      "Notifications multi-canaux (Email, Slack, SMS)"
    ],
    challenge: "L'équipe commerciale perdait 60h/semaine à synchroniser manuellement les données entre 3 CRM différents.",
    solution: "Architecture n8n avec agents spécialisés pour chaque CRM, système de déduplication intelligent et scoring ML.",
    results: [
      "98% de réduction du temps de synchronisation",
      "Lead scoring précis à 92%",
      "ROI de 450% en 3 mois"
    ],
    renderType: "workflow",
    colors: {
      primary: "#ea4b71",
      secondary: "#7c3aed",
      accent: "#10b981",
      background: "#1a1a1a",
      text: "#ffffff"
    },
    screens: [
      {
        id: "workflow-1",
        title: "Workflow Principal - Synchronisation CRM",
        description: "Synchronisation bidirectionnelle entre HubSpot, Salesforce et base interne",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "webhook", label: "Webhook Trigger", icon: "⚡", position: { x: 50, y: 200 }, color: "#ea4b71" },
              { id: "2", type: "hubspot", label: "HubSpot API", icon: "🔗", position: { x: 250, y: 150 }, color: "#ff7a59" },
              { id: "3", type: "salesforce", label: "Salesforce API", icon: "☁️", position: { x: 250, y: 250 }, color: "#00a1e0" },
              { id: "4", type: "function", label: "Data Transform", icon: "⚙️", position: { x: 450, y: 200 }, color: "#7c3aed" },
              { id: "5", type: "ai", label: "Lead Scoring AI", icon: "🤖", position: { x: 650, y: 150 }, color: "#10b981" },
              { id: "6", type: "postgres", label: "PostgreSQL", icon: "🗄️", position: { x: 650, y: 250 }, color: "#336791" },
              { id: "7", type: "redis", label: "Redis Cache", icon: "⚡", position: { x: 850, y: 200 }, color: "#dc382d" },
              { id: "8", type: "slack", label: "Slack Notify", icon: "💬", position: { x: 1050, y: 150 }, color: "#4a154b" },
              { id: "9", type: "email", label: "Email Alert", icon: "📧", position: { x: 1050, y: 250 }, color: "#3b82f6" }
            ],
            connections: [
              { from: "1", to: "2", label: "New Lead" },
              { from: "1", to: "3", label: "New Lead" },
              { from: "2", to: "4" },
              { from: "3", to: "4" },
              { from: "4", to: "5", label: "Score" },
              { from: "4", to: "6", label: "Save" },
              { from: "5", to: "7" },
              { from: "6", to: "7" },
              { from: "7", to: "8", label: "High Score" },
              { from: "7", to: "9", label: "Alert" }
            ]
          }
        }
      },
      {
        id: "workflow-2",
        title: "Workflow Enrichissement de Données",
        description: "Enrichissement automatique des contacts avec données externes",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "schedule", label: "Cron Daily", icon: "⏰", position: { x: 50, y: 200 }, color: "#ea4b71" },
              { id: "2", type: "postgres", label: "Get Contacts", icon: "🗄️", position: { x: 250, y: 200 }, color: "#336791" },
              { id: "3", type: "clearbit", label: "Clearbit API", icon: "🔍", position: { x: 450, y: 150 }, color: "#3b82f6" },
              { id: "4", type: "linkedin", label: "LinkedIn API", icon: "💼", position: { x: 450, y: 250 }, color: "#0077b5" },
              { id: "5", type: "merge", label: "Merge Data", icon: "🔀", position: { x: 650, y: 200 }, color: "#7c3aed" },
              { id: "6", type: "update", label: "Update CRM", icon: "✓", position: { x: 850, y: 200 }, color: "#10b981" }
            ],
            connections: [
              { from: "1", to: "2" },
              { from: "2", to: "3", label: "Enrich" },
              { from: "2", to: "4", label: "Enrich" },
              { from: "3", to: "5" },
              { from: "4", to: "5" },
              { from: "5", to: "6" }
            ]
          }
        }
      }
    ]
  },
  {
    id: "02",
    slug: "ecommerce-order-automation",
    title: "E-commerce Order Automation System",
    description: "Automatisation complète du cycle de commande : de la validation au shipping avec tracking en temps réel.",
    category: "Automatisation",
    year: "2026",
    thumbnail: "/projects/ecommerce-auto.png",
    images: ["/projects/ecommerce-full.png"],
    technologies: ["n8n", "Shopify", "Stripe", "ShipStation", "Twilio"],
    features: [
      "Validation automatique des commandes",
      "Génération de factures PDF",
      "Intégration shipping multi-transporteurs",
      "Notifications SMS clients"
    ],
    challenge: "Traitement manuel de 500+ commandes/jour avec 15% d'erreurs et délais de 48h.",
    solution: "Pipeline n8n automatisé avec validation intelligente, génération PDF et routing optimal des transporteurs.",
    results: [
      "Traitement en temps réel (<5min)",
      "0.2% taux d'erreur",
      "Satisfaction client +35%"
    ],
    renderType: "workflow",
    colors: {
      primary: "#5469d4",
      secondary: "#7c3aed",
      accent: "#10b981",
      background: "#1a1a1a",
      text: "#ffffff"
    },
    screens: [
      {
        id: "workflow-1",
        title: "Workflow Traitement Commande",
        description: "Pipeline complet de la commande au shipping",
        type: "flow",
        content: {
          workflowUI: {
            nodes: [
              { id: "1", type: "shopify", label: "Shopify Webhook", icon: "🛍️", position: { x: 50, y: 200 }, color: "#96bf48" },
              { id: "2", type: "validate", label: "Validate Order", icon: "✓", position: { x: 250, y: 200 }, color: "#5469d4" },
              { id: "3", type: "stripe", label: "Stripe Payment", icon: "💳", position: { x: 450, y: 150 }, color: "#635bff" },
              { id: "4", type: "inventory", label: "Check Stock", icon: "📦", position: { x: 450, y: 250 }, color: "#f59e0b" },
              { id: "5", type: "pdf", label: "Generate Invoice", icon: "📄", position: { x: 650, y: 150 }, color: "#10b981" },
              { id: "6", type: "shipstation", label: "ShipStation", icon: "🚚", position: { x: 650, y: 250 }, color: "#3b82f6" },
              { id: "7", type: "sms", label: "SMS Customer", icon: "📱", position: { x: 850, y: 200 }, color: "#ea4b71" },
              { id: "8", type: "email", label: "Email Tracking", icon: "📧", position: { x: 1050, y: 200 }, color: "#3b82f6" }
            ],
            connections: [
              { from: "1", to: "2" },
              { from: "2", to: "3", label: "Valid" },
              { from: "2", to: "4", label: "Valid" },
              { from: "3", to: "5", label: "Paid" },
              { from: "4", to: "6", label: "In Stock" },
              { from: "5", to: "7" },
              { from: "6", to: "7" },
              { from: "7", to: "8" }
            ]
          }
        }
      }
    ]
  }
];
