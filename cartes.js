/* Cartes du site — fichier généré par l'éditeur de cartographie.
   Envoyez-le à la racine du dépôt GitHub, à côté de cartographie.html. */
window.CARTES = {
  "depart": "monde",
  "regions": {
    "aurore": {
      "nom": "Les Plaines d’Aurore",
      "couleur": "#ffd84a",
      "description": "Terres fertiles où se dressent les grands temples solaires."
    },
    "braise": {
      "nom": "Les Forges de Braise",
      "couleur": "#ff8a1f",
      "description": "Volcans et cités de feu, berceau de la maîtrise énergétique."
    },
    "sylve": {
      "nom": "La Sylve Profonde",
      "couleur": "#4dff9a",
      "description": "Forêt immense où vivent la plupart des créatures du bestiaire."
    },
    "brumes": {
      "nom": "L’Archipel des Brumes",
      "couleur": "#3fd2ff",
      "description": "Îles mouvantes, ne figurant jamais deux fois au même endroit."
    },
    "brulees": {
      "nom": "Les Terres Brûlées",
      "couleur": "#ff2d55",
      "description": "Désert maudit, marqué par une guerre ancienne."
    },
    "runiques": {
      "nom": "Les Pics Runiques",
      "couleur": "#4d7bff",
      "description": "Montagnes où furent gravées les premières runes."
    },
    "faille": {
      "nom": "La Faille Scellée",
      "couleur": "#c15cff",
      "description": "Gouffre fermé par le plus grand sceau jamais tracé."
    }
  },
  "cartes": {
    "monde": {
      "nom": "Carte du monde",
      "image": "carte-du-monde.svg",
      "description": "Le monde connu, de l’Océan d’Ambre aux Hautes Marches. Les lieux entourés d’un cercle s’ouvrent sur leur propre carte.",
      "points": [
        {
          "nom": "Cité d’Aurore",
          "type": "ville",
          "x": 32.5,
          "y": 43.0,
          "description": "Capitale des temples solaires, bâtie le long du grand fleuve.",
          "lien": "",
          "region": "aurore"
        },
        {
          "nom": "Tour d’Observation",
          "type": "temple",
          "x": 37.5,
          "y": 60.0,
          "description": "De son sommet, on aperçoit les sept régions par temps clair.",
          "lien": "",
          "region": "aurore"
        },
        {
          "nom": "Cœur de la Sylve",
          "type": "nature",
          "x": 22.5,
          "y": 56.0,
          "description": "Clairière sacrée au centre de la forêt.",
          "lien": "",
          "region": "sylve"
        },
        {
          "nom": "Grotte des Échos",
          "type": "grotte",
          "x": 45.0,
          "y": 30.0,
          "description": "Un réseau de galeries creusé sous les Pics Runiques. Chaque cri y revient sept fois.",
          "lien": "grotte",
          "region": "runiques"
        },
        {
          "nom": "Forge Ardente",
          "type": "donjon",
          "x": 79.38,
          "y": 30.0,
          "description": "Forteresse bâtie dans la gueule d’un volcan.",
          "lien": "",
          "region": "braise"
        },
        {
          "nom": "Ruines d’Ashkar",
          "type": "ruine",
          "x": 73.12,
          "y": 48.0,
          "description": "Vestiges d’une cité engloutie par le sable. Son autel brille encore les nuits sans lune.",
          "lien": "ruines",
          "region": "brulees"
        },
        {
          "nom": "Archipel des Brumes",
          "type": "eau",
          "x": 71.88,
          "y": 80.0,
          "description": "Îles mouvantes : elles ne figurent jamais deux fois au même endroit.",
          "lien": "",
          "region": "brumes"
        },
        {
          "nom": "La Faille",
          "type": "danger",
          "x": 81.25,
          "y": 52.0,
          "description": "Gouffre refermé par le plus grand sceau jamais tracé. Ne pas approcher.",
          "lien": "",
          "region": "faille"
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
          "lien": "monde",
          "region": "runiques"
        },
        {
          "nom": "Salle des Murmures",
          "type": "mystere",
          "x": 32.5,
          "y": 36.0,
          "description": "Une salle circulaire où les voix des anciens visiteurs résonnent encore.",
          "lien": "",
          "region": "runiques"
        },
        {
          "nom": "Lac souterrain",
          "type": "eau",
          "x": 56.25,
          "y": 64.0,
          "description": "Eau noire et immobile. Sa surface reflète un ciel étoilé qui n’existe pas.",
          "lien": "",
          "region": "runiques"
        },
        {
          "nom": "Nid du Golem",
          "type": "danger",
          "x": 80.62,
          "y": 30.0,
          "description": "Repaire d’un Golem de Cristal. Insensible aux lames, vulnérable aux sons purs.",
          "lien": "",
          "region": "runiques"
        },
        {
          "nom": "Veine de cristal",
          "type": "nature",
          "x": 84.38,
          "y": 76.0,
          "description": "Gisement de cristaux saphir. Un passage étroit mène vers les ruines.",
          "lien": "ruines",
          "region": "runiques"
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
          "lien": "",
          "region": "brulees"
        },
        {
          "nom": "Grand temple",
          "type": "ruine",
          "x": 50.0,
          "y": 46.0,
          "description": "Colonnade effondrée. Les fresques racontent la fondation des sept cristaux.",
          "lien": "",
          "region": "brulees"
        },
        {
          "nom": "Crypte",
          "type": "donjon",
          "x": 25.62,
          "y": 69.0,
          "description": "Escalier descendant vers un tunnel qui rejoint la Grotte des Échos.",
          "lien": "grotte",
          "region": "brulees"
        },
        {
          "nom": "Mur effondré",
          "type": "danger",
          "x": 75.0,
          "y": 69.0,
          "description": "Zone instable : les pierres bougent encore la nuit.",
          "lien": "",
          "region": "brulees"
        }
      ]
    }
  }
};
