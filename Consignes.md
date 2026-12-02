Ajouter du texte 
- <p>mon texte ici</p>

'<p>' -> la balise p sert uniquement pour le texte.



Ajouter une image
<img src="images/lenomdel'image.png/jpeg">

en ce qui concerne les photos, vous devez l'inserer dans le dossier images pour ensuite mettre son nom dans le code



Ajouter une actualité

 dans la page actualites.js : (dans la page il y a deja les deux premieres actulités, vous avez juste a mettre le bloc ci dessous en dessous de la deuxième actualité et complété les informations)!


{
    titre: "le titre de votre choix",
    date: "XXXX-XX-XX",
    categorie: "vie-du-club / Compétition / Tournoi",
    image: "images/lenomdel'image.png/jpeg",
    resume: "petit texte résumé de l'actualité"
  }



Ajouter un sponsor : Exactement comme pour les actualités!!


<article class="sponsor-card">
            <a
              class="sponsor-link"
              href="lien vers le site web"
              target="_blank"
              aria-label="Découvrir le site de nom du sponsors"
            >
              <img
                class="sponsor-logo"
                src="./images/sponsors/nomdusponsors.png/jpeg"
                alt="Logo de nom du sponsors"
              />
              <h3>Nom du sponsors</h3>
              <span class="sponsor-visit"
                >Visiter le site <span aria-hidden="true">→</span></span
              >
            </a>
          </article>
