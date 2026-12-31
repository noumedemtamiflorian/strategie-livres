# Règles du dépôt `strategie-livres`

> **Source unique des règles pour Antigravity ET Claude Code.** `CLAUDE.md` importe ce fichier : toute modification ici s'applique aux deux agents.

## 1. Protocole obligatoire de début de séance (`git pull` d'abord)
À chaque début de nouvelle séance (avant de répondre à « on est à quel niveau », de résumer l'avancement ou de reprendre un atelier) :
1. Exécuter **d'abord** `git pull --ff-only origin main` à la racine du dépôt `strategie-livres` pour récupérer les dernières modifications synchronisées depuis les autres appareils.
2. Consulter ensuite l'état à jour dans :
   - `README.md` et `SUIVI_LECTURES.md`
   - `METHODE_7_ETAPES.md`
   - Pour le projet pilote actif : son `README.md`, `JOURNAL_PROJET.md` et le fichier livrable de l'étape en cours.
3. Présenter un point clair et exact sur où on en est avant d'engager la suite.

## 2. Sauvegarde et `git push` systématiques (via `.env`)
Après chaque avancée, validation d'atelier, mise à jour de règle ou modification d'un fichier :
1. Vérifier avec `git status` que seuls les fichiers attendus sont modifiés (ne **jamais** committer `.env`).
2. Faire `git add`, `git commit` avec un message clair, puis **`git push origin main`**.
3. Pour s'authentifier lors du `git push` (et du `git pull` si nécessaire), utiliser `GITHUB_USER` et `GITHUB_TOKEN` depuis le fichier `.env` local à la racine du dépôt — **sans jamais afficher le token, sans le mettre en clair dans une commande ni dans `.git/config`** :
   ```bash
   git -c credential.helper='!f() { [ "$1" = get ] || return 0; . ./.env; printf "username=%s\npassword=%s\n" "$GITHUB_USER" "$GITHUB_TOKEN"; }; f' push origin main
   ```

## 3. Respect strict de `METHODE_7_ETAPES.md`
Toujours appliquer les 8 règles de fonctionnement définies dans `METHODE_7_ETAPES.md`, notamment :
- Une seule étape active et un seul projet actif à la fois.
- **Mini-cours + cas pratique détaillé étape par étape** sur le projet actif avant chaque nouveau concept, notion ou sous-atelier, suivi d'une validation transparente avant enregistrement.
- **Exhaustivité absolue (zéro raccourci)** : découper en sous-étapes validées une par une plutôt que d'abréger.
- **Explications toujours simples, digestes et progressives (« comme autour d'un café »)** : français clair et naturel, une idée à la fois, exemples concrets, traduction immédiate de tout terme anglais ou acronyme, zéro tableau trop dense ni jargon intimidant.
