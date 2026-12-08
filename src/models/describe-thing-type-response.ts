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

/** The output for the DescribeThingType operation. */
export type DescribeThingTypeResponse = {
  thingTypeName?: string;
  thingTypeId?: string;
  thingTypeArn?: string;
  thingTypeProperties?: ThingTypePropertiesVariantOenqfn;
  thingTypeMetadata?: ThingTypeMetadataVariantTdvgne;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeThingTypeResponseProperties: s.Shape<DescribeThingTypeResponse> = {
  thingTypeName: s.optional(s.string()),
  thingTypeId: s.optional(s.string()),
  thingTypeArn: s.optional(s.string()),
  thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesVariantOenqfnInternalSchema)),
  thingTypeMetadata: s.optional(s.lazy(() => thingTypeMetadataVariantTdvgneSchema)),
};

export const describeThingTypeResponseInternalSchema: Schema<DescribeThingTypeResponse> =
  s.object<DescribeThingTypeResponse>(describeThingTypeResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeThingTypeResponseSchema: Schema<DescribeThingTypeResponse> = s.lazySchema(() =>
  s.object<DescribeThingTypeResponse>(
    {
      ...describeThingTypeResponseProperties,
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingTypeProperties: s.optional(s.lazy(() => thingTypePropertiesVariantOenqfnSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
