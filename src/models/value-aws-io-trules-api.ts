import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValueAwsIoTRulesApi = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: string;
  booleanValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const valueAwsIoTRulesApiProperties: s.Shape<ValueAwsIoTRulesApi> = {
  stringValue: s.optional(s.string()),
  integerValue: s.optional(s.string()),
  doubleValue: s.optional(s.string()),
  booleanValue: s.optional(s.string()),
};

export const valueAwsIoTRulesApiInternalSchema: Schema<ValueAwsIoTRulesApi> = s.object<ValueAwsIoTRulesApi>(
  valueAwsIoTRulesApiProperties,
  { additionalProperties: s.json() },
);

export const valueAwsIoTRulesApiSchema: Schema<ValueAwsIoTRulesApi> = s.lazySchema(() =>
  s.object<ValueAwsIoTRulesApi>(
    {
      ...valueAwsIoTRulesApiProperties,
      stringValue: s.optional(s.string().check(s.minLength(1), s.maxLength(1024))),
    },
    { additionalProperties: s.json() },
  ),
);
