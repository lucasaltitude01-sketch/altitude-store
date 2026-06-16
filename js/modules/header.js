/**
 * A[l]titude - Header Module
 * Responsável pelo menu cascata e efeito de scroll.
 */

window.HeaderModule = {
    init() {
        this.initCascadeMenu();
        this.initHeaderScroll();
    },

    initCascadeMenu() {
        const menuToggleBtn = document.getElementById('menuToggleBtn');
        const cascadeMenu   = document.getElementById('cascadeMenu');

        if (!menuToggleBtn || !cascadeMenu) return;

        menuToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = cascadeMenu.classList.toggle('open');
            menuToggleBtn.classList.toggle('active', isOpen);
        });

        document.addEventListener('click', (e) => {
            if (!cascadeMenu.contains(e.target) && !menuToggleBtn.contains(e.target)) {
                cascadeMenu.classList.remove('open');
                menuToggleBtn.classList.remove('active');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                cascadeMenu.classList.remove('open');
                menuToggleBtn.classList.remove('active');
            }
        });
    },

    initHeaderScroll() {
        const header = document.querySelector('.header');
        if (!header) return;

        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // Aplica estado inicial caso a página já esteja rolada
    }
};

