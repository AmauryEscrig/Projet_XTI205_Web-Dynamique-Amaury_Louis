/**
 * GESTION GLOBALE DU SITE TECHNO CULTURE
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    
    // Détection de la page actuelle pour charger les scripts spécifiques
    const path = window.location.pathname;
    const page = path.split("/").pop();

    if (page === 'artistes.html') {
        initArtistPage();
    }
});

/**
 * Menu mobile partagé par toutes les pages
 */
function initNavigation() {
    const menu = document.getElementById('mobile-menu');
    const openBtn = document.getElementById('open-menu');
    const closeBtn = document.getElementById('close-menu');

    if (openBtn && closeBtn && menu) {
        openBtn.addEventListener('click', () => {
            menu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeBtn.addEventListener('click', () => {
            menu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
}
