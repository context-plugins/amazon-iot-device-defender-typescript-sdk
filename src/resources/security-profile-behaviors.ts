import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  securityProfileBehaviorsValidateRequestInternalSchema,
  type SecurityProfileBehaviorsValidateRequest,
} from "../models/security-profile-behaviors-validate-request.js";
import {
  validateSecurityProfileBehaviorsResponseInternalSchema,
  type ValidateSecurityProfileBehaviorsResponse,
} from "../models/validate-security-profile-behaviors-response.js";
import type { Servers } from "../servers.js";

export class SecurityProfileBehaviors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Validate Security Profile Behaviors
   *
   * @remarks
   * Validates a Device Defender security profile behaviors specification.
   *
   * Requires permission to access the ValidateSecurityProfileBehaviors action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  validateSecurityProfileBehaviors(
    request: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ValidateSecurityProfileBehaviorsResponse,
    SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/security-profile-behaviors/validate"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: securityProfileBehaviorsValidateRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: validateSecurityProfileBehaviorsResponseInternalSchema },
        errorFactory: SecurityProfileBehaviors.ValidateSecurityProfileBehaviorsError,
      },
      options,
    );
  }
}

export namespace SecurityProfileBehaviors {
  export type ValidateSecurityProfileBehaviorsRequest = {
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
    body: SecurityProfileBehaviorsValidateRequest;
  };

  export class ValidateSecurityProfileBehaviorsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateSecurityProfileBehaviorsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
