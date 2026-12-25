# 📘 Méthode Réutilisable en 7 Étapes (Écosystème des 11 Livres)

> **But de ce manuel :** Disposer d'un **Système d'Exploitation d'Entrepreneur** unique, rigoureux et applicable à **n'importe quelle idée de business**, sans jamais mélanger les concepts des 11 livres ni brûler les étapes.

---

## 🧭 Règles de Fonctionnement du Système

1. **Une seule étape active à la fois :** on n'ouvre que les chapitres exacts liés à l'étape en cours.
2. **Un livrable concret par étape :** aucune étape n'est « validée » par simple lecture ; elle se conclut par un fichier rempli et vérifiable.
3. **Un seul projet actif à la fois (Étapes 1 → 6) :** toutes les autres idées attendent dans [BANQUE_IDEES.md](./BANQUE_IDEES.md).
4. **Clarification des livres complémentaires (anti-confusion) :**
   * **The Right It vs Lean Startup :** *The Right It* (Étape 3) prouve que le marché veut **acheter AVANT** de construire le produit ; *Lean Startup* (Étape 4) améliore le produit **APRÈS** validation de la demande via l'usage réel.
   * **Traffic Secrets vs 100M Leads :** *Traffic Secrets* donne la **stratégie d'audience** (*Dream 100*, trafic organique/payant vers une liste possédée) ; *100M Leads* donne l'**exécution opérationnelle et les chiffres** (*Lead Magnets*, *Core Four*, règle *More/Better/New*, ratio *LTGP:CAC*, puis *Lead Getters*).
   * **E-Myth (Parties I–II vs Partie III) :** Parties I–II + Ch. 12–13 posent la **posture initiale** (Étape 0) ; Partie III sert à **documenter les systèmes** une fois le modèle rentable (Étape 6).
   * **Alex Myatt vs Great Leads vs The Architecture of Persuasion vs DotCom Secrets :** *Alex Myatt* fournit la **matière première et la clarté** (recherche *IVOC*, 5 niveaux de conscience, règle *RIOA*) ; *Great Leads* donne les **6 types d'accroches** selon le niveau de conscience du lecteur ; *The Architecture of Persuasion* structure l'**argumentaire complet d'une page/lettre de vente** (5 éléments essentiels) ; *DotCom Secrets* orchestre l'**architecture du tunnel** (enchaînement des pages, séquences emails, *Value Ladder*).
5. **Cours + cas pratique détaillé étape par étape & validation transparente :** Avant d'engager une étape **et avant chaque nouveau concept, notion ou sous-atelier**, délivrer un mini-cours tiré des livres correspondants **et l'illustrer concrètement étape par étape en prenant notre projet actif comme cas pratique détaillé** (montrer le raisonnement exact qui fait passer de chaque principe théorique aux choix concrets, sans sauter directement à un tableau final) ; **le cours présente TOUTES les variantes du livre avec les exemples propres du livre, AVANT le cas pratique sur le projet** ; puis, avant toute validation d'un livrable ou d'un sous-atelier, résumer les décisions clés directement dans la discussion pour validation.
6. **Synchronisation Git systématique (`git pull` en début de séance + `git push` après chaque avancée) :**
   * **En début de chaque séance (obligatoire avant de répondre ou reprendre) :** exécuter d'abord un `git pull` dans le dépôt `strategie-livres` pour récupérer les dernières avancées depuis GitHub (autres appareils), puis consulter `README.md`, `SUIVI_LECTURES.md`, le `JOURNAL_PROJET.md` et le livrable actif afin de faire un point exact sur où on en est.
   * **Après chaque avancée, validation d'atelier ou mise à jour d'un fichier :** enregistrer localement (fichiers + `git commit`) **et pousser directement en ligne sur GitHub (`git push`)** via le `.env` local (`GITHUB_USER` / `GITHUB_TOKEN`, toujours ignoré par Git et jamais versionné ni affiché).
