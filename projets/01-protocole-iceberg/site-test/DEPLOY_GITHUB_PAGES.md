# 🚀 Guide de mise en ligne — GitHub Pages (`0 FCFA`, ~5 minutes)

> **Cible verrouillée :** 100 % Afrique francophone · **100 % FCFA** (`6 000 FCFA`) · **100 % WhatsApp** *(sans Europe, sans Diaspora, sans Email)*.

---

## 1. Pourquoi un petit dépôt public séparé `protocole-iceberg` ?

Le dépôt `strategie-livres` contient tes notes internes, ton journal et ta stratégie.  
Pour offrir une adresse propre et professionnelle à tes prospects (**`https://noumedemtamiflorian.github.io/protocole-iceberg/`**), publie uniquement le contenu du dossier `site-test/` dans un petit dépôt public dédié nommé **`protocole-iceberg`** *(sans jamais exposer `strategie-livres` dans le lien)*.

---

## 2. Les 2 réglages rapides avant publication

Ouvre [`config.js`](./config.js) :
1. Remplace `"2376XXXXXXXX"` par ton **vrai numéro WhatsApp** au format international, sans `+` ni espace *(ex. `"237699000000"`)* .
2. *(Optionnel, recommandé pour mesurer tes visiteurs YODA)* : crée un compte gratuit sans cookies sur GoatCounter (`goatcounter.com`) et colle ton code dans `goatcounterCode` (ex. `"iceberg"`).  
   → Tu verras automatiquement le nombre exact de visiteurs de **Page A**, de **Page B**, de clics sur le bouton WhatsApp et de clics sur **« Commander — 6 000 FCFA »**.

---

## 3. Publier en 4 clics sur GitHub Pages

1. Crée un dépôt public nommé **`protocole-iceberg`** sur ton compte GitHub.
2. Envoie uniquement les fichiers utiles dedans :
   * `index.html` *(Page A — Cadeau gratuit)*
   * `pack.html` *(Page B — Pack 6 000 FCFA + écran Fausse Porte)*
   * `styles.css`
   * `app.js`
   * `config.js` *(avec ton vrai numéro WhatsApp)*
3. Sur GitHub → **Settings** → **Pages** → **Build and deployment** :
   * **Source :** `Deploy from a branch`
   * **Branch :** `main` / `/ (root)` → **Save**
4. Attends ~1 à 2 minutes : ton site est en ligne à **`https://noumedemtamiflorian.github.io/protocole-iceberg/`** !

---

## 4. Tes 4 liens prêts à copier (suivi automatique `?src=`)

Grâce à `app.js`, chaque lien ajoute discrètement une balise `[Ref: ...]` à la fin du message WhatsApp reçu, pour remplir ton journal *TRI Meter* sans jamais te tromper d'expérience :

* **Exp. n°1 — Groupes Facebook (passerelle Messenger) :**  
  `https://noumedemtamiflorian.github.io/protocole-iceberg/?src=fb`
* **Exp. n°2 — Vidéos courtes TikTok / Reels / Shorts (lien en bio) :**  
  `https://noumedemtamiflorian.github.io/protocole-iceberg/?src=video`
* **Exp. n°3 — Micro-pub Facebook / Instagram (bouton « En savoir plus ») :**  
  `https://noumedemtamiflorian.github.io/protocole-iceberg/?src=pub`
* **Message WhatsApp après envoi du Scanner (lien direct Page B) :**  
  `https://noumedemtamiflorian.github.io/protocole-iceberg/pack.html?src=wa`

*(Le PDF `Le_Scanner_de_l_Iceberg.pdf` pointe déjà directement vers `https://noumedemtamiflorian.github.io/protocole-iceberg/pack.html?src=pdf`.)*

---

## 5. Régénérer le PDF 2 pages si tu changes d'URL plus tard

Si tu modifies l'URL dans [`scanner-pdf.html`](./scanner-pdf.html), régénère le PDF en une seule commande :

```bash
google-chrome --headless --disable-gpu --no-sandbox \
  --print-to-pdf=Le_Scanner_de_l_Iceberg.pdf \
  --no-pdf-header-footer \
  "file://$(pwd)/scanner-pdf.html"
```
