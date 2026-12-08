import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import {
  thingTypePropertiesInternalSchema,
  thingTypePropertiesSchema,
  type ThingTypeProperties,
} from "./thing-type-properties.js";

export type ThingTypesRequest = {
  /**
   * The ThingTypeProperties contains information about the thing type including: a thing type
   * description, and a list of searchable thing attribute names.
   */
  thingTypeProperties?: ThingTypeProperties;
  /** Metadata which can be used to manage the thing type. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingTypesRequestProperties: s.Shape<ThingTypesRequest> = {
  thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesInternalSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const thingTypesRequestInternalSchema: Schema<ThingTypesRequest> = s.object<ThingTypesRequest>(
  thingTypesRequestProperties,
  { additionalProperties: s.json() },
);

export const thingTypesRequestSchema: Schema<ThingTypesRequest> = s.lazySchema(() =>
  s.object<ThingTypesRequest>(
    {
      ...thingTypesRequestProperties,
      thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
