import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type PoliciesRequest = {
  /**
   * The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length
   * of 1, with a maximum length of 2048, excluding whitespace.
   */
  policyDocument: string;
  /**
   * <p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters
   * use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use
   * format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use
   * format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const policiesRequestProperties: s.Shape<PoliciesRequest> = {
  policyDocument: s.string(),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const policiesRequestInternalSchema: Schema<PoliciesRequest> = s.object<PoliciesRequest>(
  policiesRequestProperties,
  { additionalProperties: s.json() },
);

export const policiesRequestSchema: Schema<PoliciesRequest> = s.lazySchema(() =>
  s.object<PoliciesRequest>(
    {
      ...policiesRequestProperties,
      policyDocument: s.string().check(s.minLength(0), s.maxLength(404600), s.pattern("[\\s\\S]*")),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
