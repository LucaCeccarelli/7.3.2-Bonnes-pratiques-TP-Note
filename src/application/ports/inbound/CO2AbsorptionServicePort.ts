import Forest from "../../../domain/models/Forest";

export interface CO2AbsorptionServicePort {
  getAbsorption(forest: Forest): number;
  getRequiredSurfaceForCO2(forest: Forest, co2KgPerYear: number): number;
}

