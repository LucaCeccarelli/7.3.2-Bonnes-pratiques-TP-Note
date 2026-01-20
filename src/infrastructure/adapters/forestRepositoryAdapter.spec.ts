import { ForestRepositoryAdapter } from "./forestRepositoryAdapter";
import Forest from "../../domain/models/Forest";
import { ForestType } from "../../domain/models/ForestType";
import { Exposure } from "../../domain/models/Exposure";
import { Species } from "../../domain/models/Species";

const buildForest = (): Forest => ({
  type: ForestType.BOREAL,
  surface: 10,
  trees: [
    {
      birth: new Date('2020-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    }
  ]
});

describe('ForestRepositoryAdapter', () => {
  it('should insert and return a forest with id', () => {
    // Arrange
    const repo = new ForestRepositoryAdapter();
    const forest = buildForest();

    // Act
    const result = repo.insert(forest);

    // Assert
    expect(result.id).toBeDefined();
    expect(repo.findAll()).toHaveLength(1);
  });

  it('should find a forest by id', () => {
    // Arrange
    const repo = new ForestRepositoryAdapter();
    const forest = repo.insert(buildForest());

    // Act
    const result = repo.findById(forest.id as string);

    // Assert
    expect(result).toEqual(forest);
  });

  it('should update a forest', () => {
    // Arrange
    const repo = new ForestRepositoryAdapter();
    const forest = repo.insert(buildForest());
    const updatedForest = { ...forest, surface: 15 };

    // Act
    const result = repo.update(forest.id as string, updatedForest);

    // Assert
    expect(result.surface).toBe(15);
    expect(repo.findById(forest.id as string)).toEqual(result);
  });

  it('should delete a forest', () => {
    // Arrange
    const repo = new ForestRepositoryAdapter();
    const forest = repo.insert(buildForest());

    // Act
    repo.delete(forest.id as string);

    // Assert
    expect(repo.findAll()).toHaveLength(0);
  });

  it('should throw when updating missing forest', () => {
    // Arrange
    const repo = new ForestRepositoryAdapter();

    // Act
    const updateForest = () => repo.update('missing', buildForest());

    // Assert
    expect(updateForest).toThrow('Forest not found');
  });

  it('should throw when deleting missing forest', () => {
    // Arrange
    const repo = new ForestRepositoryAdapter();

    // Act
    const deleteForest = () => repo.delete('missing');

    // Assert
    expect(deleteForest).toThrow('Forest not found');
  });
});
