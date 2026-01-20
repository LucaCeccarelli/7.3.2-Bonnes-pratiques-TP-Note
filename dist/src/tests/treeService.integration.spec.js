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
const TreeService_1 = require("../domain/services/TreeService");
const treeRepositoryAdapter_1 = require("../infrastructure/adapters/treeRepositoryAdapter");
const Exposure_1 = require("../domain/models/Exposure");
const Species_1 = require("../domain/models/Species");
const setup = () => {
    const repo = new treeRepositoryAdapter_1.TreeRepositoryAdapter();
    const service = new TreeService_1.TreeService(repo);
    return { service };
};
describe('TreeService integration', () => {
    let context;
    beforeEach(() => {
        context = setup();
    });
    afterEach(() => __awaiter(void 0, void 0, void 0, function* () {
        if (context.cleanup) {
            yield context.cleanup();
        }
    }));
    it('save and list trees', () => {
        const sample = [
            { birth: new Date('2020-01-01'), species: Species_1.Species.OAK, exposure: Exposure_1.Exposure.SUNNY, carbonStorageCapacity: 25 },
            { birth: new Date('2021-02-02'), species: Species_1.Species.ASH, exposure: Exposure_1.Exposure.MID_SHADOW, carbonStorageCapacity: 30 }
        ];
        for (const tree of sample) {
            context.service.save(tree);
        }
        const result = context.service.list();
        expect(result).toHaveLength(2);
        expect(result.map((tree) => tree.species)).toEqual([Species_1.Species.OAK, Species_1.Species.ASH]);
    });
    it('save and get tree by id', () => {
        const sample = {
            birth: new Date('2020-01-01'),
            species: Species_1.Species.BEECH,
            exposure: Exposure_1.Exposure.SHADOW,
            carbonStorageCapacity: 20
        };
        const created = context.service.save(sample);
        const found = context.service.get(created.id);
        expect(found).toEqual(created);
    });
    it('update tree and verify with get', () => {
        const sample = {
            birth: new Date('2020-01-01'),
            species: Species_1.Species.OAK,
            exposure: Exposure_1.Exposure.SUNNY,
            carbonStorageCapacity: 25
        };
        const created = context.service.save(sample);
        const updates = {
            birth: new Date('2020-01-01'),
            species: Species_1.Species.FIR,
            exposure: Exposure_1.Exposure.SHADOW,
            carbonStorageCapacity: 35
        };
        const updated = context.service.update(created.id, updates);
        expect(updated.id).toBe(created.id);
        expect(updated.species).toBe(Species_1.Species.FIR);
        const found = context.service.get(created.id);
        expect(found.species).toBe(Species_1.Species.FIR);
        expect(found.exposure).toBe(Exposure_1.Exposure.SHADOW);
    });
    it('delete tree and verify missing', () => {
        const sample = {
            birth: new Date('2020-01-01'),
            species: Species_1.Species.OAK,
            exposure: Exposure_1.Exposure.SUNNY,
            carbonStorageCapacity: 25
        };
        const created = context.service.save(sample);
        context.service.delete(created.id);
        const getTree = () => context.service.get(created.id);
        expect(getTree).toThrow('Tree not found');
    });
});
