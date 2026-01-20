"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TreeRepositoryAdapter = void 0;
const uuid_1 = require("uuid");
class TreeRepositoryAdapter {
    constructor() {
        this.trees = [];
    }
    findAll() {
        return this.trees;
    }
    findById(uuid) {
        return this.trees.find((tree) => tree.id === uuid);
    }
    insert(tree) {
        const persistedTree = {
            id: (0, uuid_1.v4)(),
            birth: tree.birth,
            species: tree.species,
            exposure: tree.exposure,
            carbonStorageCapacity: tree.carbonStorageCapacity
        };
        this.trees.push(persistedTree);
        return persistedTree;
    }
    update(uuid, tree) {
        const index = this.trees.findIndex((currentTree) => currentTree.id === uuid);
        if (index === -1) {
            throw new Error("Tree not found");
        }
        const updatedTree = {
            id: uuid,
            birth: tree.birth,
            species: tree.species,
            exposure: tree.exposure,
            carbonStorageCapacity: tree.carbonStorageCapacity
        };
        this.trees[index] = updatedTree;
        return updatedTree;
    }
    delete(uuid) {
        const index = this.trees.findIndex((tree) => tree.id === uuid);
        if (index === -1) {
            throw new Error("Tree not found");
        }
        this.trees.splice(index, 1);
    }
}
exports.TreeRepositoryAdapter = TreeRepositoryAdapter;
