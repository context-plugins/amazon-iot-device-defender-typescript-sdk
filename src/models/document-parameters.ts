import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type DocumentParameters = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

const documentParametersProperties: s.Shape<DocumentParameters> = {};

export const documentParametersInternalSchema: Schema<DocumentParameters> = s.object<DocumentParameters>(
  documentParametersProperties,
  { additionalProperties: s.string() },
);

export const documentParametersSchema: Schema<DocumentParameters> = s.lazySchema(() =>
  s.object<DocumentParameters>(documentParametersProperties, {
    additionalProperties: s.string().check(s.minLength(1), s.maxLength(512), s.pattern("[^\\p{C}]+")),
  }),
);
