import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerDescriptionDescribeAuthorizerResponseInternalSchema,
  authorizerDescriptionDescribeAuthorizerResponseSchema,
  type AuthorizerDescriptionDescribeAuthorizerResponse,
} from "./authorizer-description-describe-authorizer-response.js";

export type DescribeAuthorizerResponse = {
  authorizerDescription?: AuthorizerDescriptionDescribeAuthorizerResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeAuthorizerResponseProperties: s.Shape<DescribeAuthorizerResponse> = {
  authorizerDescription: s.optional(
    s.lazy(() => authorizerDescriptionDescribeAuthorizerResponseInternalSchema),
  ),
};

export const describeAuthorizerResponseInternalSchema: Schema<DescribeAuthorizerResponse> =
  s.object<DescribeAuthorizerResponse>(describeAuthorizerResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeAuthorizerResponseSchema: Schema<DescribeAuthorizerResponse> = s.lazySchema(() =>
  s.object<DescribeAuthorizerResponse>(
    {
      ...describeAuthorizerResponseProperties,
      authorizerDescription: s.optional(s.lazy(() => authorizerDescriptionDescribeAuthorizerResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
