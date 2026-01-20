"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForestService = void 0;
const NotFoundError_1 = require("../errors/NotFoundError");
class ForestService {
    constructor(repo) {
        this.repo = repo;
    }
    get(uuid) {
        const forest = this.repo.findById(uuid);
        if (!forest) {
            throw new NotFoundError_1.NotFoundError('Forest not found');
        }
        return forest;
    }
    list() {
        return this.repo.findAll();
    }
    save(forest) {
        if (forest.surface <= 0) {
            throw new Error("Forest surface must be greater than zero");
        }
        return this.repo.insert(forest);
    }
    update(uuid, forest) {
        if (forest.surface <= 0) {
            throw new Error("Forest surface must be greater than zero");
        }
        const existingForest = this.repo.findById(uuid);
        if (!existingForest) {
            throw new NotFoundError_1.NotFoundError('Forest not found');
        }
        return this.repo.update(uuid, forest);
    }
    delete(uuid) {
        const existingForest = this.repo.findById(uuid);
        if (!existingForest) {
            throw new NotFoundError_1.NotFoundError('Forest not found');
        }
        this.repo.delete(uuid);
    }
    listSpecies(uuid) {
        const forest = this.get(uuid);
        const speciesSet = new Set();
        forest.trees.forEach((tree) => speciesSet.add(tree.species));
        return Array.from(speciesSet.values());
    }
}
exports.ForestService = ForestService;
