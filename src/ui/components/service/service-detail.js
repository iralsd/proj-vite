export function ServiceDetail(city) {
    return `
        <div class="top">
            <div class="nav">
                <span class="nav-title">Space Gallery</span>
            </div>
        </div>
        <div class="detail-wrap">
            <p class="service-back">Назад</p>
            <img src="${city.imageHref}" alt="${city.name}" class="detail-img">
            <div class="service-title">${city.name}</div>
            <div class="badge">${city.slug}</div>
            <p class="service-desc-full">${city.description}</p>
            <button class="btn-fav" id="fav-btn"></button>
        </div>
    `;
}