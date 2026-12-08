import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestInvokeAuthorizerResponse = {
  isAuthenticated?: boolean;
  principalId?: string;
  policyDocuments?: string[];
  refreshAfterInSeconds?: number;
  disconnectAfterInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const testInvokeAuthorizerResponseProperties: s.Shape<TestInvokeAuthorizerResponse> = {
  isAuthenticated: s.optional(s.boolean()),
  principalId: s.optional(s.string()),
  policyDocuments: s.optional(s.array(s.string())),
  refreshAfterInSeconds: s.optional(s.int()),
  disconnectAfterInSeconds: s.optional(s.int()),
};

export const testInvokeAuthorizerResponseInternalSchema: Schema<TestInvokeAuthorizerResponse> =
  s.object<TestInvokeAuthorizerResponse>(testInvokeAuthorizerResponseProperties, {
    additionalProperties: s.json(),
  });

export const testInvokeAuthorizerResponseSchema: Schema<TestInvokeAuthorizerResponse> = s.lazySchema(() =>
  s.object<TestInvokeAuthorizerResponse>(
    {
      ...testInvokeAuthorizerResponseProperties,
      principalId: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9]+"))),
      policyDocuments: s.optional(
        s.array(s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
