document.addEventListener('DOMContentLoaded', function () {
    const pageSuivante = 'paiement.html';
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
            '</div>' +
            '<div class="btn-primary top-bar-right">' +
                '<img class="left-arrow" src="/assets/icons/fleche1-droite.png" alt="Flèche">' +
                '<a href="/index.html">Acceuil</a>' +
            '</div>';

        // Titre
        const title = document.createElement('div');
        title.className = "seats-title";
        title.innerHTML = '<h2>Merci pour votre réservation</h2>';

        // Injection
        colRight.appendChild(topBar);
        colRight.appendChild(title);

            /* ============================================================================================================
                    Récapitulatif (Ticket)
            ============================================================================================================ */

            /* ===========================
                Helpers (format / total)
            =========================== */
            function euro(n){ 
                return (parseFloat(n) || 0).toFixed(2) + ' €';
            }

            function calcTotalFinal() {
                // Total tarifs
                let sel = {};
                try { sel = JSON.parse(localStorage.getItem('currentSelection')) || {}; } catch(e){ sel = {}; }
                const totalTarifs = sel.tarifs && typeof sel.tarifs.total === 'number' ? sel.tarifs.total : 0;

                // Total snacks
                let panier = {};
                try { panier = JSON.parse(localStorage.getItem('panierSnacks')) || {}; } catch(e){ panier = {}; }
                let totalSnacks = 0;
                for (const k in panier) {
                    const p = panier[k];
                    totalSnacks += (parseFloat(p.prix) || 0) * (parseInt(p.qty, 10) || 0);
                }
                return totalTarifs + totalSnacks;
            }

            /* ===========================
                Données à afficher
            =========================== */
            const cinemaNom   = (selection.cinema && selection.cinema.nom) ? selection.cinema.nom : 'Pathé Lyon Bellecour';
            const filmTitre   = selection.film && selection.film.titre ? selection.film.titre.toUpperCase() : 'FILM';
            const salleLabel  = selection.seance && selection.seance.salle ? selection.seance.salle : '—';
            const seanceHeure = selection.seance && selection.seance.horaire ? selection.seance.horaire : '—';

            // Langue
            let langueTxt = 'VO';
            if (selection.seance && selection.seance.vf === true)   langueTxt = 'VF';
            if (selection.seance && selection.seance.vost === true) langueTxt = 'VOSTFR';

            /* ===========================
                Sièges (avec ta logique)
            =========================== */

            let sieges = '—';

            // 1) Priorité à la liste prête à afficher que tu sauvegardes : selection.places_list
            if (selection.places_list && Array.isArray(selection.places_list) && selection.places_list.length) {
                sieges = selection.places_list.join(', ');

            // 2) Sinon, on tente via les ids sauvegardés (selected_seat_ids)
            //    -> on affiche tel quel (ex: "S12", "PMR-3") pour rester cohérent avec tes data-code
            } else if (Array.isArray(selection.selected_seat_ids) && selection.selected_seat_ids.length) {
                sieges = selection.selected_seat_ids
                    .map(function (id) { return (typeof id === 'string') ? id.toUpperCase() : String(id); })
                    .join(', ');

            // 3) Fallback : ancien champ si tu l’avais ailleurs (compat)
            } else if (selection.places && Array.isArray(selection.places) && selection.places.length) {
                sieges = selection.places.join(', ');
            }


            // Total
            const totalFinal = euro(calcTotalFinal());

            /* ===========================
                Construction HTML
            =========================== */
            const recapWrap = document.createElement('section');
            recapWrap.className = 'recap-final';

            recapWrap.innerHTML =
                '<div class="ticket">' +
                    // Logo Pathé optionnel (si tu l’as en assets)
                    '<div class="ticket-logo">' +
                        '<img src="/assets/images/logo/cine-pathe-logo.jpg" alt="Pathé">' +
                    '</div>' +

                    '<div class="ticket-card">' +
                        '<h3 class="ticket-cinema">' + cinemaNom + '</h3>' +


                        '<ul class="ticket-infos">' +
                            '<li class="ticket-film-title"><strong>' + filmTitre + '</strong></li>' +
                            '<li><strong>Séance</strong> <span>' + seanceHeure + ' ' + langueTxt + '</span></li>' +
                            '<li><strong>Salle</strong> <span>' + salleLabel + '</span></li>' +
                            '<li><strong>Sièges</strong> <span>' + sieges + '</span></li>' +
                            '<li><strong>Total</strong> <span>' + totalFinal + '</span></li>' +
                        '</ul>' +

                        // QR code (mets ton image dans les assets)
                        '<div class="ticket-qr">' +
                            '<img src="/assets/images/logo/qr-code.png" alt="QR code billet">' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<p class="ticket-note">L équipe de votre cinéma Pathé vous souhaite une bonne séance !</p>';

            colRight.appendChild(recapWrap);

        }
    }
});