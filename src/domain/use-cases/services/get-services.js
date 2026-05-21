export class GetServices {
    constructor(repository) {
        this.repository = repository;
    }

    async execute() {
    const services = await this.repository.getAll();
    return services;
}
}