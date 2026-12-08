import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Elasticsearch = {
  roleArn: string;
  endpoint: string;
  index: string;
  type: string;
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const elasticsearchProperties: s.Shape<Elasticsearch> = {
  roleArn: s.string(),
  endpoint: s.string(),
  index: s.string(),
  type: s.string(),
  id: s.string(),
};

export const elasticsearchInternalSchema: Schema<Elasticsearch> = s.object<Elasticsearch>(
  elasticsearchProperties,
  { additionalProperties: s.json() },
);

export const elasticsearchSchema: Schema<Elasticsearch> = s.lazySchema(() =>
  s.object<Elasticsearch>(
    {
      ...elasticsearchProperties,
      endpoint: s.string().check(s.pattern("https?://.*")),
    },
    { additionalProperties: s.json() },
  ),
);
