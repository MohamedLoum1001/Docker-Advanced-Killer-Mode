# PARTIE 2 — Debugging Docker Compose

## Objectif
Corriger la stack pour obtenir une communication fiable et stable.

## Correctifs appliqués

1. Réseau Docker
- Création d’un réseau nommé `project-killer-network`.
- Les services communiquent via le nom du service.

2. Variables d’environnement
- PostgreSQL : `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` via secrets.
- Backend : lecture de la DB via variables `*_FILE`.

3. Dépendances entre services
- `depends_on` avec `condition: service_healthy` pour le backend.

4. Reverse proxy Nginx
- Nginx configuré pour servir le frontend.
- Redirection des appels API vers `backend:5000`.

5. Ports exposés
- Frontend uniquement via Nginx (8080).
- Backend et DB non exposés publiquement.