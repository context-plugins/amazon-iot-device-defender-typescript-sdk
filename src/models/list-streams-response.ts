import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSummaryInternalSchema, streamSummarySchema, type StreamSummary } from "./stream-summary.js";

export type ListStreamsResponse = {
  streams?: StreamSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listStreamsResponseProperties: s.Shape<ListStreamsResponse> = {
  streams: s.optional(s.array(s.lazy(() => streamSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listStreamsResponseInternalSchema: Schema<ListStreamsResponse> = s.object<ListStreamsResponse>(
  listStreamsResponseProperties,
  { additionalProperties: s.json() },
);

export const listStreamsResponseSchema: Schema<ListStreamsResponse> = s.lazySchema(() =>
  s.object<ListStreamsResponse>(
    {
      ...listStreamsResponseProperties,
      streams: s.optional(s.array(s.lazy(() => streamSummarySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
