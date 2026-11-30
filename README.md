# 🛡️ Portfolio Cybersécurité & SecOps — Rodrigue Balogou

> **Next.js 16 (App Router) + Tailwind CSS v4 + TypeScript + React Flow + Framer Motion**
> Conçu pour maximiser l'impact auprès des recruteurs en cybersécurité, SOC et administration d'infrastructures.

---

## ✨ Nouvelles Fonctionnalités & Améliorations Réalisées

1. **🎨 Direction Visuelle Cyber / SecOps Haut de Gamme**
   - Palette sombre moderne : **Violet `#8b5cf6` (principal)** et **Cyan `#22d3ee` (secondaire)**.
   - Constellation de particules interactive en arrière-plan (`@tsparticles/react`).
   - Mode Sombre / Mode Clair avec bascule fluide (`next-themes`).
   - Micro-interactions et animations au scroll optimisées (`Framer Motion`).

2. **🌐 Bilingue EN / FR Intégré**
   - Anglais par défaut pour viser l'international + toggle français instantané.
   - Persistance du choix de langue dans `localStorage`.

3. **🗺️ Topologie Interactive du Home Lab (NOUVEAU - React Flow)**
   - Schéma de réseau interactif complet de l'infrastructure avec `@xyflow/react`.
   - Zones périmétriques : Cœur (pfSense), Serveurs (AD, WSUS, WEF), Postes LAN, DMZ (Cibles VulnHub), Admin (SecOps & Kali Linux).
   - Inspecteur latéral : cliquez sur n'importe quel équipement pour afficher ses règles de pare-feu, flux de télémétrie et configurations de sécurité.
   - Filtre interactif par zone réseau.

4. **📁 3 Pages Projets Dédiées Ultra-Détaillées**
   - `/projects/active-directory` : Déploiement AD DS, GPO, AGDLP, ACL NTFS et audit SMB.
   - `/projects/pfsense-architecture` : Segmentation 5 interfaces, règles deny-all, DMZ et NAT.
   - `/projects/ad-segmented` : Intégration avancée avec WSUS, télémétrie WEF, AppLocker et Suricata IDS/IPS.
   - Chaque page inclut la topologie, les spécifications techniques, les méthodes de test offensif et une galerie modale de captures d'écran.

5. **👤 Section "À Propos" & Preuves Sociales Recentrées Recrutement**
   - Profil orienté compétences opérationnelles et valeur ajoutée pour une équipe SecOps / SOC.
   - Mise en avant des stages terrain en milieu critique (CHUD-B/A et CIFIE).
   - Accès direct au CV (modal de visualisation intégrée + téléchargement PDF).
   - Liens vers GitHub, la chaîne YouTube **CyberRodrigue** et LinkedIn.

6. **⚡ Performance & SEO 100% Optimisés**
   - Rendu statique précalculé au build (`next build` validé avec 0 erreur).
   - Balises OpenGraph, Twitter Cards, balises Schema.org JSON-LD complètes.

---

## 🚀 Démarrage Rapide

Dans le dossier `portfolio/` :

```bash
# 1. Lancer le serveur de développement
npm run dev

# 2. Ouvrir dans le navigateur
# http://localhost:3000

# 3. Compiler pour la production
npm run build

# 4. Lancer la version de production
npm run start
```

---

## 🌐 Déploiement sur Vercel (Recommandé)

1. Poussez le dossier sur un dépôt GitHub :
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "feat: complete modern portfolio rewrite"
   git remote add origin https://github.com/ton-profil/portfolio.git
   git push -u origin main
   ```
2. Connectez-vous sur [Vercel](https://vercel.com).
3. Importez votre dépôt GitHub.
4. Cliquez sur **Deploy** — Vercel détecte automatiquement Next.js et déploie le site en 30 secondes avec HTTPS gratuit.
