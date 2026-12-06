/* Cartographie — publié depuis le site par le bouton soleil. */
window.CARTES = {
  "depart": "nouvelle-carte",
  "cartes": {
    "nouvelle-carte": {
      "nom": "Carte De L'Astral ",
      "image": "cartographie astral.png",
      "description": "Carte Du plan astral A jour",
      "points": [
        {
          "nom": "Ruine Du Sanctuaire",
          "type": "ruine",
          "x": 10.58,
          "y": 20.88,
          "description": "Ruine antique berceau de lumierre",
          "lien": "",
          "region": "nouvelle-region"
        },
        {
          "nom": "Sanctuaire du loup",
          "type": "nature",
          "x": 11.41,
          "y": 16.59,
          "description": "",
          "lien": "",
          "region": "nouvelle-region-2"
        },
        {
          "nom": "Grotte vers le nord",
          "type": "passage",
          "x": 10.87,
          "y": 19.16,
          "description": "Longue grotte labyrinthique permettant l'echange entre les sanctuaire d'idal et de funhir ",
          "lien": "grotte-vers-le-nord",
          "region": "nouvelle-region-3"
        },
        {
          "nom": "grotte de l'ours",
          "type": "grotte",
          "x": 10.57,
          "y": 23.54,
          "description": "Petite grotte servant de repaire a l'esprit de l'ours ",
          "lien": "grotte-de-l-ours",
          "region": "nouvelle-region-3"
        },
        {
          "nom": "Maison du Lac (Dangereux)",
          "type": "ville",
          "x": 10.75,
          "y": 26.05,
          "description": "Maison construit il y as longtemps qui peut servir de refuge",
          "lien": "",
          "region": "nouvelle-region-4"
        },
        {
          "nom": "Ruine D'obsidienne (Dangereux)",
          "type": "ruine",
          "x": 11.74,
          "y": 28.29,
          "description": "Ruine Dans lequel avais étée sceller un spectre du néant source de la corruption dans la foret",
          "lien": "nouvelle-carte-2",
          "region": "nouvelle-region-4"
        }
      ]
    },
    "grotte-vers-le-nord": {
      "nom": "Grotte vers le nord",
      "image": "Grotte vers le nord.png",
      "description": "",
      "points": [
        {
          "nom": "Vers Le Sanctuaire D'idal",
          "type": "passage",
          "x": 25.72,
          "y": 90.33,
          "description": "Sortit Vers La Foret D'idal",
          "lien": "nouvelle-carte",
          "region": "nouvelle-region"
        },
        {
          "nom": "Vers Le Sanctuaire Du Loup",
          "type": "passage",
          "x": 51.94,
          "y": 7.87,
          "description": "Mene a la foret De Funhir",
          "lien": "nouvelle-carte",
          "region": "nouvelle-region-2"
        }
      ]
    },
    "grotte-de-l-ours": {
      "nom": "grotte de l'ours",
      "image": "Grotte De L'ours.png",
      "description": "",
      "points": [
        {
          "nom": "Sanctuaire de L'ours",
          "type": "temple",
          "x": 41.84,
          "y": 53.13,
          "description": "Sanctuaire sacrée de l'esprit de l'ours brun",
          "lien": "nouvelle-carte",
          "region": "nouvelle-region-3"
        }
      ]
    },
    "nouvelle-carte-2": {
      "nom": "Ruine d'obsidienne",
      "image": "ruine d'obsidienne .jpg",
      "description": "",
      "points": [
        {
          "nom": "Vers L'Astral",
          "type": "passage",
          "x": 20.13,
          "y": 42.55,
          "description": "",
          "lien": "nouvelle-carte",
          "region": "nouvelle-region-4"
        },
        {
          "nom": "Miroir Brisée Du Spectre",
          "type": "danger",
          "x": 40.55,
          "y": 50.14,
          "description": "",
          "lien": "",
          "region": "nouvelle-region-4"
        }
      ]
    }
  },
  "regions": {
    "nouvelle-region": {
      "nom": "sanctuaire",
      "couleur": "#ffd46b",
      "description": "Domaine D'idal"
    },
    "nouvelle-region-2": {
      "nom": "Sanctuaire du loup",
      "couleur": "#e100ff",
      "description": "domaine de funhir"
    },
    "nouvelle-region-3": {
      "nom": "Mont Glacée",
      "couleur": "#00fffb",
      "description": "Les Montagne Entre Le Sanctuaire d'idal et du loup"
    },
    "nouvelle-region-4": {
      "nom": "Foret D'obsidienne",
      "couleur": "#ff0000",
      "description": "Enorme étendue corrompue ou la magie ne fonctionne pas et ou toute vie as été changer en obsidienne. l'Energie sous toute ses forme est absorber"
    }
  }
};
