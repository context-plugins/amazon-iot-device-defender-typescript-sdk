import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingGroupIndexingConfigurationGetIndexingConfigurationResponseSchema,
  type ThingGroupIndexingConfigurationGetIndexingConfigurationResponse,
} from "./thing-group-indexing-configuration-get-indexing-configuration-response.js";
import {
  thingIndexingConfigurationGetIndexingConfigurationResponseInternalSchema,
  thingIndexingConfigurationGetIndexingConfigurationResponseSchema,
  type ThingIndexingConfigurationGetIndexingConfigurationResponse,
} from "./thing-indexing-configuration-get-indexing-configuration-response.js";

export type GetIndexingConfigurationResponse = {
  thingIndexingConfiguration?: ThingIndexingConfigurationGetIndexingConfigurationResponse;
  thingGroupIndexingConfiguration?: ThingGroupIndexingConfigurationGetIndexingConfigurationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getIndexingConfigurationResponseProperties: s.Shape<GetIndexingConfigurationResponse> = {
  thingIndexingConfiguration: s.optional(
    s.lazy(() => thingIndexingConfigurationGetIndexingConfigurationResponseInternalSchema),
  ),
  thingGroupIndexingConfiguration: s.optional(
    s.lazy(() => thingGroupIndexingConfigurationGetIndexingConfigurationResponseSchema),
  ),
};

export const getIndexingConfigurationResponseInternalSchema: Schema<GetIndexingConfigurationResponse> =
  s.object<GetIndexingConfigurationResponse>(getIndexingConfigurationResponseProperties, {
    additionalProperties: s.json(),
  });

export const getIndexingConfigurationResponseSchema: Schema<GetIndexingConfigurationResponse> = s.lazySchema(
  () =>
    s.object<GetIndexingConfigurationResponse>(
      {
        ...getIndexingConfigurationResponseProperties,
        thingIndexingConfiguration: s.optional(
          s.lazy(() => thingIndexingConfigurationGetIndexingConfigurationResponseSchema),
        ),
      },
      { additionalProperties: s.json() },
    ),
);
