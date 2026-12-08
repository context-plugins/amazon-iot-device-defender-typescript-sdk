import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about an error found in a behavior specification. */
export type ValidationError = {
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const validationErrorProperties: s.Shape<ValidationError> = {
  errorMessage: s.optional(s.string()),
};

export const validationErrorInternalSchema: Schema<ValidationError> = s.object<ValidationError>(
  validationErrorProperties,
  { additionalProperties: s.json() },
);

export const validationErrorSchema: Schema<ValidationError> = s.lazySchema(() =>
  s.object<ValidationError>(
    {
      ...validationErrorProperties,
      errorMessage: s.optional(s.string().check(s.maxLength(2048))),
    },
    { additionalProperties: s.json() },
  ),
);
