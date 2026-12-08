import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Contains an asset property value (of a single type). */
export type AssetPropertyVariant = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: string;
  booleanValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const assetPropertyVariantProperties: s.Shape<AssetPropertyVariant> = {
  stringValue: s.optional(s.string()),
  integerValue: s.optional(s.string()),
  doubleValue: s.optional(s.string()),
  booleanValue: s.optional(s.string()),
};

export const assetPropertyVariantInternalSchema: Schema<AssetPropertyVariant> =
  s.object<AssetPropertyVariant>(assetPropertyVariantProperties, { additionalProperties: s.json() });

export const assetPropertyVariantSchema: Schema<AssetPropertyVariant> = s.lazySchema(() =>
  s.object<AssetPropertyVariant>(
    {
      ...assetPropertyVariantProperties,
      stringValue: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
