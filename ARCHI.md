# Architecture

Site statique sans dépendance ni étape de build. Aucun appel réseau au chargement (hors images Data Dragon et liens).

## Fichiers

```
index.html                    structure de la page et styles (aucun texte affiché)
js/app.js                     calendrier : frise, filtres, agenda, fiche détail, langue, année
js/mercato.js                 vue Mercato : ligues, équipes, compositions 2026/2027, mouvements, note de performance
data/<année>.js               données de chaque année (2009 à 2027), indépendantes de la langue
data/teams.js                 équipes : sigle, nom, couleur, logo et ligue (lg)
data/mercato.js               mouvements de joueurs par équipe (saisie manuelle, source obligatoire)
data/stats-lec-2026.js        statistiques brutes des joueurs LEC, saison d'été 2026 (source gol.gg)
lang/<code>.js                tous les textes affichés, 10 langues (fr de référence, en de secours)
```

## Flux de données

- Les données sont des fichiers JavaScript qui écrivent sur `window` (`LOL_DATA`, `LOL_TEAMS`, `LOL_MERCATO`, `LOL_STATS`, `LOL_I18N`). Les modifier à la main suffit ; aucune étape de traitement.
- `js/mercato.js` lit `LOL_DATA.years[2026].rosters` (composition 2026, avec le rôle), `LOL_MERCATO`, `LOL_TEAMS` et `LOL_STATS`.

## Note de performance (vue Mercato)

- Périmètre : joueurs de la composition 2026 d'une équipe LEC, présents dans `LOL_STATS` avec au moins 10 parties.
- Calcul à l'affichage, jamais stocké : pour chacun des indicateurs KDA, participation aux kills, part des dégâts, dégâts par minute, or par minute, CS par minute et part de vision, on calcule le rang du joueur parmi les joueurs LEC du même rôle (0 pour le dernier, 1 pour le premier). La note est la moyenne de ces sept rangs, ramenée sur 100 et arrondie.
- Il faut au moins deux joueurs du même rôle ; sinon, pas de note.
- Pour corriger une valeur, modifier `data/stats-lec-2026.js` ; la note se recalcule au prochain chargement. Aucune donnée dérivée n'est enregistrée.
- Limite : c'est un classement relatif à la LEC d'été 2026, pas une mesure absolue.
