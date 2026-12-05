/* Cartes du site — fichier généré par l'éditeur de cartographie.
   Envoyez-le à la racine du dépôt GitHub, à côté de cartographie.html. */
window.CARTES = {
  "depart": "monde",
  "cartes": {
    "monde": {
      "nom": "Carte du monde",
      "image": "carte-du-monde.svg",
      "description": "Le monde connu, de l’Océan d’Ambre aux Hautes Marches. Cliquez sur un lieu pour en savoir plus ; les lieux entourés d’un cercle mènent à une carte détaillée.",
      "points": [
        {
          "nom": "Plaines d’Aurore",
          "type": "ville",
          "x": 32.5,
          "y": 43.0,
          "description": "Capitale des temples solaires, bâtie le long du grand fleuve.",
          "lien": ""
        },
        {
          "nom": "Grotte des Échos",
          "type": "grotte",
          "x": 45.0,
          "y": 30.0,
          "description": "Un réseau de galeries creusé sous les montagnes. On dit que chaque cri y revient sept fois.",
          "lien": "grotte"
        },
        {
          "nom": "Ruines d’Ashkar",
          "type": "ruine",
          "x": 76.88,
          "y": 38.0,
          "description": "Vestiges d’une cité engloutie par le sable. Son autel solaire brille encore les nuits sans lune.",
          "lien": "ruines"
        },
        {
          "nom": "Tour d’Observation",
          "type": "temple",
          "x": 26.88,
          "y": 62.0,
          "description": "De son sommet, on aperçoit les sept régions par temps clair.",
          "lien": ""
        },
        {
          "nom": "Archipel des Brumes",
          "type": "eau",
          "x": 71.88,
          "y": 80.0,
          "description": "Îles mouvantes : elles ne figurent jamais deux fois au même endroit.",
          "lien": ""
        },
        {
          "nom": "La Faille Scellée",
          "type": "danger",
          "x": 81.25,
          "y": 52.0,
          "description": "Gouffre refermé par le plus grand sceau jamais tracé. Ne pas approcher.",
          "lien": ""
        }
      ]
    },
    "grotte": {
      "nom": "Grotte des Échos",
      "image": "grotte-des-echos.svg",
      "description": "Plan des galeries relevé par l’expédition de l’an 312.",
      "points": [
        {
          "nom": "Entrée",
          "type": "passage",
          "x": 10.62,
          "y": 50.0,
          "description": "Retour à la surface, au pied des montagnes.",
          "lien": "monde"
        },
        {
          "nom": "Salle des Murmures",
          "type": "mystere",
          "x": 32.5,
          "y": 36.0,
          "description": "Une salle circulaire où les voix des anciens visiteurs résonnent encore.",
          "lien": ""
        },
        {
          "nom": "Lac souterrain",
          "type": "eau",
          "x": 56.25,
          "y": 64.0,
          "description": "Eau noire et immobile. Sa surface reflète un ciel étoilé qui n’existe pas.",
          "lien": ""
        },
        {
          "nom": "Nid du Golem",
          "type": "danger",
          "x": 80.62,
          "y": 30.0,
          "description": "Repaire d’un Golem de Cristal. Insensible aux lames, vulnérable aux sons purs.",
          "lien": ""
        },
        {
          "nom": "Veine de cristal",
          "type": "nature",
          "x": 84.38,
          "y": 76.0,
          "description": "Gisement de cristaux saphir. Un passage étroit mène vers les ruines.",
          "lien": "ruines"
        }
      ]
    },
    "ruines": {
      "nom": "Ruines d’Ashkar",
      "image": "ruines-ashkar.svg",
      "description": "Ce qu’il reste de la cité d’Ashkar après la Grande Sécheresse.",
      "points": [
        {
          "nom": "Autel solaire",
          "type": "temple",
          "x": 50.0,
          "y": 23.0,
          "description": "Disque de pierre gravé de rayons. Il s’illumine à chaque solstice.",
          "lien": ""
        },
        {
          "nom": "Grand temple",
          "type": "ruine",
          "x": 50.0,
          "y": 46.0,
          "description": "Colonnade effondrée. Les fresques racontent la fondation des sept cristaux.",
          "lien": ""
        },
        {
          "nom": "Crypte",
          "type": "donjon",
          "x": 25.62,
          "y": 69.0,
          "description": "Escalier descendant vers un tunnel qui rejoint la Grotte des Échos.",
          "lien": "grotte"
        },
        {
          "nom": "Mur effondré",
          "type": "danger",
          "x": 75.0,
          "y": 69.0,
          "description": "Zone instable : les pierres bougent encore la nuit.",
          "lien": ""
        }
      ]
    }
  }
};
