"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const forestRepositoryAdapter_1 = require("./forestRepositoryAdapter");
const ForestType_1 = require("../../domain/models/ForestType");
const Exposure_1 = require("../../domain/models/Exposure");
const Species_1 = require("../../domain/models/Species");
const buildForest = () => ({
    type: ForestType_1.ForestType.BOREAL,
    surface: 10,
    trees: [
        {
            birth: new Date('2020-01-01'),
            species: Species_1.Species.OAK,
            exposure: Exposure_1.Exposure.SUNNY,
            carbonStorageCapacity: 25
        }
    ]
});
describe('ForestRepositoryAdapter', () => {
    it('should insert and return a forest with id', () => {
        // Arrange
        const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
        const forest = buildForest();
        // Act
        const result = repo.insert(forest);
        // Assert
        expect(result.id).toBeDefined();
        expect(repo.findAll()).toHaveLength(1);
    });
    it('should find a forest by id', () => {
        // Arrange
        const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
        const forest = repo.insert(buildForest());
        // Act
        const result = repo.findById(forest.id);
        // Assert
        expect(result).toEqual(forest);
    });
    it('should update a forest', () => {
        // Arrange
        const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
        const forest = repo.insert(buildForest());
        const updatedForest = Object.assign(Object.assign({}, forest), { surface: 15 });
        // Act
        const result = repo.update(forest.id, updatedForest);
        // Assert
        expect(result.surface).toBe(15);
        expect(repo.findById(forest.id)).toEqual(result);
    });
    it('should delete a forest', () => {
        // Arrange
        const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
        const forest = repo.insert(buildForest());
        // Act
        repo.delete(forest.id);
        // Assert
        expect(repo.findAll()).toHaveLength(0);
    });
    it('should throw when updating missing forest', () => {
        // Arrange
        const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
        // Act
        const updateForest = () => repo.update('missing', buildForest());
        // Assert
        expect(updateForest).toThrow('Forest not found');
    });
    it('should throw when deleting missing forest', () => {
        // Arrange
        const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
        // Act
        const deleteForest = () => repo.delete('missing');
        // Assert
        expect(deleteForest).toThrow('Forest not found');
    });
});
