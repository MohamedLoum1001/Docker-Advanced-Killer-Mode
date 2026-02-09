### 6`PARTIE_6_OPTIMISATION.md`

```markdown
# PARTIE 6 — Optimisation développeur

## Objectifs
- Accélérer rebuilds
- Expérience développeur améliorée
- Hot reload si nécessaire

## Correctifs appliqués

1. Cache Docker
- Copie des fichiers `package*.json` avant `COPY . .`
- `npm install` cache activé
- Layers optimisés pour réduire rebuilds

2. Frontend
- Hot reload activé via Vite
- Nginx en production pour accès rapide
- Build séparé pour dev / prod

3. Backend
- Logs clairs pour debug
- Volumes pour code source => rebuild rapide

## Résultat
- Rebuilds beaucoup plus rapides
- Développement local agréable
- Stack fiable