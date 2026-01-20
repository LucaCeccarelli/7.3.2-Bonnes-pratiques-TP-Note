"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForestController = void 0;
const CO2_TONNE_TO_KG = 1000;
class ForestController {
    constructor(forestService, co2Service) {
        this.forestService = forestService;
        this.co2Service = co2Service;
    }
    registerRoutes(app) {
        app.get('/forest', this.listAllForests.bind(this));
        app.get('/forest/:uuid', this.getForestById.bind(this));
        app.post('/forest', this.createForest.bind(this));
        app.put('/forest/:uuid', this.updateForest.bind(this));
        app.delete('/forest/:uuid', this.deleteForest.bind(this));
        app.get('/forest/:uuid/species', this.listForestSpecies.bind(this));
        app.get('/forest/:uuid/absorption', this.getForestAbsorption.bind(this));
        app.get('/forest/:uuid/required-surface', this.getRequiredSurface.bind(this));
    }
    listAllForests(req, res) {
        const forests = this.forestService.list();
        res.status(200).send(forests);
    }
    getForestById(req, res) {
        const uuid = req.params.uuid;
        const forest = this.forestService.get(uuid);
        res.status(200).send(forest);
    }
    createForest(req, res) {
        if (!req.body || Object.keys(req.body).length === 0) {
            res.status(400).send({ message: "Request body is required" });
            return;
        }
        const forest = this.forestService.save(req.body);
        res.status(201).send(forest);
    }
    updateForest(req, res) {
        if (!req.body || Object.keys(req.body).length === 0) {
            res.status(400).send({ message: "Request body is required" });
            return;
        }
        const uuid = req.params.uuid;
        const forest = this.forestService.update(uuid, req.body);
        res.status(200).send(forest);
    }
    deleteForest(req, res) {
        const uuid = req.params.uuid;
        this.forestService.delete(uuid);
        res.status(204).send();
    }
    listForestSpecies(req, res) {
        const uuid = req.params.uuid;
        const species = this.forestService.listSpecies(uuid);
        res.status(200).send(species);
    }
    getForestAbsorption(req, res) {
        const uuid = req.params.uuid;
        const forest = this.forestService.get(uuid);
        const absorptionKgPerYear = this.co2Service.getAbsorption(forest);
        res.status(200).send({ absorptionKgPerYear });
    }
    getRequiredSurface(req, res) {
        var _a;
        const uuid = req.params.uuid;
        const co2Tonnes = Number((_a = req.query.co2Tonnes) !== null && _a !== void 0 ? _a : 0);
        if (!co2Tonnes || co2Tonnes <= 0) {
            res.status(400).send({ message: "co2Tonnes query param is required" });
            return;
        }
        const forest = this.forestService.get(uuid);
        const requiredSurface = this.co2Service.getRequiredSurfaceForCO2(forest, co2Tonnes * CO2_TONNE_TO_KG);
        res.status(200).send({ requiredSurface });
    }
}
exports.ForestController = ForestController;
