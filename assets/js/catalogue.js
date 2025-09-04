// ============================================================================
// Fichier : catalogue.js
// Génération des cartes "film" STRICTEMENT selon la maquette fournie
// - Utilise #films comme conteneur et #template-card comme gabarit
// - Remplit .card-content (poster + meta) puis .card-seance > .seance-content
// - Boutons horaires avec badges (VF / VOST / IMAX / 4K / 4DX / ♿)
// - Data-* prêts pour les filtres (genre, 4K, langue)
// ============================================================================

document.addEventListener('DOMContentLoaded', function () {
    const pageSuivante = 'seats.html';
    const conteneur = document.getElementById('films');          // grille de cartes
    const template  = document.getElementById('template-card');   // maquette de carte

    /************************************  Récupération des filtres ************************************/

    const formulaireFiltres = document.getElementById('filters-form');
    const filtreGenre = document.getElementById('filtre-genre');
    const filtreLangue = document.getElementById('filtre-lang');
    const champRecherche = document.getElementById('filtre-search');
    const bouton4k = document.getElementById('btn-4k');
    const valeur4k = document.getElementById('4k'); 

    // Empêche le rechargement de la page quand on clique sur la loupe
    if (formulaireFiltres) {
        formulaireFiltres.addEventListener('submit', function (event) {
            event.preventDefault();
        });
    }

    // On garde tous les films en mémoire pour filtrer sans recharger le JSON
    let tousLesFilms = [];

    // Charger le JSON des films
    fetch('assets/data/films.json')
        .then(function (res) { return res.json(); })
        .then(function (films) {
            tousLesFilms = films;            // on stocke ici tous les films
            afficherCatalogue(tousLesFilms); // affichage de tous les films
            activeFiltre();                  // on active les filtres 
        })
        // Affichage des erreurs
        .catch(function (err) {
            console.error('Erreur chargement films.json', err);
            conteneur.textContent = 'Impossible de charger les films.';
    });

    /************************************  Filtres en temps réel ************************************/

    // Fonction qui applique les filtres 
    function appliquerFiltres() {
        // On lit l'état actuel des filtres
        let genreChoisi = filtreGenre ? filtreGenre.value : '';                         // Si 'filtre-genre' existe on récupère sa valeur sinon on met une valeur vide
        let filtre4k = valeur4k ? (valeur4k.value === '1') : false;                     // Si '4k' existe on vérifie sa valeur 1 = (true), donc le filtre 4K est activé sinon la valeur est 0 (fasle)
        let langueChoisie = filtreLangue ? filtreLangue.value : '';                     // Si 'filtre-lang' existe on récupère sa valeur sinon on met une valeur vide
        let texteRecherche = champRecherche ? champRecherche.value.toLowerCase() : '';  // Si le champ de recherche existe on prend ce que l’utilisateur a tapé et on le convertit en minuscule

        // On prépare une nouvelle liste dans un tableau vide
        let filmsFiltres = [];

        // On parcourt toute la liste des films
        for (let i = 0; i < tousLesFilms.length; i++) {
            let film = tousLesFilms[i];
            let garderCeFilm = true;

                
            /******  Filtre GENRE ******/
            /*
            - On vérifie seulement si l'utilisateur a choisi un genre (genreChoisi ≠ "")
            - film.genre est un tableau de chaînes (["Épouvante", "Horreur", ...])
            - Si le genre choisi n'est pas trouvé dans ce tableau, on élimine le film
            */
            if (genreChoisi !== "") {
                // Cherche la position du genre dans le tableau
                if (film.genre.indexOf(genreChoisi) === -1) { // -1 = genre pas trouvé donc on rejette ce film
                    garderCeFilm = false;
                }
            }

            /****** ---- Filtre LANGUE ******/

            /*
            - On vérifie seulement si un filtre langue est choisi (langueChoisie ≠ "")
            - Chaque film contient plusieurs séances (film['séances'] est un tableau)
            - On parcourt les séances et on regarde si au moins une correspond à la langue choisie
            - Si aucune séance ne correspond → on rejette le film
            */

            if (langueChoisie !== "") {
                let langueOK = false;

                for (let j = 0; j < film['séances'].length; j++) {
                    let seance = film['séances'][j];

                    if (langueChoisie === "VF" && seance.vf === true) {
                        langueOK = true;
                    }
                    if (langueChoisie === "VOSTFR" && seance.vost === true) {
                        langueOK = true;
                    }
                    if (langueChoisie === "VO" && seance.vf !== true && seance.vost !== true) {
                        langueOK = true;
                    }
                }

                if (!langueOK) {
                    garderCeFilm = false;
                }
            }




            /****** Filtre 4K : au moins UNE séance en 4k ******/
            if (garderCeFilm === true && filtre4k === true) {
                let aUneSeance4k = false;

                if (Array.isArray(film['séances'])) {
                    for (let k = 0; k < film['séances'].length; k++) {
                        if (film['séances'][k]['4k'] === true) {
                            aUneSeance4k = true;
                        }
                    }
                }
                if (aUneSeance4k === false) {
                    garderCeFilm = false;
                }
            }

            /****** Filtre RECHERCHE : le titre doit contenir le texte saisi ******/
            if (garderCeFilm === true && texteRecherche !== '') {
                let titreMinuscule = (film.titre || '').toLowerCase();
                if (titreMinuscule.indexOf(texteRecherche) === -1) {
                    garderCeFilm = false;
                }
            }

            // ---- Si le film passe tous les tests, on l'ajoute à la liste filtrée
            if (garderCeFilm === true) {
                filmsFiltres.push(film);
            }
        }

        // 4) On réaffiche UNIQUEMENT les films filtrés
        afficherCatalogue(filmsFiltres, langueChoisie, filtre4k);       

    }

    // On branche tous les écouteurs pour filtrer en direct
    function activeFiltre() {
        if (filtreGenre)   { filtreGenre.addEventListener('change', appliquerFiltres); }
        if (filtreLangue)  { filtreLangue.addEventListener('change', appliquerFiltres); }
        if (champRecherche){ champRecherche.addEventListener('input', appliquerFiltres); }

        if (bouton4k && valeur4k) {
            bouton4k.addEventListener('click', function () {
                // Toggle très simple en if/else
                if (valeur4k.value === '0') {
                    valeur4k.value = '1';
                    bouton4k.setAttribute('aria-pressed', 'true');
                } else {
                    valeur4k.value = '0';
                    bouton4k.setAttribute('aria-pressed', 'false');
                }
                appliquerFiltres();
            });
        }
    }

    /************************************  Construction des cartes ************************************/

    function afficherCatalogue(listeFilms, langueChoisie, filtre4k) {
        if (typeof langueChoisie === "undefined") { langueChoisie = ""; }
        if (typeof filtre4k === "undefined") { filtre4k = false; }
        // Nettoyage (si ré-application des filtres)
        conteneur.innerHTML = '';

        // Récupèration de tous les films
        listeFilms.forEach(function (film) {
            // On clone le modèle de carte (template) pour créer une nouvelle carte film
            const carte = template.content.cloneNode(true);

            // On récupère les éléments de la carte pour y mettre les infos du film
            const poster   = carte.querySelector('.poster');        // image du film
            const titre    = carte.querySelector('.title');         // titre du film
            const genres   = carte.querySelector('.genres');        // genres du film
            const duration = carte.querySelector('.duration');      // durée du film
            const age      = carte.querySelector('.age');           // age minimum
            const violence = carte.querySelector('.violence');      // violence

            // On insère les données du film depuis le JSON dans la carte
            poster.src = film.image;                                // affiche du film
            titre.textContent    = film.titre;                      // titre du film
            genres.textContent   = film.genre.join(', ');           // genres (séparés par des virgules avec join)
            duration.textContent = film['durée_minutes'] + ' min';  // durée du film
            age.textContent      = '-' + film.âge_minimum;          // age minimum
            if (film.avertissement_violence) {                      // Récupère 'warning'
                violence.textContent = '!';                         // remplace le contenu par "!"
                violence.classList.add('warning');                  // ajoute la class 'warning'
            } else {                                                // sinon
                violence.textContent = '';                          // (on vide)
                violence.classList.remove('warning');               // enlève la class 'warning'
            }

            // On convertit la durée en minute au format (x heure x minute)
            let heure   = Math.floor(film['durée_minutes'] / 60);   // On prend les heures
            let minutes = film['durée_minutes'] % 60;               // On garde les minutes restantes
            duration.textContent = '(' + heure + 'h' + minutes + ')'; // Modifie le résultat au nouveau format

            // On récupère la zone des séances et les modifie avec le JSON
            const listeSeances = carte.querySelector('.seance-content');

            

            let nbSeancesAffichees = 0;

            // Pour chaque séance du film on crée un bouton
            film['séances'].forEach(function (seance) {

                // ==============================================
                // Filtre LANGUE pour les séances 
                // ==============================================

                // Par défaut on affiche la séance (donc langueOK = true) et si on active le filtre langue on vérifie les langues des films
                let langueOK = true;                                                    // Affiche tous les films
                if (langueChoisie === "VF") {                                           // Si la langue choisie est 'VF'
                        langueOK = (seance.vf === true);                                // On affiche uniquement les films dont le champs "vf" est 'true'
                    } else if (langueChoisie === "VOSTFR") {                            // Si la langue choisie est 'VOSTFR'
                        langueOK = (seance.vost === true);                              // On affiche uniquement les films dont le champs "vostfr" est 'true'
                    } else if (langueChoisie === "VO") {                                // Si la langue choisie est 'VO'
                        langueOK = (seance.vf !== true && seance.vost !== true);        // On affiche uniquement les films dont les champs "vostfr" et "vf" ne sont pas 'true'
                    }
                if (!langueOK) { 
                    return;                                                             // Si le filtre 4k n'est pas activé on affiche toutes les séances
                }

                // ==============================================
                // Filtre 4K pour les séances 
                // ==============================================
                if (filtre4k === true && seance['4k'] !== true) {   // Si le filtre 4k est activé et que la séance n'est pas en 4K
                    return;                                         // On n'affiche pas les séance qui ne sont pas en 4K
                }

                // Chaque séance est dans une liste
                const li  = document.createElement('li');       // Chaque séance est dans une liste
                const btn = document.createElement('button');   // Bouton pour chaque horaire
                btn.className = 'btn-catalogue';                // Ajoute une class 'showtime' à chaque bouton
                btn.type = 'button';

                // On vérifie si le film est en IMAX ou 4DX ou 4K sinon on laisse vide
                let format = '';  // Vide si rien 
                if (seance.imax) { format = 'IMAX';}
                else if (seance['4D']) { format = '4DX';}
                else if (seance['4k']) { format = '4K';}

                /* Maintenant on peut créer le bouton de séance :
                on récupère les infos du film et on les met dedans
                avec les letiables et constantes déjà créées */

                // Prépare le contenu des boutons
                let contenu = "";                                                   

                // format (IMAX / 4DX / 4K)
                if (format) {
                    contenu += '<span class="badge-format">' + format + '</span>';
                }

                // On crée une div pour les horaires
                contenu += '<div class="line-hour">';

                    // Heure du film
                    contenu += '<strong class="hour">' + seance.horaire + '</strong>';

                    // VF / VOST
                    if (seance.vf === true) {
                        contenu += '<span class="tag">VF</span>';
                    }
                    else if (seance.vost === true) {
                        contenu += '<span class="tag">VOST</span>';
                    }

                // Fermeture de la div
                contenu += '</div>';

                // Picto handicap
                if (seance.handicap) {
                    contenu += '<img src="/assets/icons/handi-white.png" alt="pictogramme accessibilité" class="acc">';
                }

                // On applique les changements de 'contenu' au bouton principal
                btn.innerHTML = contenu;

                // Au clic, on enregistre et on va à la page suivante
                btn.addEventListener('click', function () {
                    // On récupère toute les données qui seront utilisé sur la page suivante
                    let selection = {
                        film: {
                            titre: film.titre,
                            image: film.image,
                            dureeMinutes: film['durée_minutes'],
                            genres: film.genre,
                            ageMinimum: film['âge_minimum']
                        },
                        seance: {
                            horaire: seance.horaire,
                            vf: seance.vf,
                            vost: seance.vost,
                            imax: seance.imax,
                            k4: seance['4k'],
                            d4: seance['4D'],
                            salle: seance.salle,
                            libres: seance.libres,
                            fin: seance.fin
                        }
                    };

                    // -- Sauvegarde dans le localStorage (pour récupération sur la page suivante)
                    try {
                        localStorage.setItem('currentSelection', JSON.stringify(selection));
                    } catch (e) {
                        console.error('Impossible de sauvegarder la sélection', e);
                    }

                    // Navigation vers la page "Vos places"
                    window.location.href = pageSuivante;
                });

                li.appendChild(btn);             // On met le bouton dans la liste
                listeSeances.appendChild(li);    // On ajoute la séance à la carte

                // On ajoute chaque séance qui a le filtre coespondant
                nbSeancesAffichees++;
            });

            // Si aucune séance ne correspond aux filtres, on n'affiche pas le film
            if (nbSeancesAffichees === 0) {
                return;
            }

            conteneur.appendChild(carte);   // On ajoute la carte complète dans la page
        });
    }
});
