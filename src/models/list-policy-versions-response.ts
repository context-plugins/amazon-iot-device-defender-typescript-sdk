import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyVersionInternalSchema, policyVersionSchema, type PolicyVersion } from "./policy-version.js";

/** The output from the ListPolicyVersions operation. */
export type ListPolicyVersionsResponse = {
  policyVersions?: PolicyVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPolicyVersionsResponseProperties: s.Shape<ListPolicyVersionsResponse> = {
  policyVersions: s.optional(s.array(s.lazy(() => policyVersionInternalSchema))),
};

export const listPolicyVersionsResponseInternalSchema: Schema<ListPolicyVersionsResponse> =
  s.object<ListPolicyVersionsResponse>(listPolicyVersionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listPolicyVersionsResponseSchema: Schema<ListPolicyVersionsResponse> = s.lazySchema(() =>
  s.object<ListPolicyVersionsResponse>(
    {
      ...listPolicyVersionsResponseProperties,
      policyVersions: s.optional(s.array(s.lazy(() => policyVersionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
