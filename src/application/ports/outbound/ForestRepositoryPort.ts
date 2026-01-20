import Forest from "../../../domain/models/Forest";

export interface ForestRepositoryPort {
  findAll(): Forest[];

  findById(uuid: string): Forest | undefined;

  insert(forest: Forest): Forest;

  update(uuid: string, forest: Forest): Forest;

  delete(uuid: string): void;
}
