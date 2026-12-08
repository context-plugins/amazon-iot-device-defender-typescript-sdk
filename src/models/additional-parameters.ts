import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AdditionalParameters = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

const additionalParametersProperties: s.Shape<AdditionalParameters> = {};

export const additionalParametersInternalSchema: Schema<AdditionalParameters> =
  s.object<AdditionalParameters>(additionalParametersProperties, { additionalProperties: s.string() });

export const additionalParametersSchema: Schema<AdditionalParameters> = s.lazySchema(() =>
  s.object<AdditionalParameters>(additionalParametersProperties, {
    additionalProperties: s.string().check(s.minLength(0), s.maxLength(4096), s.pattern("[\\s\\S]*")),
  }),
);
