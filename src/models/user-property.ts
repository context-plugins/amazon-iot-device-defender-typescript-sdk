import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A key-value pair that you define in the header. Both the key and the value are either literal
 * strings or valid <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-substitution-templates.html">substitution
 * templates</a>.
 */
export type UserProperty = {
  key: string;
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const userPropertyProperties: s.Shape<UserProperty> = {
  key: s.string(),
  value: s.string(),
};

export const userPropertyInternalSchema: Schema<UserProperty> = s.object<UserProperty>(
  userPropertyProperties,
  { additionalProperties: s.json() },
);

export const userPropertySchema: Schema<UserProperty> = s.lazySchema(() =>
  s.object<UserProperty>(
    {
      ...userPropertyProperties,
      key: s.string().check(s.minLength(0), s.maxLength(1024)),
      value: s.string().check(s.minLength(0), s.maxLength(1024)),
    },
    { additionalProperties: s.json() },
  ),
);
