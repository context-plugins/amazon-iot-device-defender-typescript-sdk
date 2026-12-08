import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagRequest = {
  /** The ARN of the resource. */
  resourceArn: string;
  /** A list of the keys of the tags to be removed from the resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const untagRequestProperties: s.Shape<UntagRequest> = {
  resourceArn: s.string(),
  tagKeys: s.array(s.string()),
};

export const untagRequestInternalSchema: Schema<UntagRequest> = s.object<UntagRequest>(
  untagRequestProperties,
  { additionalProperties: s.json() },
);

export const untagRequestSchema: Schema<UntagRequest> = s.lazySchema(() =>
  s.object<UntagRequest>(
    {
      ...untagRequestProperties,
      tagKeys: s.array(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
