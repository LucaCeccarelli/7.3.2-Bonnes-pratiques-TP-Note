"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const treeRepositoryAdapter_1 = require("./treeRepositoryAdapter");
const Species_1 = require("../../domain/models/Species");
const Exposure_1 = require("../../domain/models/Exposure");
const buildTree = () => ({
    birth: new Date('2020-01-01'),
    species: Species_1.Species.OAK,
    exposure: Exposure_1.Exposure.SUNNY,
    carbonStorageCapacity: 25
});
describe('TreeRepositoryAdapter', () => {
    it('should insert and return a tree with id', () => {
        // Arrange
        const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
        const tree = buildTree();
        // Act
        const result = repo.insert(tree);
        // Assert
        expect(result.id).toBeDefined();
        expect(repo.findAll()).toHaveLength(1);
    });
    it('should find a tree by id', () => {
        // Arrange
        const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
        const tree = repo.insert(buildTree());
        // Act
        const result = repo.findById(tree.id);
        // Assert
        expect(result).toEqual(tree);
    });
    it('should update a tree', () => {
        // Arrange
        const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
        const tree = repo.insert(buildTree());
        const updatedTree = Object.assign(Object.assign({}, tree), { species: Species_1.Species.BEECH });
        // Act
        const result = repo.update(tree.id, updatedTree);
        // Assert
        expect(result.species).toBe(Species_1.Species.BEECH);
        expect(repo.findById(tree.id)).toEqual(result);
    });
    it('should delete a tree', () => {
        // Arrange
        const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
        const tree = repo.insert(buildTree());
        // Act
        repo.delete(tree.id);
        // Assert
        expect(repo.findAll()).toHaveLength(0);
    });
    it('should throw when updating missing tree', () => {
        // Arrange
        const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
        // Act
        const updateTree = () => repo.update('missing', buildTree());
        // Assert
        expect(updateTree).toThrow('Tree not found');
    });
    it('should throw when deleting missing tree', () => {
        // Arrange
        const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
        // Act
        const deleteTree = () => repo.delete('missing');
        // Assert
        expect(deleteTree).toThrow('Tree not found');
    });
});
