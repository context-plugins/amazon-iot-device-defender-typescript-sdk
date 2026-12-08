import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * <p>Describes an action that writes data to an Amazon OpenSearch Service domain.</p> <note> <p>The
 * <code>Elasticsearch</code> action can only be used by existing rule actions. To create a new rule
 * action or to update an existing rule action, use the <code>OpenSearch</code> rule action instead.
 * For more information, see <a
 * href="https://docs.aws.amazon.com/iot/latest/apireference/API_OpenSearchAction.html">OpenSearchAction</a>.</p>
 * </note>
 */
export type ElasticsearchAction = {
  roleArn: string;
  endpoint: string;
  index: string;
  type: string;
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const elasticsearchActionProperties: s.Shape<ElasticsearchAction> = {
  roleArn: s.string(),
  endpoint: s.string(),
  index: s.string(),
  type: s.string(),
  id: s.string(),
};

export const elasticsearchActionInternalSchema: Schema<ElasticsearchAction> = s.object<ElasticsearchAction>(
  elasticsearchActionProperties,
  { additionalProperties: s.json() },
);

export const elasticsearchActionSchema: Schema<ElasticsearchAction> = s.lazySchema(() =>
  s.object<ElasticsearchAction>(
    {
      ...elasticsearchActionProperties,
      endpoint: s.string().check(s.pattern("https?://.*")),
    },
    { additionalProperties: s.json() },
  ),
);
