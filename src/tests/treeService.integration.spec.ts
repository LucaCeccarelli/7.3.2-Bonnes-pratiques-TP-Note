import { TreeService } from "../domain/services/TreeService";
import { TreeRepositoryAdapter } from "../infrastructure/adapters/treeRepositoryAdapter";
import { Exposure } from "../domain/models/Exposure";
import { Species } from "../domain/models/Species";
import { Tree } from "../domain/models/Tree";

type TreeServiceTestContext = {
  service: TreeService;
  cleanup?: () => void | Promise<void>;
};

const setup = (): TreeServiceTestContext => {
  const repo = new TreeRepositoryAdapter();
  const service = new TreeService(repo);
  return { service };
};

describe('TreeService integration', () => {
  let context: TreeServiceTestContext;

  beforeEach(() => {
    context = setup();
  });

  afterEach(async () => {
    if (context.cleanup) {
      await context.cleanup();
    }
  });

  it('save and list trees', () => {
    const sample: Tree[] = [
      { birth: new Date('2020-01-01'), species: Species.OAK, exposure: Exposure.SUNNY, carbonStorageCapacity: 25 },
      { birth: new Date('2021-02-02'), species: Species.ASH, exposure: Exposure.MID_SHADOW, carbonStorageCapacity: 30 }
    ];

    for (const tree of sample) {
      context.service.save(tree);
    }

    const result = context.service.list();

    expect(result).toHaveLength(2);
    expect(result.map((tree) => tree.species)).toEqual([Species.OAK, Species.ASH]);
  });

  it('save and get tree by id', () => {
    const sample: Tree = {
      birth: new Date('2020-01-01'),
      species: Species.BEECH,
      exposure: Exposure.SHADOW,
      carbonStorageCapacity: 20
    };

    const created = context.service.save(sample);
    const found = context.service.get(created.id as string);

    expect(found).toEqual(created);
  });

  it('update tree and verify with get', () => {
    const sample: Tree = {
      birth: new Date('2020-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    };

    const created = context.service.save(sample);
    const updates: Tree = {
      birth: new Date('2020-01-01'),
      species: Species.FIR,
      exposure: Exposure.SHADOW,
      carbonStorageCapacity: 35
    };

    const updated = context.service.update(created.id as string, updates);

    expect(updated.id).toBe(created.id);
    expect(updated.species).toBe(Species.FIR);

    const found = context.service.get(created.id as string);
    expect(found.species).toBe(Species.FIR);
    expect(found.exposure).toBe(Exposure.SHADOW);
  });

  it('delete tree and verify missing', () => {
    const sample: Tree = {
      birth: new Date('2020-01-01'),
      species: Species.OAK,
      exposure: Exposure.SUNNY,
      carbonStorageCapacity: 25
    };

    const created = context.service.save(sample);
    context.service.delete(created.id as string);

    const getTree = () => context.service.get(created.id as string);
    expect(getTree).toThrow('Tree not found');
  });
});
