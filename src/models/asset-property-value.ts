import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestampSchema, type Timestamp } from "./timestamp.js";
import {
  valueAwsIoTRulesApiInternalSchema,
  valueAwsIoTRulesApiSchema,
  type ValueAwsIoTRulesApi,
} from "./value-aws-io-trules-api.js";

/** An asset property value entry containing the following information. */
export type AssetPropertyValue = {
  value: ValueAwsIoTRulesApi;
  timestamp: Timestamp;
  quality?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const assetPropertyValueProperties: s.Shape<AssetPropertyValue> = {
  value: valueAwsIoTRulesApiInternalSchema,
  timestamp: timestampSchema,
  quality: s.optional(s.string()),
};

export const assetPropertyValueInternalSchema: Schema<AssetPropertyValue> = s.object<AssetPropertyValue>(
  assetPropertyValueProperties,
  { additionalProperties: s.json() },
);

export const assetPropertyValueSchema: Schema<AssetPropertyValue> = s.lazySchema(() =>
  s.object<AssetPropertyValue>(
    {
      ...assetPropertyValueProperties,
      value: valueAwsIoTRulesApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);
