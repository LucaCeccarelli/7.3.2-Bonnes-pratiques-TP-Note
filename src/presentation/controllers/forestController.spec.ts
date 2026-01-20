import { ForestController } from "./forestController";
import { ForestServicePort } from "../../application/ports/inbound/ForestServicePort";
import { CO2AbsorptionServicePort } from "../../application/ports/inbound/CO2AbsorptionServicePort";
import Forest from "../../domain/models/Forest";
import { ForestType } from "../../domain/models/ForestType";
import { Exposure } from "../../domain/models/Exposure";
import { Species } from "../../domain/models/Species";
import { BadRequestError } from "../../domain/errors/BadRequestError";

const createResponse = () => {
  const res = {
    status: jest.fn().mockReturnThis(),
    send: jest.fn()
  };
  return res;
};

const buildForest = (): Forest => ({
  id: '1',
  type: ForestType.TEMPERATE,
  surface: 10,
  trees: [
    {
      id: 'tree-1',
      birth: new Date('2020-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    }
  ]
});

describe('ForestController', () => {
  const forestUuid = '11111111-1111-4111-8111-111111111111';
  it('should register routes', () => {
    // Arrange
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const app = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn()
    };

    // Act
    controller.registerRoutes(app as any);

    // Assert
    expect(app.get).toHaveBeenCalledWith('/forest', expect.any(Function));
    expect(app.get).toHaveBeenCalledWith('/forest/:uuid', expect.any(Function));
    expect(app.post).toHaveBeenCalledWith('/forest', expect.any(Function));
    expect(app.put).toHaveBeenCalledWith('/forest/:uuid', expect.any(Function));
    expect(app.delete).toHaveBeenCalledWith('/forest/:uuid', expect.any(Function));
    expect(app.get).toHaveBeenCalledWith('/forest/:uuid/species', expect.any(Function));
    expect(app.get).toHaveBeenCalledWith('/forest/:uuid/absorption', expect.any(Function));
    expect(app.get).toHaveBeenCalledWith('/forest/:uuid/required-surface', expect.any(Function));
  });
  it('should list all forests', () => {
    // Arrange
    const forests = [buildForest()];
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn().mockReturnValue(forests),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();

    // Act
    controller.listAllForests({} as any, res as any);

    // Assert
    expect(forestService.list).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(forests);
  });

  it('should get a forest by id', () => {
    // Arrange
    const forest = buildForest();
    const forestService: ForestServicePort = {
      get: jest.fn().mockReturnValue(forest),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid } };

    // Act
    controller.getForestById(req as any, res as any);

    // Assert
    expect(forestService.get).toHaveBeenCalledWith(forestUuid);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(forest);
  });

  it('should create a forest', () => {
    // Arrange
    const forest = buildForest();
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn().mockReturnValue(forest),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { body: forest };

    // Act
    controller.createForest(req as any, res as any);

    // Assert
    expect(forestService.save).toHaveBeenCalledWith(forest);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  it('should reject creating a forest without a body', () => {
    // Arrange
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { body: {} };

    // Act
    expect(() => controller.createForest(req as any, res as any)).toThrow(BadRequestError);

    // Assert
    expect(forestService.save).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should update a forest', () => {
    // Arrange
    const forest = buildForest();
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn().mockReturnValue(forest),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid }, body: forest };

    // Act
    controller.updateForest(req as any, res as any);

    // Assert
    expect(forestService.update).toHaveBeenCalledWith(forestUuid, forest);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('should reject updating a forest without a body', () => {
    // Arrange
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid }, body: {} };

    // Act
    expect(() => controller.updateForest(req as any, res as any)).toThrow(BadRequestError);

    // Assert
    expect(forestService.update).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should delete a forest', () => {
    // Arrange
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid } };

    // Act
    controller.deleteForest(req as any, res as any);

    // Assert
    expect(forestService.delete).toHaveBeenCalledWith(forestUuid);
    expect(res.status).toHaveBeenCalledWith(204);
  });

  it('should list species for a forest', () => {
    // Arrange
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn().mockReturnValue([Species.OAK])
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid } };

    // Act
    controller.listForestSpecies(req as any, res as any);

    // Assert
    expect(forestService.listSpecies).toHaveBeenCalledWith(forestUuid);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith([Species.OAK]);
  });

  it('should return absorption for a forest', () => {
    // Arrange
    const forest = buildForest();
    const forestService: ForestServicePort = {
      get: jest.fn().mockReturnValue(forest),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn().mockReturnValue(120),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid } };

    // Act
    controller.getForestAbsorption(req as any, res as any);

    // Assert
    expect(forestService.get).toHaveBeenCalledWith(forestUuid);
    expect(co2Service.getAbsorption).toHaveBeenCalledWith(forest);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ absorptionKgPerYear: 120 });
  });

  it('should return required surface for a forest', () => {
    // Arrange
    const forest = buildForest();
    const forestService: ForestServicePort = {
      get: jest.fn().mockReturnValue(forest),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn().mockReturnValue(12)
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid }, query: { co2Tonnes: '2' } };

    // Act
    controller.getRequiredSurface(req as any, res as any);

    // Assert
    expect(forestService.get).toHaveBeenCalledWith(forestUuid);
    expect(co2Service.getRequiredSurfaceForCO2).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ requiredSurface: 12 });
  });

  it('should reject required surface when query is invalid', () => {
    // Arrange
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: forestUuid }, query: {} };

    // Act
    expect(() => controller.getRequiredSurface(req as any, res as any)).toThrow(BadRequestError);

    // Assert
    expect(co2Service.getRequiredSurfaceForCO2).not.toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should reject get when uuid is invalid', () => {
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' } };

    expect(() => controller.getForestById(req as any, res as any)).toThrow(BadRequestError);
    expect(forestService.get).not.toHaveBeenCalled();
  });

  it('should reject update when uuid is invalid', () => {
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' }, body: { surface: 10 } };

    expect(() => controller.updateForest(req as any, res as any)).toThrow(BadRequestError);
    expect(forestService.update).not.toHaveBeenCalled();
  });

  it('should reject delete when uuid is invalid', () => {
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' } };

    expect(() => controller.deleteForest(req as any, res as any)).toThrow(BadRequestError);
    expect(forestService.delete).not.toHaveBeenCalled();
  });

  it('should reject species when uuid is invalid', () => {
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' } };

    expect(() => controller.listForestSpecies(req as any, res as any)).toThrow(BadRequestError);
    expect(forestService.listSpecies).not.toHaveBeenCalled();
  });

  it('should reject absorption when uuid is invalid', () => {
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' } };

    expect(() => controller.getForestAbsorption(req as any, res as any)).toThrow(BadRequestError);
    expect(forestService.get).not.toHaveBeenCalled();
  });

  it('should reject required surface when uuid is invalid', () => {
    const forestService: ForestServicePort = {
      get: jest.fn(),
      list: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      listSpecies: jest.fn()
    };
    const co2Service: CO2AbsorptionServicePort = {
      getAbsorption: jest.fn(),
      getRequiredSurfaceForCO2: jest.fn()
    };
    const controller = new ForestController(forestService, co2Service);
    const res = createResponse();
    const req = { params: { uuid: 'invalid-uuid' }, query: { co2Tonnes: '2' } };

    expect(() => controller.getRequiredSurface(req as any, res as any)).toThrow(BadRequestError);
    expect(co2Service.getRequiredSurfaceForCO2).not.toHaveBeenCalled();
  });
});
