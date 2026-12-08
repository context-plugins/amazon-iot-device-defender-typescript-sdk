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

export type ThingIndexingConfigurationGetIndexingConfigurationResponse = {
  thingIndexingMode: ThingIndexingModeThingIndexingConfiguration;
  thingConnectivityIndexingMode?: ThingConnectivityIndexingModeThingIndexingConfiguration;
  deviceDefenderIndexingMode?: DeviceDefenderIndexingModeThingIndexingConfiguration;
  namedShadowIndexingMode?: NamedShadowIndexingModeThingIndexingConfiguration;
  managedFields?: Field[];
  customFields?: Field[];
  filter?: Filter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingIndexingConfigurationGetIndexingConfigurationResponseProperties: s.Shape<ThingIndexingConfigurationGetIndexingConfigurationResponse> =
  {
    thingIndexingMode: thingIndexingModeThingIndexingConfigurationSchema,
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

export const thingIndexingConfigurationGetIndexingConfigurationResponseInternalSchema: Schema<ThingIndexingConfigurationGetIndexingConfigurationResponse> =
  s.object<ThingIndexingConfigurationGetIndexingConfigurationResponse>(
    thingIndexingConfigurationGetIndexingConfigurationResponseProperties,
    { additionalProperties: s.json() },
  );

export const thingIndexingConfigurationGetIndexingConfigurationResponseSchema: Schema<ThingIndexingConfigurationGetIndexingConfigurationResponse> =
  s.lazySchema(() =>
    s.object<ThingIndexingConfigurationGetIndexingConfigurationResponse>(
      {
        ...thingIndexingConfigurationGetIndexingConfigurationResponseProperties,
        filter: s.optional(s.lazy(() => filterSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
