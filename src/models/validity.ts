import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Validity = {
  notBefore?: Date;
  notAfter?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validitySchema: Schema<Validity> = s.object<Validity>(
  {
    notBefore: s.optional(s.dateTime()),
    notAfter: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
