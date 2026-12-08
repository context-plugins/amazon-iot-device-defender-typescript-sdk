import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingTypeMetadataVariantTdvgneSchema,
  type ThingTypeMetadataVariantTdvgne,
} from "./thing-type-metadata-variant-tdvgne.js";
import {
  thingTypePropertiesVariantOenqfnInternalSchema,
  thingTypePropertiesVariantOenqfnSchema,
  type ThingTypePropertiesVariantOenqfn,
} from "./thing-type-properties-variant-oenqfn.js";

/** The definition of the thing type, including thing type name and description. */
export type ThingTypeDefinition = {
  thingTypeName?: string;
  thingTypeArn?: string;
  thingTypeProperties?: ThingTypePropertiesVariantOenqfn;
  thingTypeMetadata?: ThingTypeMetadataVariantTdvgne;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingTypeDefinitionProperties: s.Shape<ThingTypeDefinition> = {
  thingTypeName: s.optional(s.string()),
  thingTypeArn: s.optional(s.string()),
  thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesVariantOenqfnInternalSchema)),
  thingTypeMetadata: s.optional(s.lazy(() => thingTypeMetadataVariantTdvgneSchema)),
};

export const thingTypeDefinitionInternalSchema: Schema<ThingTypeDefinition> = s.object<ThingTypeDefinition>(
  thingTypeDefinitionProperties,
  { additionalProperties: s.json() },
);

export const thingTypeDefinitionSchema: Schema<ThingTypeDefinition> = s.lazySchema(() =>
  s.object<ThingTypeDefinition>(
    {
      ...thingTypeDefinitionProperties,
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesVariantOenqfnSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
