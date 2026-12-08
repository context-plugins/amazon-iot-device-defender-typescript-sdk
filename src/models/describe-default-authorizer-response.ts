import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizerDescriptionDescribeDefaultAuthorizerResponseInternalSchema,
  authorizerDescriptionDescribeDefaultAuthorizerResponseSchema,
  type AuthorizerDescriptionDescribeDefaultAuthorizerResponse,
} from "./authorizer-description-describe-default-authorizer-response.js";

export type DescribeDefaultAuthorizerResponse = {
  authorizerDescription?: AuthorizerDescriptionDescribeDefaultAuthorizerResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeDefaultAuthorizerResponseProperties: s.Shape<DescribeDefaultAuthorizerResponse> = {
  authorizerDescription: s.optional(
    s.lazy(() => authorizerDescriptionDescribeDefaultAuthorizerResponseInternalSchema),
  ),
};

export const describeDefaultAuthorizerResponseInternalSchema: Schema<DescribeDefaultAuthorizerResponse> =
  s.object<DescribeDefaultAuthorizerResponse>(describeDefaultAuthorizerResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeDefaultAuthorizerResponseSchema: Schema<DescribeDefaultAuthorizerResponse> =
  s.lazySchema(() =>
    s.object<DescribeDefaultAuthorizerResponse>(
      {
        ...describeDefaultAuthorizerResponseProperties,
        authorizerDescription: s.optional(
          s.lazy(() => authorizerDescriptionDescribeDefaultAuthorizerResponseSchema),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
