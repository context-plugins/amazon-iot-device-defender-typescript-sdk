import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomMetricRequestUpdateCustomMetric = {
  /**
   * Field represents a friendly name in the console for the custom metric, it doesn't have to be
   * unique. Don't use this name as the metric identifier in the device metric report. Can be
   * updated.
   */
  displayName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customMetricRequestUpdateCustomMetricProperties: s.Shape<CustomMetricRequestUpdateCustomMetric> = {
  displayName: s.string(),
};

export const customMetricRequestUpdateCustomMetricInternalSchema: Schema<CustomMetricRequestUpdateCustomMetric> =
  s.object<CustomMetricRequestUpdateCustomMetric>(customMetricRequestUpdateCustomMetricProperties, {
    additionalProperties: s.json(),
  });

export const customMetricRequestUpdateCustomMetricSchema: Schema<CustomMetricRequestUpdateCustomMetric> =
  s.lazySchema(() =>
    s.object<CustomMetricRequestUpdateCustomMetric>(
      {
        ...customMetricRequestUpdateCustomMetricProperties,
        displayName: s.string().check(s.maxLength(128), s.pattern("[\\p{Graph}\\x20]*")),
      },
      { additionalProperties: s.json() },
    ),
  );
