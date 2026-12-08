import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * <p>A map of key-value pairs containing the patterns that need to be replaced in a managed
 * template job document schema. You can use the description of each key as a guidance to specify
 * the inputs during runtime when creating a job.</p> <note> <p> <code>documentParameters</code> can
 * only be used when creating jobs from Amazon Web Services managed templates. This parameter can't
 * be used with custom job templates or to create jobs from them.</p> </note>
 */
export type DocumentParameter = {
  key?: string;
  description?: string;
  regex?: string;
  example?: string;
  optional?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const documentParameterProperties: s.Shape<DocumentParameter> = {
  key: s.optional(s.string()),
  description: s.optional(s.string()),
  regex: s.optional(s.string()),
  example: s.optional(s.string()),
  optional: s.optional(s.boolean()),
};

export const documentParameterInternalSchema: Schema<DocumentParameter> = s.object<DocumentParameter>(
  documentParameterProperties,
  { additionalProperties: s.json() },
);

export const documentParameterSchema: Schema<DocumentParameter> = s.lazySchema(() =>
  s.object<DocumentParameter>(
    {
      ...documentParameterProperties,
      key: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      example: s.optional(s.string().check(s.pattern("[^\\p{C}]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
