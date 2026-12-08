import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestampWithValueSchema, type TimestampWithValue } from "./timestamp-with-value.js";
import { timestreamDimensionSchema, type TimestreamDimension } from "./timestream-dimension.js";

/**
 * The Timestream rule action writes attributes (measures) from an MQTT message into an Amazon
 * Timestream table. For more information, see the <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/timestream-rule-action.html">Timestream</a>
 * topic rule action documentation.
 */
export type TimestreamAction = {
  roleArn: string;
  databaseName: string;
  tableName: string;
  dimensions: TimestreamDimension[];
  timestamp?: TimestampWithValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const timestreamActionProperties: s.Shape<TimestreamAction> = {
  roleArn: s.string(),
  databaseName: s.string(),
  tableName: s.string(),
  dimensions: s.array(s.lazy(() => timestreamDimensionSchema)),
  timestamp: s.optional(s.lazy(() => timestampWithValueSchema)),
};

export const timestreamActionInternalSchema: Schema<TimestreamAction> = s.object<TimestreamAction>(
  timestreamActionProperties,
  { additionalProperties: s.json() },
);

export const timestreamActionSchema: Schema<TimestreamAction> = s.lazySchema(() =>
  s.object<TimestreamAction>(
    {
      ...timestreamActionProperties,
      dimensions: s.array(s.lazy(() => timestreamDimensionSchema)).check(s.minLength(1), s.maxLength(128)),
    },
    { additionalProperties: s.json() },
  ),
);
