import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  streamInfoDescribeStreamResponseInternalSchema,
  streamInfoDescribeStreamResponseSchema,
  type StreamInfoDescribeStreamResponse,
} from "./stream-info-describe-stream-response.js";

export type DescribeStreamResponse = {
  streamInfo?: StreamInfoDescribeStreamResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeStreamResponseProperties: s.Shape<DescribeStreamResponse> = {
  streamInfo: s.optional(s.lazy(() => streamInfoDescribeStreamResponseInternalSchema)),
};

export const describeStreamResponseInternalSchema: Schema<DescribeStreamResponse> =
  s.object<DescribeStreamResponse>(describeStreamResponseProperties, { additionalProperties: s.json() });

export const describeStreamResponseSchema: Schema<DescribeStreamResponse> = s.lazySchema(() =>
  s.object<DescribeStreamResponse>(
    {
      ...describeStreamResponseProperties,
      streamInfo: s.optional(s.lazy(() => streamInfoDescribeStreamResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
