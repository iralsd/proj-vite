import { ServiceDetail } from "../components/service/service-detail.js";
import { store } from "../state/store.js";

export class ServiceDetailPage {
    constructor(getServiceById) {
        this.getServiceById = getServiceById;
    }

    async render(root, state) {
        root.innerHTML = `<p class="status-loading">Загрузка...</p>`;

        try {
            const service = await this.getServiceById.execute(Number(state.serviceId));

            if (!service) {
                throw new Error('Not found');
            }

            root.innerHTML = ServiceDetail(service);

            const backBtn = document.querySelector('.service-back');
            backBtn.addEventListener('click', () => {
                store.setState({ view: 'list', serviceId: null });
            });

            const favBtn = document.getElementById('fav-btn');
            if (favBtn) {
                const favoritesOnLoad = JSON.parse(localStorage.getItem('favorites') || '[]');
                const isAlreadyFav = favoritesOnLoad.some(f => Number(f.id) === Number(service.id));
                favBtn.textContent = isAlreadyFav ? 'В избраном' : 'Добавить в избраное';

                favBtn.addEventListener('click', () => {
                    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
                    const exists = favorites.some(f => Number(f.id) === Number(service.id));
                    if (exists) {
                        const updated = favorites.filter(f => Number(f.id) !== Number(service.id));
                        localStorage.setItem('favorites', JSON.stringify(updated));
                        favBtn.textContent = 'Добавить в избранное';
                    } else {
                        favorites.push(service);
                        localStorage.setItem('favorites', JSON.stringify(favorites));
                        favBtn.textContent = 'В избраном';
                    }
                });
            }

        } catch (e) {
            root.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <p style="color: red; margin-bottom: 1rem;">Не найдено</p>
                    <button id="retry-btn" style="padding: 0.5rem 1rem; cursor: pointer;">
                        Попробовать снова
                    </button>
                </div>
            `;
            document.getElementById('retry-btn').addEventListener('click', () => {
                this.render(root, state);
            });
        }
    }
}