# Undercover

A secret-word party game in a single page: https://glime32.github.io/undercover/ (in French). [Version française](README.md)

<p align="center"><img src="docs/mot.png" width="30%" alt="A player's secret word"> <img src="docs/parole.png" width="30%" alt="Speaking order and discussion timer"> <img src="docs/elimine.png" width="30%" alt="Sam is eliminated and was Undercover"></p>

Most players, the Civilians, get the same word. One or two Undercovers get a close one, and Mr White gets none. Each player describes their word in turn, you debate, then the host eliminates somebody and their role shows up on every phone.

- 3 to 20 players, on one phone passed around, each on their own with the game code, or both.
- About 300 pairs of words in 9 categories.
- Discussion timer from 1 to 10 minutes, with a sound at the end.
- Optional: a new word every round, secret votes on each phone.

## Run your own copy

**Download:** [latest release](https://github.com/glime32/undercover/releases/latest), ready to use.

The whole game is `index.html` and `jeu.js`. Fork the repository and turn on GitHub Pages, or:

```sh
git clone https://github.com/glime32/undercover
cd undercover
python3 -m http.server 8000
```

On one phone it also works without a network.

## Network

Phones talk through two public MQTT relays, EMQX and HiveMQ, both at the same time. Nothing is stored elsewhere, but the content of a game goes through them unencrypted: don't put anything private in a player name.
