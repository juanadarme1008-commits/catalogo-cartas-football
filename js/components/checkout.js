import { state, getCartTotals, clearCart } from '../services/state.js';
import { renderCart } from './cart.js';

export const initCheckout = () => {
    renderCheckoutSummary();
};

const renderCheckoutSummary = () => {
    const checkoutItemsList = document.getElementById('checkoutItemsList');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutTotal = document.getElementById('checkoutTotal');

    if (!checkoutItemsList || !checkoutSubtotal || !checkoutTotal) return;

    // Render items
    if (state.cart.length === 0) {
        checkoutItemsList.innerHTML = `<div class="order-item-row" style="color: var(--secondary-color); font-style: italic;">Tu carrito está vacío</div>`;
        checkoutSubtotal.textContent = '$0.00';
        checkoutTotal.textContent = '$0.00';
        return;
    }

    checkoutItemsList.innerHTML = '';
    
    state.cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'order-item-row';
        row.innerHTML = `
            <span class="item-name">${item.name} <span class="item-qty">x ${item.quantity}</span></span>
            <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        checkoutItemsList.appendChild(row);
    });

    // Render totals
    const totals = getCartTotals();
    // Assuming the user wants Rs. like the design, but the project uses $ elsewhere.
    // We'll use $ to be consistent with the getCartTotals() string values.
    checkoutSubtotal.textContent = `$${totals.subtotal}`;
    checkoutTotal.textContent = `$${totals.total}`;
    
    // Add event listener to place order button
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if(placeOrderBtn) {
        // remove old listeners by cloning
        const newBtn = placeOrderBtn.cloneNode(true);
        placeOrderBtn.parentNode.replaceChild(newBtn, placeOrderBtn);
        
        newBtn.addEventListener('click', () => {
            if (state.cart.length === 0) {
                alert("Tu carrito está vacío.");
                return;
            }
            alert(`¡Orden realizada con éxito!\nTotal pagado: $${totals.total}`);
            
            // Clear the cart after successful order
            clearCart();
            // Update the cart drawer
            renderCart();
            // Re-render checkout to show empty state, or redirect to home
            window.location.hash = 'dashboard';
        });
    }
};
