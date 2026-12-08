import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  headersAwsIoTRulesApiInternalSchema,
  headersAwsIoTRulesApiSchema,
  type HeadersAwsIoTRulesApi,
} from "./headers-aws-io-trules-api.js";

export type Republish = {
  roleArn: string;
  topic: string;
  qos?: number;
  headers?: HeadersAwsIoTRulesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const republishProperties: s.Shape<Republish> = {
  roleArn: s.string(),
  topic: s.string(),
  qos: s.optional(s.int()),
  headers: s.optional(s.lazy(() => headersAwsIoTRulesApiInternalSchema)),
};

export const republishInternalSchema: Schema<Republish> = s.object<Republish>(republishProperties, {
  additionalProperties: s.json(),
});

export const republishSchema: Schema<Republish> = s.lazySchema(() =>
  s.object<Republish>(
    {
      ...republishProperties,
      qos: s.optional(s.int().check(s.gte(0), s.lte(1))),
      headers: s.optional(s.lazy(() => headersAwsIoTRulesApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
