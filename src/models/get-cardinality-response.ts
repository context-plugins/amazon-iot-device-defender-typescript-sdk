import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCardinalityResponse = {
  cardinality?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCardinalityResponseSchema: Schema<GetCardinalityResponse> = s.object<GetCardinalityResponse>(
  {
    cardinality: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
