import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dimensionTypeVariantEljifmSchema,
  type DimensionTypeVariantEljifm,
} from "./dimension-type-variant-eljifm.js";

export type DescribeDimensionResponse = {
  name?: string;
  arn?: string;
  type?: DimensionTypeVariantEljifm;
  stringValues?: string[];
  creationDate?: Date;
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeDimensionResponseProperties: s.Shape<DescribeDimensionResponse> = {
  name: s.optional(s.string()),
  arn: s.optional(s.string()),
  type: s.optional(s.lazy(() => dimensionTypeVariantEljifmSchema)),
  stringValues: s.optional(s.array(s.string())),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
};

export const describeDimensionResponseInternalSchema: Schema<DescribeDimensionResponse> =
  s.object<DescribeDimensionResponse>(describeDimensionResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeDimensionResponseSchema: Schema<DescribeDimensionResponse> = s.lazySchema(() =>
  s.object<DescribeDimensionResponse>(
    {
      ...describeDimensionResponseProperties,
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      stringValues: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(256))).check(s.minLength(1), s.maxLength(100)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
