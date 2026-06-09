/**
 * Enrutador básico para la SPA
 */
import { initCatalog } from './components/catalog.js';
import { initCheckout } from './components/checkout.js';
import { initProfile } from './components/profile.js';

export const initRouter = () => {
    // Escuchar cambios en el hash
    window.addEventListener('hashchange', handleRoute);
    
    // Manejar la ruta inicial al cargar la página
    handleRoute();
};

const handleRoute = () => {
    let hash = window.location.hash.substring(1);
    
    // Ruta por defecto
    if (!hash) {
        hash = 'home';
        window.location.hash = hash;
        return;
    }
    
    const appContainer = document.getElementById('app-container');
    if (!appContainer) return;

    // Limpiar contenedor principal
    appContainer.innerHTML = '';
    
    // Lógica para renderizar vistas basadas en templates
    switch (hash) {
        case 'home':
            const homeTemplate = document.getElementById('home-view-template');
            if (homeTemplate) {
                appContainer.appendChild(homeTemplate.content.cloneNode(true));
            }
            break;
            
        case 'dashboard':
        case 'catalog':
            const dashboardTemplate = document.getElementById('dashboard-view-template');
            if (dashboardTemplate) {
                appContainer.appendChild(dashboardTemplate.content.cloneNode(true));
                // Inicializar lógica de la vista del catálogo
                initCatalog();
            }
            break;
            
        case 'checkout':
            const checkoutTemplate = document.getElementById('checkout-view-template');
            if (checkoutTemplate) {
                appContainer.appendChild(checkoutTemplate.content.cloneNode(true));
                // Hide cart drawer when entering checkout
                const cartOverlay = document.getElementById('cartDrawerOverlay');
                if(cartOverlay) cartOverlay.classList.add('hidden');
                
                // Initialize checkout logic
                initCheckout();
            }
            break;

        case 'contact':
            const contactTemplate = document.getElementById('contact-view-template');
            if (contactTemplate) {
                appContainer.appendChild(contactTemplate.content.cloneNode(true));
            }
            break;
            
        case 'profile':
            const profileTemplate = document.getElementById('profile-view-template');
            if (profileTemplate) {
                appContainer.appendChild(profileTemplate.content.cloneNode(true));
                initProfile();
            }
            break;
            
        default:
            // Fallback a dashboard
            window.location.hash = 'dashboard';
            break;
    }
};
