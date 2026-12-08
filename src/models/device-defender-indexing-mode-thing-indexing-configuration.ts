import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * <p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing
 * index contains Device Defender violations. To enable Device Defender indexing,
 * <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender
 * indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations,
 * see <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device
 * Defender Detect.</a> </p>
 */
export const DeviceDefenderIndexingModeThingIndexingConfiguration = {
  Off: "OFF",
  Violations: "VIOLATIONS",
} as const;
export type DeviceDefenderIndexingModeThingIndexingConfiguration =
  | (typeof DeviceDefenderIndexingModeThingIndexingConfiguration)[keyof typeof DeviceDefenderIndexingModeThingIndexingConfiguration]
  | (string & {});

export const deviceDefenderIndexingModeThingIndexingConfigurationSchema: EnumSchema<DeviceDefenderIndexingModeThingIndexingConfiguration> =
  s.enumOf<DeviceDefenderIndexingModeThingIndexingConfiguration>(
    DeviceDefenderIndexingModeThingIndexingConfiguration,
  );
