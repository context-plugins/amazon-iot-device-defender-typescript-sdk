import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpenSearch = {
  roleArn: string;
  endpoint: string;
  index: string;
  type: string;
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const openSearchProperties: s.Shape<OpenSearch> = {
  roleArn: s.string(),
  endpoint: s.string(),
  index: s.string(),
  type: s.string(),
  id: s.string(),
};

export const openSearchInternalSchema: Schema<OpenSearch> = s.object<OpenSearch>(openSearchProperties, {
  additionalProperties: s.json(),
});

export const openSearchSchema: Schema<OpenSearch> = s.lazySchema(() =>
  s.object<OpenSearch>(
    {
      ...openSearchProperties,
      endpoint: s.string().check(s.pattern("https?://.*")),
    },
    { additionalProperties: s.json() },
  ),
);
