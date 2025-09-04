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
                '<p>Salle ' + selection.seance.salle + '</p>' +
                '<img src="/assets/icons/handi-black.png" alt="Accès PMR">' +
            '</div>' +
            '<div class="btn-primary top-bar-right">' +
                '<img class="left-arrow" src="/assets/icons/fleche1-droite.png" alt="Flèche">' +
                '<a href="/tarifs.html">Retour</a>' +
            '</div>';

        // Titre
        const title = document.createElement('div');
        title.className = "seats-title";
        title.innerHTML = '<h2>Profitez encore plus de votre séance</h2>';

        // Injection
        colRight.appendChild(topBar);
        colRight.appendChild(title);

        /* ===================================================================
                Grilles Snacks (Formules / Sucreries / Boissons)
            =================================================================== */

            let sectionsHTML =
            '<section class="snacks-section" data-cat="Formules">' +
                '<h3>Formules</h3>' +
                '<div class="snacks-grid" id="grid-formules"></div>' +
            '</section>' +

            '<section class="snacks-section" data-cat="Pop Corn et Sucreries">' +
                '<h3>Pop Corn et Sucreries</h3>' +
                '<div class="snacks-grid" id="grid-sucreries"></div>' +
            '</section>' +

            '<section class="snacks-section" data-cat="Boissons">' +
                '<h3>Boissons</h3>' +
                '<div class="snacks-grid" id="grid-boissons"></div>' +
            '</section>';

            let snacksWrap = document.createElement('div');
            snacksWrap.className = 'snacks-box';
            snacksWrap.innerHTML = sectionsHTML;
            colRight.appendChild(snacksWrap);


            /* ===================================================================
                Récap “Mon panier” (Snacks)
            =================================================================== */

            let recap = document.createElement('div');          // Création de la <div> princiaple
            recap.id = 'mes-tarifs';                            // Lui donne l'id 'mes-tarifs'
            recap.innerHTML =                                   // Contenu de la div 'mes-tarifs'
            '<div class="mes-tarifs">' +
                '<h2>Mes tarifs</h2>' +
                '<ul id="recap-list"></ul>' +
            '</div>' +
            '<div class="recap-container">' +
                '<p id="recap-total"></p>' +
                '<a class="btn-continuer" href="/' + pageSuivante + '">Continuer</a>' +
            '</div>';
            colRight.appendChild(recap);                                                // On rend tous dans la colonne de droite

            /* ==================================
                Function pour transformerun nombre au format x.xx €
            ================================== */

            function euro(n){ 
                return parseFloat(n).toFixed(2) + ' €';                                 // toFixed(2) pour afficher 2 nombre après la virgule
            }

            /* ==================================
                Fonction pour CHARGER le panier depuis le localStorage
            ================================== */

            let STORAGE_KEY = 'panierSnacks';

            function loadPanier() {
                try { 
                    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};         // Récupère et convertie les données
                }
                catch(err) { 
                    return {}                                                           // Vide si erreur
                }
            }

            /* ==================================
                Fonction pour SAUVEGARDER le panier dans le localStorage
            ================================== */

            function savePanier(panier) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(panier));              // Convertit l'objet en texte JSON et l'enregistre sous la clé STORAGE_KEY
                UpdateTarifsUtilisateur(panier);                                        // Met à jour l'affichage du récap avec les nouvelles données
            }

            /* ==================================
                Fonction pour mettre à jour l'affichage du panier
            ================================== */

            function UpdateTarifsUtilisateur(panier) {
                const recapList = document.getElementById('recap-list');                // Récupère l'id 'recap-list' (la liste des articles)
                const recapTotal = document.getElementById('recap-total');              // Récupère l'id 'recap-total' (le <p> qui affiche le total)

                // Vide la liste des articles
                recapList.innerHTML = '';

                // On récupère la sélectin de l'utilisateur depuis le localstorage
                let sel = {};
                try { 
                    sel = JSON.parse(localStorage.getItem('currentSelection')) || {};   // Récupère et convertie les données
                }
                catch(err) {
                    sel = {};                                                           // Vide si erreur
                }

                
                // Ligne Tarifs (places de l'utilsateur)
                

                let totalTarifs = 0;                                            
                                                                                                
                sel.tarifs.lignes.forEach(ligne => {                                                                    // Pour chaque lignes (Si ex: Matin et Enfants on aura 2 lignes)
                    const li = document.createElement('li');                                                            // On crée un <li>
                    li.innerHTML =
                        '<span class="recap-left">' + ligne.qty + 'x ' + ligne.label + '</span>' +                      // On lui donne la quantité et le label récupérer (1x Matin)
                        '<div class="tarifs-containeur">' +
                            '<span class="recap-right">' + euro(ligne.sousTotal) + '</span>' +                          // On utilise la fonction euro() pour convertir le prix total 
                            '<a class="btn-del btn-del-tarif" href="tarifs.html" aria-label="Modifier ce tarif">' +     // Lien de redirection vers la page tarifs
                            '<img src="' + '/assets/icons/trash.png' + '" alt="Modifier/Supprimer ce tarif">' +
                            '</a>' +
                        '</div>';
                    recapList.appendChild(li);                                                                          // On rend le tous dans le ul
                });
                totalTarifs = (sel.tarifs.total);                                                                       // On met a jour le tarifs total avec les places comprises

                
                // Ligne Snacks (Choix de l'utilisateur)
               
                
                let totalSnacks = 0;                                                                                    // On initialise le nombre de snacks à 0 au départ

                for (let snack in panier) {                                                                             // Parcours chaque snack dans le panier (snack qu'on a séléctionnée)
                    const snackChoix = panier[snack];                                                                   // On récupère l'objet produit (nom, prix, quantité)
                    const sousTotal = snackChoix.prix * snackChoix.qty;                                                 // Calcule le total du snack selon la quantité (prix unitaire * quantité)

                    const li = document.createElement('li');                                                            // On crée un <li>
                    li.innerHTML =
                        '<span class="recap-left">' + snackChoix.qty + 'x ' + snackChoix.nom + '</span>' +              // On affiche la quantité et le nom du snack
                        '<div class="tarifs-containeur">' +
                            '<span class="recap-right">' + euro(sousTotal) + '</span>' +                                // On utilise la fonction euro() pour convertir le prix total 
                            '<button type="button" class="btn-del-snack" data-nom="' + snackChoix.nom + '" aria-label="Supprimer ' + snackChoix.nom + '">' +
                                '<img src="/assets/icons/trash.png" alt="Supprimer ' + snackChoix.nom + '">' +
                            '</button>' +
                        '</div>';

                    recapList.appendChild(li);                                                  // On rend la ligne dans le <ul> du récap
                    totalSnacks += sousTotal;                                                   // On ajoute le sous-total au total snacks
                }


                // Ligne Snacks (Choix de l'utilisateur)
                

                const total = totalTarifs + totalSnacks;                                        // Calcule le total général (tarifs + snacks)
                recapTotal.innerHTML =                                                          // Met à jour le contenu du <p id="recap-total">
                    '<span class="total">Total à régler</span>' +                               
                    '<span>' + euro(total) + '</span>';                                         // Affiche le total en euros avec la fonction euro()

            }

            /* ==================================
                Fonction pour mettre à jour la quantité affichée dans une carte snack
            ================================== */

            function majCard(card, qty) {
                let quantity = card.querySelector('.qty');                                      // Récupère l'élément 'qty' qui contient la quantité
                if (quantity) quantity.textContent = qty;                                       // Met à jour la quantité affichée
            }

            /* ==================================
                Fonction pour charger les quantités à l'arrivée sur la page
            ================================== */

            function loadQuantity() {
                let panier = loadPanier();                                                      // Charge le panier depuis le localStorage
                let cards = document.querySelectorAll('.snack-card');                           // Récupère toutes les cartes snacks

                for (let i = 0; i < cards.length; i++) {                                        // Boucle sur chaqu'une des cartes
                    let card = cards[i];                                                        // Sélectionne la carte en cours
                    let nom = card.getAttribute('data-nom');                                    // Récupère le nom du snack
                    let qty = 0;                                                                // Quantité par défaut à 0

                    if (panier[nom]) {                                                          // Si le snack est présent dans le panier
                        qty = panier[nom].qty;                                                  // On met sa quantité sauvegardée
                    }

                    majCard(card, qty);                                                         // Met à jour la quantité affichée dans la card
                }

                UpdateTarifsUtilisateur(panier);                                                // Met à jour le récapitulatif utilisateur en utilisant sont panier
            }

            /* ==================================
                Action au clic de bouton ("+ / -" et supprimer)
            ================================== */

            /* =================
                Bouton + / -
            ================= */

            document.addEventListener('click', function(e) {
                let btn = e.target.closest('.btn-card');                                        // Vérifie si on a cliqué sur un bouton + ou −
                if (btn) {
                    let card = btn.closest('.snack-card');                                      // Récupère la carte snack associée a ce bouton

                    let nom = card.getAttribute('data-nom');                                    // Récupère le nom du snack via 'data-nom'
                    let prix = (card.getAttribute('data-prix'));                                // Récupère le prix du snack via 'data-prix'
                    let qtyElement = card.querySelector('.qty');                                // Récupère l'élément affichant la quantité
                    let qty = parseInt(qtyElement.textContent);                                 // Récupère la quantité actuelle de cet élement (convertit en nombre entier)

                    let panier = loadPanier();                                                  // Charge le panier actuel via la fonction loadPanier()

                    if (btn.classList.contains('plus')) {                                       // Si le bouton contient la class 'plus',
                        qty += 1;                                                               // ajoute 1 a la quantité
                    } else if (btn.classList.contains('minus') && qty > 0) {                    // Sinon si le bouton contient la class 'moins' et que la quantité est supérieur a 0,
                        qty -= 1;                                                               // enlève 1 a la quantité
                    }                                                          

                    majCard(card, qty);                                                         // Met à jour l'affichage de la carte

                    if (qty > 0) {                                                              // Si la quantité est supérieur a 0
                        panier[nom] = { nom: nom, prix: prix, qty: qty };                       // On enregistre le nom, le prix et la quantité du snack dans le panier
                    } else {                                                                    // Sinon
                        delete panier[nom];                                                     // On supprime le snack du panier
                    }

                    savePanier(panier);                                                         // Sauvegarde le panier et rafraîchit l'affichage
                }


                /* =================
                Suppression d’un snack via la poubelle du récap
                ================= */

                const snackBouton = e.target.closest('.btn-del-snack');                         // Vérifie si le clic vient d’un bouton avec la classe .btn-del-snack
                if (snackBouton) {

                    const snack = snackBouton.getAttribute('data-nom');                         // Récupère le nom du snack à partir de l’attribut data-nom
                    let panier = loadPanier();                                                  // Charge le panier actuel depuis le localStorage
                    
                    delete panier[snack];                                                       // Supprime le snack correspondant au snack de l’objet panier
                    savePanier(panier);                                                         // Sauvegarde le panier mis à jour et recharge l'affichage

                    const card = document.querySelector('.snack-card[data-nom="' + snack + '"]'); // Cherche la card snack correspondante à celui supprimé
                    if (card) {                                                                 // Si la card est trouvée,
                        majCard(card, 0);                                                       // remet la quantité de cette card à 0
                    }                                                   
                }
            });


            /* ===================================================================
                Cards snacks
            =================================================================== */

            /* ==================================
                Function pour crée une nouvelle card
            ================================== */

            function createSnackCard(snack) {
            return '' +
                '<article class="snack-card" tabindex="0" data-nom="' + snack.nom + '" data-prix="' + snack.prix + '">' +   // Crée une class article et lui précisant le data-nom/prix
                '<div class="snack-image">' +
                    '<img src="/assets/images/snacks/' + snack.image + '" alt="' + snack.nom + '" class="snack-img">' +     // Crée la balise image en lui denant le chamin depuis le JSON + l'alt = le nom
                '</div>' +
                '<h4 class="snack-title">' + snack.nom + '</h4>' +                                                          // Titre de la card
                '<div class="snack-content">' +
                    '<p class="snack-price">' + euro(snack.prix) + '</p>' +                                                 // Prix de la card avec la fonction euro(snack.prix) pour convertir le prix
                    '<div class="snack-ctrl">' +
                        '<button type="button" class="minus btn-card" aria-label="Retirer ' + snack.nom + '">' +            // Bouton -
                            '<img class="btn-card-img" src="/assets/icons/bouton-moins.png" alt="Moins">' +                 // Image du bouton
                        '</button>' +
                        '<output class="qty" aria-live="polite">0</output>' +                                               // Quantité selectionné via les boutons
                        '<button type="button" class="plus btn-card" aria-label="Ajouter ' + snack.nom + '">' +             // Bouton +
                            '<img class="btn-card-img" src="/assets/icons/bouton-plus.png" alt="Plus">' +                   // Image du bouton +
                        '</button>' +
                    '</div>' +
                '</div>' +
                '</article>';                                                                                               // Fin de la card
            }

            /* ==================================
                // Fonction pour afficher une catégorie de snacks
            ================================== */
            function renderCategory(snacks, gridId) {
                let grid = document.getElementById(gridId);                 // Récupère l'élément <div> de la grille avec son id

                let html = '';                                              // Crée une variable vide pour stocker le HTML
                for (let i = 0; i < snacks.length; i++) {                   // Boucle sur tous les snacks de la catégorie
                    html += createSnackCard(snacks[i]);                     // Génère le HTML de chaque snack via createSnackCard() et l'ajoute
                }

                grid.innerHTML = html;                                      // Injecte le HTML final dans la grille
            }


            /* ===================================================================
                Fetch snacks.json
            =================================================================== */
            fetch('assets/data/snack.json')  
            .then(function (res) { return res.json(); })
            .then(function (snacks) {
                renderCategory(snacks['Formules'], 'grid-formules');
                renderCategory(snacks['Pop Corn et Sucreries'], 'grid-sucreries');
                renderCategory(snacks['Boissons'], 'grid-boissons');
                loadQuantity(); 
            })
            .catch(function (err) {
                console.error('Erreur chargement snacks.json', err);
            });
        }
    }
});