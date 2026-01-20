import { Tree } from "../../../domain/models/Tree";

export interface TreeRepositoryPort {
  findAll(): Tree[];

  findById(uuid: string): Tree | undefined;

  insert(tree: Tree): Tree;

  update(uuid: string, tree: Tree): Tree;

  delete(uuid: string): void;
}
