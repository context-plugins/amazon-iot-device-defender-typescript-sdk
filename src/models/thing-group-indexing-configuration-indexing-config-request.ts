import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";
import {
  thingGroupIndexingModeThingGroupIndexingConfigurationSchema,
  type ThingGroupIndexingModeThingGroupIndexingConfiguration,
} from "./thing-group-indexing-mode-thing-group-indexing-configuration.js";

/** Thing group indexing configuration. */
export type ThingGroupIndexingConfigurationIndexingConfigRequest = {
  thingGroupIndexingMode?: ThingGroupIndexingModeThingGroupIndexingConfiguration;
  managedFields?: Field[];
  customFields?: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingGroupIndexingConfigurationIndexingConfigRequestSchema: Schema<ThingGroupIndexingConfigurationIndexingConfigRequest> =
  s.object<ThingGroupIndexingConfigurationIndexingConfigRequest>(
    {
      thingGroupIndexingMode: s.optional(
        s.lazy(() => thingGroupIndexingModeThingGroupIndexingConfigurationSchema),
      ),
      managedFields: s.optional(s.array(s.lazy(() => fieldSchema))),
      customFields: s.optional(s.array(s.lazy(() => fieldSchema))),
    },
    { additionalProperties: s.json() },
  );
