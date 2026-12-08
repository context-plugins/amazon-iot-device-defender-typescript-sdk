import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DimensionsRequestUpdateDimension = {
  /**
   * Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code>
   * dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").
   */
  stringValues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dimensionsRequestUpdateDimensionProperties: s.Shape<DimensionsRequestUpdateDimension> = {
  stringValues: s.array(s.string()),
};

export const dimensionsRequestUpdateDimensionInternalSchema: Schema<DimensionsRequestUpdateDimension> =
  s.object<DimensionsRequestUpdateDimension>(dimensionsRequestUpdateDimensionProperties, {
    additionalProperties: s.json(),
  });

export const dimensionsRequestUpdateDimensionSchema: Schema<DimensionsRequestUpdateDimension> = s.lazySchema(
  () =>
    s.object<DimensionsRequestUpdateDimension>(
      {
        ...dimensionsRequestUpdateDimensionProperties,
        stringValues: s
          .array(s.string().check(s.minLength(1), s.maxLength(256)))
          .check(s.minLength(1), s.maxLength(100)),
      },
      { additionalProperties: s.json() },
    ),
);
