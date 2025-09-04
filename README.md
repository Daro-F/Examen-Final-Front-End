# Borne Pathé – Projet Front

Ceci est mon rendu pour l’examen front-end. Le but était de créer une borne Pathé en HTML, CSS, JavaScript et JSON sans base de données.

---

## Aperçu rapide

Le projet simule le parcours d’un client sur une borne :

1. Page d’accueil avec un slider.
2. Catalogue des films (chargés depuis un JSON) avec recherche et filtres.
3. Choix d’une séance et sélection des sièges.
4. Choix des tarifs.
5. Sélection de*snacks depuis un JSON.
6. Page de paiement avec choix du mode.
7. Récapitulatif / merci avec un ticket qui affiche la commande.

Toutes les infos (film, séance, places, panier) sont sauvegardées dans le localStorage, ce qui permet de revenir en arrière sans tout perdre.

---

## Fonctionnalités principales

* Accueil : slider automatique qui prend les images du JSON.
* Catalogue : affichage dynamique des films, possibilité de filtrer et chercher.
* Sièges : clic pour réserver une ou plusieurs places, affichage direct du choix.
* Tarifs : différents tarifs possibles, ajout au total.
* Snacks : liste dynamique depuis un JSON, possibilité d’ajouter/enlever et changer les quantités.
* Paiement : modes de paiement affichés, animation accordéon à ajouter.
* Merci : affiche un récapitulatif global façon ticket de caisse.

---

## Données

* `assets/data/films.json` infos sur les films (titre, durée, langue, image, etc.).
* `assets/data/snack.json` snacks disponibles avec prix et points.

---

## Comment lancer

Pas besoin de serveur spécial. On peut ouvrir directement `index.html` dans un navigateur moderne.

Puis ouvrir [http://localhost:8080](http://localhost:8080).

Ou avec Live Server sur VS Code.

---

## Points à améliorer

* Le responsive n’est pas parfait, manque de media queries, acctuelement uniquement penser en deskop et tablette format portrait.
* La naviguation clavier n'est pas disponible sur tous le site
* Le bouton « Remonter en haut de page » n’est pas encore là.

---
