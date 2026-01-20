import { TreeServicePort } from "../../application/ports/inbound/TreeServicePort";
import { Express, Response, Request } from "express";
import { ensureBody, ensureValidUuid } from "../controllerValidation";

export class TreeController {
  constructor(private treeService: TreeServicePort) {}

  registerRoutes(app: Express) {
    app.get('/tree', this.listAllTrees.bind(this));
    app.get('/tree/:uuid', this.getTreeById.bind(this));
    app.post('/tree', this.createTree.bind(this));
    app.put('/tree/:uuid', this.updateTree.bind(this));
    app.delete('/tree/:uuid', this.deleteTree.bind(this));
  }

  listAllTrees(req: Request, res: Response) {
    const trees = this.treeService.list();
    res.status(200).send(trees);
  }

  getTreeById(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const tree = this.treeService.get(uuid);
    res.status(200).send(tree);
  }

  createTree(req: Request, res: Response) {
    ensureBody(req);
    const tree = this.treeService.save(req.body);
    res.status(201).send(tree);
  }

  updateTree(req: Request, res: Response) {
    ensureBody(req);
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const tree = this.treeService.update(uuid, req.body);
    res.status(200).send(tree);
  }

  deleteTree(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    this.treeService.delete(uuid);
    res.status(204).send();
  }
}
