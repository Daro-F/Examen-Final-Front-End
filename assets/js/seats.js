document.addEventListener('DOMContentLoaded', function () {
    const pageSuivante = 'tarifs.html';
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

        let colRight = document.querySelector(".col-right");

        if (colRight) {

            let topBar = document.createElement("div");
            topBar.className = "top-bar-left";
            topBar.innerHTML = 
            '<div class=top-bar-content>' +
                '<p>Salle ' + selection.seance.salle + '</p>' +
                '<img src="/assets/icons/handi-black.png" alt="Pictogramme handicapaciteaciteé noir">' +
            '</div>' +
            '<div class="btn-primary top-bar-right">' +
                '<img class="left-arrow" src="/assets/icons/fleche1-droite.png" alt=""></img>' +
                '<a href=catalogue.html>Retour</a>' +
            '</div>';

            let libre = selection.seance.libres

            let title = document.createElement('div');
            title.className = "seats-title";
            title.innerHTML =
            '<h1>Selectionné vos places</h1>' +
            '<p>' + libre + ' places libres</p>';


            // On ajoute en haut de la colonne de droite
            colRight.appendChild(topBar);
            colRight.appendChild(title);

            /* ======================================================
                Gestion des places
            ====================================================== */
            
            /* ===========================
                Configuration des pictos
            =========================== */

            let free = '/assets/icons/siege-jaune.png';      // Libre
            let selected = '/assets/icons/siege-vert.png';   // Ma place
            let taken = '/assets/icons/siege-gris.png';      // Déjà réservé
            let pmr = '/assets/icons/handi-white.png';       // Place handicapé

            /* ===========================
                Paramètres de la salle
            =========================== */

            
            /* On va générer toute "la salle" jusqu’à une capacité max fixée à 330 (16 lignes *(3 colonnes + 3 colonne + 16 colonne))
            Le JSON ne donne que le nombre de places encore "libres" (selection.seance.libres)
            On limite cette valeur à la capacité puis on calcule : "places occupées" = capacité - place libres
            On crée une image pour chaque place :
                - les places déjà "occupées" en gris (non cliquables)
                - les places "libres" en jaune (cliquables et passent en vert quand on clique)
            Pas sur que ce soit la meilleur méthode mais on moins on avance
            */

            let seatsLignes = 15;    // Nombre de lignes
            let seatsLeft = 3;       // Colonne de gauche des siges
            let seatsCentre = 16;    // Colonne du centre des siges
            let seatsRight = 3;      // Colonne de froite des siges
            let capacite = seatsLignes * (seatsLeft + seatsCentre + seatsRight); // Calcul pour la capicité de la salle ()

            // On enlève 6 places au total :
            // - 4 vides sur la 1ère ligne du bloc central (2 au début + 2 à la fin)
            // - 1 vide sur la dernière ligne à gauche (1ère image)
            // - 1 vide sur la dernière ligne à droite (dernière image)
            let capaciteTotal = capacite - 6;

            // On récupère depuis le JSON le nombres de places libres
            let libres = (selection.seance.libres);   // Nombre de places libres (depuis le JSON)
            let placeOccupe = capaciteTotal - libres; // Le nombre de place occupée correspond au nombres de places total - celle deja reservé

            /* ===========================
                Conteneur principal
            =========================== */

            let seatContainer = document.querySelector('.seat-container');  // Récupère la div 'seat-containeur'  

            title.insertAdjacentElement('afterend', seatContainer);
            
            // On vide le conteneur avant de le remplir
            seatContainer.innerHTML = '';

            let leftCol   = document.createElement('div');  // Crée une div pour la colonne de gauche
            let centerCol = document.createElement('div');  // Crée une div pour la colonne du centre
            let rightCol  = document.createElement('div');  // Crée une div pour la colonne de droite

            leftCol.className   = 'col-left-seats';         // Class pour la colonne de gauche
            centerCol.className = 'col-center-seats';       // Class pour la colonne du centre
            rightCol.className  = 'col-right-seats';        // Class pour la colonne de droite

            // Applique les changements dans le conteneur parent ('seat-container')
            seatContainer.appendChild(leftCol);             
            seatContainer.appendChild(centerCol);
            seatContainer.appendChild(rightCol);

            /* ===========================
                Fonction pour crée un siège
            =========================== */

            function createSeat(nouvellePlace) {
            let seat = document.createElement('div');               // Crée un première div
            seat.className = 'seat';                                // Class de cette div
            let img = document.createElement('img');                // Crée une balise image
            img.alt = "Pictograme d'un siège de couleur orange";    // Remplis l'alt de cette image

            /* Pour le moment on garde une logique d'afficher les places occupé a la suite
            puisque le JSON ne donnent pas de numéro de place déjà prise
            On pourrait rendre les places occupé alléatoire ?
            */
            
            if (nouvellePlace < placeOccupe) {                       // Si la place actuelle est inferieur au nombre de place occupé
                img.src = taken;                                     // Affiche le pictogramme siège GRIS (occupé)
                seat.dataset.state = 'taken';                        // On utilise le data-state = 'taken' pour rendre non cliquable le picto
            } else {                                                 // Sinon : place LIBRE
                img.src = free;                                      // Affiche le pictogramme siège JAUNE (libre)
                seat.dataset.state = 'free';                         // Change le data-state en 'free'
                seat.addEventListener('click', function () {         // On écoute le clic
                    let img = this.querySelector('img');             // Récupère la balise <img>
                    let dataState = this.dataset.state;              // État courant

                    if (dataState === 'free') {                      // Libre -> je sélectionne
                        this.dataset.state = 'mine';
                        img.src = selected;                          // Devient VERT (ma place)
                    } else if (dataState === 'mine') {               // Sinon l'inverse
                        this.dataset.state = 'free';
                        img.src = free;
                    }
                    updateLegend();                                  // Mis a jour du compteur
                    saveSelectedSeats();                             // Sauvegarder les sièges séectionnés
                });
            }

            // Attribut un id a chaque nouveau suège
            seat.dataset.seatId = String(nouvellePlace);
            seat.dataset.code = 'S' + String(nouvellePlace)

            seat.appendChild(img);  // Ajoute l’image à l’élément parent
            return seat;            // Retourne l’élément <div> seat
            }

            /* ===========================
                Génératon du plan de salle
            =========================== */

            let nouvellePlace = 0;                                        // Compteur des places (sert à savoir si la place est occupée ou libre)
            for (let r = 0; r < seatsLignes; r++) {                       // Boucle principale : on génère la salle ligne par ligne

                /* ===========================
                    Colonne de gauche
                =========================== */

            for (let c = 0; c < seatsLeft; c++) {                         // On parcourt chaque colonne de la partie gauche
                if (r === seatsLignes - 1 && c === 0) {                   // Si on est sur la dernière ligne et sur la 1ère image
                    let empty = document.createElement('div');            // On crée une case vide (pas d'image)
                    empty.className = 'seat-empty';                       // Class CSS de la case vide
                    leftCol.appendChild(empty);                           // On ajote la case vide (on ne met pas a jour le compteur)
                } else {                                                  // Sinon on met une place "normale"
                    leftCol.appendChild(createSeat(nouvellePlace));       // On crée un siège et on l’ajoute
                    nouvellePlace = nouvellePlace + 1;                    // On met à jour le compteur (on met a jour le compteur)
                }
            }

                /* ===========================
                    Colonne du CENTRE
                =========================== */

                for (let c = 0; c < seatsCentre; c++) {                   // On parcourt chaque colonne de la partie centrale

                    /* Pour respecter la maquette on va devoir crée une boucle spécifique pour
                    que quand on est sur la 1ère ligne du centre et sur les 2 premières ou les 2 dernières colonnes
                    on crée une case vide (pas d'image)
                    */

                    if (r === 0 && (c < 2 || c >= seatsCentre - 2)) {           // Si on est sur la 1ère ligne du centre et sur les 2 premières ou les 2 dernières colonnes
                        let empty = document.createElement('div');              // On crée une "case vide"
                        empty.className = 'seat-empty';                         // Class CSS de la case vide (elle n'affichera rien)
                        centerCol.appendChild(empty);                           // On ajoute la case vide (on ne met pas a jour le compteur)

                    } else if (r === 0) {                                       // Sinon si on est toujours sur la 1ère ligne et sur les 2 premières ou les 2 dernières colonnes
                        let seat = document.createElement('div');               // On crée une nouvelle div
                        seat.className = 'picto-pmr seat';                      // Class CSS "PMR" pour l’affichage
                        let img = document.createElement('img');                // On crée l’image à l’intérieur
                        img.alt = "Pictograme d'un siège de couleur blanc";     // Alt de l’image
                        img.src = pmr;                                          // On met le picto PMR
                        seat.dataset.seatId = 'pmr-' + String(nouvellePlace);   // On donne un id a ce siège
                        seat.dataset.code   = 'PMR-' + String(nouvellePlace);


                        // On rend le picto PMR cliquable pour changer la couleur

                        seat.addEventListener('click', function(){                  // On écoute le clic sur le conteneur PMR
                            if (this.classList.contains('picto-pmr-selected')) {    // Si déjà "sélectionné"
                                this.classList.remove('picto-pmr-selected');        // On enlève la Class "sélectionné"
                                this.classList.add('picto-pmr');                    // On ajoute la Class "non sélectionné"
                            } else {                                                // Sinon (il était "non sélectionné")
                                this.classList.remove('picto-pmr');                 // On enlève la Class "non sélectionné"
                                this.classList.add('picto-pmr-selected');           // On ajoute la Class "sélectionné" 
                            }
                            updateLegend();                                 // Mis a jour du compteur
                            saveSelectedSeats()                             // Sauvegarde 
                        });

                        seat.appendChild(img);                              // On met l’image dans le conteneur
                        centerCol.appendChild(seat);                        // On ajoute le PMR dans la colonne centrale
                        nouvellePlace = nouvellePlace + 1;                  // On met a jour le nombre de place

                    } else {                                                // Sinon on est ni sur la 1ère ligne et ni sur les 2 premières ou les 2 dernières colonnes
                        centerCol.appendChild(createSeat(nouvellePlace));   // On crée un siège normal (libre/occupé selon le compteur)
                        nouvellePlace = nouvellePlace + 1;                  // On met a jour le nombre de place (on a ajouté une place)
                    }
                }

                /* ===========================
                    Colonne de DROITE 
                =========================== */

                for (let c = 0; c < seatsRight; c++) {                  // On parcourt chaque colonne de la partie droite
                    if (r === seatsLignes - 1 && c === seatsRight - 1) { // Si on est sur la dernière ligne et sur la dernière image
                        let empty = document.createElement('div');      // On crée une case vide
                        empty.className = 'seat-empty';                 // Class CSS de la case vide
                        rightCol.appendChild(empty);                    // On ajoute la case vide (on ne met pas a jour le compteur)
                    } else {                                            // Sinon on met une place "normale"
                        rightCol.appendChild(createSeat(nouvellePlace)); // On crée un siège et on l’ajoute
                        nouvellePlace = nouvellePlace + 1;              // On met à jour le compteur (on met a jour le compteur)
                    }
                }
            }

            /* ===========================
                Bandeau "Écran" (bas)
            =========================== */

            let screen = document.createElement('div');     // Crée le conteneur
            screen.className = 'screen-wrap';               // Class CSS du conteneur

            // On ajoute 2 barres + le texte "Écran"
            screen.innerHTML =
            '<span class="screen-line"></span>' +           // Barre gauche
            '<p class="screen-label">Ecran</p>' +           // Titre
            '<span class="screen-line"></span>';            // Barre droite

            // On place le bandeau sous le plan de salle
            seatContainer.insertAdjacentElement('afterend', screen);

            /* ======================================================
                Gestion du localStorage pour sauvegarder les place choisies
            ====================================================== */

            /* ===========================
                Sauvegarde des sièges
                séléctionné
            =========================== */

            /*
            Pour gérer la sauvegarde des sièges séléctionné il faut d'abord vérifié si une sélection a été faite
            Donc on utilise currentSelection dans un localStorage pour vérifié.
            Si une sauvegarde existe :
                - On renvoie la sélection en objet JSON
            Sinon:
                - On retourne null (donc aucune sauvegarde)
            */
            function lireReservation() {
                let sauvegarde = localStorage.getItem('currentSelection');          
                if (sauvegarde) {                          // Si une sauvegarde existe dans le localStorage
                    return JSON.parse(sauvegarde);         // on la renvoie en objet JSON
                } else {                                   // Sinon
                    return null;                           // on renvoie null (aucune sauvegarde trouvée)
                }

            }

            /* 
            On veut sauvegarder la sélection pour la retrouver même après un changement de page
            Le localStorage ne lit que les chaines de caractères donc il faut transformer l'objet
            On peut utiliser "currentSelection" pour savoir qu'elle siège a été choisi
            Donc on veut stocké l'objet 'obj', convertit en texte
            */

            // Fonction pour convertir un objet en texte
            function ecrireReservation(obj) {
                localStorage.setItem('currentSelection', JSON.stringify(obj));  
            }

            /* ===========================
                Récupère la liste des IDs 
                de sièges sélectionnés
            =========================== */

            /*
            Maintenant qu'on peut sauvegarder un objet, il faut pouvoir récupérer les ids des sièges
                Pour ça, on va parcourir tous les sièges sélectionnés :
                    - les sièges normaux (classe .seat avec data-state="mine")
                    - les sièges PMR (classe .picto-pmr-selected)
                On récupère leur data-seat-id et on les stocke dans un tableau.
                Ce tableau d'ids sera utilisé plus tard pour reconstruire la sélection,
                même si on change de page ou qu'on recharge.
            */

            // Fonction pour récupérer les ids des sièges sélectionnées
            function getSelectedSeatIds() {
                let ids = [];

                // Sièges "verts" (sélectionnés normalement)
                document.querySelectorAll('.seat[data-state="mine"]').forEach(function(seat){
                    if (seat.dataset.seatId) {
                        ids.push(seat.dataset.seatId);
                    }
                });

                // Sièges PMR sélectionnés (ils portent la classe .picto-pmr-selected)
                document.querySelectorAll('.picto-pmr-selected').forEach(function(seatPMR){
                    if (seatPMR.dataset.seatId) {
                        ids.push(seatPMR.dataset.seatId);
                    }
                });

                return ids;
            }


            /* ===========================
                Sauvegerder le total des sièges
                sélectionnée et leurs ids
            =========================== */

            /*
            Maintenant qu'on connait qu'elle siège a été sélectionné (via la data-seat-id),
            il faut qu'on compte le nombre de sièges sélectionné.
            Donc on récupère tous les 'data-state="mine"' pour les sièges "normaux"
            Toutes les class "picto-pmr-selected" pour les sièges 'pmr'
            Puis on met a jour la sélection avec le nombre de sièges trouvé
            */

            // Fonction pour sauvegarder tous les sièges sélectionnés
            function saveSelectedSeats() {
                let currentReservation = lireReservation();
                if (!currentReservation) return;

                const normalSeatsCount = document.querySelectorAll('.seat[data-state="mine"]').length;  // Nombre de sièges normaux sélectionnés
                const pmrSeatsCount = document.querySelectorAll('.picto-pmr-selected').length;          // Nombre de sièges pmr sélectionnés

                // Total des sièges sélectionnés (sièges normaux + sièges PMR)
                const totalSelectedSeats = normalSeatsCount + pmrSeatsCount;                          

                // On met à jour la réservation
                currentReservation.total_seats = totalSelectedSeats;     
                currentReservation.selected_seat_ids = getSelectedSeatIds();
                currentReservation.places_list = getSelectedSeatCodes();
                currentReservation.places_total = totalSelectedSeats;

                // On utilise ecrireReservation avec notre selection en paramètre pour transformer notre résultat en chaine de caractères
                ecrireReservation(currentReservation);
            }

            /* ===========================
                Restaure les sièges sélectionnés
                à partir de leur ids
            =========================== */

            /*
            On peut maintenant afficher les sièges sélectionné lors d'un retour en arrière
            Il suffie de récupérer l'id et vérifié si il fait partie de ceux sauvegarder
            */

            // Fonction pour afficher les sièges sélectionnées si on les as réservé
            function restoreSelectedSeats(ids) {
                if (!ids || !ids.length) return;    // Si pas de sièges touvée, on stop

                ids.forEach(function(id){
                    // PMR
                    if (String(id).indexOf('pmr-') === 0) {                                     // Si l'ID commence par "pmr-", alors c'est un siège PMR.
                        let pmr = document.querySelector('.seat[data-seat-id="' + id + '"]');   // On récupère le siège par son attribut data-seat-id
                        if (pmr) {                                                              // Si on le trouve                        
                            pmr.classList.remove('picto-pmr');                                  // On enlève la class 'de base'
                            pmr.classList.add('picto-pmr-selected');                            // On ajoute la class 'selctionné'
                        }
                        return;                                                                 // on passe au suivant
                    }

                    // Sièges normaux
                    let seat = document.querySelector('.seat[data-seat-id="' + id + '"]');      // On récupère le siège par son attribut data-seat-id
                    if (seat.dataset.state === 'free') {                                        // Si son data-state est "free"
                        seat.dataset.state = 'mine';                                            // On change le state en "mine"
                        let img = seat.querySelector('img');                                    // On récupère l'image
                        img.src = selected;                                                     // On change la source de l'image avec celle de siège selectionné (vert)
                    }
                });
            }

            /* ===========================
                Légende + compteur
            =========================== */

            // On crée le conteneur de la légende
            let legend = document.createElement('div');
            legend.className = 'legend-wrap';

            // On rempli la légende (gauche = icônes, droite = compteur)
            legend.innerHTML =
            '<div class="legend-left">' +
                '<div class="legend-item"><img src="/assets/icons/siege-vert.png" alt="Mes places"><span>Mes places</span></div>' +
                '<div class="legend-item"><img src="/assets/icons/siege-jaune.png" alt="Places libres"><span>Places libres</span></div>' +
                '<div class="legend-item"><img src="/assets/icons/siege-gris.png" alt="Places occupées"><span>Places occupées</span></div>' +
            '</div>' +
            '<div class="legend-right"><span id="legend-count">0 place réservée</span></div>';

            // On place la légende sous le bandeau "Écran"
            screen.insertAdjacentElement('afterend', legend);

            /* ===========================
                MAJ du compteur
            =========================== */

            // Fonction pour compter les places sélectionnées
            function updateLegend(){
                let verts = document.querySelectorAll('.seat[data-state="mine"]').length;
                let pmrSel = document.querySelectorAll('.picto-pmr-selected').length;
                let total = verts + pmrSel;

                // Met a jour le compteur de places
                let label = document.getElementById('legend-count');
                if (label) {
                    if (total === 0) { 
                        label.textContent = '0 place réservée'; 
                    } else if (total === 1) { 
                        label.textContent = '1 place réservée'; 
                    } else { 
                        label.textContent = total + ' places réservées'; }
                }

                // Active / désactive le bouton
                if (total > 0) {
                    cta.disabled = false;
                    cta.classList.remove('is-disabled');
                } else {
                    cta.disabled = true;
                    cta.classList.add('is-disabled');
                }
                cta.disabled = (total === 0);
                cta.classList.toggle('is-disabled', total === 0);
            }

            // Fonction pour récupèrer les codes des sièges cochés
            function getSelectedSeatCodes() {
            //On récupère tous les sièges qui ont l'état "mine"
            let seats = document.querySelectorAll('.seat[data-state="mine"]');  // Tous les sièges choisis
            let codes = [];                                                     // On prépare un tableau vide qui va contenir les codes des sièges

            // Pour chaque siège sélectionné
            seats.forEach(function(seat) {
                // On prend uniquement le code principal (data-code ou data-seat)
                if (seat.dataset.code) {                        // Si le siège possède un attribut "data-code"
                codes.push(seat.dataset.code);                  // On ajoute ce code dans le tableau
                } else if (seat.getAttribute('data-seat')) {    // Sinon, si le siège possède un attribut "data-seat"
                codes.push(seat.getAttribute('data-seat'));     // On ajoute ce code dans le tableau
                }
            });

            // On retourne la liste finale des codes de sièges choisis
            return codes;
            }


            /* ===========================
                Bouton "Réserver mes places"
            =========================== */

            // On crée le bouton
            let cta = document.createElement('button');           // Crée le bouton
            cta.type = 'button';                                  // Type bouton
            cta.className = 'reserve-cta is-disabled';            // Class CSS + état désactivé par défaut
            cta.disabled = true;                                  // Désactivé (aucune place sélectionnée)
            cta.innerHTML =
            '<span class="reserve-cta__txt">Réserver mes places</span>' +
            '<img class="reserve-cta__arrow" src="/assets/icons/fleche2-droite.png" alt="">';

            // On place le bouton sous la légende
            legend.insertAdjacentElement('afterend', cta);

            /* ===========================
                Restauration des sièges mémorisés (si présent)
            =========================== */

            /*
            Maintenant on peut restauré une selction
            D'abord on utilise lireReservation() pour connaitre les siège selectionné
            Puis extrait la liste des ids des sièges (selected_seat_ids)
            Si la liste est valide (le tableau rendu n'est pas vide), on appele restoreSelectedSeats(ids),
            avec ids en paramètres (liste des ids selectionnées) pour mettre a jour le visuel
            */

            function restoreSeatSelectionFromStorage() {

                const reservation = lireReservation();
                if (!reservation) return;

                const { selected_seat_ids: seatIds } = reservation;
                if (!Array.isArray(seatIds) || seatIds.length === 0) return;

                restoreSelectedSeats(seatIds);
                updateLegend();
            }
            // Au chargement de la page
            restoreSeatSelectionFromStorage();

            /* ===========================
                Action au clic du bouton "Réserver mes places"
            =========================== */
            cta.addEventListener('click', function(){

                if (cta.disabled) {                         
                    return;   // Si le bouton est désactivé, on stop
                } else {

                    /* ===========================
                        Sauvegarde du nombre de places sélectionnées
                    =========================== */

                    function getSelectedCount() {
                        let placeSelectionne = document.querySelectorAll('.seat[data-state="mine"]').length;
                        let pmrSelectionne = document.querySelectorAll('.picto-pmr-selected').length;
                        return placeSelectionne + pmrSelectionne;
                    }

                    let choix = getSelectedCount();                                             // Récupère le total des places choisies
                    let sauvegarde = localStorage.getItem('currentSelection');                  // Vérifie si une sélection existe déjà
                    if (sauvegarde) {
                        let selection = JSON.parse(sauvegarde);                                 // Transforme la chaîne JSON en objet JS
                        selection.places_total = choix;                                         // Ajoute ou modifie la clé "places_total"
                        selection.places_list  = getSelectedSeatCodes();                        // Récupère la liste des sièges choisi
                        localStorage.setItem('currentSelection', JSON.stringify(selection));    // Réécrit l’objet complet dans le localStorage
                    }

                    /* ===========================
                        Redirection vers la page suivante
                    =========================== */
                    window.location.href = pageSuivante;
                }
            });
        }
    }
});