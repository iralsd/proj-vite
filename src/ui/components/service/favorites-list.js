export function FavoritesList(favorites) {
    if (favorites.length === 0) {
        return `<div class="empty-state">Пока ничего нет</div>`;
    }

    const favoritesHtml = favorites.map(s => `
        <div class="service-card" data-service-id="${s.id}">
            <img src="${s.imageHref}" alt="${s.name}" class="service-img">
            <div class="service-title">${s.name}</div>
            <div class="service-desc-short">${s.slug}</div>
        </div>
    `).join('');

    return `
        <div class="main">
            <div class="fav-header">Избранное</div>
            <div class="services-grid">
                ${favoritesHtml}
            </div>
        </div>
    `;
}