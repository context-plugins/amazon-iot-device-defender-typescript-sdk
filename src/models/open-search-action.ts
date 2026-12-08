import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes an action that writes data to an Amazon OpenSearch Service domain. */
export type OpenSearchAction = {
  roleArn: string;
  endpoint: string;
  index: string;
  type: string;
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const openSearchActionProperties: s.Shape<OpenSearchAction> = {
  roleArn: s.string(),
  endpoint: s.string(),
  index: s.string(),
  type: s.string(),
  id: s.string(),
};

export const openSearchActionInternalSchema: Schema<OpenSearchAction> = s.object<OpenSearchAction>(
  openSearchActionProperties,
  { additionalProperties: s.json() },
);

export const openSearchActionSchema: Schema<OpenSearchAction> = s.lazySchema(() =>
  s.object<OpenSearchAction>(
    {
      ...openSearchActionProperties,
      endpoint: s.string().check(s.pattern("https?://.*")),
    },
    { additionalProperties: s.json() },
  ),
);
