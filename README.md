# Portfolio Welman Gbaguidi

Portfolio personnel minimaliste noir et blanc avec section projets transformée en mini fenêtres d'application.

## 🚀 Démarrage Rapide

\`\`\`bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
\`\`\`

## ✨ Nouveauté : Section Projets Transformée

La section projets a été complètement repensée avec un design **mini fenêtres d'application** immersif et professionnel.

### 📚 Documentation Complète

**→ Commencez ici : [\`INDEX_DOCUMENTATION.md\`](./INDEX_DOCUMENTATION.md)**

Guides disponibles :
- 🚀 **DEMARRAGE_RAPIDE.md** - Démarrer en 5 minutes
- 📋 **RESUME_TRANSFORMATION.md** - Vue d'ensemble complète
- 🔄 **AVANT_APRES.md** - Comparaison visuelle
- 🎨 **GUIDE_VISUEL.md** - Schémas et anatomie
- 📘 **PROJETS_README.md** - Documentation technique
- 🖼️ **INTEGRATION_IMAGES.md** - Guide d'intégration des images
- 📝 **EXEMPLE_MIGRATION.md** - Exemple complet pas à pas

### 🎯 Caractéristiques

- ✅ Design mini fenêtres d'application
- ✅ Style noir et blanc minimaliste premium
- ✅ Barre de fenêtre avec points colorés (style macOS)
- ✅ Indicateur de statut animé
- ✅ Effets hover sophistiqués (élévation, glow)
- ✅ Page détail immersive
- ✅ Entièrement responsive
- ✅ Optimisé Next.js 15

### 📁 Structure

\`\`\`
src/
├── data/
│   └── projects.ts              # Données des projets
├── components/
│   ├── ProjectCard.tsx          # Carte projet (mini fenêtre)
│   └── ProjectCard.module.css
└── app/
    ├── page.tsx                 # Homepage avec section projets
    └── projets/
        ├── page.tsx             # Liste complète
        └── [slug]/
            └── page.tsx         # Page détail immersive
\`\`\`

## 🛠️ Technologies

- **Framework** : Next.js 15 (App Router)
- **Language** : TypeScript
- **Styling** : CSS Modules
- **Animations** : Framer Motion
- **Optimisation** : Next.js Image

## 📝 Ajouter un Projet

1. Ajouter vos données dans \`src/data/projects.ts\`
2. Placer vos images dans \`public/projects/\`
3. Le projet apparaît automatiquement !

Voir [\`DEMARRAGE_RAPIDE.md\`](./DEMARRAGE_RAPIDE.md) pour un guide détaillé.

## 🎨 Personnalisation

Consultez [\`GUIDE_VISUEL.md\`](./GUIDE_VISUEL.md) pour comprendre le design et [\`PROJETS_README.md\`](./PROJETS_README.md) pour la personnalisation technique.

## 🚀 Build & Déploiement

\`\`\`bash
# Build production
npm run build

# Démarrer en production
npm run start

# Linter
npm run lint
\`\`\`

## 📚 En Savoir Plus

- [Next.js Documentation](https://nextjs.org/docs)
- [Documentation Complète du Projet](./INDEX_DOCUMENTATION.md)

## 📄 License

Projet personnel - Welman Gbaguidi © 2026
