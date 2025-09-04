document.addEventListener('DOMContentLoaded', function () {
    const pageSuivante = 'merci.html';
    let raw = localStorage.getItem('currentSelection');
    if (!raw) return;

    let selection = JSON.parse(raw);
    let url = (selection.film.image);
    let poster = selection.film.image;

    /* ============================================================================================================
            Colonne de gauche
    ============================================================================================================ */

    let colLeft = document.querySelector('.col-left');
    let filmContent = document.querySelector('.film-content');
    let bg = document.createElement('div');
    bg.className = 'col-left-bg';
    bg.style.backgroundImage = 'url("' + url + '")';
    colLeft.prepend(bg);

    if (filmContent) {
        /* ===========================
            Affiche du film
        =========================== */
        let img = document.createElement('img');            // Crée une balise 'img'
        img.src = poster;                                   // Récupère le chemin de l'image
        img.alt = selection.film.titre;                     // Donne l'alt de l'image   
        img.className = 'film-poster';                      // Class CSS de l'image

        /* ===========================
            Titre du film
        =========================== */
        let h2 = document.createElement('h2');              // Crée une balise 'h2'
        h2.textContent = selection.film.titre               // Donne le champs avec le titre du film
        h2.className = "film-titre"                         // Class CSS du film

        /* ===========================
            Bouton pour changer de film
        =========================== */

        let link = document.createElement('a');             // Crée une balise 'a'
        link.textContent = 'Changer de film';               // Donne le champs de la balise 
        link.href = 'catalogue.html';                       // Donne le chemin de redirection
        link.className = 'btn-film';                        // Class CSS

        /* ===========================
            Seance du film
        =========================== */

        let seance = document.createElement('div');         // Crée une nouvelle 'div'
        seance.className = 'seance-container';              // Donne la class CSS

        let langue = "VO";                                  // Par défaut la langue du film sera "VO"
            if (selection.seance.vf === true) {             // Si dans le JSON le champs 'vf' est true
            langue = "VF";                                  // La langue devient "VF"
            } else if (selection.seance.vost === true) {    // Sinon si dans le JSON le champs 'vost' est true
            langue = "VOSTFR";                              // La langue devient "VOSTFR"
            }

        // On change le contenue dans seats.HTML
        seance.innerHTML =                                                                      
        '<div class="seance-content">' +                                                        
            '<h3>Séance</h3>' +                                                                 
            '<div class="seance-horraire">' +
                '<div class="seance-horraire-content">' +
                    '<p>' + selection.seance.horaire + '</p>' +
                    '<p>' + langue + '</p>' +
                '</div>' +
                '<p class="seance-fin">Fin prévue : ' + selection.seance.fin + '</p>' +
            '</div>' +
        '</div>';

        // On applique tous dans le conteneur filmContent ('film-content')
        filmContent.appendChild(img);
        filmContent.appendChild(h2);
        filmContent.appendChild(link);
        filmContent.appendChild(seance);

        /* ============================================================================================================
            Colonne de DROITE
        ============================================================================================================ */

        const colRight = document.querySelector(".col-right");
        if (colRight) {
        // Top bar
        const topBar = document.createElement("div");
        topBar.className = "top-bar-left";
        topBar.innerHTML =
            '<div class="top-bar-content">' +
                '<p>Salle ' + selection.seance.salle + '</p>' +
                '<img src="/assets/icons/handi-black.png" alt="Accès PMR">' +
            '</div>' +
            '<div class="btn-primary top-bar-right">' +
                '<img class="left-arrow" src="/assets/icons/fleche1-droite.png" alt="Flèche">' +
                '<a href="snacks.html">Retour</a>' +
            '</div>';

        // Titre
        const title = document.createElement('div');
        title.className = "payement-title";
        title.innerHTML = '<h2 class="main-title">Paiement sécurisé</h2>';

        document.addEventListener('click', function (e) {
        const form = document.querySelector('.paiement-carte');

        if (form.contains(e.target)) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
        });


        // Injection (ordre : top-bar -> titre -> paiement)
        colRight.prepend(topBar);                          
        const payment = document.querySelector('.paiement-box'); 
        colRight.insertBefore(title, payment);
        }

        /* ==================================
            Function pour transformer un nombre au format x.xx €
        ================================== */

        function euro(n){ 
            return parseFloat(n).toFixed(2) + ' €';
        }

        /* ==================================
            Fonction pour CALCULER le total (tarifs + snacks) depuis le localStorage
        ================================== */

        function calcTotalPaiement() {
            // On récupère la sélection de l'utilisateur (tarifs)
            let sel = {};
            try { 
                sel = JSON.parse(localStorage.getItem('currentSelection')) || {};
            } catch(err) { 
                sel = {};
            }
            let totalTarifs = 0;
            if (sel.tarifs && typeof sel.tarifs.total === 'number') {
                totalTarifs = sel.tarifs.total;
            }

            // On récupère le panier snacks
            let panier = {};
            try { 
                panier = JSON.parse(localStorage.getItem('panierSnacks')) || {};
            } catch(err) { 
                panier = {};
            }

            let totalSnacks = 0;
            for (let p in panier) {
                const item = panier[p];
                totalSnacks += (parseFloat(item.prix) || 0) * (parseInt(item.qty, 10) || 0);
            }

            return totalTarifs + totalSnacks;
        }

        /* ==================================
            Fonction pour METTRE À JOUR l'affichage du total dans le bandeau
        ================================== */
        
        function UpdateTotalPaiement() {
            const recapTotal = document.getElementById('recap-total');   // Récupère l'id 'recap-total'
            if (!recapTotal) return;

            const total = calcTotalPaiement();                           // Calcule le total général (tarifs + snacks)
            recapTotal.innerHTML =                                       // Met à jour le contenu du <p id="recap-total">
                '<span class="total">Total à régler</span>' +
                '<span>' + euro(total) + '</span>';                      // Affiche le total en euros avec la fonction euro()
        }

        /* ==================================
            Bandeau bas : Total + Continuer
        ================================== */

        const recapBar = document.createElement('div');
        recapBar.id = 'mes-tarifs';
        recapBar.innerHTML =
            '<div class="recap-container">' +
                '<p id="recap-total">' +
                    '<span class="total">Total à régler</span> ' +
                    '<span class="total-value">0.00 €</span>' +
                '</p>' +
                '<a class="btn-continuer" href="/' + pageSuivante + '">Continuer</a>' +
            '</div>';

        if (colRight) colRight.appendChild(recapBar);

        // Met à jour le montant dès l’arrivée sur la page
        UpdateTotalPaiement();
    }
});