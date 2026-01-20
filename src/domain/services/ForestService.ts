import Forest from "../models/Forest";
import { ForestServicePort } from "../../application/ports/inbound/ForestServicePort";
import { ForestRepositoryPort } from "../../application/ports/outbound/ForestRepositoryPort";
import { NotFoundError } from "../errors/NotFoundError";
import { Species } from "../models/Species";

export class ForestService implements ForestServicePort {
  constructor(private readonly repo: ForestRepositoryPort) {}

  get(uuid: string): Forest {
    const forest = this.repo.findById(uuid);
    if (!forest) {
      throw new NotFoundError('Forest not found');
    }
    return forest;
  }

  list(): Forest[] {
    return this.repo.findAll();
  }

  save(forest: Forest): Forest {
    if (forest.surface <= 0) {
      throw new Error("Forest surface must be greater than zero");
    }
    return this.repo.insert(forest);
  }

  update(uuid: string, forest: Forest): Forest {
    if (forest.surface <= 0) {
      throw new Error("Forest surface must be greater than zero");
    }
    const existingForest = this.repo.findById(uuid);
    if (!existingForest) {
      throw new NotFoundError('Forest not found');
    }
    return this.repo.update(uuid, forest);
  }

  delete(uuid: string): void {
    const existingForest = this.repo.findById(uuid);
    if (!existingForest) {
      throw new NotFoundError('Forest not found');
    }
    this.repo.delete(uuid);
  }

  listSpecies(uuid: string): Species[] {
    const forest = this.get(uuid);
    const speciesSet = new Set<Species>();
    forest.trees.forEach((tree) => speciesSet.add(tree.species));
    return Array.from(speciesSet.values());
  }
}
