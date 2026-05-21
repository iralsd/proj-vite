import { ServiceRepository } from '../../domain/repositories/service-repository.js';
import { fetchServicees } from '../api/service-api.js';
import { mapService } from '../mappers/service-mapper.js';

const CACHE_KEY = 'servicees_cache';

export class ServiceRepositoryImpl extends ServiceRepository {
    async getAll() {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) return JSON.parse(cached);

        const data = await fetchServicees();
        const mapped = data
            .filter(item => item.media_type === 'image')
            .map((dto, i) => mapService(dto, i));

        localStorage.setItem(CACHE_KEY, JSON.stringify(mapped));
        return mapped;
    }

    async getById(id) {
        const all = await this.getAll();
        return all.find(c => c.id === Number(id));
    }
}