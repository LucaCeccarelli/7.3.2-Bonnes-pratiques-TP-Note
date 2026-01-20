import Forest from "../../../domain/models/Forest";
import { Species } from "../../../domain/models/Species";

export interface ForestServicePort {
  get(uuid: string): Forest;

  list(): Forest[];

  save(forest: Forest): Forest;

  update(uuid: string, forest: Forest): Forest;

  delete(uuid: string): void;

  listSpecies(uuid: string): Species[];
}
