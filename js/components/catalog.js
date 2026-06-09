/**
 * Componente: Catálogo (Renderizado de Cartas)
 */
import { players } from '../data/db.js';
import { state, addToCart } from '../services/state.js';
import { searchPlayers, filterPlayers, sortPlayers, getUniqueTeams } from '../services/algorithms.js';
import { renderCart } from './cart.js'; // to update badge immediately

// Elementos del DOM
let gridElement;
let resultsNumberElement;
let teamFilterElement;

// Inicializa el catálogo
export const initCatalog = () => {
    gridElement = document.getElementById('catalogGrid');
    resultsNumberElement = document.getElementById('resultsNumber');
    teamFilterElement = document.getElementById('teamFilter');
    
    if(!gridElement) return;

    // Poblar dropdown de equipos
    populateTeamFilter();
    
    // Configurar listeners de filtros
    setupFilters();
    
    // Renderizado inicial
    renderCatalog();
};

// Poblar selector de equipos
const populateTeamFilter = () => {
    if(!teamFilterElement) return;
    
    const teams = getUniqueTeams(players);
    teams.forEach(team => {
        const option = document.createElement('option');
        option.value = team;
        option.textContent = team;
        teamFilterElement.appendChild(option);
    });
};

// Renderizar la cuadrícula
export const renderCatalog = () => {
    if(!gridElement) return;
    
    gridElement.innerHTML = ''; // Limpiar
    
    // 1. Aplicar Búsqueda
    let processedPlayers = searchPlayers(players, state.filters.query);
    
    // 2. Aplicar Filtros (Equipo, Rareza, Precio)
    processedPlayers = filterPlayers(processedPlayers, state.filters);
    
    // 3. Aplicar Ordenamiento
    processedPlayers = sortPlayers(processedPlayers, state.filters.sortBy);
    
    // Actualizar contador
    if(resultsNumberElement) {
        resultsNumberElement.textContent = processedPlayers.length;
    }
    
    // Renderizar cartas
    if (processedPlayers.length === 0) {
        gridElement.innerHTML = '<p class="no-results">No se encontraron jugadores que coincidan con los filtros.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    
    processedPlayers.forEach(player => {
        const card = createPlayerCard(player);
        fragment.appendChild(card);
    });
    
    gridElement.appendChild(fragment);
};

// Crear elemento de tarjeta individual
const createPlayerCard = (player) => {
    const card = document.createElement('article');
    card.className = 'player-card';
    
    // Convertir rareza a clase CSS (legendary, epic, rare)
    const rarityClass = player.rarity.toLowerCase();
    
    card.innerHTML = `
        <div class="card-top">
            <span class="badge ${rarityClass}">${player.rarity}</span>
            <div class="rating-box">
                <div class="rating">${player.rating}</div>
                <div class="position">${player.position}</div>
            </div>
        </div>
        <img src="${player.image}" alt="${player.name}" class="card-image" loading="lazy">
        <div class="card-info">
            <h3>${player.name}</h3>
            <p class="team-name">${player.team}</p>
            
            <div class="stats">
                <div class="stat-row">
                    <i class="fa-solid fa-bolt"></i>
                    <span class="stat-name">PACE</span>
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width: ${player.stats.pace}%"></div>
                    </div>
                    <span class="stat-val">${player.stats.pace}</span>
                </div>
                <div class="stat-row">
                    <i class="fa-solid fa-crosshairs"></i>
                    <span class="stat-name">SHOOTING</span>
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width: ${player.stats.shooting}%"></div>
                    </div>
                    <span class="stat-val">${player.stats.shooting}</span>
                </div>
                <div class="stat-row">
                    <i class="fa-solid fa-shield"></i>
                    <span class="stat-name">DEFENSE</span>
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width: ${player.stats.defense}%"></div>
                    </div>
                    <span class="stat-val">${player.stats.defense}</span>
                </div>
            </div>
            
            <div class="card-footer">
                <div class="price-box">
                    <span class="price-label">PRECIO MERCADO</span>
                    <span class="price">$${player.price.toFixed(2)}</span>
                </div>
                <button class="btn-primary add-to-cart-btn" data-id="${player.id}">
                    <i class="fa-solid fa-plus"></i> Añadir al carrito
                </button>
            </div>
        </div>
    `;

    // Event listener para añadir al carrito
    const addBtn = card.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', () => {
        addToCart(player);
        renderCart(); // Actualiza badge
    });
    
    return card;
};

// Configurar listeners de los controles
const setupFilters = () => {
    // Referencias a los elementos del DOM (definidos en index.html)
    const searchInput = document.getElementById('searchInput');
    const raritySelect = document.getElementById('rarityFilter');
    const teamSelect = document.getElementById('teamFilter');
    const priceRange = document.getElementById('priceRange');
    const priceRangeLabel = document.getElementById('priceRangeLabel');
    const sortSelect = document.getElementById('sortSelect');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.filters.query = e.target.value;
            renderCatalog();
        });
    }
    
    if (raritySelect) {
        raritySelect.addEventListener('change', (e) => {
            state.filters.rarity = e.target.value;
            renderCatalog();
        });
    }
    
    if (teamSelect) {
        teamSelect.addEventListener('change', (e) => {
            state.filters.team = e.target.value;
            renderCatalog();
        });
    }
    
    if (priceRange && priceRangeLabel) {
        priceRange.addEventListener('input', (e) => {
            const val = e.target.value;
            priceRangeLabel.textContent = `$0 - $${val}`;
            state.filters.maxPrice = parseFloat(val);
            renderCatalog();
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.filters.sortBy = e.target.value;
            renderCatalog();
        });
    }
};
