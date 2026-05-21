export class Service {
    constructor(id, name, slug, imageHref, description = '') {
        this.id = id;
        this.name = name;
        this.slug = slug;
        this.imageHref = imageHref;
        this.description = description;
    }

    isValid() {
        return this.name && this.slug;
    }

    clone() {
        return new Service(this.id, this.name, this.slug, this.imageHref, this.description);
    }
}