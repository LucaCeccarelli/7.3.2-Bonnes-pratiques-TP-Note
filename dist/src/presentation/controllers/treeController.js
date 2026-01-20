"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TreeController = void 0;
class TreeController {
    constructor(treeService) {
        this.treeService = treeService;
    }
    registerRoutes(app) {
        app.get('/tree', this.listAllTrees.bind(this));
        app.get('/tree/:uuid', this.getTreeById.bind(this));
        app.post('/tree', this.createTree.bind(this));
        app.put('/tree/:uuid', this.updateTree.bind(this));
        app.delete('/tree/:uuid', this.deleteTree.bind(this));
    }
    listAllTrees(req, res) {
        const trees = this.treeService.list();
        res.status(200).send(trees);
    }
    getTreeById(req, res) {
        const uuid = req.params.uuid;
        const tree = this.treeService.get(uuid);
        res.status(200).send(tree);
    }
    createTree(req, res) {
        if (!req.body || Object.keys(req.body).length === 0) {
            res.status(400).send({ message: "Request body is required" });
            return;
        }
        const tree = this.treeService.save(req.body);
        res.status(201).send(tree);
    }
    updateTree(req, res) {
        if (!req.body || Object.keys(req.body).length === 0) {
            res.status(400).send({ message: "Request body is required" });
            return;
        }
        const uuid = req.params.uuid;
        const tree = this.treeService.update(uuid, req.body);
        res.status(200).send(tree);
    }
    deleteTree(req, res) {
        const uuid = req.params.uuid;
        this.treeService.delete(uuid);
        res.status(204).send();
    }
}
exports.TreeController = TreeController;
