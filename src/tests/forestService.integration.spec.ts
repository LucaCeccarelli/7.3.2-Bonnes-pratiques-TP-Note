import Forest from "../domain/models/Forest";
import { ForestType } from "../domain/models/ForestType";
import { Exposure } from "../domain/models/Exposure";
import { Species } from "../domain/models/Species";
import { ForestService } from "../domain/services/ForestService";
import { ForestRepositoryAdapter } from "../infrastructure/adapters/forestRepositoryAdapter";

type ForestServiceTestContext = {
  service: ForestService;
  cleanup?: () => void | Promise<void>;
};

const buildForest = (): Forest => ({
  type: ForestType.TEMPERATE,
  surface: 12,
  trees: [
    {
      birth: new Date('2020-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    },
    {
      birth: new Date('2019-05-05'),
      species: Species.ASH,
      exposure: Exposure.MID_SHADOW,
      carbonStorageCapacity: 30
    }
  ]
});

const setup = (): ForestServiceTestContext => {
  const repo = new ForestRepositoryAdapter();
  const service = new ForestService(repo);
  return { service };
};

describe('ForestService integration', () => {
  let context: ForestServiceTestContext;

  beforeEach(() => {
    context = setup();
  });

  afterEach(async () => {
    if (context.cleanup) {
      await context.cleanup();
    }
  });

  it('save and list forests', () => {
    const forest = buildForest();

    context.service.save(forest);

    const result = context.service.list();

    expect(result).toHaveLength(1);
    expect(result[0].type).toBe(ForestType.TEMPERATE);
  });

  it('save and get forest by id', () => {
    const forest = buildForest();

    const created = context.service.save(forest);
    const found = context.service.get(created.id as string);

    expect(found).toEqual(created);
  });

  it('update forest and verify with get', () => {
    const forest = buildForest();

    const created = context.service.save(forest);
    const updates: Forest = {
      type: ForestType.TROPICAL,
      surface: 18,
      trees: forest.trees
    };

    const updated = context.service.update(created.id as string, updates);

    expect(updated.id).toBe(created.id);
    expect(updated.type).toBe(ForestType.TROPICAL);
    expect(updated.surface).toBe(18);

    const found = context.service.get(created.id as string);
    expect(found.type).toBe(ForestType.TROPICAL);
  });

  it('delete forest and verify missing', () => {
    const forest = buildForest();

    const created = context.service.save(forest);
    context.service.delete(created.id as string);

    const getForest = () => context.service.get(created.id as string);
    expect(getForest).toThrow('Forest not found');
  });

  it('list species for a forest', () => {
    const forest = buildForest();

    const created = context.service.save(forest);
    const result = context.service.listSpecies(created.id as string);

    expect(result).toEqual([Species.OAK, Species.ASH]);
  });
});
