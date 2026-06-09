/**
 * Algoritmos básicos para el procesamiento de datos
 */

// Búsqueda secuencial por nombre (o equipo parcial)
export const searchPlayers = (players, query) => {
    if (!query) return players;
    
    const lowerQuery = query.toLowerCase();
    const results = [];
    
    // Algoritmo de búsqueda secuencial
    for (let i = 0; i < players.length; i++) {
        if (
            players[i].name.toLowerCase().includes(lowerQuery) || 
            players[i].team.toLowerCase().includes(lowerQuery)
        ) {
            results.push(players[i]);
        }
    }
    return results;
};

// Filtrado por múltiples criterios
export const filterPlayers = (players, filters) => {
    let result = [...players];
    
    // Filtro por Rareza
    if (filters.rarity && filters.rarity !== 'all') {
        const temp = [];
        for (let i = 0; i < result.length; i++) {
            if (result[i].rarity === filters.rarity) {
                temp.push(result[i]);
            }
        }
        result = temp;
    }
    
    // Filtro por Equipo
    if (filters.team && filters.team !== 'all') {
        const temp = [];
        for (let i = 0; i < result.length; i++) {
            if (result[i].team === filters.team) {
                temp.push(result[i]);
            }
        }
        result = temp;
    }
    
    // Filtro por Precio Máximo
    if (filters.maxPrice) {
        const temp = [];
        for (let i = 0; i < result.length; i++) {
            if (result[i].price <= filters.maxPrice) {
                temp.push(result[i]);
            }
        }
        result = temp;
    }
    
    return result;
};

// Algoritmo de ordenamiento (Burbuja optimizado o nativo). Usamos el nativo para eficiencia, 
// pero implementamos la lógica de comparación basándonos en el requerimiento.
export const sortPlayers = (players, sortBy) => {
    // Creamos una copia para no mutar el array original
    const arr = [...players];
    
    arr.sort((a, b) => {
        switch (sortBy) {
            case 'rating-desc':
                return b.rating - a.rating;
            case 'rating-asc':
                return a.rating - b.rating;
            case 'price-desc':
                return b.price - a.price;
            case 'price-asc':
                return a.price - b.price;
            default:
                return 0;
        }
    });
    
    return arr;
};

// Obtener lista única de equipos para poblar el select
export const getUniqueTeams = (players) => {
    const teams = [];
    for (let i = 0; i < players.length; i++) {
        if (!teams.includes(players[i].team)) {
            teams.push(players[i].team);
        }
    }
    return teams;
};
