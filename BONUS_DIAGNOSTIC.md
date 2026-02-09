# BONUS — Diagnostic expert

## Analyse avancée

1. **Localhost piège dans Docker**
- `localhost` fait référence au container lui-même, pas aux autres services.
- Toujours utiliser le nom du service dans le réseau Docker.

2. **`depends_on` et disponibilité**
- `depends_on` ne garantit que le démarrage du container, pas sa readiness.
- Healthchecks nécessaires pour orchestrer le démarrage.

3. **`COPY . .` casse le cache**
- Toute modification d’un fichier déclenche la réinstallation des dépendances.
- Copier seulement ce qui est nécessaire avant `npm install`.

4. **Exposition de ports**
- Exposer tous les ports est dangereux pour la sécurité.
- Exposer uniquement les ports nécessaires pour l’accès public (ici Nginx).

5. **Image Node officielle non optimisée**
- Taille d’image plus grande
- Contient outils inutiles
- Multi-stage build recommandé pour production

## Conclusion
- Explications claires des pièges Docker
- Meilleures pratiques appliquées
- Stack stable, sécurisée et performante
