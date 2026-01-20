"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ForestType_1 = require("../models/ForestType");
const Exposure_1 = require("../models/Exposure");
const Species_1 = require("../models/Species");
const ForestService_1 = require("./ForestService");
const buildTree = () => ({
    id: 'tree-1',
    birth: new Date('2018-06-01'),
    species: Species_1.Species.OAK,
    exposure: Exposure_1.Exposure.SUNNY,
    carbonStorageCapacity: 25
});
describe('ForestService', () => {
    it('should get the correct forest by UUID', () => {
        // Arrange
        const forests = [
            { id: '1', type: ForestType_1.ForestType.BOREAL, trees: [buildTree()], surface: 12 },
            { id: '2', type: ForestType_1.ForestType.TEMPERATE, trees: [buildTree()], surface: 8 }
        ];
        const repoMock = {
            findAll: jest.fn().mockReturnValue(forests),
            findById: jest.fn((uuid) => forests.find((forest) => forest.id === uuid)),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const forest = forestService.get('2');
        // Assert
        expect(forest).toEqual(forests[1]);
        expect(repoMock.findById).toHaveBeenCalledWith('2');
    });
    it('should list all forests', () => {
        // Arrange
        const forests = [
            { id: '1', type: ForestType_1.ForestType.BOREAL, trees: [buildTree()], surface: 12 }
        ];
        const repoMock = {
            findAll: jest.fn().mockReturnValue(forests),
            findById: jest.fn(),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const result = forestService.list();
        // Assert
        expect(result).toEqual(forests);
        expect(repoMock.findAll).toHaveBeenCalled();
    });
    it('should save a forest', () => {
        // Arrange
        const forest = {
            type: ForestType_1.ForestType.TEMPERATE,
            trees: [buildTree()],
            surface: 12
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn(),
            insert: jest.fn().mockReturnValue(Object.assign(Object.assign({}, forest), { id: '1' })),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const result = forestService.save(forest);
        // Assert
        expect(result.id).toBe('1');
        expect(repoMock.insert).toHaveBeenCalledWith(forest);
    });
    it('should update a forest', () => {
        // Arrange
        const forest = {
            type: ForestType_1.ForestType.TROPICAL,
            trees: [buildTree()],
            surface: 22
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(Object.assign(Object.assign({}, forest), { id: '1' })),
            insert: jest.fn(),
            update: jest.fn().mockReturnValue(Object.assign(Object.assign({}, forest), { id: '1' })),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const result = forestService.update('1', forest);
        // Assert
        expect(result.id).toBe('1');
        expect(repoMock.update).toHaveBeenCalledWith('1', forest);
    });
    it('should delete a forest', () => {
        // Arrange
        const forest = {
            id: '1',
            type: ForestType_1.ForestType.BOREAL,
            trees: [buildTree()],
            surface: 14
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(forest),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        forestService.delete('1');
        // Assert
        expect(repoMock.delete).toHaveBeenCalledWith('1');
    });
    it('should throw when forest is not found', () => {
        // Arrange
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(undefined),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const getForest = () => forestService.get('missing');
        // Assert
        expect(getForest).toThrow('Forest not found');
    });
    it('should throw when saving a forest with invalid surface', () => {
        // Arrange
        const forest = {
            type: ForestType_1.ForestType.TEMPERATE,
            trees: [buildTree()],
            surface: 0
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn(),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const saveForest = () => forestService.save(forest);
        // Assert
        expect(saveForest).toThrow('Forest surface must be greater than zero');
    });
    it('should throw when updating a forest with invalid surface', () => {
        // Arrange
        const forest = {
            type: ForestType_1.ForestType.TEMPERATE,
            trees: [buildTree()],
            surface: -5
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn(),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const updateForest = () => forestService.update('1', forest);
        // Assert
        expect(updateForest).toThrow('Forest surface must be greater than zero');
    });
    it('should throw when updating a missing forest', () => {
        // Arrange
        const forest = {
            type: ForestType_1.ForestType.TEMPERATE,
            trees: [buildTree()],
            surface: 10
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(undefined),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const updateForest = () => forestService.update('missing', forest);
        // Assert
        expect(updateForest).toThrow('Forest not found');
    });
    it('should throw when deleting a missing forest', () => {
        // Arrange
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(undefined),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const deleteForest = () => forestService.delete('missing');
        // Assert
        expect(deleteForest).toThrow('Forest not found');
    });
    it('should list unique species in a forest', () => {
        // Arrange
        const forest = {
            id: '1',
            type: ForestType_1.ForestType.BOREAL,
            trees: [
                buildTree(),
                Object.assign(Object.assign({}, buildTree()), { id: 'tree-2', species: Species_1.Species.ASH })
            ],
            surface: 14
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(forest),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const result = forestService.listSpecies('1');
        // Assert
        expect(result).toEqual([Species_1.Species.OAK, Species_1.Species.ASH]);
    });
    it('should return empty species list when forest has no trees', () => {
        // Arrange
        const forest = {
            id: '1',
            type: ForestType_1.ForestType.BOREAL,
            trees: [],
            surface: 14
        };
        const repoMock = {
            findAll: jest.fn(),
            findById: jest.fn().mockReturnValue(forest),
            insert: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const forestService = new ForestService_1.ForestService(repoMock);
        // Act
        const result = forestService.listSpecies('1');
        // Assert
        expect(result).toEqual([]);
    });
});
