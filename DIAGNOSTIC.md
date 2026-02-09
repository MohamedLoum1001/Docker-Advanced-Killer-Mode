# PARTIE 1 — Diagnostic avancé

## Objectif
Identifier les problèmes dans la stack Docker existante.

## Problèmes identifiés

### 1. Mauvaise communication entre services
- Le frontend appelait le backend via `localhost:5000`.  
  Dans Docker, `localhost` fait référence au container lui-même, pas aux autres services.
- Le backend tentait de se connecter à PostgreSQL via `localhost`, provoquant des erreurs.

### 2. Configuration réseau incorrecte
- Pas de réseau Docker explicite, utilisation par défaut de `bridge`.
- Les services ne peuvent pas se résoudre entre eux par nom.

### 3. Ordre de démarrage fragile
- Le backend démarre sans vérifier si PostgreSQL est prêt.
- Dépendances implicites non gérées (`depends_on` ne garantit pas que la DB soit prête).

### 4. Dockerfiles avec mauvaises pratiques
- `COPY . .` casse le cache Docker.
- Installation des dépendances non optimisée.
- Exécution en root.

### 5. Sécurité et secrets
- Mots de passe exposés en clair dans `docker-compose.yml`.

### 6. Performance
- Builds lentes à cause de COPY global et réinstallation complète des dépendances.
