"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CO2AbsobtionService_1 = require("./CO2AbsobtionService");
const ForestType_1 = require("../models/ForestType");
const Exposure_1 = require("../models/Exposure");
const Species_1 = require("../models/Species");
const buildTree = (overrides = {}) => (Object.assign({ birth: new Date('2018-06-01'), species: Species_1.Species.OAK, exposure: Exposure_1.Exposure.SUNNY, carbonStorageCapacity: CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR }, overrides));
describe('CO2AbsorptionService', () => {
    it('should compute absorption with diversity bonus', () => {
        // Arrange
        const service = new CO2AbsobtionService_1.CO2AbsorptionService();
        const forest = {
            type: ForestType_1.ForestType.TEMPERATE,
            surface: 10,
            trees: [
                buildTree({ species: Species_1.Species.OAK, carbonStorageCapacity: CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR }),
                buildTree({ species: Species_1.Species.ASH, carbonStorageCapacity: CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR + 5 })
            ]
        };
        // Act
        const result = service.getAbsorption(forest);
        // Assert
        const diversityBonus = Math.min(2 * CO2AbsobtionService_1.DIVERSITY_STEP, CO2AbsobtionService_1.MAX_DIVERSITY_BONUS);
        expect(result).toBe((CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR * 2 + 5) * (1 + diversityBonus));
    });
    it('should clamp tree absorption values to the EcoTree range', () => {
        // Arrange
        const service = new CO2AbsobtionService_1.CO2AbsorptionService();
        const forest = {
            type: ForestType_1.ForestType.BOREAL,
            surface: 5,
            trees: [
                buildTree({ carbonStorageCapacity: CO2AbsobtionService_1.MIN_TREE_ABSORPTION_KG_PER_YEAR - 1 }),
                buildTree({ carbonStorageCapacity: CO2AbsobtionService_1.MAX_TREE_ABSORPTION_KG_PER_YEAR + 1, species: Species_1.Species.BEECH })
            ]
        };
        // Act
        const result = service.getAbsorption(forest);
        // Assert
        const diversityBonus = Math.min(2 * CO2AbsobtionService_1.DIVERSITY_STEP, CO2AbsobtionService_1.MAX_DIVERSITY_BONUS);
        expect(result).toBe((CO2AbsobtionService_1.MIN_TREE_ABSORPTION_KG_PER_YEAR + CO2AbsobtionService_1.MAX_TREE_ABSORPTION_KG_PER_YEAR) * (1 + diversityBonus));
    });
    it('should use default absorption when capacity is missing', () => {
        // Arrange
        const service = new CO2AbsobtionService_1.CO2AbsorptionService();
        const forest = {
            type: ForestType_1.ForestType.BOREAL,
            surface: 4,
            trees: [buildTree({ carbonStorageCapacity: undefined })]
        };
        // Act
        const result = service.getAbsorption(forest);
        // Assert
        const diversityBonus = Math.min(CO2AbsobtionService_1.DIVERSITY_STEP, CO2AbsobtionService_1.MAX_DIVERSITY_BONUS);
        expect(result).toBe(CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR * (1 + diversityBonus));
    });
    it('should compute required surface based on absorption per hectare', () => {
        // Arrange
        const service = new CO2AbsobtionService_1.CO2AbsorptionService();
        const forest = {
            type: ForestType_1.ForestType.TROPICAL,
            surface: 2,
            trees: [buildTree({ carbonStorageCapacity: CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR })]
        };
        // Act
        const result = service.getRequiredSurfaceForCO2(forest, 100);
        // Assert
        const absorptionPerHectare = (CO2AbsobtionService_1.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR * (1 + CO2AbsobtionService_1.DIVERSITY_STEP)) / forest.surface;
        expect(result).toBeCloseTo(100 / absorptionPerHectare, 5);
    });
    it('should throw when CO2 amount is invalid', () => {
        // Arrange
        const service = new CO2AbsobtionService_1.CO2AbsorptionService();
        const forest = {
            type: ForestType_1.ForestType.TROPICAL,
            surface: 2,
            trees: [buildTree()]
        };
        // Act
        const computeSurface = () => service.getRequiredSurfaceForCO2(forest, 0);
        // Assert
        expect(computeSurface).toThrow('CO2 amount must be greater than zero');
    });
    it('should throw when forest surface is invalid', () => {
        // Arrange
        const service = new CO2AbsobtionService_1.CO2AbsorptionService();
        const forest = {
            type: ForestType_1.ForestType.TROPICAL,
            surface: 0,
            trees: [buildTree()]
        };
        // Act
        const computeSurface = () => service.getRequiredSurfaceForCO2(forest, 100);
        // Assert
        expect(computeSurface).toThrow('Forest surface must be greater than zero');
    });
});
