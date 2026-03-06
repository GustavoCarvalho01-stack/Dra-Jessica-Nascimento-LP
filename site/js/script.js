// Inicializa os ícones do Lucide
lucide.createIcons();

// Atualiza o ano no rodapé
document.getElementById('current-year').textContent = new Date().getFullYear();

// Lógica do Navbar Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Lógica do Menu Mobile
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
let isMenuOpen = false;

function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        mobileMenu.classList.add('open');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
    } else {
        mobileMenu.classList.remove('open');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
}

mobileToggle.addEventListener('click', toggleMenu);

// Lógica de Navegação entre Views (SPA Vanilla)
function showView(viewId) {
    // Esconde todas as views
    document.getElementById('main-view').classList.add('view-hidden');
    document.getElementById('privacy-view').classList.add('view-hidden');
    document.getElementById('terms-view').classList.add('view-hidden');
    
    // Mostra a view solicitada
    const targetView = document.getElementById(viewId);
    targetView.classList.remove('view-hidden');
    
    // Rola para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Dispara animações na view atual
    setTimeout(() => {
        const elements = targetView.querySelectorAll('.fade-up');
        elements.forEach(el => el.classList.add('visible'));
    }, 50);
}

// Lógica de Animação no Scroll (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Opcional: parar de observar após animar uma vez
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observa todos os elementos com a classe fade-up
document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
});

// Garante que a view inicial seja a main-view e dispare as animações iniciais
showView('main-view');
