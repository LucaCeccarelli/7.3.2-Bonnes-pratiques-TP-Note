import { Tree } from "../../domain/models/Tree";
import { v4 as uuidv4 } from "uuid";

export class TreeRepositoryAdapter {
  trees: Tree[] = [];

  findAll(): Tree[] {
    return this.trees;
  }

  findById(uuid: string): Tree | undefined {
    return this.trees.find((tree) => tree.id === uuid);
  }

  insert(tree: Tree): Tree {
    const persistedTree: Tree = {
      id: uuidv4(),
      birth: tree.birth,
      species: tree.species,
      exposure: tree.exposure,
      carbonStorageCapacity: tree.carbonStorageCapacity
    };
    this.trees.push(persistedTree);
    return persistedTree;
  }

  update(uuid: string, tree: Tree): Tree {
    const index = this.trees.findIndex((currentTree) => currentTree.id === uuid);
    if (index === -1) {
      throw new Error("Tree not found");
    }
    const updatedTree: Tree = {
      id: uuid,
      birth: tree.birth,
      species: tree.species,
      exposure: tree.exposure,
      carbonStorageCapacity: tree.carbonStorageCapacity
    };
    this.trees[index] = updatedTree;
    return updatedTree;
  }

  delete(uuid: string): void {
    const index = this.trees.findIndex((tree) => tree.id === uuid);
    if (index === -1) {
      throw new Error("Tree not found");
    }
    this.trees.splice(index, 1);
  }
}