7. **Exhaustivité absolue & découpage étape par étape (zéro raccourci) :** Ne **jamais** sauter, abréger ni regrouper certains cas sous des formules raccourcies du type *« sur 3 exemples clés »* ou *« on applique le même principe à X et Y »*. **Tous** les cas, moments chronologiques (*Avant / Pendant / Après*), filtres et items identifiés doivent être traités **intégralement et en détail**. Dès qu'un atelier ou une démonstration s'annonce long, le **découper en sous-étapes distinctes** (validées une par une à chaque échange) plutôt que de raccourcir ou survoler le contenu.
8. **Style pédagogique toujours simple, digeste et progressif (« comme autour d'un café ») :** Être exhaustif ne veut jamais dire être lourd ou compliqué. Expliquer chaque notion en français clair et naturel, une idée simple à la fois, avec des exemples concrets de la vie courante ; traduire et démystifier immédiatement tout terme anglais ou acronyme du livre ; éviter les tableaux trop denses, le jargon inutile et les formules intimidantes.

---

## 🪜 Les 7 Étapes en Détail

### 🌐 Étape 0 — Posture & Cap du Fondateur *(Général — fait une fois, révisé tous les 6 mois)*
* **Objectif :** Définir la vie que l'entreprise doit servir, éviter le piège du *Technicien* (se créer un emploi déguisé) et poser des critères clairs pour filtrer tes idées.
* **Livres mobilisés :**
  * [E-Myth](./bibliotheque/E-myth%20%20Le%20mythe%20de%20lentrepreneur%20revisit%C3%A9%20(Michael%20E.%20Gerber).md) — Parties I & II (Ch. 1–9) + Ch. 12 (*But Principal*) & Ch. 13 (*Objectif Stratégique*).
  * [Built to Sell](./bibliotheque/Built%20to%20Sell%20Turn%20Your%20Business%20Into%20One%20You%20Can%20Sell%20(John%20Warrillow).md) — Principe directeur : viser dès le départ une idée standardisable et non dépendante de ton temps sur mesure.
* **Livrable :** [CHARTE_FONDATEUR.md](./CHARTE_FONDATEUR.md) complétée + premières idées notées dans [BANQUE_IDEES.md](./BANQUE_IDEES.md).
* **Critère de passage :** Charte signée, contraintes claires, et **1 seul projet pilote** choisi.

---

### 🔎 Étape 1 — Marché, Client & Psychologie *(Par projet)*
* **Objectif :** Valider sur le terrain documentaire que le marché est solvable et en demande urgente, puis capturer ses mots exacts, ses objections et les lieux où il se rassemble.
* **Livres mobilisés :**
  * [100M Offers](./bibliotheque/100M%20Offers%20How%20To%20Make%20Offers%20So%20Good%20People%20Feel%20Stupid%20Saying%20No%20(Alex%20Hormozi)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Section II : les 4 critères d'un bon marché (*Massive Pain, Purchasing Power, Easy to Target, Growing*).
  * [Alex Myatt](./bibliotheque/Les%20Fondamentaux%20de%20l'%C3%89criture%20Persuasive%20par%20Alex%20Myatt.md) — Volet Recherche (*IVOC Data*, Client idéal, Concurrence, *5 niveaux de conscience* d'Eugene Schwartz, règle *RIOA*).
  * [Traffic Secrets](./bibliotheque/Traffic_Secrets.md) — Secrets #1 & #2 (*Dream Customer* & *Dream 100*).
* **Template à copier :** [`templates/01_DOSSIER_MARCHE.md`](./templates/01_DOSSIER_MARCHE.md)
* **Critère de passage :** 1 lecteur précis, 1 douleur urgente vérifiée par de vraies citations (*IVOC*), 1 carte *Dream 100* (au moins 10–20 lieux précis où se trouve ce public).

---

### 💎 Étape 2 — Conception de l'Offre sur papier *(Par projet)*
* **Objectif :** Construire une offre irrésistible **sur papier** (avant de la fabriquer) pour ne jamais tester une offre faible qui provoquerait un faux négatif.
* **Livres mobilisés :**
  * [100M Offers](./bibliotheque/100M%20Offers%20How%20To%20Make%20Offers%20So%20Good%20People%20Feel%20Stupid%20Saying%20No%20(Alex%20Hormozi)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Sections III & IV : Équation de la Valeur, Problèmes → Solutions, *Trim & Stack*, Bonus, Garanties, Naming (*MAGIC*), Prix.
  * [DotCom Secrets](./bibliotheque/DotCom_Secrets.md) — Secret #2 (*Value Ladder* : situer l'offre d'entrée vs l'offre *Core*).
  * [100M Leads](./bibliotheque/100M%20Leads%20How%20to%20Get%20Strangers%20To%20Want%20To%20Buy%20Your%20Stuff%20(Alex%20Hormozi)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Section II : concevoir un *Lead Magnet* qui résout un micro-problème et crée l'envie de l'offre payante.
* **Template à copier :** [`templates/02_OFFRE_GRAND_SLAM.md`](./templates/02_OFFRE_GRAND_SLAM.md)
* **Critère de passage :** Fiche Offre complète (promesse, mécanisme unique, livrables, garantie, prix, place dans la *Value Ladder*, idée de *Lead Magnet*).

---

### 🧪 Étape 3 — Validation scientifique avant construction *(Par projet)*
* **Objectif :** Quitter *Thoughtland* (opinions) et récolter tes propres données (*YODA*) avec du vrai *Skin in the Game* **avant** de produire le produit complet.
* **Livres mobilisés :**
  * [The Right It](./bibliotheque/The%20Right%20It%20(Alberto%20Savoia).md) — Parties I, II & III (*Hypothèse XYZ*, *Hypozooming*, les *8 Prétotypes*, *Skin-in-the-Game Caliper*, *TRI Meter* sur 3 à 5 expériences).
  * [Alex Myatt](./bibliotheque/Les%20Fondamentaux%20de%20l'%C3%89criture%20Persuasive%20par%20Alex%20Myatt.md) — Règle *RIOA* et clarté des pages/messages de test.
  * [Great Leads](./bibliotheque/Great%20Leads%20The%20Six%20Easiest%20Ways%20to%20Start%20Any%20Sales%20Message%20(Michael%20Masterson,%20John%20Forde)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Appui léger uniquement : choisir le bon angle d'accroche (*Direct vs Indirect*) pour les messages/pages de test sans alourdir les prétotypes.
* **Template à copier :** [`templates/03_JOURNAL_VALIDATION.md`](./templates/03_JOURNAL_VALIDATION.md)
* **Critère de passage :** 3 à 5 expériences menées et notées sur le *TRI Meter* avec un verdict clair (**Go**, **Ajuster l'offre/angle**, ou **Stop / Changer de projet**).

---

### 🏗️ Étape 4 — MVP, Livraison & Preuve du résultat *(Par projet)*
* **Objectif :** Construire uniquement le minimum nécessaire pour tenir la promesse, livrer aux premiers clients, mesurer l'usage réel et prouver que le produit transforme vraiment le client.
* **Livres mobilisés :**
  * [Lean Startup](./bibliotheque/Lean%20Startup%20Adoptez%20linnovation%20continue%20(Eric%20Ries).md) — *MVP*, boucle *Construire → Mesurer → Apprendre*, comptabilité de l'innovation, décider de *pivoter ou persévérer*.
  * [DotCom Secrets](./bibliotheque/DotCom_Secrets.md) — Sections 1 & 4 : **1 seul tunnel simple** pour vendre et livrer proprement.
  * [100M Leads](./bibliotheque/100M%20Leads%20How%20to%20Get%20Strangers%20To%20Want%20To%20Buy%20Your%20Stuff%20(Alex%20Hormozi)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Section III (#1 *Warm Outreach* ou canal le plus direct) pour décrocher et accompagner les 10–30 premiers clients.
  * [Great Leads](./bibliotheque/Great%20Leads%20The%20Six%20Easiest%20Ways%20to%20Start%20Any%20Sales%20Message%20(Michael%20Masterson,%20John%20Forde)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — *Rule of One* et choix parmi les 6 types de *leads* pour ouvrir la première page de vente du MVP.
  * [The Architecture of Persuasion](./bibliotheque/The%20Architecture%20of%20Persuasion%20How%20to%20Write%20Well-Constructed%20Sales%20Letters%20(Michael%20Masterson)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Ch. 1–6 : structurer la première page/lettre de vente complète autour des 5 éléments essentiels (*Teaser, Headline & Lead, Sales Argument, Close*).
* **Template à copier :** [`templates/04_MVP_ET_TUNNEL.md`](./templates/04_MVP_ET_TUNNEL.md)
* **Critère de passage :** Produit V1 livré, retours terrain intégrés, premiers clients ayant obtenu le résultat promis + premiers témoignages vérifiables.

---

### 🚀 Étape 5 — Machine d'Acquisition & Relation long terme *(Par projet)*
* **Objectif :** Transformer un produit validé en un flux prévisible et rentable de leads engagés, bâtir une audience que tu possèdes (email) et développer l'échelle de valeur.
* **Livres mobilisés :**
  * [100M Leads](./bibliotheque/100M%20Leads%20How%20to%20Get%20Strangers%20To%20Want%20To%20Buy%20Your%20Stuff%20(Alex%20Hormozi)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Sections II & III (*Lead Magnets*, maîtriser 1 puis 2 canaux du *Core Four*, règle *More / Better / New*, suivi **LTGP:CAC**).
  * [Traffic Secrets](./bibliotheque/Traffic_Secrets.md) — Sections 1–3 (*Dream 100* organique puis payant, conversion vers le trafic possédé).
  * [DotCom Secrets](./bibliotheque/DotCom_Secrets.md) — Sections 2–4 (*Attractive Character*, *Soap Opera Sequence*, *Daily Seinfeld*, nouvelles marches *Middle/Backend* de la *Value Ladder*).
  * [Alex Myatt](./bibliotheque/Les%20Fondamentaux%20de%20l'%C3%89criture%20Persuasive%20par%20Alex%20Myatt.md) — Optimisation du copywriting sur pages, pubs et emails.
  * [Great Leads](./bibliotheque/Great%20Leads%20The%20Six%20Easiest%20Ways%20to%20Start%20Any%20Sales%20Message%20(Michael%20Masterson,%20John%20Forde)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) & [The Architecture of Persuasion](./bibliotheque/The%20Architecture%20of%20Persuasion%20How%20to%20Write%20Well-Constructed%20Sales%20Letters%20(Michael%20Masterson)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Décliner et tester de nouveaux angles d'accroches (pubs, emails, pages d'entrée) et optimiser la conversion des pages de vente.
* **Template à copier :** [`templates/05_MACHINE_ACQUISITION.md`](./templates/05_MACHINE_ACQUISITION.md)
* **Critère de passage :** Au moins 1 canal d'acquisition rentable et mesuré (**LTGP ≥ 3 × CAC**), liste email active avec séquences en place.

---

### ⚙️ Étape 6 — Standardisation, Documentation & Délégation *(Par projet)*
* **Objectif :** Faire passer l'entreprise du stade dépendant de toi au stade d'actif autonome, reproductible et vendable.
* **Livres mobilisés :**
  * [Built to Sell](./bibliotheque/Built%20to%20Sell%20Turn%20Your%20Business%20Into%20One%20You%20Can%20Sell%20(John%20Warrillow).md) — Couper le sur-mesure, standardiser une offre phare, trésorerie positive, équipe/processus autonomes.
  * [E-Myth](./bibliotheque/E-myth%20%20Le%20mythe%20de%20lentrepreneur%20revisit%C3%A9%20(Michael%20E.%20Gerber).md) — Partie III (Ch. 10–19) : organigramme, manuel d'utilisation, *Innovation / Quantification / Orchestration*.
  * [100M Leads](./bibliotheque/100M%20Leads%20How%20to%20Get%20Strangers%20To%20Want%20To%20Buy%20Your%20Stuff%20(Alex%20Hormozi)%20(z-library.sk,%201lib.sk,%20z-lib.sk).md) — Section IV : les *Lead Getters* (parrainage clients, affiliés/partenaires, employés, agences).
* **Template à copier :** [`templates/06_SYSTEMES_ET_DELEGATION.md`](./templates/06_SYSTEMES_ET_DELEGATION.md)
* **Critère de passage :** Manuel d'opérations rédigé, livraison et acquisition reproductibles sans ta présence constante.

---

## 🆕 Procédure : Comment démarrer un nouveau projet
1. Vérifier que le projet en cours est terminé ou officiellement mis en pause.
2. Noter et scorer la nouvelle idée dans [BANQUE_IDEES.md](./BANQUE_IDEES.md) face à [CHARTE_FONDATEUR.md](./CHARTE_FONDATEUR.md).
3. Créer un dossier `projets/XX-nom-du-projet/`.
4. Y copier les 6 fichiers de [`templates/`](./templates/) ainsi qu'un `README.md` et un `JOURNAL_PROJET.md` locaux.
5. Référencer le projet dans le [README.md](./README.md) racine et démarrer l'**Étape 1**.
