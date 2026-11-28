# Undercover

Jeu d'ambiance à mots secrets, en une seule page : https://glime32.github.io/undercover/

La plupart des joueurs (les Civils) reçoivent le même mot, un ou deux Undercovers reçoivent un mot voisin, et Mr White n'a aucun mot. On décrit son mot chacun son tour, on débat, puis l'hôte élimine quelqu'un et son rôle s'affiche sur tous les téléphones.

- Un seul téléphone qu'on se passe, ou chacun sur le sien avec le code de la partie (4G ou Wi-Fi), ou un mélange des deux.
- Environ 190 paires de mots en 9 catégories, dont « Grand n'importe quoi ».
- Minuteur de discussion (1 à 10 min) avec un son à la fin, mode « nouveau mot à chaque manche ».

Les téléphones se parlent par des relais MQTT publics (EMQX et HiveMQ, les deux en même temps). Rien n'est stocké ailleurs ; le contenu d'une partie passe en clair par ces relais, donc pas d'informations sensibles dans les prénoms.
