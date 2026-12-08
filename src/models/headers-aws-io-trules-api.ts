import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPropertyInternalSchema, userPropertySchema, type UserProperty } from "./user-property.js";

export type HeadersAwsIoTRulesApi = {
  payloadFormatIndicator?: string;
  contentType?: string;
  responseTopic?: string;
  correlationData?: string;
  messageExpiry?: string;
  userProperties?: UserProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const headersAwsIoTRulesApiProperties: s.Shape<HeadersAwsIoTRulesApi> = {
  payloadFormatIndicator: s.optional(s.string()),
  contentType: s.optional(s.string()),
  responseTopic: s.optional(s.string()),
  correlationData: s.optional(s.string()),
  messageExpiry: s.optional(s.string()),
  userProperties: s.optional(s.array(s.lazy(() => userPropertyInternalSchema))),
};

export const headersAwsIoTRulesApiInternalSchema: Schema<HeadersAwsIoTRulesApi> =
  s.object<HeadersAwsIoTRulesApi>(headersAwsIoTRulesApiProperties, { additionalProperties: s.json() });

export const headersAwsIoTRulesApiSchema: Schema<HeadersAwsIoTRulesApi> = s.lazySchema(() =>
  s.object<HeadersAwsIoTRulesApi>(
    {
      ...headersAwsIoTRulesApiProperties,
      payloadFormatIndicator: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      contentType: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      responseTopic: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      correlationData: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      messageExpiry: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      userProperties: s.optional(
        s.array(s.lazy(() => userPropertySchema)).check(s.minLength(1), s.maxLength(100)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
