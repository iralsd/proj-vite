import { FavoritesList } from '../components/service/favorites-list.js';
import { store } from '../state/store.js';

export class FavoritesPage {
    render(root) {
        this.root = root;
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

        this.root.innerHTML = `
            <div class="top">
                <div class="nav">
                    <span class="nav-title">Space Gallery</span>
                    <button id="back-btn" class="navi">Назад</button>
                </div>
            </div>
            ${FavoritesList(favorites)}
        `;

        document.getElementById('back-btn').addEventListener('click', () => {
            store.setState({ view: 'list', serviceId: null });
        });

        this.root.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.serviceId);
                store.setState({ view: 'detail', serviceId: id });
            });
        });
    }
}