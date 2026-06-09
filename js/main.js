/**
 * Punto de entrada principal (Main)
 */
import { initRouter } from './router.js';
import { initCart } from './components/cart.js';
import { loadCartFromStorage, loadUserFromStorage } from './services/state.js';
import { updateNavbarAvatar } from './components/profile.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("CardMarket SPA Inicializando...");
    
    // 1. Cargar estado persistente
    loadCartFromStorage();
    loadUserFromStorage();
    updateNavbarAvatar();
    
    // 2. Inicializar componentes globales
    initCart();
    
    // 3. Inicializar enrutamiento (esto renderizará la vista inicial)
    initRouter();
});
