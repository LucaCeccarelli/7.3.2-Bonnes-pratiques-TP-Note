import Forest from "../../domain/models/Forest";
import { v4 as uuidv4 } from "uuid";

export class ForestRepositoryAdapter {
  forests: Forest[] = [];

  findAll(): Forest[] {
    return this.forests;
  }

  findById(uuid: string): Forest | undefined {
    return this.forests.find((forest) => forest.id === uuid);
  }

  insert(forest: Forest): Forest {
    const persistedForest: Forest = {
      id: uuidv4(),
      type: forest.type,
      trees: forest.trees,
      surface: forest.surface
    };
    this.forests.push(persistedForest);
    return persistedForest;
  }

  update(uuid: string, forest: Forest): Forest {
    const index = this.forests.findIndex((currentForest) => currentForest.id === uuid);
    if (index === -1) {
      throw new Error("Forest not found");
    }
    const updatedForest: Forest = {
      id: uuid,
      type: forest.type,
      trees: forest.trees,
      surface: forest.surface
    };
    this.forests[index] = updatedForest;
    return updatedForest;
  }

  delete(uuid: string): void {
    const index = this.forests.findIndex((forest) => forest.id === uuid);
    if (index === -1) {
      throw new Error("Forest not found");
    }
    this.forests.splice(index, 1);
  }
}
