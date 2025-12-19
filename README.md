# API Gestion des Posts - NestJS + MongoDB

Application NestJS complète pour gérer les posts avec MongoDB.

## 🚀 Fonctionnalités implémentées

✅ **CRUD complet** (Create, Read, Update, Delete) pour les posts  
✅ **Pipe de validation personnalisé** - Validation du titre (min 5 caractères) et description (min 10 caractères)  
✅ **Hook (Pre-save)** - Change automatiquement le status à true avant l'insertion  
✅ **Validation avancée** - class-validator pour les DTOs  
✅ **MongoRepository avec Aggregation** - Compte les posts par status  

## 📋 Prérequis

- Node.js (v18 ou supérieur)
- MongoDB (local ou distant)
- npm

## 🔧 Installation

1. Installer les dépendances:
```bash
npm install
```

2. Démarrer MongoDB (si local):
```bash
mongod
```

3. Lancer l'application:
```bash
# Mode développement avec hot-reload
npm run start:dev

# Mode production
npm run start:prod
```

L'API sera disponible sur: `http://localhost:3000`

## 📚 Structure du projet

```
src/
├── post/
│   ├── dto/
│   │   ├── create-post.dto.ts       # DTO pour créer un post
│   │   └── update-post.dto.ts       # DTO pour mettre à jour
│   ├── pipes/
│   │   └── post-validation.pipe.ts  # Pipe de validation personnalisé
│   ├── post.schema.ts               # Schéma MongoDB avec hook
│   ├── post.service.ts              # Logique métier + aggregation
│   ├── post.controller.ts           # Routes API
│   └── post.module.ts               # Module post
├── app.module.ts                     # Module principal avec MongoDB
└── main.ts                           # Point d'entrée
```

## 📊 Modèle Post

- **id**: ObjectId (généré automatiquement par MongoDB)
- **title**: string (minimum 5 caractères)
- **description**: string (minimum 10 caractères)
- **created_at**: Date (initialisée automatiquement à la date actuelle)
- **status**: boolean (changé automatiquement à `true` lors de l'insertion via hook)

## 🌐 Endpoints API

### 1. Créer un post
```http
POST /posts
Content-Type: application/json

{
  "title": "Mon premier post",
  "description": "Ceci est une description complète"
}
```

### 2. Récupérer tous les posts
```http
GET /posts
```

### 3. Récupérer les posts par status
```http
GET /posts?status=true
GET /posts?status=false
```

### 4. Récupérer un post par ID
```http
GET /posts/:id
```

### 5. Mettre à jour un post
```http
PATCH /posts/:id
Content-Type: application/json

{
  "title": "Titre modifié",
  "status": false
}
```

### 6. Supprimer un post
```http
DELETE /posts/:id
```

### 7. Compter les posts par status
```http
GET /posts/count-by-status
```

## 🔑 Concepts NestJS implémentés

### 1. Pipe de validation personnalisé
Le `PostValidationPipe` valide :
- Le titre (minimum 5 caractères, trim automatique)
- La description (minimum 10 caractères, trim automatique)

### 2. DTOs avec class-validator
- `CreatePostDto` : Validation stricte pour la création
- `UpdatePostDto` : Champs optionnels pour la mise à jour

### 3. Hook MongoDB (Pre-save)
Un hook `pre('save')` change automatiquement le status à `true` lors de l'insertion d'un nouveau post.

### 4. Aggregation MongoDB
La méthode `countByStatus()` utilise le framework d'aggregation MongoDB pour compter les posts par status.

## 🧪 Tests

```bash
# Tests unitaires
npm run test

# Tests e2e
npm run test:e2e

# Couverture de code
npm run test:cov
```

## 📝 License

UNLICENSED
