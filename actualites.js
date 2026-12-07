/* =====================================================
   ACTUALITÉS : SOURCE UNIQUE DE DONNÉES
   Pour ajouter une actualité, copie un bloc { ... }
   ci-dessous et colle-le dans la liste. Peu importe
   l'endroit : le tri par date est automatique.
   Elle apparaîtra sur l'accueil ET sur la page actualités.

   Champs :
   - titre     : le titre de la card
   - date      : au format AAAA-MM-JJ (ex: "2026-12-05")
   - categorie : "vie-du-club", "competition" ou "tournoi"
   - image     : chemin de l'image
   - resume    : texte court (affiché sur la page actualités)
   - une       : true pour l'afficher "À la une" (une seule à la fois)
   ===================================================== */

const CATEGORIES = {
  "vie-du-club": "VIE DU CLUB",
  "competition": "COMPÉTITION",
  "tournoi": "TOURNOI"
};

const actualites = [
  {
    titre: "Téléthon de Chateauneuf en Thymerais",
    date: "2026-12-05",
    categorie: "vie-du-club",
    image: "images/telethon.jpeg",
    resume: "Retrouvez ci-dessus l'affiche officielle du Téléthon de Châteauneuf-en-Thymerais."
  },
  {
    titre: "LES NOUVELLES RÈGLES",
    date: "2026-09-01",
    categorie: "vie-du-club",
    image: "images/newrègles.jpeg",
    resume: "Veuillez consulter les nouvelles règles pour la saison 2026-2027",
    une: true
  },
  {
    titre: "Rentrée 2026-2027 : les créneaux sont en ligne !",
    date: "2026-08-28",
    categorie: "vie-du-club",
    image: "images/photo-groupe.jpeg",
    resume: "[À compléter] Retrouvez tous les créneaux de la nouvelle saison."
  },
  {
    titre: "Résultats du tournoi de Châteauneuf-en-Thymerais",
    date: "2026-06-15",
    categorie: "competition",
    image: "images/photo-groupe.jpeg",
    resume: "[À compléter] Les résultats de notre tournoi."
  },
  {
    titre: "Retour sur notre soirée interne",
    date: "2026-06-10",
    categorie: "vie-du-club",
    image: "images/photo-groupe.jpeg",
    resume: "[À compléter] Une soirée conviviale, des matchs en doubles et beaucoup de bonne humeur."
  },
  {
    titre: "Tournoi de double le 12 octobre 2026",
    date: "2026-06-02",
    categorie: "tournoi",
    image: "images/photo-groupe.jpeg",
    resume: "[À compléter] Inscriptions ouvertes, tableaux et informations pratiques."
  },
  {
    titre: "L'école de badminton ouvre ses inscriptions",
    date: "2026-05-20",
    categorie: "vie-du-club",
    image: "images/photo-groupe.jpeg",
    resume: "[À compléter] Les enfants de 6 à 12 ans peuvent rejoindre les séances du mercredi."
  },
  {
    titre: "Bilan de la saison d'interclubs",
    date: "2026-05-05",
    categorie: "competition",
    image: "images/astbad1.jpeg",
    resume: "[À compléter] Les résultats de nos équipes engagées dans le championnat départemental."
  },
  {
    titre: "Assemblée générale du club",
    date: "2026-04-18",
    categorie: "vie-du-club",
    image: "images/photo-groupe.jpeg",
    resume: "[À compléter] Compte rendu de l'assemblée et présentation du nouveau bureau."
  }
];

/* ----- Outils partagés par les pages ----- */

// Actualités triées de la plus récente à la plus ancienne
function actualitesTriees() {
  return actualites.slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });
}

// "2026-12-05" -> "05 décembre 2026"
function formatDate(iso) {
  var p = iso.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("fr-FR", {
    day: "2-digit", month: "long", year: "numeric"
  });
}

function libelleCategorie(cat) {
  return CATEGORIES[cat] || cat.toUpperCase();
}