import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetPropertyValueInternalSchema,
  assetPropertyValueSchema,
  type AssetPropertyValue,
} from "./asset-property-value.js";

/** An asset property value entry containing the following information. */
export type PutAssetPropertyValueEntry = {
  entryId?: string;
  assetId?: string;
  propertyId?: string;
  propertyAlias?: string;
  propertyValues: AssetPropertyValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const putAssetPropertyValueEntryProperties: s.Shape<PutAssetPropertyValueEntry> = {
  entryId: s.optional(s.string()),
  assetId: s.optional(s.string()),
  propertyId: s.optional(s.string()),
  propertyAlias: s.optional(s.string()),
  propertyValues: s.array(s.lazy(() => assetPropertyValueInternalSchema)),
};

export const putAssetPropertyValueEntryInternalSchema: Schema<PutAssetPropertyValueEntry> =
  s.object<PutAssetPropertyValueEntry>(putAssetPropertyValueEntryProperties, {
    additionalProperties: s.json(),
  });

export const putAssetPropertyValueEntrySchema: Schema<PutAssetPropertyValueEntry> = s.lazySchema(() =>
  s.object<PutAssetPropertyValueEntry>(
    {
      ...putAssetPropertyValueEntryProperties,
      propertyAlias: s.optional(s.string().check(s.minLength(1))),
      propertyValues: s.array(s.lazy(() => assetPropertyValueSchema)).check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
