document.addEventListener('DOMContentLoaded', () => {

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Fermer le menu en cliquant sur un lien (pour la navigation sur une seule page ou pour une meilleure UX mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // Définir le lien actif en fonction de la page actuelle
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === '') {
        document.querySelector('a[href="index.html"]').classList.add('active');
    } else {
        const activeLink = document.querySelector(`a[href="${currentPage}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Language switcher logic
    const langSwitcher = document.querySelector('.lang-switcher');

    const setLanguage = (lang) => {
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });
        localStorage.setItem('lang', lang);
        // Update active class on switcher
        document.querySelectorAll('.lang-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-lang') === lang) {
                link.classList.add('active');
            }
        });
    };

    if (langSwitcher) {
        langSwitcher.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = e.target.closest('.lang-link')?.getAttribute('data-lang');
            if (lang) {
                setLanguage(lang);
            }
        });
    }

    // Load saved language or default
    const savedLang = localStorage.getItem('lang') || 'fr';
    setLanguage(savedLang);
});
