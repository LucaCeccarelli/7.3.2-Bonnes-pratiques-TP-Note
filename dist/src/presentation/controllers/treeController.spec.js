"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const treeController_1 = require("./treeController");
const Species_1 = require("../../domain/models/Species");
const Exposure_1 = require("../../domain/models/Exposure");
const createResponse = () => {
    const res = {
        status: jest.fn().mockReturnThis(),
        send: jest.fn()
    };
    return res;
};
describe('TreeController', () => {
    it('should register routes', () => {
        // Arrange
        const treeService = {
            get: jest.fn(),
            list: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const app = {
            get: jest.fn(),
            post: jest.fn(),
            put: jest.fn(),
            delete: jest.fn()
        };
        // Act
        controller.registerRoutes(app);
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
            { id: '1', birth: new Date('2020-01-01'), species: Species_1.Species.OAK, exposure: Exposure_1.Exposure.SUNNY, carbonStorageCapacity: 25 }
        ];
        const treeService = {
            get: jest.fn(),
            list: jest.fn().mockReturnValue(trees),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        // Act
        controller.listAllTrees({}, res);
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
            species: Species_1.Species.OAK,
            exposure: Exposure_1.Exposure.SUNNY,
            carbonStorageCapacity: 25
        };
        const treeService = {
            get: jest.fn().mockReturnValue(tree),
            list: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        const req = { params: { uuid: '1' } };
        // Act
        controller.getTreeById(req, res);
        // Assert
        expect(treeService.get).toHaveBeenCalledWith('1');
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.send).toHaveBeenCalledWith(tree);
    });
    it('should create a tree', () => {
        // Arrange
        const tree = {
            birth: new Date('2021-01-01'),
            species: Species_1.Species.FIR,
            exposure: Exposure_1.Exposure.SHADOW,
            carbonStorageCapacity: 25
        };
        const treeService = {
            get: jest.fn(),
            list: jest.fn(),
            save: jest.fn().mockReturnValue(Object.assign(Object.assign({}, tree), { id: '1' })),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        const req = { body: tree };
        // Act
        controller.createTree(req, res);
        // Assert
        expect(treeService.save).toHaveBeenCalledWith(tree);
        expect(res.status).toHaveBeenCalledWith(201);
    });
    it('should reject creating a tree without a body', () => {
        // Arrange
        const treeService = {
            get: jest.fn(),
            list: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        const req = { body: {} };
        // Act
        controller.createTree(req, res);
        // Assert
        expect(treeService.save).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(400);
    });
    it('should update a tree', () => {
        // Arrange
        const tree = {
            birth: new Date('2021-01-01'),
            species: Species_1.Species.FIR,
            exposure: Exposure_1.Exposure.SHADOW,
            carbonStorageCapacity: 25
        };
        const treeService = {
            get: jest.fn(),
            list: jest.fn(),
            save: jest.fn(),
            update: jest.fn().mockReturnValue(Object.assign(Object.assign({}, tree), { id: '1' })),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        const req = { params: { uuid: '1' }, body: tree };
        // Act
        controller.updateTree(req, res);
        // Assert
        expect(treeService.update).toHaveBeenCalledWith('1', tree);
        expect(res.status).toHaveBeenCalledWith(200);
    });
    it('should reject updating a tree without a body', () => {
        // Arrange
        const treeService = {
            get: jest.fn(),
            list: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        const req = { params: { uuid: '1' }, body: {} };
        // Act
        controller.updateTree(req, res);
        // Assert
        expect(treeService.update).not.toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(400);
    });
    it('should delete a tree', () => {
        // Arrange
        const treeService = {
            get: jest.fn(),
            list: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn()
        };
        const controller = new treeController_1.TreeController(treeService);
        const res = createResponse();
        const req = { params: { uuid: '1' } };
        // Act
        controller.deleteTree(req, res);
        // Assert
        expect(treeService.delete).toHaveBeenCalledWith('1');
        expect(res.status).toHaveBeenCalledWith(204);
    });
});
