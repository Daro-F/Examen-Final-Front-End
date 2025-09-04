// ============================================================================
// Fichier : slider.js
// Gestion du slider sur la page d'accueil
// ============================================================================

/* 
Ce script gère le slider automatique sur la page d’accueil.
- Les affiches sont récupérées depuis la clé "slide" du fichier films.json.
- Les images sont dupliquées pour permettre un défilement infini.
*/

document.addEventListener('DOMContentLoaded', () => {

    // Récupération du contneeur principal "slider" dans le DOM
    const slider = document.getElementById('slider');

    // Chargement des données depuis le fichier JSON
    fetch('assets/data/films.json')
    .then(response => response.json())
    .then(slides => {

        /* 
        Pour obtenir un effet infini, on duplique le tableau des affiches. 
        Une fois que la dernière image de la première série s'affiche,
        La première de la deuxième serie s'affiche et ainsi de suite.
        */
        [...slides, ...slides].forEach(slide => {
            
            // Création dynamique d'un bloc pour chaque affiche
            const div = document.createElement('div');
            div.className = 'slide-img';

            // Applique un style "background-image" au bloc
            div.style.backgroundImage = `url('${slide.slide}')`;

            // Ajout de la slide au conteneur principal
            slider.appendChild(div);
        });
    })
    .catch(error => {
        // En cas d’erreur on affiche un message 
        console.error("Erreur de chargement du slider :", error);
        slider.textContent = "Erreur de chargement du slider.";
    });
});
