import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deviceDefenderIndexingModeThingIndexingConfigurationSchema,
  type DeviceDefenderIndexingModeThingIndexingConfiguration,
} from "./device-defender-indexing-mode-thing-indexing-configuration.js";
import { fieldSchema, type Field } from "./field.js";
import { filterInternalSchema, filterSchema, type Filter } from "./filter.js";
import {
  namedShadowIndexingModeThingIndexingConfigurationSchema,
  type NamedShadowIndexingModeThingIndexingConfiguration,
} from "./named-shadow-indexing-mode-thing-indexing-configuration.js";
import {
  thingConnectivityIndexingModeThingIndexingConfigurationSchema,
  type ThingConnectivityIndexingModeThingIndexingConfiguration,
} from "./thing-connectivity-indexing-mode-thing-indexing-configuration.js";
import {
  thingIndexingModeThingIndexingConfigurationSchema,
  type ThingIndexingModeThingIndexingConfiguration,
} from "./thing-indexing-mode-thing-indexing-configuration.js";

/**
 * The thing indexing configuration. For more information, see <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing
 * Indexing</a>.
 */
export type ThingIndexingConfigurationIndexingConfigRequest = {
  thingIndexingMode?: ThingIndexingModeThingIndexingConfiguration;
  thingConnectivityIndexingMode?: ThingConnectivityIndexingModeThingIndexingConfiguration;
  deviceDefenderIndexingMode?: DeviceDefenderIndexingModeThingIndexingConfiguration;
  namedShadowIndexingMode?: NamedShadowIndexingModeThingIndexingConfiguration;
  managedFields?: Field[];
  customFields?: Field[];
  filter?: Filter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingIndexingConfigurationIndexingConfigRequestProperties: s.Shape<ThingIndexingConfigurationIndexingConfigRequest> =
  {
    thingIndexingMode: s.optional(s.lazy(() => thingIndexingModeThingIndexingConfigurationSchema)),
    thingConnectivityIndexingMode: s.optional(
      s.lazy(() => thingConnectivityIndexingModeThingIndexingConfigurationSchema),
    ),
    deviceDefenderIndexingMode: s.optional(
      s.lazy(() => deviceDefenderIndexingModeThingIndexingConfigurationSchema),
    ),
    namedShadowIndexingMode: s.optional(
      s.lazy(() => namedShadowIndexingModeThingIndexingConfigurationSchema),
    ),
    managedFields: s.optional(s.array(s.lazy(() => fieldSchema))),
    customFields: s.optional(s.array(s.lazy(() => fieldSchema))),
    filter: s.optional(s.lazy(() => filterInternalSchema)),
  };

export const thingIndexingConfigurationIndexingConfigRequestInternalSchema: Schema<ThingIndexingConfigurationIndexingConfigRequest> =
  s.object<ThingIndexingConfigurationIndexingConfigRequest>(
    thingIndexingConfigurationIndexingConfigRequestProperties,
    { additionalProperties: s.json() },
  );

export const thingIndexingConfigurationIndexingConfigRequestSchema: Schema<ThingIndexingConfigurationIndexingConfigRequest> =
  s.lazySchema(() =>
    s.object<ThingIndexingConfigurationIndexingConfigRequest>(
      {
        ...thingIndexingConfigurationIndexingConfigRequestProperties,
        filter: s.optional(s.lazy(() => filterSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
