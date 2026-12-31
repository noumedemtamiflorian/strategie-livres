# Règles du dépôt `strategie-livres` (Claude Code)

Les règles de ce dépôt sont **communes à Claude et à Antigravity** et vivent dans un seul fichier source : `GEMINI.md`. Ne pas les dupliquer ici, pour éviter toute divergence.

@GEMINI.md

## Spécificités Claude Code
- Le protocole de début de séance (`git pull --ff-only origin main`, puis lecture de `README.md`, `SUIVI_LECTURES.md`, `METHODE_7_ETAPES.md`, et du `README.md`, `JOURNAL_PROJET.md` et livrable de l'étape du projet actif) s'applique **avant** toute réponse sur l'avancement.
- Le fichier `.env` (jeton GitHub) ne doit jamais être lu à l'écran, affiché ni committé.
- Claude et Antigravity travaillent sur le même dépôt, à tour de rôle. Toute règle modifiée dans `GEMINI.md` s'applique donc aux deux. Après chaque avancée, le `JOURNAL_PROJET.md` et les `README.md` concernés sont mis à jour, puis commit et push, pour que l'autre agent reparte de l'état exact.
