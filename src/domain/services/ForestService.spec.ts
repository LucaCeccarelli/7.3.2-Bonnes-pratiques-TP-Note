import Forest from "../models/Forest";
import { ForestType } from "../models/ForestType";
import { Tree } from "../models/Tree";
import { Exposure } from "../models/Exposure";
import { Species } from "../models/Species";
import { ForestService } from "./ForestService";
import { ForestRepositoryPort } from "../../application/ports/outbound/ForestRepositoryPort";

const buildTree = (): Tree => ({
  id: 'tree-1',
  birth: new Date('2018-06-01'),
  species: Species.OAK,
  exposure: Exposure.SUNNY,
  carbonStorageCapacity: 25
});

describe('ForestService', () => {
  it('should get the correct forest by UUID', () => {
    // Arrange
    const forests: Forest[] = [
      { id: '1', type: ForestType.BOREAL, trees: [buildTree()], surface: 12 },
      { id: '2', type: ForestType.TEMPERATE, trees: [buildTree()], surface: 8 }
    ];
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn().mockReturnValue(forests),
      findById: jest.fn((uuid: string) => forests.find((forest) => forest.id === uuid)),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const forest = forestService.get('2');

    // Assert
    expect(forest).toEqual(forests[1]);
    expect(repoMock.findById).toHaveBeenCalledWith('2');
  });

  it('should list all forests', () => {
    // Arrange
    const forests: Forest[] = [
      { id: '1', type: ForestType.BOREAL, trees: [buildTree()], surface: 12 }
    ];
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn().mockReturnValue(forests),
      findById: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const result = forestService.list();

    // Assert
    expect(result).toEqual(forests);
    expect(repoMock.findAll).toHaveBeenCalled();
  });

  it('should save a forest', () => {
    // Arrange
    const forest: Forest = {
      type: ForestType.TEMPERATE,
      trees: [buildTree()],
      surface: 12
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn(),
      insert: jest.fn().mockReturnValue({ ...forest, id: '1' }),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const result = forestService.save(forest);

    // Assert
    expect(result.id).toBe('1');
    expect(repoMock.insert).toHaveBeenCalledWith(forest);
  });

  it('should update a forest', () => {
    // Arrange
    const forest: Forest = {
      type: ForestType.TROPICAL,
      trees: [buildTree()],
      surface: 22
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue({ ...forest, id: '1' }),
      insert: jest.fn(),
      update: jest.fn().mockReturnValue({ ...forest, id: '1' }),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const result = forestService.update('1', forest);

    // Assert
    expect(result.id).toBe('1');
    expect(repoMock.update).toHaveBeenCalledWith('1', forest);
  });

  it('should delete a forest', () => {
    // Arrange
    const forest: Forest = {
      id: '1',
      type: ForestType.BOREAL,
      trees: [buildTree()],
      surface: 14
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(forest),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    forestService.delete('1');

    // Assert
    expect(repoMock.delete).toHaveBeenCalledWith('1');
  });

  it('should throw when forest is not found', () => {
    // Arrange
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(undefined),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const getForest = () => forestService.get('missing');

    // Assert
    expect(getForest).toThrow('Forest not found');
  });

  it('should throw when saving a forest with invalid surface', () => {
    // Arrange
    const forest: Forest = {
      type: ForestType.TEMPERATE,
      trees: [buildTree()],
      surface: 0
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const saveForest = () => forestService.save(forest);

    // Assert
    expect(saveForest).toThrow('Forest surface must be greater than zero');
  });

  it('should throw when updating a forest with invalid surface', () => {
    // Arrange
    const forest: Forest = {
      type: ForestType.TEMPERATE,
      trees: [buildTree()],
      surface: -5
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const updateForest = () => forestService.update('1', forest);

    // Assert
    expect(updateForest).toThrow('Forest surface must be greater than zero');
  });

  it('should throw when updating a missing forest', () => {
    // Arrange
    const forest: Forest = {
      type: ForestType.TEMPERATE,
      trees: [buildTree()],
      surface: 10
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(undefined),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const updateForest = () => forestService.update('missing', forest);

    // Assert
    expect(updateForest).toThrow('Forest not found');
  });

  it('should throw when deleting a missing forest', () => {
    // Arrange
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(undefined),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const deleteForest = () => forestService.delete('missing');

    // Assert
    expect(deleteForest).toThrow('Forest not found');
  });

  it('should list unique species in a forest', () => {
    // Arrange
    const forest: Forest = {
      id: '1',
      type: ForestType.BOREAL,
      trees: [
        buildTree(),
        { ...buildTree(), id: 'tree-2', species: Species.ASH }
      ],
      surface: 14
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(forest),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const result = forestService.listSpecies('1');

    // Assert
    expect(result).toEqual([Species.OAK, Species.ASH]);
  });

  it('should return empty species list when forest has no trees', () => {
    // Arrange
    const forest: Forest = {
      id: '1',
      type: ForestType.BOREAL,
      trees: [],
      surface: 14
    };
    const repoMock: ForestRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(forest),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const forestService = new ForestService(repoMock);

    // Act
    const result = forestService.listSpecies('1');

    // Assert
    expect(result).toEqual([]);
  });
});
