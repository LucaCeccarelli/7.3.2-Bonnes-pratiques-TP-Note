"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CO2AbsorptionService = exports.DIVERSITY_STEP = exports.MAX_DIVERSITY_BONUS = exports.MAX_TREE_ABSORPTION_KG_PER_YEAR = exports.MIN_TREE_ABSORPTION_KG_PER_YEAR = exports.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR = void 0;
exports.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR = 25;
exports.MIN_TREE_ABSORPTION_KG_PER_YEAR = 10;
exports.MAX_TREE_ABSORPTION_KG_PER_YEAR = 40;
exports.MAX_DIVERSITY_BONUS = 0.3;
exports.DIVERSITY_STEP = 0.05;
class CO2AbsorptionService {
    getAbsorption(forest) {
        const uniqueSpecies = new Set(forest.trees.map((tree) => tree.species));
        const diversityBonus = Math.min(uniqueSpecies.size * exports.DIVERSITY_STEP, exports.MAX_DIVERSITY_BONUS);
        const baseAbsorption = forest.trees.reduce((sum, tree) => {
            var _a;
            const estimatedAbsorption = (_a = tree.carbonStorageCapacity) !== null && _a !== void 0 ? _a : exports.DEFAULT_TREE_ABSORPTION_KG_PER_YEAR;
            const clampedAbsorption = Math.min(Math.max(estimatedAbsorption, exports.MIN_TREE_ABSORPTION_KG_PER_YEAR), exports.MAX_TREE_ABSORPTION_KG_PER_YEAR);
            return sum + clampedAbsorption;
        }, 0);
        return baseAbsorption * (1 + diversityBonus);
    }
    getRequiredSurfaceForCO2(forest, co2KgPerYear) {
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
exports.CO2AbsorptionService = CO2AbsorptionService;
