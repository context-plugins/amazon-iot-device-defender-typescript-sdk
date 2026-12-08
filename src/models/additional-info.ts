import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AdditionalInfo = {
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, string>;
};

export const additionalInfoSchema: Schema<AdditionalInfo> = s.object<AdditionalInfo>(
  {},
  { additionalProperties: s.string() },
);
