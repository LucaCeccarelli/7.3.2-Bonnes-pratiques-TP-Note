"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const ForestType_1 = require("../domain/models/ForestType");
const Exposure_1 = require("../domain/models/Exposure");
const Species_1 = require("../domain/models/Species");
const ForestService_1 = require("../domain/services/ForestService");
const forestRepositoryAdapter_1 = require("../infrastructure/adapters/forestRepositoryAdapter");
const buildForest = () => ({
    type: ForestType_1.ForestType.TEMPERATE,
    surface: 12,
    trees: [
        {
            birth: new Date('2020-01-01'),
            species: Species_1.Species.OAK,
            exposure: Exposure_1.Exposure.SUNNY,
            carbonStorageCapacity: 25
        },
        {
            birth: new Date('2019-05-05'),
            species: Species_1.Species.ASH,
            exposure: Exposure_1.Exposure.MID_SHADOW,
            carbonStorageCapacity: 30
        }
    ]
});
const setup = () => {
    const repo = new forestRepositoryAdapter_1.ForestRepositoryAdapter();
    const service = new ForestService_1.ForestService(repo);
    return { service };
};
describe('ForestService integration', () => {
    let context;
    beforeEach(() => {
        context = setup();
    });
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        if (context.cleanup) {
            yield context.cleanup();
        }
    }));
    it('save and list forests', () => {
        const forest = buildForest();
        context.service.save(forest);
        const result = context.service.list();
        expect(result).toHaveLength(1);
        expect(result[0].type).toBe(ForestType_1.ForestType.TEMPERATE);
    });
    it('save and get forest by id', () => {
        const forest = buildForest();
        const created = context.service.save(forest);
        const found = context.service.get(created.id);
        expect(found).toEqual(created);
    });
    it('update forest and verify with get', () => {
        const forest = buildForest();
        const created = context.service.save(forest);
        const updates = {
            type: ForestType_1.ForestType.TROPICAL,
            surface: 18,
            trees: forest.trees
        };
        const updated = context.service.update(created.id, updates);
        expect(updated.id).toBe(created.id);
        expect(updated.type).toBe(ForestType_1.ForestType.TROPICAL);
        expect(updated.surface).toBe(18);
        const found = context.service.get(created.id);
        expect(found.type).toBe(ForestType_1.ForestType.TROPICAL);
    });
    it('delete forest and verify missing', () => {
        const forest = buildForest();
        const created = context.service.save(forest);
        context.service.delete(created.id);
        const getForest = () => context.service.get(created.id);
        expect(getForest).toThrow('Forest not found');
    });
    it('list species for a forest', () => {
        const forest = buildForest();
        const created = context.service.save(forest);
        const result = context.service.listSpecies(created.id);
        expect(result).toEqual([Species_1.Species.OAK, Species_1.Species.ASH]);
    });
});
