import { Tree } from "../models/Tree";
import { Species } from "../models/Species";
import { Exposure } from "../models/Exposure";
import { TreeService } from "./TreeService";
import { TreeRepositoryPort } from "../../application/ports/outbound/TreeRepositoryPort";


describe('TreeService', () => {
  it('should get the correct tree by UUID', () => {
    // Arrange
    const trees: Tree[] = [
      { id: '1', birth: new Date('2020-01-01'), species: Species.OAK, exposure: Exposure.SUNNY, carbonStorageCapacity: 100 },
      { id: '2', birth: new Date('2019-05-15'), species: Species.ASH, exposure: Exposure.MID_SHADOW, carbonStorageCapacity: 150 }
    ];
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn().mockReturnValue(trees),
      findById: jest.fn((uuid: string) => trees.find((tree) => tree.id === uuid)),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const tree = treeService.get('2');

    // Assert
    expect(tree).toEqual(trees[1]);
    expect(repoMock.findById).toHaveBeenCalledWith('2');
  });

  it('should list all trees', () => {
    // Arrange
    const trees: Tree[] = [
      { id: '1', birth: new Date('2020-01-01'), species: Species.OAK, exposure: Exposure.SUNNY, carbonStorageCapacity: 100 }
    ];
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn().mockReturnValue(trees),
      findById: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const result = treeService.list();

    // Assert
    expect(result).toEqual(trees);
    expect(repoMock.findAll).toHaveBeenCalled();
  });

  it('should save a tree', () => {
    // Arrange
    const tree: Tree = {
      birth: new Date('2021-01-01'),
      species: Species.FIR,
      exposure: Exposure.SHADOW,
      carbonStorageCapacity: 25
    };
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn(),
      insert: jest.fn().mockReturnValue({ ...tree, id: '1' }),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const result = treeService.save(tree);

    // Assert
    expect(result.id).toBe('1');
    expect(repoMock.insert).toHaveBeenCalledWith(tree);
  });

  it('should update a tree', () => {
    // Arrange
    const tree: Tree = {
      birth: new Date('2021-01-01'),
      species: Species.BEECH,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 30
    };
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue({ ...tree, id: '1' }),
      insert: jest.fn(),
      update: jest.fn().mockReturnValue({ ...tree, id: '1' }),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const result = treeService.update('1', tree);

    // Assert
    expect(result.id).toBe('1');
    expect(repoMock.update).toHaveBeenCalledWith('1', tree);
  });

  it('should delete a tree', () => {
    // Arrange
    const tree: Tree = {
      id: '1',
      birth: new Date('2021-01-01'),
      species: Species.BEECH,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 30
    };
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(tree),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    treeService.delete('1');

    // Assert
    expect(repoMock.delete).toHaveBeenCalledWith('1');
  });

  it('should throw when tree is not found', () => {
    // Arrange
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(undefined),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const getTree = () => treeService.get('missing');

    // Assert
    expect(getTree).toThrow('Tree not found');
  });

  it('should throw when saving a tree without birth date', () => {
    // Arrange
    const tree = {
      birth: null,
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    } as unknown as Tree;
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const saveTree = () => treeService.save(tree);

    // Assert
    expect(saveTree).toThrow('Tree birth date cannot be null');
  });

  it('should throw when updating a tree without birth date', () => {
    // Arrange
    const tree = {
      birth: null,
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    } as unknown as Tree;
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn(),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const updateTree = () => treeService.update('1', tree);

    // Assert
    expect(updateTree).toThrow('Tree birth date cannot be null');
  });

  it('should throw when updating a missing tree', () => {
    // Arrange
    const tree: Tree = {
      birth: new Date('2021-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    };
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(undefined),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const updateTree = () => treeService.update('missing', tree);

    // Assert
    expect(updateTree).toThrow('Tree not found');
  });

  it('should throw when deleting a missing tree', () => {
    // Arrange
    const repoMock: TreeRepositoryPort = {
      findAll: jest.fn(),
      findById: jest.fn().mockReturnValue(undefined),
      insert: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };

    const treeService = new TreeService(repoMock);

    // Act
    const deleteTree = () => treeService.delete('missing');

    // Assert
    expect(deleteTree).toThrow('Tree not found');
  });
});
