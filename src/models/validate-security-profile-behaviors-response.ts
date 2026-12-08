import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validationErrorInternalSchema,
  validationErrorSchema,
  type ValidationError,
} from "./validation-error.js";

export type ValidateSecurityProfileBehaviorsResponse = {
  valid?: boolean;
  validationErrors?: ValidationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const validateSecurityProfileBehaviorsResponseProperties: s.Shape<ValidateSecurityProfileBehaviorsResponse> =
  {
    valid: s.optional(s.boolean()),
    validationErrors: s.optional(s.array(s.lazy(() => validationErrorInternalSchema))),
  };

export const validateSecurityProfileBehaviorsResponseInternalSchema: Schema<ValidateSecurityProfileBehaviorsResponse> =
  s.object<ValidateSecurityProfileBehaviorsResponse>(validateSecurityProfileBehaviorsResponseProperties, {
    additionalProperties: s.json(),
  });

export const validateSecurityProfileBehaviorsResponseSchema: Schema<ValidateSecurityProfileBehaviorsResponse> =
  s.lazySchema(() =>
    s.object<ValidateSecurityProfileBehaviorsResponse>(
      {
        ...validateSecurityProfileBehaviorsResponseProperties,
        validationErrors: s.optional(s.array(s.lazy(() => validationErrorSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
