import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing
 * index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i>
 * must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is
 * disabled.</p> </li> </ul>
 */
export const ThingConnectivityIndexingModeThingIndexingConfiguration = {
  Off: "OFF",
  Status: "STATUS",
} as const;
export type ThingConnectivityIndexingModeThingIndexingConfiguration =
  | (typeof ThingConnectivityIndexingModeThingIndexingConfiguration)[keyof typeof ThingConnectivityIndexingModeThingIndexingConfiguration]
  | (string & {});

export const thingConnectivityIndexingModeThingIndexingConfigurationSchema: EnumSchema<ThingConnectivityIndexingModeThingIndexingConfiguration> =
  s.enumOf<ThingConnectivityIndexingModeThingIndexingConfiguration>(
    ThingConnectivityIndexingModeThingIndexingConfiguration,
  );
