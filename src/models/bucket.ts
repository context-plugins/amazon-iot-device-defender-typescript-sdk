import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A count of documents that meets a specific aggregation criteria. */
export type Bucket = {
  keyValue?: string;
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketSchema: Schema<Bucket> = s.object<Bucket>(
  {
    keyValue: s.optional(s.string()),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
