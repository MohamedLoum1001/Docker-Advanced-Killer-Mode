# PARTIE 3 — Dockerfile Senior
## Objectifs
- Optimiser cache Docker
- Réduire taille image
- Exécuter en utilisateur non-root
- Installer uniquement les dépendances nécessaires

## Backend Dockerfile
- Étapes multi-stage : `builder` + `production`
- Copie uniquement `package*.json` avant `npm install` pour profiter du cache.
- Utilisation d’un utilisateur non-root (`appuser`).
- Suppression des fichiers inutiles pour réduire la taille.
- Node.js version slim pour performance.

## Frontend Dockerfile
- Multi-stage : builder Node + production Nginx
- Copie seulement `dist/` vers Nginx
- Cache des dépendances npm activé
- Hot reload pour le dev si nécessaire

# PARTIE 4 — Secrets et sécurité
## Objectifs
- Supprimer les credentials en clair
- Utiliser Docker secrets
- Utiliser variables `*_FILE`

## Correctifs appliqués
1. Création des secrets
```bash
docker secret create db_user secrets/db_user.txt
docker secret create db_password secrets/db_password.txt
docker secret create db_name secrets/db_name.txt

### 5️`PARTIE_5_HEALTHCHECK.md`
```markdown
# PARTIE 5 — Healthchecks et résilience
## Objectifs
- Garantir le démarrage robuste de la stack
- Orchestration basée sur `service_healthy`
## PostgreSQL Healthcheck
```yaml
healthcheck:
  test: ["CMD-SHELL", "pg_isready -U $POSTGRES_USER"]
  interval: 10s
  timeout: 5s
  retries: 5


