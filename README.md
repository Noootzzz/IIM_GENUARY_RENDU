# Genuary 2026 — Nathan Boisleux

31 dessins génératifs, un par jour, dans un seul et même style : **art pen-plotter**
— lignes uniquement, pas de remplissage, cinq encres deux-tons, sortie qu'une vraie
machine pourrait tracer.

**Site en ligne :** https://noootzzz.github.io/IIM_GENUARY_RENDU/

---

## Le projet

[Genuary](https://genuary.art) est un défi d'art génératif quotidien chaque janvier :
une consigne par jour. J'ai répondu aux 31 jours sous une contrainte unique tenue tout
le mois — chaque pièce doit être traçable au pen-plotter.

Chaque croquis compose une chaîne de commandes plotter avec `LPRINT()` —
`"M x,y"` (move) et `"D x,y"` (draw) — exactement le dialecte d'un Canon X-07 pilotant
un traceur X-710. `TRACE()` rejoue ensuite cette chaîne en p5.js
(`beginShape() / vertex() / endShape()`).

La bibliothèque vient du re-codage p5.js par [v3ga](https://github.com/v3ga) du livre de
**Jean-Paul Delahaye**, *« Dessins géométriques et artistiques avec votre
micro-ordinateur »* (Eyrolles, 1985).

### Les palettes (fond → trait)

| Nom | Fond | Trait |
| --- | --- | --- |
| NEW_YELLOW | `#F7EB23` jaune acide | `#013ABB` bleu cobalt |
| NEW_BLUE | `#013ABB` bleu cobalt | `#F7EB23` jaune acide |
| RED | `#E4BAA8` sable | `#8F080E` sang de bœuf |
| GREEN | `#99C7BB` mer | `#005B51` sarcelle profond |
| YELLOW | `#E6DB76` ocre | `#040A53` marine |

---

## Voir le projet

### En ligne (le plus simple)

Ouvrez https://noootzzz.github.io/IIM_GENUARY_RENDU/ — tout tourne dans le navigateur.

### En local

Comme les croquis chargent des fichiers, il faut un petit serveur (un double-clic sur
`index.html` ne suffit pas pour la galerie). Depuis le dossier du projet :

```bash
python -m http.server 8000
```

Puis ouvrez http://localhost:8000/ dans votre navigateur.

---

## Structure

```
index.html        splash unique (style webcurios)
gallery.html      galerie live des 31 jours + chatbot non-IA
about.html        page « à propos de moi »
project.html      page « le projet » (+ QR)
zine-small.html   PETIT ZINE — 4 pages, prêt à imprimer
zine-big.html     GRAND ZINE — 40 pages A5, dos piqué, prêt à imprimer
EDEN_AGENT.md     pack copier/coller pour l'agent Eden.art
GUIDE.md          étapes manuelles (publier l'agent, héberger, imprimer le zine)
days/dayNN/       les 31 croquis exécutables (sketch.js + index.html)
lib/              p5.min.js + init_trace.js (bibliothèque LPRINT/TRACE)
img/              les 31 dessins rendus + la composition de couverture
css/  js/         styles + logique (galerie, chatbot, splash, données)
```

---

## La galerie & le chatbot

`gallery.html` affiche les 31 jours ; chaque carte exécute le vrai croquis p5.js.
Un **chatbot basé sur des règles (non-IA)** peut décrire n'importe quel jour et donnera
volontiers son préféré (Jour 26, recursive grids).

---

## Les zines (impression)

Deux pièces papier accompagnent le site.

- **Petit zine** (`zine-small.html`) — 4 pages A5 = 1 feuille A4. Imprimer recto-verso,
  plier une fois.
- **Grand zine** (`zine-big.html`) — 40 pages A5 en dos piqué (saddle stitch). Ouvrir,
  cliquer **⎙ Print / Save as PDF**, imprimer en A4 paysage recto-verso (mise en page
  « Booklet / Livret »), plier et agrafer sur le pli. L'ordre des pages est déjà calculé
  pour se lire correctement une fois plié.

> Astuce : les images QR viennent de `api.qrserver.com` — connexion internet nécessaire
> pour les afficher/imprimer.

---

## Crédits

- Bibliothèque : re-codage p5.js par **v3ga** de **Jean-Paul Delahaye**, *« Dessins
  géométriques et artistiques avec votre micro-ordinateur »* (Eyrolles, 1985).
- [p5.js](https://p5js.org)

## Auteur

**Nathan Boisleux** — étudiant à l'IIM (Institut de l'Internet et du Multimédia).
nootcommercial@gmail.com · https://github.com/Noootzzz/IIM_GENUARY_RENDU
