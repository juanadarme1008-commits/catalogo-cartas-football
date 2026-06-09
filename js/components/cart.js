/**
 * Componente: Carrito de Compras
 */
import { state, getCartTotals, removeFromCart } from '../services/state.js';

let cartDrawerOverlay;
let cartItemsContainer;
let cartBadge;
let cartSubtotal;
let cartTax;
let cartTotal;

export const initCart = () => {
    cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
    cartItemsContainer = document.getElementById('cartItemsContainer');
    cartBadge = document.getElementById('cartBadge');
    cartSubtotal = document.getElementById('cartSubtotal');
    cartTax = document.getElementById('cartTax');
    cartTotal = document.getElementById('cartTotal');
    
    const cartBtn = document.getElementById('cartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', toggleCart);
    }
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', toggleCart);
    }
    
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', toggleCart);
    }
    
    // Cerrar carrito si se hace clic fuera de él (en el overlay)
    if (cartDrawerOverlay) {
        cartDrawerOverlay.addEventListener('click', (e) => {
            if (e.target === cartDrawerOverlay) {
                toggleCart();
            }
        });
    }

    renderCart(); // Initial render
};

export const toggleCart = () => {
    if (cartDrawerOverlay) {
        cartDrawerOverlay.classList.toggle('hidden');
    }
};

export const renderCart = () => {
    if (!cartItemsContainer || !cartBadge) return;
    
    const totals = getCartTotals();
    
    // Actualizar badge
    cartBadge.textContent = totals.count;
    
    // Si el carrito está vacío
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color: #666; margin-top: 2rem;">Tu carrito está vacío.</p>';
        updateTotals({ subtotal: "0.00", tax: "0.00", total: "0.00" });
        return;
    }
    
    // Renderizar ítems
    cartItemsContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();
    
    state.cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-team">${item.team} • ${item.position}</div>
                <div class="cart-item-price-row">
                    <span>$${item.price.toFixed(2)}</span>
                    <span class="cart-item-qty">Cant: ${item.quantity}</span>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" aria-label="Eliminar ${item.name}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        
        // Listener para eliminar ítem
        const removeBtn = itemEl.querySelector('.cart-item-remove');
        removeBtn.addEventListener('click', () => {
            removeFromCart(item.id);
            renderCart();
        });
        
        fragment.appendChild(itemEl);
    });
    
    cartItemsContainer.appendChild(fragment);
    
    // Actualizar totales en el footer del carrito
    updateTotals(totals);
};

const updateTotals = (totals) => {
    if (cartSubtotal) cartSubtotal.textContent = `$${totals.subtotal}`;
    if (cartTax) cartTax.textContent = `$${totals.tax}`;
    if (cartTotal) cartTotal.textContent = `$${totals.total}`;
};
