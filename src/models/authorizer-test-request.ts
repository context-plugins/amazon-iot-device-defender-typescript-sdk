import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { httpContextInternalSchema, httpContextSchema, type HttpContext } from "./http-context.js";
import { mqttContextInternalSchema, mqttContextSchema, type MqttContext } from "./mqtt-context.js";
import { tlsContextInternalSchema, tlsContextSchema, type TlsContext } from "./tls-context.js";

export type AuthorizerTestRequest = {
  /** The token returned by your custom authentication service. */
  token?: string;
  /**
   * The signature made with the token and your custom authentication service's private key. This
   * value must be Base-64-encoded.
   */
  tokenSignature?: string;
  /** Specifies the HTTP context to use for the test authorizer request. */
  httpContext?: HttpContext;
  /** Specifies the MQTT context to use for the test authorizer request */
  mqttContext?: MqttContext;
  /** Specifies the TLS context to use for the test authorizer request. */
  tlsContext?: TlsContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authorizerTestRequestProperties: s.Shape<AuthorizerTestRequest> = {
  token: s.optional(s.string()),
  tokenSignature: s.optional(s.string()),
  httpContext: s.optional(s.lazy(() => httpContextInternalSchema)),
  mqttContext: s.optional(s.lazy(() => mqttContextInternalSchema)),
  tlsContext: s.optional(s.lazy(() => tlsContextInternalSchema)),
};

export const authorizerTestRequestInternalSchema: Schema<AuthorizerTestRequest> =
  s.object<AuthorizerTestRequest>(authorizerTestRequestProperties, { additionalProperties: s.json() });

export const authorizerTestRequestSchema: Schema<AuthorizerTestRequest> = s.lazySchema(() =>
  s.object<AuthorizerTestRequest>(
    {
      ...authorizerTestRequestProperties,
      token: s.optional(s.string().check(s.minLength(1), s.maxLength(6144), s.pattern("[\\s\\S]*"))),
      tokenSignature: s.optional(
        s.string().check(s.minLength(1), s.maxLength(2560), s.pattern("[A-Za-z0-9+/]+={0,2}")),
      ),
      httpContext: s.optional(s.lazy(() => httpContextSchema)),
      mqttContext: s.optional(s.lazy(() => mqttContextSchema)),
      tlsContext: s.optional(s.lazy(() => tlsContextSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
