import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customMetricTypeVariantOqswtbSchema,
  type CustomMetricTypeVariantOqswtb,
} from "./custom-metric-type-variant-oqswtb.js";

export type DescribeCustomMetricResponse = {
  metricName?: string;
  metricArn?: string;
  metricType?: CustomMetricTypeVariantOqswtb;
  displayName?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeCustomMetricResponseProperties: s.Shape<DescribeCustomMetricResponse> = {
  metricName: s.optional(s.string()),
  metricArn: s.optional(s.string()),
  metricType: s.optional(s.lazy(() => customMetricTypeVariantOqswtbSchema)),
  displayName: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
};

export const describeCustomMetricResponseInternalSchema: Schema<DescribeCustomMetricResponse> =
  s.object<DescribeCustomMetricResponse>(describeCustomMetricResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeCustomMetricResponseSchema: Schema<DescribeCustomMetricResponse> = s.lazySchema(() =>
  s.object<DescribeCustomMetricResponse>(
    {
      ...describeCustomMetricResponseProperties,
      metricName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      displayName: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\p{Graph}\\x20]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
