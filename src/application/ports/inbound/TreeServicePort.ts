import { Tree } from "../../../domain/models/Tree";

export interface TreeServicePort {
  get(uuid: string): Tree;

  list(): Tree[];

  save(tree: Tree): Tree;

  update(uuid: string, tree: Tree): Tree;

  delete(uuid: string): void;
}

