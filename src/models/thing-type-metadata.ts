import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The ThingTypeMetadata contains additional information about the thing type including: creation
 * date and time, a value indicating whether the thing type is deprecated, and a date and time when
 * time was deprecated.
 */
export type ThingTypeMetadata = {
  deprecated?: boolean;
  deprecationDate?: Date;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypeMetadataSchema: Schema<ThingTypeMetadata> = s.object<ThingTypeMetadata>(
  {
    deprecated: s.optional(s.boolean()),
    deprecationDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
