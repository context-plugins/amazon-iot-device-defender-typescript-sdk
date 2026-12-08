import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestampWithValueSchema, type TimestampWithValue } from "./timestamp-with-value.js";
import { timestreamDimensionSchema, type TimestreamDimension } from "./timestream-dimension.js";

export type Timestream = {
  roleArn: string;
  databaseName: string;
  tableName: string;
  dimensions: TimestreamDimension[];
  timestamp?: TimestampWithValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const timestreamProperties: s.Shape<Timestream> = {
  roleArn: s.string(),
  databaseName: s.string(),
  tableName: s.string(),
  dimensions: s.array(s.lazy(() => timestreamDimensionSchema)),
  timestamp: s.optional(s.lazy(() => timestampWithValueSchema)),
};

export const timestreamInternalSchema: Schema<Timestream> = s.object<Timestream>(timestreamProperties, {
  additionalProperties: s.json(),
});

export const timestreamSchema: Schema<Timestream> = s.lazySchema(() =>
  s.object<Timestream>(
    {
      ...timestreamProperties,
      dimensions: s.array(s.lazy(() => timestreamDimensionSchema)).check(s.minLength(1), s.maxLength(128)),
    },
    { additionalProperties: s.json() },
  ),
);
