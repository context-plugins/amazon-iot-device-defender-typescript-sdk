import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type AuthorizerRequest = {
  /** The ARN of the authorizer's Lambda function. */
  authorizerFunctionArn: string;
  /** The name of the token key used to extract the token from the HTTP headers. */
  tokenKeyName?: string;
  /**
   * The public keys used to verify the digital signature returned by your custom authentication
   * service.
   */
  tokenSigningPublicKeys?: Record<string, string>;
  /** The status of the create authorizer request. */
  status?: Status;
  /**
   * <p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request
   * parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line
   * parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the
   * cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>
   */
  tags?: Tag[];
  /** Specifies whether IoT validates the token signature in an authorization request. */
  signingDisabled?: boolean;
  /**
   * <p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for
   * clients that use persistent HTTP connections. The results are cached for the time specified by
   * the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect
   * authorization of clients that use MQTT connections.</p> <p>The default value is
   * <code>false</code>.</p>
   */
  enableCachingForHttp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerRequestProperties: s.Shape<AuthorizerRequest> = {
  authorizerFunctionArn: s.string(),
  tokenKeyName: s.optional(s.string()),
  tokenSigningPublicKeys: s.optional(s.record(s.string(), s.string())),
  status: s.optional(s.lazy(() => statusSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
  signingDisabled: s.optional(s.boolean()),
  enableCachingForHttp: s.optional(s.boolean()),
};

export const authorizerRequestInternalSchema: Schema<AuthorizerRequest> = s.object<AuthorizerRequest>(
  authorizerRequestProperties,
  { additionalProperties: s.json() },
);

export const authorizerRequestSchema: Schema<AuthorizerRequest> = s.lazySchema(() =>
  s.object<AuthorizerRequest>(
    {
      ...authorizerRequestProperties,
      authorizerFunctionArn: s.string().check(s.maxLength(2048), s.pattern("[\\s\\S]*")),
      tokenKeyName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
      tokenSigningPublicKeys: s.optional(
        s.record(s.string(), s.string().check(s.maxLength(5120), s.pattern("[\\s\\S]*"))),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
