import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricTypeSchema, type MetricType } from "./metric-type.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type CustomMetricRequest = {
  /**
   * The friendly name in the console for the custom metric. This name doesn't have to be unique.
   * Don't use this name as the metric identifier in the device metric report. You can update the
   * friendly name after you define it.
   */
  displayName?: string;
  /**
   * <p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes
   * a single metric value as an input, but when you submit the metrics value in the DeviceMetrics
   * report, you must pass it as an array with a single value.</p> </important>
   */
  metricType: MetricType;
  /** Metadata that can be used to manage the custom metric. */
  tags?: Tag[];
  /**
   * Each custom metric must have a unique client request token. If you try to create a new custom
   * metric that already exists with a different token, an exception occurs. If you omit this value,
   * Amazon Web Services SDKs will automatically generate a unique client request.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customMetricRequestProperties: s.Shape<CustomMetricRequest> = {
  displayName: s.optional(s.string()),
  metricType: metricTypeSchema,
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
  clientRequestToken: s.string(),
};

export const customMetricRequestInternalSchema: Schema<CustomMetricRequest> = s.object<CustomMetricRequest>(
  customMetricRequestProperties,
  { additionalProperties: s.json() },
);

export const customMetricRequestSchema: Schema<CustomMetricRequest> = s.lazySchema(() =>
  s.object<CustomMetricRequest>(
    {
      ...customMetricRequestProperties,
      displayName: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\p{Graph}\\x20]*"))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientRequestToken: s.string().check(s.minLength(1), s.maxLength(64), s.pattern("^[a-zA-Z0-9-_]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
