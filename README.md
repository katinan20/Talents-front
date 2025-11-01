# Galerie d'Images avec Authentification

Application web Next.js permettant de visualiser des images Unsplash avec authentification et système de likes.

## Fonctionnalités

- **Authentification** : Connexion avec validation et session persistante
- **Galerie** : Affichage d'images Unsplash avec pagination
- **Likes** : Système de likes persistant par utilisateur
- **Responsive** : S'adapte à tous les écrans

## Comptes de test

- `muser1` / `mpassword1` 
- `muser2` / `mpassword2` 
- `muser3` / `mpassword3` (bloqué)

## Technologies

- Next.js 14 + TypeScript
- Tailwind CSS
- Level.js (base de données client)
- Unsplash API

## Installation

```bash
# Cloner et installer
git clone <url>
cd gallery-app
npm install

# Configurer l'API Unsplash
cp .env.example .env.local
# Ajouter votre clé dans .env.local :
# NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=votre_cle

# Lancer
npm run dev
```

Accès : [http://localhost:3000](http://localhost:3000)

## Structure

```
src/
├── app/              # Pages et routes
├── components/       # Composants React
├── contexts/         # AuthContext
├── lib/              # Logique (auth, db, unsplash)
└── types/            # Types TypeScript
```

## Scripts

```bash
npm run dev      # Développement
npm run build    # Build production
npm start        # Production
```

## Obtenir une clé Unsplash

1. Créer un compte sur [Unsplash Developers](https://unsplash.com/developers)
2. Créer une application
3. Copier l'Access Key dans `.env.local`

---