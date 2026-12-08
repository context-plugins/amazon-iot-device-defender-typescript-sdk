import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceArnsSchema, type ResourceArns } from "./resource-arns.js";

export type RegisterThingResponse = {
  certificatePem?: string;
  resourceArns?: ResourceArns;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const registerThingResponseProperties: s.Shape<RegisterThingResponse> = {
  certificatePem: s.optional(s.string()),
  resourceArns: s.optional(s.lazy(() => resourceArnsSchema)),
};

export const registerThingResponseInternalSchema: Schema<RegisterThingResponse> =
  s.object<RegisterThingResponse>(registerThingResponseProperties, { additionalProperties: s.json() });

export const registerThingResponseSchema: Schema<RegisterThingResponse> = s.lazySchema(() =>
  s.object<RegisterThingResponse>(
    {
      ...registerThingResponseProperties,
      certificatePem: s.optional(
        s.string().check(s.minLength(1), s.maxLength(65536), s.pattern("[\\s\\S]*")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
