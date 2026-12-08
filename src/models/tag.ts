import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A set of key/value pairs that are used to manage the resource. */
export type Tag = {
  key: string;
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tagProperties: s.Shape<Tag> = {
  key: s.string(),
  value: s.optional(s.string()),
  _keysMap: {
    key: "Key",
    value: "Value",
  },
};

export const tagInternalSchema: Schema<Tag> = s.object<Tag>(tagProperties, {
  additionalProperties: s.json(),
});

export const tagSchema: Schema<Tag> = s.lazySchema(() =>
  s.object<Tag>(
    {
      ...tagProperties,
      key: s
        .string()
        .check(s.minLength(1), s.maxLength(128), s.pattern("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$")),
      value: s.optional(s.string().check(s.minLength(0), s.maxLength(256))),
    },
    { additionalProperties: s.json() },
  ),
);
