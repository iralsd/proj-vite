import { UIState } from "../../shared/ui-state.js";
import { ServicesList } from "../components/service/services-list.js";
import {ServiceController } from "../controlers/service-controler.js";
import { store } from "../state/store.js";

export class ServicesPage {
    constructor(getServices) {
        
        this.controller = new ServiceController(getServices);
    }

    render(root) {
        this.root = root;
        this.controller.subscribe((state) => {
            this.update(state);
        });

        this.controller.load();
    }

   update(state) {
        if (state.status === UIState.loading) {
            this.root.innerHTML = `<p>Loading...</p>`;
            return;
        }
        if (state.status === UIState.error) {
            this.root.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <p style="color: white; margin-bottom: 1rem;">Error</p>
                    <button id="retry-btn" style="padding: 0.5rem 1rem; cursor: pointer;">
                        Повторить
                    </button>
                </div>
            `;
            document.getElementById('retry-btn').addEventListener('click', () => {
                this.render(this.root);
            });
            return;
        }

        const content = ServicesList(state.data);
        this.root.innerHTML = content;

        document.getElementById('favorites-btn').addEventListener('click', () => {
            store.setState({ view: 'favorites', serviceId: null });
        });

        const Input = document.querySelector('.search-div input');
        Input.addEventListener('input', (event) => {
            const query = event.target.value.toLowerCase();
            const cards = this.root.querySelectorAll('.service-card');
            cards.forEach(card => {
                const title = card.querySelector('.service-title').textContent.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });

        const cards = this.root.querySelectorAll('.service-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.serviceId);
                store.setState({ view: 'detail', serviceId: id });
            });
        });
        document.getElementById('scroll-top-btn').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
}


    // async render(root) {
    //     this.state.status = UIState.loading;
    //     root.innerHTML = `<p class="status-loading">Загрузка...</p>`;

    //     try {
    //         const services = await this.getServices.execute();
    //         this.state = {
    //             status: UIState.success,
    //             data: services,
    //             error: null,
    //         };

    //         const content = ServicesList(services);
    //         root.innerHTML = content;

    //         const cards = document.querySelectorAll('.service-card');
    //         cards.forEach(card => {
    //             card.addEventListener('click', (e) => {
    //                 const id = parseInt(card.dataset.serviceId);
    //                 store.setState({ view: 'detail', serviceId: id });
    //             });
    //         });
    //     }  catch (e) {
    //             this.state = {
    //                 status: UIState.error,
    //                 data: [],
    //                 error: e,
    //             }

    //             root.innerHTML = `
    //                 <div style="text-align: center; padding: 2rem;">
    //                     <p style="color: red; margin-bottom: 1rem;">Ошибка загрузки</p>
    //                     <button id="retry-btn" style="padding: 0.5rem 1rem; cursor: pointer;">
    //                         Повторить
    //                     </button>
    //                 </div>
    //             `;
                
    //             document.getElementById('retry-btn').addEventListener('click', () => {
    //                 this.render(root); // просто запускаем render заново
    //             });
    //         }
    // }
