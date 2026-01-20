"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForestRepositoryAdapter = void 0;
const uuid_1 = require("uuid");
class ForestRepositoryAdapter {
    constructor() {
        this.forests = [];
    }
    findAll() {
        return this.forests;
    }
    findById(uuid) {
        return this.forests.find((forest) => forest.id === uuid);
    }
    insert(forest) {
        const persistedForest = {
            id: (0, uuid_1.v4)(),
            type: forest.type,
            trees: forest.trees,
            surface: forest.surface
        };
        this.forests.push(persistedForest);
        return persistedForest;
    }
    update(uuid, forest) {
        const index = this.forests.findIndex((currentForest) => currentForest.id === uuid);
        if (index === -1) {
            throw new Error("Forest not found");
        }
        const updatedForest = {
            id: uuid,
            type: forest.type,
            trees: forest.trees,
            surface: forest.surface
        };
        this.forests[index] = updatedForest;
        return updatedForest;
    }
    delete(uuid) {
        const index = this.forests.findIndex((forest) => forest.id === uuid);
        if (index === -1) {
            throw new Error("Forest not found");
        }
        this.forests.splice(index, 1);
    }
}
exports.ForestRepositoryAdapter = ForestRepositoryAdapter;
