export function ServicesList(services) {
    const servicesHtml = services.map(service => `
        <div class="service-card" data-service-id="${service.id}">
            <img src="${service.imageHref}" alt="${service.name}" class="service-img">
            <div class="service-title">${service.name}</div>
            <div class="service-desc-short">${service.slug}</div>
        </div>
    `).join('');

    return `
        <div class="main">
            <div class="top">
                <div class="nav">
                    <button class="nav-title" id="scroll-top-btn">Space Gallery</button>
                    <button id="favorites-btn" class="navi">Избранное</button>
                </div>
            </div>
            <div class="search-div">
                <input type="search" id="search-input" placeholder="Поиск...">
            </div>
            <div id="search-stats" class="search-stats"></div>
            <div class="services-grid" id="services-grid">
                ${servicesHtml}
            </div>
        </div>
    `;
}