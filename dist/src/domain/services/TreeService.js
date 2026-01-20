"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TreeService = void 0;
const NotFoundError_1 = require("../errors/NotFoundError");
class TreeService {
    constructor(repo) {
        this.repo = repo;
    }
    get(uuid) {
        const tree = this.repo.findById(uuid);
        if (!tree) {
            throw new NotFoundError_1.NotFoundError('Tree not found');
        }
        return tree;
    }
    list() {
        return this.repo.findAll();
    }
    save(tree) {
        if (tree.birth === null) {
            throw new Error("Tree birth date cannot be null");
        }
        return this.repo.insert(tree);
    }
    update(uuid, tree) {
        if (tree.birth === null) {
            throw new Error("Tree birth date cannot be null");
        }
        const existingTree = this.repo.findById(uuid);
        if (!existingTree) {
            throw new NotFoundError_1.NotFoundError('Tree not found');
        }
        return this.repo.update(uuid, tree);
    }
    delete(uuid) {
        const existingTree = this.repo.findById(uuid);
        if (!existingTree) {
            throw new NotFoundError_1.NotFoundError('Tree not found');
        }
        this.repo.delete(uuid);
    }
}
exports.TreeService = TreeService;
