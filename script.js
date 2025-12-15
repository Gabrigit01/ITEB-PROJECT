// =========================================
// Code JavaScript pour ITEB AFRICA
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    
    const menuToggle = document.getElementById('menu-toggle-btn');
    const sidebar = document.getElementById('utility-sidebar');
    const closeSidebar = document.getElementById('close-sidebar');
    const mainHeader = document.querySelector('.main-header');
    const sidebarLinks = sidebar.querySelectorAll('a.sidebar-link');
    const searchToggleBtn = document.getElementById('search-toggle-btn');
    const mainContent = document.getElementById('main-content');


    // --- 1. Gestion du Menu Mobile (Sidebar) ---
    
    /** Ouvre/Ferme le menu latéral */
    const toggleSidebar = (forceClose = false) => {
        const isOpen = sidebar.classList.contains('open');
        
        if (forceClose || isOpen) {
            sidebar.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            // Retirer la classe 'locked' du body pour permettre le défilement
            document.body.classList.remove('sidebar-locked');
        } else {
            sidebar.classList.add('open');
            menuToggle.setAttribute('aria-expanded', 'true');
            // Ajouter une classe 'locked' au body pour empêcher le défilement arrière
            document.body.classList.add('sidebar-locked');
        }
    };
    
    // Événements d'ouverture/fermeture
    if (menuToggle) {
        menuToggle.addEventListener('click', () => toggleSidebar());
    }

    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => toggleSidebar(true));
    }

    // Fermer le sidebar après avoir cliqué sur un lien
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (sidebar.classList.contains('open')) {
                toggleSidebar(true);
            }
        });
    });

    // --- 2. Gestion du Header Sticky (Shadow Effect) ---
    
    /** Ajoute/retire la classe 'scrolled' au header */
    function handleStickyHeader() {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleStickyHeader);
    handleStickyHeader(); // Appel initial

    // --- 3. Gestion du Bouton de Recherche (Exemple : simple alert) ---
    
    if (searchToggleBtn) {
        searchToggleBtn.addEventListener('click', () => {
            // NOTE: Ceci est un placeholder. Dans un vrai projet, 
            // vous devriez afficher un champ de recherche modal ou déroulant ici.
            alert("Fonctionnalité de recherche activée. Veuillez implémenter une modale ici.");

            // Si vous prévoyez d'afficher un champ dans le header, 
            // vous pourriez utiliser :
            // mainHeader.classList.toggle('search-active');
        });
    }

    // --- 4. Mise à Jour de l'Année du Copyright ---
    
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});