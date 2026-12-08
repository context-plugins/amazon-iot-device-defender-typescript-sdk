import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  headersAwsIoTRulesApiInternalSchema,
  headersAwsIoTRulesApiSchema,
  type HeadersAwsIoTRulesApi,
} from "./headers-aws-io-trules-api.js";

/** Describes an action to republish to another topic. */
export type RepublishAction = {
  roleArn: string;
  topic: string;
  qos?: number;
  headers?: HeadersAwsIoTRulesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const republishActionProperties: s.Shape<RepublishAction> = {
  roleArn: s.string(),
  topic: s.string(),
  qos: s.optional(s.int()),
  headers: s.optional(s.lazy(() => headersAwsIoTRulesApiInternalSchema)),
};

export const republishActionInternalSchema: Schema<RepublishAction> = s.object<RepublishAction>(
  republishActionProperties,
  { additionalProperties: s.json() },
);

export const republishActionSchema: Schema<RepublishAction> = s.lazySchema(() =>
  s.object<RepublishAction>(
    {
      ...republishActionProperties,
      qos: s.optional(s.int().check(s.gte(0), s.lte(1))),
      headers: s.optional(s.lazy(() => headersAwsIoTRulesApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
