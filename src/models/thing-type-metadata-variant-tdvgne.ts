import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingTypeMetadataVariantTdvgne = {
  deprecated?: boolean;
  deprecationDate?: Date;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const thingTypeMetadataVariantTdvgneSchema: Schema<ThingTypeMetadataVariantTdvgne> =
  s.object<ThingTypeMetadataVariantTdvgne>(
    {
      deprecated: s.optional(s.boolean()),
      deprecationDate: s.optional(s.dateTime()),
      creationDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
