import { Express, Request, Response } from "express";
import { ForestServicePort } from "../../application/ports/inbound/ForestServicePort";
import { CO2AbsorptionServicePort } from "../../application/ports/inbound/CO2AbsorptionServicePort";
import { BadRequestError } from "../../domain/errors/BadRequestError";
import { ensureBody, ensureValidUuid } from "../controllerValidation";

const CO2_TONNE_TO_KG = 1000;

export class ForestController {
  constructor(
    private forestService: ForestServicePort,
    private co2Service: CO2AbsorptionServicePort
  ) {}

  registerRoutes(app: Express) {
    app.get('/forest', this.listAllForests.bind(this));
    app.get('/forest/:uuid', this.getForestById.bind(this));
    app.post('/forest', this.createForest.bind(this));
    app.put('/forest/:uuid', this.updateForest.bind(this));
    app.delete('/forest/:uuid', this.deleteForest.bind(this));
    app.get('/forest/:uuid/species', this.listForestSpecies.bind(this));
    app.get('/forest/:uuid/absorption', this.getForestAbsorption.bind(this));
    app.get('/forest/:uuid/required-surface', this.getRequiredSurface.bind(this));
  }

  listAllForests(req: Request, res: Response) {
    const forests = this.forestService.list();
    res.status(200).send(forests);
  }

  getForestById(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const forest = this.forestService.get(uuid);
    res.status(200).send(forest);
  }

  createForest(req: Request, res: Response) {
    ensureBody(req);
    const forest = this.forestService.save(req.body);
    res.status(201).send(forest);
  }

  updateForest(req: Request, res: Response) {
    ensureBody(req);
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const forest = this.forestService.update(uuid, req.body);
    res.status(200).send(forest);
  }

  deleteForest(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    this.forestService.delete(uuid);
    res.status(204).send();
  }

  listForestSpecies(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const species = this.forestService.listSpecies(uuid);
    res.status(200).send(species);
  }

  getForestAbsorption(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const forest = this.forestService.get(uuid);
    const absorptionKgPerYear = this.co2Service.getAbsorption(forest);
    res.status(200).send({ absorptionKgPerYear });
  }

  getRequiredSurface(req: Request, res: Response) {
    const uuid: string = req.params.uuid;
    ensureValidUuid(uuid);
    const co2Tonnes = Number(req.query.co2Tonnes ?? 0);
    if (!co2Tonnes || co2Tonnes <= 0) {
      throw new BadRequestError('co2Tonnes query param is required');
    }
    const forest = this.forestService.get(uuid);
    const requiredSurface = this.co2Service.getRequiredSurfaceForCO2(
      forest,
      co2Tonnes * CO2_TONNE_TO_KG
    );
    res.status(200).send({ requiredSurface });
  }
}
