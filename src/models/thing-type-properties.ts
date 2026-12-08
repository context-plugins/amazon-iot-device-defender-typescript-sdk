import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The ThingTypeProperties contains information about the thing type including: a thing type
 * description, and a list of searchable thing attribute names.
 */
export type ThingTypeProperties = {
  thingTypeDescription?: string;
  searchableAttributes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingTypePropertiesProperties: s.Shape<ThingTypeProperties> = {
  thingTypeDescription: s.optional(s.string()),
  searchableAttributes: s.optional(s.array(s.string())),
};

export const thingTypePropertiesInternalSchema: Schema<ThingTypeProperties> = s.object<ThingTypeProperties>(
  thingTypePropertiesProperties,
  { additionalProperties: s.json() },
);

export const thingTypePropertiesSchema: Schema<ThingTypeProperties> = s.lazySchema(() =>
  s.object<ThingTypeProperties>(
    {
      ...thingTypePropertiesProperties,
      thingTypeDescription: s.optional(s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*"))),
      searchableAttributes: s.optional(
        s.array(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_.,@/:#-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
