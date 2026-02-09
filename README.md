# Docker Advanced — Killer Mode (M2 Développement Web)

TP d’évaluation avancée en **Docker & architecture applicative**.  
Le projet consiste à analyser, corriger et optimiser une stack Docker volontairement instable afin d’aboutir à une architecture **robuste, sécurisée et professionnelle**.

---

## Objectifs du TP

- Diagnostiquer des problèmes Docker complexes
- Corriger une architecture défaillante sans la refondre
- Mettre en place une stack stable et résiliente
- Appliquer les bonnes pratiques Docker (sécurité, performance, fiabilité)
- Justifier techniquement chaque décision

---

## Architecture cible

Browser -> Nginx -> Frontend -> Backend API -> PostgreSQL


Accès unique : **http://localhost:8080**

---

## Stack technique

- **Frontend** : React + Vite
- **Backend** : Node.js (API REST)
- **Database** : PostgreSQL
- **Reverse Proxy** : Nginx
- **Orchestration** : Docker Compose

---

## Fonctionnalités clés

- Reverse proxy fonctionnel via Nginx
- Appels API via `/api` (sans `localhost`)
- Base PostgreSQL persistante
- Healthchecks PostgreSQL & Backend
- Démarrage robuste basé sur `service_healthy`
- Secrets sécurisés via Docker secrets
- Dockerfiles optimisés (cache, taille, utilisateur non-root)
- Stack prête pour un environnement professionnel

---


---

## Lancer le projet

```bash
docker compose up --build
