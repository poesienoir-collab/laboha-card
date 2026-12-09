# LaboHA

Un tableau de bord tablette complet pour Home Assistant, en une seule carte.
Ajoutez la carte, choisissez un style : elle trouve toute seule vos pièces, lumières, capteurs, caméra, lecteur et scènes.

> Projet indépendant, non affilié à Home Assistant ni à la Open Home Foundation.

## Ce que la carte affiche

- Heure, date et coucher du soleil
- Météo du moment et prévisions sur 5 jours
- Vos pièces (zones Home Assistant) avec température et lumière principale
- Présence de chaque personne et notifications en attente
- 4 scènes ou scripts en accès direct
- 6 lumières avec leur luminosité
- Caméra en direct, lecteur multimédia
- Consommation électrique avec courbe sur 24 h
- Alarme, volet et porte

Un appui sur une tuile allume ou éteint ; un appui long ouvre la fiche de l'appareil.

## Les 6 styles

| Style | Ambiance | Accès |
|---|---|---|
| **Aurore** | Nuit boréale, cartes en verre | Gratuit |
| **Galet** | Clair, reliefs doux | Licence |
| **Brume** | Coucher de soleil, verre dépoli | Licence |
| **Carbone** | Noir mat, minimal | Licence |
| **Sable** | Tons chauds, papier | Licence |
| **Circuit** | Néon, grille futuriste | Licence |

Chaque style a 4 couleurs d'accent. Sans licence, les styles payants s'affichent en **aperçu** avec un bandeau « licence requise » : vous pouvez les essayer chez vous avant d'acheter.

## Installation

### En un clic (recommandé)

[![Ouvrir dans votre Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=poesienoir-collab&repository=laboha-card&category=plugin)

Le bouton ouvre la page LaboHA dans votre Home Assistant : appuyez sur **Télécharger**, rechargez la page (Ctrl + Maj + R), puis ajoutez la carte **LaboHA** à un tableau de bord.

### Par la Marketplace, à la main (2026.11 et plus)

1. **Paramètres** → **Marketplace** → menu ⋮ → **Ajouter depuis un lien**.
2. Collez l'adresse de ce dépôt, type **Carte (dashboard)**.
3. Installez **LaboHA**, puis rechargez la page (Ctrl + Maj + R).

### Par HACS (2026.10 et moins)

HACS → ⋮ → **Dépôts personnalisés** → collez l'adresse de ce dépôt, catégorie **Dashboard** → installez **LaboHA**.

### À la main

1. Copiez `dist/laboha-card.js` dans `/config/www/laboha-card.js`.
2. **Paramètres** → **Tableaux de bord** → ⋮ → **Ressources** → **Ajouter** :
   URL `/local/laboha-card.js?v=0.3`, type **Module JavaScript**.

## Mise en place

1. Créez un tableau de bord, ouvrez la vue en édition et choisissez le type de vue **Panneau (une seule carte)**.
2. Ajoutez la carte **LaboHA**.
3. Choisissez un style et une couleur. C'est tout.

Ou en YAML :

```yaml
type: custom:laboha-card
style: aurore        # aurore, galet, brume, carbone, sable, circuit
accent: 0            # 0 à 3
licence: LHA-XXXXXXXX-...   # facultatif, pour débloquer les styles payants
```

Pour une tablette murale, utilisez le navigateur en plein écran ou le mode kiosque de votre application.

## Réglages avancés

La détection automatique se base sur vos **zones** et **appareils** Home Assistant : plus elles sont bien renseignées, meilleur est le résultat. Chaque bloc peut être remplacé à la main :

```yaml
title: Maison
weather: weather.maison
camera: camera.porche
camera_name: Porche
media: media_player.salon
power: sensor.puissance_totale
power_items:
  - entity: sensor.pc_puissance
    name: PC
people: [person.alice, person.bob]
rooms:            # 6 au maximum
  - name: Salon
    icon: sofa    # sofa, pot, bed, desk, drop, tree, home
    temp: sensor.salon_temperature
    light: light.salon
lights:           # 6 au maximum
  - entity: light.lampe
    name: Lampe
    area: Salon
scenes:           # 4 au maximum, scènes ou scripts
  - entity: scene.soiree
    name: Soirée
security:         # 3 au maximum
  - entity: cover.volet_salon
    name: Volet
    icon: blind   # lock, blind, spot
```

## Licence

- Le **code** est sous licence MIT (voir `LICENSE`).
- La **clé de licence** LaboHA débloque les 5 styles payants. Elle est vérifiée sur votre installation, sans connexion à un serveur.
- Une clé = un foyer.

## Vie privée

La carte ne transmet aucune donnée. Elle charge seulement les polices Outfit, Inter et Orbitron depuis Google Fonts.
