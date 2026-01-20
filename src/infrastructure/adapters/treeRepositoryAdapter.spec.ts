import { TreeRepositoryAdapter } from "./treeRepositoryAdapter";
import { Species } from "../../domain/models/Species";
import { Exposure } from "../../domain/models/Exposure";
import { Tree } from "../../domain/models/Tree";

const buildTree = (): Tree => ({
  birth: new Date('2020-01-01'),
  species: Species.OAK,
  exposure: Exposure.SUNNY,
  carbonStorageCapacity: 25
});

describe('TreeRepositoryAdapter', () => {
  it('should insert and return a tree with id', () => {
    // Arrange
    const repo = new TreeRepositoryAdapter();
    const tree = buildTree();

    // Act
    const result = repo.insert(tree);

    // Assert
    expect(result.id).toBeDefined();
    expect(repo.findAll()).toHaveLength(1);
  });

  it('should find a tree by id', () => {
    // Arrange
    const repo = new TreeRepositoryAdapter();
    const tree = repo.insert(buildTree());

    // Act
    const result = repo.findById(tree.id as string);

    // Assert
    expect(result).toEqual(tree);
  });

  it('should update a tree', () => {
    // Arrange
    const repo = new TreeRepositoryAdapter();
    const tree = repo.insert(buildTree());
    const updatedTree = { ...tree, species: Species.BEECH };

    // Act
    const result = repo.update(tree.id as string, updatedTree);

    // Assert
    expect(result.species).toBe(Species.BEECH);
    expect(repo.findById(tree.id as string)).toEqual(result);
  });

  it('should delete a tree', () => {
    // Arrange
    const repo = new TreeRepositoryAdapter();
    const tree = repo.insert(buildTree());

    // Act
    repo.delete(tree.id as string);

    // Assert
    expect(repo.findAll()).toHaveLength(0);
  });

  it('should throw when updating missing tree', () => {
    // Arrange
    const repo = new TreeRepositoryAdapter();

    // Act
    const updateTree = () => repo.update('missing', buildTree());

    // Assert
    expect(updateTree).toThrow('Tree not found');
  });

  it('should throw when deleting missing tree', () => {
    // Arrange
    const repo = new TreeRepositoryAdapter();

    // Act
    const deleteTree = () => repo.delete('missing');

    // Assert
    expect(deleteTree).toThrow('Tree not found');
  });
});
