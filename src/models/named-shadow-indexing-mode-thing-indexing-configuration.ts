import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains
 * named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be
 * set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For
 * more information about Shadows, see <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device
 * Shadow service.</a> </p>
 */
export const NamedShadowIndexingModeThingIndexingConfiguration = {
  Off: "OFF",
  On: "ON",
} as const;
export type NamedShadowIndexingModeThingIndexingConfiguration =
  | (typeof NamedShadowIndexingModeThingIndexingConfiguration)[keyof typeof NamedShadowIndexingModeThingIndexingConfiguration]
  | (string & {});

export const namedShadowIndexingModeThingIndexingConfigurationSchema: EnumSchema<NamedShadowIndexingModeThingIndexingConfiguration> =
  s.enumOf<NamedShadowIndexingModeThingIndexingConfiguration>(
    NamedShadowIndexingModeThingIndexingConfiguration,
  );
