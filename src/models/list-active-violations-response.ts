import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  activeViolationInternalSchema,
  activeViolationSchema,
  type ActiveViolation,
} from "./active-violation.js";

export type ListActiveViolationsResponse = {
  activeViolations?: ActiveViolation[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listActiveViolationsResponseProperties: s.Shape<ListActiveViolationsResponse> = {
  activeViolations: s.optional(s.array(s.lazy(() => activeViolationInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listActiveViolationsResponseInternalSchema: Schema<ListActiveViolationsResponse> =
  s.object<ListActiveViolationsResponse>(listActiveViolationsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listActiveViolationsResponseSchema: Schema<ListActiveViolationsResponse> = s.lazySchema(() =>
  s.object<ListActiveViolationsResponse>(
    {
      ...listActiveViolationsResponseProperties,
      activeViolations: s.optional(s.array(s.lazy(() => activeViolationSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
