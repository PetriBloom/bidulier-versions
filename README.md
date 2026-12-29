<p align="center">
  <img src="images/banniere-fr.webp" alt="Bidulier : des widgets, des décors animés et un bureau bien rangé. Gratuit." width="100%">
</p>

<p align="center">
  <a href="../../releases/latest"><img src="images/bouton-fr.png" alt="Télécharger pour Windows" height="56"></a>
  <a href="#sur-mac-première-version"><img src="images/bouton-mac-fr.png" alt="Télécharger pour Mac" height="56"></a>
  <a href="#sous-linux-première-version-pas-encore-testée"><img src="images/bouton-linux-fr.png" alt="Télécharger pour Linux" height="56"></a>
</p>

<p align="center">
  Windows 10 et 11 · Mac à puce Apple, première version · Linux, pas encore testé<br>
  Gratuit · Sans compte ni suivi · En français et en anglais<br>
  <a href="README.en.md">Read this page in English</a>
</p>

![Un bureau avec l’horloge, la météo, les tâches, la musique, le calendrier et le dock](images/bureau-fr.webp)

Un bidulier, c’est le meuble où on range ses bidules. Celui-ci se pose sur votre bureau : l’heure, la météo, votre musique et vos fichiers y ont chacun leur place.

## Vingt-deux widgets, à la taille que vous voulez

![Habitudes, notes, compte à rebours, temps de jeu, volume par application, presse-papiers, batteries et état du PC](images/widgets-fr.webp)

- **Au quotidien :** horloge, météo, neige et pluie, date du jour, calendrier, deux jours, prochains événements, tâches, habitudes, notes rapides, compte à rebours, photos
- **Le PC :** état du PC, batteries, volume par application, presse-papiers, étagère à fichiers, temps par application, alimentation
- **Les loisirs :** musique, temps de jeu, jeux récents

![Batteries, date du jour, neige et pluie, deux jours heure par heure](images/journee-fr.webp)

**Nouveau dans la 1.21.0 :** les batteries en colonnes, dans l’ordre que vous voulez, la date du jour, la neige et la pluie par quart d’heure, et deux jours de calendrier heure par heure.

Tirez un bord pour agrandir un widget : il montre plus de détails quand il a plus de place. Le calendrier lit vos agendas Google, Outlook et iCloud.

## Vingt décors animés

![Les vingt décors de Bidulier : paysages, abstraits et espace](images/decors-fr.webp)

Leur lumière peut suivre l’heure, de l’aube à la nuit.

![Le décor Fjord, du matin à la nuit](images/lumiere.webp)

Changez leurs couleurs, laissez Bidulier en choisir un au hasard, ou gardez votre propre fond d’écran. Le décor s’arrête quand une fenêtre le cache.

![La page Décor des réglages](images/decor-fr.webp)

## Des zones pour ranger vos fichiers

![Trois zones de fichiers sur le bureau : Projets, Photos et À trier](images/zones-fr.webp)

Regroupez les icônes du bureau dans des zones à votre nom. Vos fichiers restent sur le bureau. Un double-clic dans le vide cache toutes les icônes, un autre les ramène.

## Une encoche en haut de l’écran

| Musique | Contrôles |
|---|---|
| ![L’onglet Musique de l’encoche](images/musique-fr.webp) | ![L’onglet Contrôles de l’encoche](images/controles-fr.webp) |

Passez la souris dessus pour l’ouvrir. Elle garde aussi sous la main votre presse-papiers, vos téléchargements, un minuteur et vos rappels.

## Et aussi

- **Un dock** pour vos applications préférées, en bas ou sur un côté.
- **Plusieurs écrans** : le même décor partout, un seul grand dessin, ou un décor par écran.
- **Quatre styles** de widgets : verre dépoli, plein, coloré ou sans fond.

## Installer

### Sous Windows

1. [Téléchargez la dernière version](../../releases/latest) : le fichier `Bidulier-Setup-….exe`.
2. Ouvrez-le. Il ne demande pas de droits d’administrateur.
3. Suivez l’accueil : vous choisissez votre décor et vos widgets.

> [!NOTE]
> Bidulier n’a pas encore de certificat reconnu par Windows. Au premier téléchargement, Windows peut afficher « Windows a protégé votre ordinateur » : choisissez « Informations complémentaires », puis « Exécuter quand même ».

Ensuite, Bidulier cherche ses mises à jour, vérifie leur signature et vous les propose.

### Sous Linux (première version, pas encore testée)

> [!WARNING]
> Cette version n’a pas encore été testée sur un vrai ordinateur : elle a seulement tourné dans un bureau Ubuntu 26.04 simulé. Elle est faite pour GNOME, le bureau d’Ubuntu.

1. [Téléchargez le Flatpak](../../releases/download/v1.21.0/Bidulier-1.21.0.flatpak) : le fichier `Bidulier-1.21.0.flatpak`, pour les processeurs Intel et AMD (x86-64).
2. Ouvrez un terminal dans le dossier du fichier, puis lancez :

```sh
sudo apt install flatpak
flatpak install --user ./Bidulier-1.21.0.flatpak
flatpak run io.github.petribloom.Bidulier
```

La première installation télécharge aussi des composants de GNOME, jusqu’à environ 1 Go.

Ce qui manque sous Linux :

- les zones de fichiers, l’étagère à fichiers, le presse-papiers, le temps de jeu, les jeux récents et le temps par application ;
- la mise à jour par l’application : il faut revenir télécharger la nouvelle version ici ;
- les icônes du bureau, cachées par le décor tant qu’il est en marche ; l’encoche, elle, se place sous la barre du haut.

### Sur Mac (première version)

> [!WARNING]
> Cette version a tourné sur un seul Mac, un MacBook M3 avec macOS 26. Elle est faite pour les Mac à puce Apple, avec macOS 14 ou plus récent.

1. [Téléchargez le fichier `Bidulier-1.21.0.dmg`](../../releases/download/v1.21.0/Bidulier-1.21.0.dmg).
2. Ouvrez-le, puis glissez Bidulier dans le dossier Applications.
3. Ouvrez Bidulier. macOS le bloque la première fois, parce que l’app n’a pas de certificat d’Apple : allez dans Réglages Système, « Confidentialité et sécurité », puis choisissez « Ouvrir quand même ».

> [!NOTE]
> **Les widgets de macOS et ceux de Bidulier ne se voient pas : ils peuvent se chevaucher sur le bureau.** Déplacez les uns ou les autres, ou masquez ceux de macOS dans Réglages Système, « Bureau et Dock », à la section des widgets.

Ce qui manque sur Mac :

- les zones de fichiers, l’étagère à fichiers, le presse-papiers, le temps de jeu, les jeux récents, le temps par application et le volume par application ;
- la mise à jour par l’application : il faut revenir télécharger la nouvelle version ici.

L’encoche de Bidulier se place sous la barre des menus.

## Vos données restent chez vous

Bidulier n’a ni compte, ni publicité, ni suivi. Vos notes, vos tâches, votre temps de jeu et vos réglages restent sur votre ordinateur. Il va sur Internet seulement pour la météo de la ville que vous choisissez, les calendriers que vous branchez et ses mises à jour.

<sub>Météo : <a href="https://open-meteo.com/">Open-Meteo</a>. Les captures montrent des données d’exemple.</sub>
