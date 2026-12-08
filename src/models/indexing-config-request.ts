import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingGroupIndexingConfigurationIndexingConfigRequestSchema,
  type ThingGroupIndexingConfigurationIndexingConfigRequest,
} from "./thing-group-indexing-configuration-indexing-config-request.js";
import {
  thingIndexingConfigurationIndexingConfigRequestInternalSchema,
  thingIndexingConfigurationIndexingConfigRequestSchema,
  type ThingIndexingConfigurationIndexingConfigRequest,
} from "./thing-indexing-configuration-indexing-config-request.js";

export type IndexingConfigRequest = {
  /**
   * The thing indexing configuration. For more information, see <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing
   * Indexing</a>.
   */
  thingIndexingConfiguration?: ThingIndexingConfigurationIndexingConfigRequest;
  /** Thing group indexing configuration. */
  thingGroupIndexingConfiguration?: ThingGroupIndexingConfigurationIndexingConfigRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const indexingConfigRequestProperties: s.Shape<IndexingConfigRequest> = {
  thingIndexingConfiguration: s.optional(
    s.lazy(() => thingIndexingConfigurationIndexingConfigRequestInternalSchema),
  ),
  thingGroupIndexingConfiguration: s.optional(
    s.lazy(() => thingGroupIndexingConfigurationIndexingConfigRequestSchema),
  ),
};

export const indexingConfigRequestInternalSchema: Schema<IndexingConfigRequest> =
  s.object<IndexingConfigRequest>(indexingConfigRequestProperties, { additionalProperties: s.json() });

export const indexingConfigRequestSchema: Schema<IndexingConfigRequest> = s.lazySchema(() =>
  s.object<IndexingConfigRequest>(
    {
      ...indexingConfigRequestProperties,
      thingIndexingConfiguration: s.optional(
        s.lazy(() => thingIndexingConfigurationIndexingConfigRequestSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
