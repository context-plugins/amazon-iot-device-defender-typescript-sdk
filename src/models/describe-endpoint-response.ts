import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the DescribeEndpoint operation. */
export type DescribeEndpointResponse = {
  endpointAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointResponseSchema: Schema<DescribeEndpointResponse> =
  s.object<DescribeEndpointResponse>(
    {
      endpointAddress: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
