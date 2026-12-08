import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDimensionResponse = {
  name?: string;
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createDimensionResponseProperties: s.Shape<CreateDimensionResponse> = {
  name: s.optional(s.string()),
  arn: s.optional(s.string()),
};

export const createDimensionResponseInternalSchema: Schema<CreateDimensionResponse> =
  s.object<CreateDimensionResponse>(createDimensionResponseProperties, { additionalProperties: s.json() });

export const createDimensionResponseSchema: Schema<CreateDimensionResponse> = s.lazySchema(() =>
  s.object<CreateDimensionResponse>(
    {
      ...createDimensionResponseProperties,
      name: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
