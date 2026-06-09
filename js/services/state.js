/**
 * Gestión del Estado de la Aplicación y Persistencia (LocalStorage)
 */

const STORAGE_KEY = 'cardmarket_cart_v1';
const USER_STORAGE_KEY = 'cardmarket_user_v1';

// Estado global
export const state = {
    cart: [],
    user: null,
    filters: {
        query: '',
        rarity: 'all',
        team: 'all',
        maxPrice: 200,
        sortBy: 'rating-desc'
    }
};

// Cargar el carrito desde LocalStorage
export const loadCartFromStorage = () => {
    try {
        const storedCart = localStorage.getItem(STORAGE_KEY);
        if (storedCart) {
            state.cart = JSON.parse(storedCart);
        }
    } catch (error) {
        console.error("Error al cargar el carrito de LocalStorage", error);
        state.cart = [];
    }
};

// Guardar el carrito en LocalStorage
const saveCartToStorage = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (error) {
        console.error("Error al guardar el carrito en LocalStorage", error);
    }
};

// Cargar usuario desde LocalStorage
export const loadUserFromStorage = () => {
    try {
        const storedUser = localStorage.getItem(USER_STORAGE_KEY);
        if (storedUser) {
            state.user = JSON.parse(storedUser);
        }
    } catch (error) {
        console.error("Error al cargar el usuario de LocalStorage", error);
        state.user = null;
    }
};

// Iniciar sesión / Crear perfil
export const loginUser = (userData) => {
    state.user = userData;
    try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
    } catch (error) {
        console.error("Error al guardar el usuario en LocalStorage", error);
    }
    return state.user;
};

// Actualizar foto de usuario
export const updateUserPhoto = (photoUrl) => {
    if (state.user) {
        state.user.photoUrl = photoUrl;
        try {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
        } catch (error) {
            console.error("Error al guardar el usuario en LocalStorage", error);
        }
    }
};

// Cerrar sesión
export const logoutUser = () => {
    state.user = null;
    try {
        localStorage.removeItem(USER_STORAGE_KEY);
    } catch (error) {
        console.error("Error al eliminar el usuario de LocalStorage", error);
    }
};

// Añadir al carrito
export const addToCart = (player) => {
    const existingItem = state.cart.find(item => item.id === player.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...player,
            quantity: 1
        });
    }
    
    saveCartToStorage();
    return [...state.cart]; // Retorna copia
};

// Eliminar del carrito
export const removeFromCart = (playerId) => {
    state.cart = state.cart.filter(item => item.id !== playerId);
    saveCartToStorage();
    return [...state.cart];
};

// Limpiar el carrito completamente
export const clearCart = () => {
    state.cart = [];
    saveCartToStorage();
    return [...state.cart];
};

// Obtener totales
export const getCartTotals = () => {
    const subtotal = state.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax as example
    const total = subtotal + tax;
    
    return {
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2),
        count: state.cart.reduce((acc, item) => acc + item.quantity, 0)
    };
};

// Actualizar filtros
export const updateFilters = (newFilters) => {
    state.filters = { ...state.filters, ...newFilters };
    return { ...state.filters };
};
