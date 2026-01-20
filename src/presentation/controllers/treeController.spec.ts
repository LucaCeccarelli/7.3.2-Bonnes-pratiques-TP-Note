import { TreeController } from "./treeController";
import { TreeServicePort } from "../../application/ports/inbound/TreeServicePort";
import { Species } from "../../domain/models/Species";
import { Exposure } from "../../domain/models/Exposure";
import { BadRequestError } from "../../domain/errors/BadRequestError";

const createResponse = () => {
  const res = {
    status: jest.fn().mockReturnThis(),
    send: jest.fn()
  };
  return res;
};

describe('TreeController', () => {
  const treeUuid = '11111111-1111-4111-8111-111111111111';
  it('should register routes', () => {
    // Arrange
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const app = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn()
    };

    // Act
    controller.registerRoutes(app as any);

    // Assert
    expect(app.get).toHaveBeenCalledWith('/tree', expect.any(Function));
    expect(app.get).toHaveBeenCalledWith('/tree/:uuid', expect.any(Function));
    expect(app.post).toHaveBeenCalledWith('/tree', expect.any(Function));
    expect(app.put).toHaveBeenCalledWith('/tree/:uuid', expect.any(Function));
    expect(app.delete).toHaveBeenCalledWith('/tree/:uuid', expect.any(Function));
  });
  it('should list all trees', () => {
    // Arrange
    const trees = [
      { id: '1', birth: new Date('2020-01-01'), species: Species.OAK, exposure: Exposure.SUNNY, carbonStorageCapacity: 25 }
    ];
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn().mockReturnValue(trees),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();

    // Act
    controller.listAllTrees({} as any, res as any);

    // Assert
    expect(treeService.list).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(trees);
  });

  it('should get a tree by id', () => {
    // Arrange
    const tree = {
      id: '1',
      birth: new Date('2020-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    };
    const treeService: TreeServicePort = {
      get: jest.fn().mockReturnValue(tree),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: treeUuid } };

    // Act
    controller.getTreeById(req as any, res as any);

    // Assert
    expect(treeService.get).toHaveBeenCalledWith(treeUuid);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(tree);
  });

  it('should create a tree', () => {
    // Arrange
    const tree = {
      birth: new Date('2021-01-01'),
      species: Species.FIR,
      exposure: Exposure.SHADOW,
      carbonStorageCapacity: 25
    };
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn().mockReturnValue({ ...tree, id: '1' }),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { body: tree };

    // Act
    controller.createTree(req as any, res as any);

    // Assert
    expect(treeService.save).toHaveBeenCalledWith(tree);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  it('should reject creating a tree without a body', () => {
    // Arrange
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { body: {} };

    // Act
    expect(() => controller.createTree(req as any, res as any)).toThrow(BadRequestError);

    // Assert
    expect(treeService.save).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should update a tree', () => {
    // Arrange
    const tree = {
      birth: new Date('2021-01-01'),
      species: Species.FIR,
      exposure: Exposure.SHADOW,
      carbonStorageCapacity: 25
    };
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn().mockReturnValue({ ...tree, id: '1' }),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: treeUuid }, body: tree };

    // Act
    controller.updateTree(req as any, res as any);

    // Assert
    expect(treeService.update).toHaveBeenCalledWith(treeUuid, tree);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('should reject updating a tree without a body', () => {
    // Arrange
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: treeUuid }, body: {} };

    // Act
    expect(() => controller.updateTree(req as any, res as any)).toThrow(BadRequestError);

    // Assert
    expect(treeService.update).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should delete a tree', () => {
    // Arrange
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: treeUuid } };

    // Act
    controller.deleteTree(req as any, res as any);

    // Assert
    expect(treeService.delete).toHaveBeenCalledWith(treeUuid);
    expect(res.status).toHaveBeenCalledWith(204);
  });

  it('should reject get when uuid is invalid', () => {
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' } };

    expect(() => controller.getTreeById(req as any, res as any)).toThrow(BadRequestError);
    expect(treeService.get).not.toHaveBeenCalled();
  });

  it('should reject update when uuid is invalid', () => {
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' }, body: { birth: new Date() } };

    expect(() => controller.updateTree(req as any, res as any)).toThrow(BadRequestError);
    expect(treeService.update).not.toHaveBeenCalled();
  });

  it('should reject delete when uuid is invalid', () => {
    const treeService: TreeServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    const controller = new TreeController(treeService);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' } };

    expect(() => controller.deleteTree(req as any, res as any)).toThrow(BadRequestError);
    expect(treeService.delete).not.toHaveBeenCalled();
  });
});
