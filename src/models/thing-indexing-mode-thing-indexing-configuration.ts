import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains
 * registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry
 * and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>
 */
export const ThingIndexingModeThingIndexingConfiguration = {
  Off: "OFF",
  Registry: "REGISTRY",
  RegistryAndShadow: "REGISTRY_AND_SHADOW",
} as const;
export type ThingIndexingModeThingIndexingConfiguration =
  | (typeof ThingIndexingModeThingIndexingConfiguration)[keyof typeof ThingIndexingModeThingIndexingConfiguration]
  | (string & {});

export const thingIndexingModeThingIndexingConfigurationSchema: EnumSchema<ThingIndexingModeThingIndexingConfiguration> =
  s.enumOf<ThingIndexingModeThingIndexingConfiguration>(ThingIndexingModeThingIndexingConfiguration);
