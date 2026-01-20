import { CO2AbsorptionServicePort } from "../../application/ports/inbound/CO2AbsorptionServicePort";
import Forest from "../models/Forest";

export const DEFAULT_TREE_ABSORPTION_KG_PER_YEAR = 25;
export const MIN_TREE_ABSORPTION_KG_PER_YEAR = 10;
export const MAX_TREE_ABSORPTION_KG_PER_YEAR = 40;
export const MAX_DIVERSITY_BONUS = 0.3;
export const DIVERSITY_STEP = 0.05;

export class CO2AbsorptionService implements CO2AbsorptionServicePort {
  getAbsorption(forest: Forest): number {
    const uniqueSpecies = new Set(forest.trees.map((tree) => tree.species));
    const diversityBonus = Math.min(uniqueSpecies.size * DIVERSITY_STEP, MAX_DIVERSITY_BONUS);
    const baseAbsorption = forest.trees.reduce((sum, tree) => {
      const estimatedAbsorption = tree.carbonStorageCapacity ?? DEFAULT_TREE_ABSORPTION_KG_PER_YEAR;
      const clampedAbsorption = Math.min(
        Math.max(estimatedAbsorption, MIN_TREE_ABSORPTION_KG_PER_YEAR),
        MAX_TREE_ABSORPTION_KG_PER_YEAR
      );
      return sum + clampedAbsorption;
    }, 0);
    return baseAbsorption * (1 + diversityBonus);
  }

  getRequiredSurfaceForCO2(forest: Forest, co2KgPerYear: number): number {
    if (co2KgPerYear <= 0) {
      throw new Error("CO2 amount must be greater than zero");
    }
    if (forest.surface <= 0) {
      throw new Error("Forest surface must be greater than zero");
    }
    const absorptionPerHectare = this.getAbsorption(forest) / forest.surface;
    return co2KgPerYear / absorptionPerHectare;
  }
}
