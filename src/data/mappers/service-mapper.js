import { Service } from '../../domain/entities/service.js';

export function mapService(dto, index) {
    return new Service(
        index,
        dto.title,
        dto.date,
        dto.url,
        dto.explanation
    );
}