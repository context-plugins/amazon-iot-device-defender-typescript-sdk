import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Thing group indexing mode. */
export const ThingGroupIndexingModeThingGroupIndexingConfiguration = {
  Off: "OFF",
  On: "ON",
} as const;
export type ThingGroupIndexingModeThingGroupIndexingConfiguration =
  | (typeof ThingGroupIndexingModeThingGroupIndexingConfiguration)[keyof typeof ThingGroupIndexingModeThingGroupIndexingConfiguration]
  | (string & {});

export const thingGroupIndexingModeThingGroupIndexingConfigurationSchema: EnumSchema<ThingGroupIndexingModeThingGroupIndexingConfiguration> =
  s.enumOf<ThingGroupIndexingModeThingGroupIndexingConfiguration>(
    ThingGroupIndexingModeThingGroupIndexingConfiguration,
  );
