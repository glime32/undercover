# Undercover

Jeu d'ambiance à mots secrets, en une seule page : https://glime32.github.io/undercover/ [English version](README.en.md)

<p align="center"><img src="docs/mot.png" width="30%" alt="Le mot secret d'un joueur"> <img src="docs/parole.png" width="30%" alt="Ordre de parole et minuteur"> <img src="docs/elimine.png" width="30%" alt="Sam est éliminé, il était Undercover"></p>

La plupart des joueurs (les Civils) reçoivent le même mot, un ou deux Undercovers reçoivent un mot voisin, et Mr White n'a aucun mot. On décrit son mot chacun son tour, on débat, puis l'hôte élimine quelqu'un et son rôle s'affiche sur tous les téléphones.

- De 3 à 20 joueurs, sur un seul téléphone qu'on se passe, chacun sur le sien avec le code de la partie, ou un mélange des deux.
- Environ 300 paires de mots en 9 catégories, dont « Grand n'importe quoi ».
- Minuteur de discussion (1 à 10 min) avec un son à la fin.
- En option : nouveau mot à chaque manche, vote secret sur chaque téléphone.

**Télécharger :** [dernière version](https://github.com/glime32/undercover/releases/latest), prêt à servir.

## Avoir sa propre copie

Tout le jeu est dans `index.html` et `jeu.js`. Copie le dépôt (Fork) et active GitHub Pages, ou :

```sh
git clone https://github.com/glime32/undercover
cd undercover
python3 -m http.server 8000
```

Sur un seul téléphone, le jeu marche aussi sans réseau.

## Réseau

Les téléphones se parlent par deux relais MQTT publics, EMQX et HiveMQ, les deux en même temps. Rien n'est stocké ailleurs, mais le contenu d'une partie y passe en clair : pas d'informations sensibles dans les prénoms.
