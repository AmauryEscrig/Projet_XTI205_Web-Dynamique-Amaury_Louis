# TECHNO CULTURE - Projet Web Dynamique

## Description du projet
Ce site vitrine a ete conçu dans le cadre du module de programmation web (XT1205-CYB) a l'EFREI Paris. Il explore l'univers de la musique techno et de ses differents courants (Hardgroove, Acid, Minimal, etc.). 

## Fonctionnalites
- Design Responsive : Adaptation aux formats mobiles, tablettes et ordinateurs via les Media Queries.
- Navigation : Menu mobile interactif de type overlay.
- Carrousel dynamique : Galerie d'artistes avec mise a jour des informations en temps reel via JavaScript.
- Systeme de notifications : Affichage de toasts lors des interactions avec les liens externes (Spotify).
- Charte graphique : Style Terminal/Cyber avec utilisation de variables CSS pour les couleurs (Orange et Violet).

## Technologies utilisees
Le projet repose exclusivement sur les technologies web natives :
- HTML5 : Structure semantique et conformite W3C.
- CSS3 : Mise en page (Flexbox, Grid) et animations.
- JavaScript : Logique applicative, manipulation du DOM et gestion des evenements (Vanilla JS).

## Arborescence du projet
Voici la structure des fichiers a respecter. Les fichiers HTML etant situes dans un sous-dossier, les appels aux ressources (CSS, JS, Images) utilisent des chemins relatifs de type "../".

.
├── html/                   (Dossier contenant les pages du site)
│   ├── index.html          (Page d'accueil - Introduction)
│   ├── artistes.html       (Page Carrousel - Interaction JS)
│   ├── decouvrir.html      (Page des genres - Grille CSS)
│   └── apropos.html        (Presentation de l'equipe)
├── css/
│   └── style.css           (Feuille de style centralisee)
├── js/
│   └── script.js           (Logique JavaScript globale)
└── medias/
    └── images/             (Dossier des ressources visuelles)
        ├── Logo.png
        ├── funk-assault.jpg
        ├── richie-hawtin.jpg
        └── ...

## Installation et Utilisation
1. Telechargez ou clonez le depot GitHub.
2. Accedez au dossier "html".
3. Ouvrez le fichier "index.html" dans un navigateur web moderne.

Note technique : Pour que le site s'affiche correctement, le dossier "html" doit rester au meme niveau hierarchique que les dossiers "css", "js" et "medias".
