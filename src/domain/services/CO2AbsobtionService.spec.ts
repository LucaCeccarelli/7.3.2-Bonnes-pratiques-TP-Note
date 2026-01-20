import {
  CO2AbsorptionService,
  DEFAULT_TREE_ABSORPTION_KG_PER_YEAR,
  MIN_TREE_ABSORPTION_KG_PER_YEAR,
  MAX_TREE_ABSORPTION_KG_PER_YEAR,
  MAX_DIVERSITY_BONUS,
  DIVERSITY_STEP
} from "./CO2AbsobtionService";
import Forest from "../models/Forest";
import { ForestType } from "../models/ForestType";
import { Exposure } from "../models/Exposure";
import { Species } from "../models/Species";
import { Tree } from "../models/Tree";

const buildTree = (overrides: Partial<Tree> = {}): Tree => ({
  birth: new Date('2018-06-01'),
  species: Species.OAK,
  exposure: Exposure.SUNNY,
  carbonStorageCapacity: DEFAULT_TREE_ABSORPTION_KG_PER_YEAR,
  ...overrides
});

describe('CO2AbsorptionService', () => {
  it('should compute absorption with diversity bonus', () => {
    // Arrange
    const service = new CO2AbsorptionService();
    const forest: Forest = {
      type: ForestType.TEMPERATE,
      surface: 10,
      trees: [
        buildTree({ species: Species.OAK, carbonStorageCapacity: DEFAULT_TREE_ABSORPTION_KG_PER_YEAR }),
        buildTree({ species: Species.ASH, carbonStorageCapacity: DEFAULT_TREE_ABSORPTION_KG_PER_YEAR + 5 })
      ]
    };

    // Act
    const result = service.getAbsorption(forest);

    // Assert
    const diversityBonus = Math.min(2 * DIVERSITY_STEP, MAX_DIVERSITY_BONUS);
    expect(result).toBe((DEFAULT_TREE_ABSORPTION_KG_PER_YEAR * 2 + 5) * (1 + diversityBonus));
  });

  it('should clamp tree absorption values to the EcoTree range', () => {
    // Arrange
    const service = new CO2AbsorptionService();
    const forest: Forest = {
      type: ForestType.BOREAL,
      surface: 5,
      trees: [
        buildTree({ carbonStorageCapacity: MIN_TREE_ABSORPTION_KG_PER_YEAR - 1 }),
        buildTree({ carbonStorageCapacity: MAX_TREE_ABSORPTION_KG_PER_YEAR + 1, species: Species.BEECH })
      ]
    };

    // Act
    const result = service.getAbsorption(forest);

    // Assert
    const diversityBonus = Math.min(2 * DIVERSITY_STEP, MAX_DIVERSITY_BONUS);
    expect(result).toBe(
      (MIN_TREE_ABSORPTION_KG_PER_YEAR + MAX_TREE_ABSORPTION_KG_PER_YEAR) * (1 + diversityBonus)
    );
  });

  it('should use default absorption when capacity is missing', () => {
    // Arrange
    const service = new CO2AbsorptionService();
    const forest: Forest = {
      type: ForestType.BOREAL,
      surface: 4,
      trees: [buildTree({ carbonStorageCapacity: undefined })]
    };

    // Act
    const result = service.getAbsorption(forest);

    // Assert
    const diversityBonus = Math.min(DIVERSITY_STEP, MAX_DIVERSITY_BONUS);
    expect(result).toBe(DEFAULT_TREE_ABSORPTION_KG_PER_YEAR * (1 + diversityBonus));
  });

  it('should compute required surface based on absorption per hectare', () => {
    // Arrange
    const service = new CO2AbsorptionService();
    const forest: Forest = {
      type: ForestType.TROPICAL,
      surface: 2,
      trees: [buildTree({ carbonStorageCapacity: DEFAULT_TREE_ABSORPTION_KG_PER_YEAR })]
    };

    // Act
    const result = service.getRequiredSurfaceForCO2(forest, 100);

    // Assert
    const absorptionPerHectare =
      (DEFAULT_TREE_ABSORPTION_KG_PER_YEAR * (1 + DIVERSITY_STEP)) / forest.surface;
    expect(result).toBeCloseTo(100 / absorptionPerHectare, 5);
  });

  it('should throw when CO2 amount is invalid', () => {
    // Arrange
    const service = new CO2AbsorptionService();
    const forest: Forest = {
      type: ForestType.TROPICAL,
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
    const service = new CO2AbsorptionService();
    const forest: Forest = {
      type: ForestType.TROPICAL,
      surface: 0,
      trees: [buildTree()]
    };

    // Act
    const computeSurface = () => service.getRequiredSurfaceForCO2(forest, 100);

    // Assert
    expect(computeSurface).toThrow('Forest surface must be greater than zero');
  });
});
