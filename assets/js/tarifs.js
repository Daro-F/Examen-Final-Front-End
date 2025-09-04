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
                '<a href=seats.html>Retour</a>' +
            '</div>';

            let title = document.createElement('div');
            title.className = "seats-title";
            title.innerHTML =
            '<h2>Selectionné vos tarifs</h2>';


            // On ajoute en haut de la colonne de droite
            colRight.appendChild(topBar);
            colRight.appendChild(title);
            /* ===================================================================
                Formulaire des tarifs (Modification selon l'heure de la séance)
            =================================================================== */

            /* 
            Dans un premier temps on va récupérer l'heure prévu de la séance dans le JSON
            Si cette heure est inférieur a 12H (on doit convertir 12H en nombre entier donc '12')
            On modifie :
                - Dans le form, le <span> 'Matin' deviens 'Aprés-Midi'
                - Le tarif de la séance (Matin = 9.90€) deviens (Après-Midi = 11.90€)
                - L'id du tarif 'matin' (pour le récupérer dans le total) deviens 'aprem'
            Sinon on est le matin
            Puis on applique dans le innerHTML
            */

            /* ===========================
                Paramètre pour afficher le prix 
                de la séance selon l'heure
            =========================== */

            let horraireSeance = selection.seance.horaire;      // Récupère l'heure de la séance
            let heure = parseInt(horraireSeance)                // Convertie l'heure récupérer en nombre entier
            let isMatin = (heure < 12);                         // Si l'heure récuperer est inférieur a 12(H) passe dans la variable 'isMatin'
            
            // Prix de la séance
            let prixMatin = 9.90;   // Prix de la séance en matiné
            let prixAprem = 11.90;  // Prix de la séance dans l'aprem

            let tarifFilm = '';

            // Changement du innerHTML selon si la séance est la matin ou l'après midi
            if (isMatin) {
                tarifFilm = 
                    '<div class="tarif-row" data-id="matin" data-prix=' + prixMatin + '>' +
                        '<span class="tarif-label">Matin</span>' +
                        '<div class="tarif-ctrl">' +
                            '<button type="button" class="minus"><img src="/assets/icons/bouton-moins.png" alt="Bouton moins orange"></button>' +
                            '<output class="qty"></output>' + 
                            '<button type="button" class="plus"><img src="/assets/icons/bouton-plus.png" alt="Bouton plus orange"></button>' +
                        '</div>' +
                    '</div>';
            } else {
                tarifFilm = 
                '<div class="tarif-row" data-id="matin" data-prix=' + prixAprem + '>' +
                        '<span class="tarif-label">Après-Midi</span>' +
                        '<div class="tarif-ctrl">' +
                            '<button type="button" class="minus"><img src="/assets/icons/bouton-moins.png" alt="Bouton moins orange"></button>' +
                            '<output class="qty"></output>' + 
                            '<button type="button" class="plus"><img src="/assets/icons/bouton-plus.png" alt="Bouton plus orange"></button>' +
                        '</div>' +
                    '</div>';
            }

            /* ===========================
                Formulaire du choix des places
            =========================== */


            let form = document.createElement('form');      // Crée l'élément form

            // Structure du form
            form.innerHTML =
            '<div class="tarifs-box">' +
                '<div class="cinepass">' +
                    '<div class="cinepass-actions">' +
                    '<img class="cine-pass" src="/assets/images/logo/menu-pass.png" alt="Image du pass ciné de pathé">' +
                        '<input id="cinepass" name="cinepass" type="text" placeholder="Ajoutez votre CinéPass ou code promo…" />' +
                        '<button class="btn-primary" type="button" id="btn-add-cinepass">Ajouter</button>' +
                    '</div>' +
                '</div>' +
                '<div class="row-container">' +
                   tarifFilm +
                    '<div class="tarif-row" data-id="enfant" data-prix="6.50">' +
                        '<span class="tarif-label">Moins de 14 ans</span>' +
                        '<div class="tarif-ctrl">' +
                            '<button type="button" class="minus"><img src="/assets/icons/bouton-moins.png" alt="Bouton moins orange"></button>' +
                            '<output class="qty"></output>' +
                            '<button type="button" class="plus"><img src="/assets/icons/bouton-plus.png" alt="Bouton plus orange"></button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="tarifs-actions">' +
                    '<a class="btn-primary tarif-btn" href="seats.html">Modifier vos places</a>' +
                '</div>' +
            '</div>';

            // Applique le form a l'élément parents 'colRight'
            colRight.appendChild(form);

            // Récupère le nombre de places sélectionnées
            let nbPlaces = parseInt(selection.places_total);

            // Modifie les quantité de places dans le form selon celle sélectionnées
            let ligneForm = document.querySelectorAll('.tarif-row');            // Récupères toutes les lignes du form                           
            ligneForm[0].querySelector('.qty').textContent = String(nbPlaces);  // Modifie la première ligne, récupère <output class="qty"> et modifie le contenue avec le nombres de places choisie
            ligneForm[1].querySelector('.qty').textContent = '0';               // Modifie la deuxièmre ligne, récupère <output class="qty"> et modifie le contenue en aplliquant 0 de base


            /* ===========================
                Gestion des boutons + et -
            =========================== */

            // Fonction pour les bouton + et - du form
            function initTarifButtons () {
                // Récupère toutes les lignes de tarifs
                const rows = document.querySelectorAll('.tarif-row');

                rows.forEach((row) => {
                    const outQty   = row.querySelector('.qty');   // Quantité actuelle
                    const btnPlus  = row.querySelector('.plus');  // Bouton +
                    const btnMinus = row.querySelector('.minus'); // Bouton -

                    // Récupérer la quantité actuelle (convertit la chaîne de caractères en nombre entier)
                    const getQty = () => parseInt(outQty.textContent);

                    /* ===========================
                        Boutons + 
                    =========================== */

                    btnPlus.addEventListener('click', () => {   // On écoute au clic
                        const quantiteMaj = getQty() + 1;       // On récupère la quantité (avec la fonction getQty()) et on y ajoute 1 
                        outQty.textContent = quantiteMaj;       // Applique le changement a la quantité affiché     
                    });

                    /* ===========================
                        Boutons -
                    =========================== */

                    btnMinus.addEventListener('click', () => {
                        const current = getQty();                       // On récupère la quantité (avec la fonction getQty())
                        const quantiteMaj = Math.max(0, current - 1);   // Empêche d'aller dans une quantité négatif
                        outQty.textContent = quantiteMaj;               // Applique le changement a la quantité affiché
                    });
                });
            };

            initTarifButtons()

            /* ============================================================
                Mes tarifs
            ============================================================ */

        
            let recap = document.createElement('div');      // Création de la dic principal
            recap.id = 'mes-tarifs';                        // Lui attribut un id 'mes-tarifs'
            recap.innerHTML =                               // Remplis l'HTML
            '<div class="mes-tarifs">' +                    
                '<h2>Mes tarifs</h2>' +
                '<ul id="recap-list"></ul>' +
            "</div>" +
            '<div class="recap-container"> ' +
                '<p id="recap-total"></p>' +
                '<a class="btn-continuer" href="/snacks.html">Continuer</a>' +
            '</div>';
            colRight.appendChild(recap);

            /* ===========================
                Fonction utiles
            =========================== */

            // Function pour transformer un nombre au format x.xx €
            function euro(nombre) {
                return nombre.toFixed(2) + ' €';    // toFixed(2) pour afficher 2 nombre après la virgule
            }

            // Fonction pour calculer et afficher le total des places selectionnées
            function calculAll() {
                const ul = document.getElementById('recap-list');                   // Récupère la liste des choix de places
                const prixTotal = document.getElementById('recap-total');           // Récupère '<p id="recap-total"></p>' pour y injecter le calcule du prix de toutes les places
                ul.innerHTML = '';                                                  // Vide le contenue
                let total = 0;                                                      // Fixe le total a 0
                const lignes = [];

                /*
                On va devoir récupérer chaque ligne du form
                Pour chaque ligne, on vérifie si la quatité dans '<output class="qty">' est supérieur a 0 :
                    - Si oui :
                        - On crée une balise 'li' qui affichera : 
                            - La quantité des places
                            - La valeur de 'tarif-label' (sois 'Matin' sois 'Après-Midi')
                            - Le prix d'une place * la quatité
                        Puis on met a jour le prix total avec la valeur donnée
                */

                document.querySelectorAll('.tarif-row').forEach(row => {                    // Pour chaque ligne récupérer dans 'tarif-row'

                    const label = row.querySelector('.tarif-label').textContent;            // A chaque ligne, récupère le label ('Matin' ou 'Apres Midi')
                    const qty   = parseInt(row.querySelector('.qty').textContent);          // A chaque ligne, récupère la quantité
                    const prixUnite = parseFloat(row.dataset.prix);                         // A chaque ligne, récupère le prix d'une place
                    const sousTotal = qty * prixUnite;                                // Calcule du prix total (Nombre de places * prix d'une place)

                    if (qty > 0) {                                                          // Si la quantité est supérieur à 0
                        const li = document.createElement('li');                            // Crée une balise <li>

                        // Remplis l'HTML
                        li.innerHTML =
                        '<span class="recap-left">' + qty + 'x ' + label + '</span>' +
                        '<span class="recap-right">' + euro(sousTotal) + '</span>';

                        ul.appendChild(li);                                                 // Applique les chngement au conteneur parent (recap-list)

                        total += sousTotal;                                           // Additionne le prix des places avec le prix total
                        lignes.push({ label, qty, sousTotal });
                    }
                });
                
                // Modifie l'affiche de '<p id="recap-total"></p>'
                prixTotal.innerHTML = 
                '<span class="total">Total a régler</span>' +                               // Affichera toujours 'Total a régler'
                '<span>' + euro(total) + '</span>'                                          // Utilise la fonction pour afficher en euros avec le prix total comme paramètres
                ;

                try {
                    const sel = JSON.parse(localStorage.getItem('currentSelection')) || {};
                    sel.tarifs = { lignes, total };
                    localStorage.setItem('currentSelection', JSON.stringify(sel));
                } catch(err) {}
            }

            // Récupères les bouton + et - du form pour mettre a jour le récap au click
            document.querySelectorAll('.tarif-row').forEach(ligne => {            // Pour chaque ligne récupérer dans 'tarif-ligne'
                const btnPlus = ligne.querySelector('.plus');                     // A chaque ligne, récupère le bouton +
                const btnMinus = ligne.querySelector('.minus');                   // A chauqe ligne, récupère le bouton -

                btnPlus.addEventListener('click', () => {                       // Ecouté au clic
                    calculAll();                                                // Utilise la fonction caculAll() pour mettre le prix a jour
                });

                btnMinus.addEventListener('click', () => {                      // Ecouté au clic
                    calculAll();                                                // Utilise la fonction caculAll() pour mettre le prix a jour
                });
            });

            calculAll();
        }   
    }
});