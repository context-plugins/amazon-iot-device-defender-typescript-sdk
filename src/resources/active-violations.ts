import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { behaviorCriteriaTypeSchema, type BehaviorCriteriaType } from "../models/behavior-criteria-type.js";
import {
  listActiveViolationsResponseInternalSchema,
  type ListActiveViolationsResponse,
} from "../models/list-active-violations-response.js";
import { verificationStateSchema, type VerificationState } from "../models/verification-state.js";
import type { Servers } from "../servers.js";

export class ActiveViolations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List Active Violations
   *
   * @remarks
   * Lists the active violations for a given Device Defender security profile.
   *
   * Requires permission to access the ListActiveViolations action.
   *
   * @returns Success
   *
   * @throws {@link ActiveViolations.ListActiveViolationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listActiveViolations(
    request: ActiveViolations.ListActiveViolationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListActiveViolationsResponse, ActiveViolations.ListActiveViolationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/active-violations"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "thingName", value: request.thingName, schema: s.optional(s.string()) },
          { name: "securityProfileName", value: request.securityProfileName, schema: s.optional(s.string()) },
          {
            name: "behaviorCriteriaType",
            value: request.behaviorCriteriaType,
            schema: s.optional(s.lazy(() => behaviorCriteriaTypeSchema)),
          },
          {
            name: "listSuppressedAlerts",
            value: request.listSuppressedAlerts,
            schema: s.optional(s.boolean()),
          },
          {
            name: "verificationState",
            value: request.verificationState,
            schema: s.optional(s.lazy(() => verificationStateSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [
          { name: "X-Amz-Content-Sha256", value: request.xAmzContentSha256, schema: s.optional(s.string()) },
          { name: "X-Amz-Date", value: request.xAmzDate, schema: s.optional(s.string()) },
          { name: "X-Amz-Algorithm", value: request.xAmzAlgorithm, schema: s.optional(s.string()) },
          { name: "X-Amz-Credential", value: request.xAmzCredential, schema: s.optional(s.string()) },
          { name: "X-Amz-Security-Token", value: request.xAmzSecurityToken, schema: s.optional(s.string()) },
          { name: "X-Amz-Signature", value: request.xAmzSignature, schema: s.optional(s.string()) },
          { name: "X-Amz-SignedHeaders", value: request.xAmzSignedHeaders, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listActiveViolationsResponseInternalSchema },
        errorFactory: ActiveViolations.ListActiveViolationsError,
      },
      options,
    );
  }
}

export namespace ActiveViolations {
  export type ListActiveViolationsRequest = {
    /** The name of the thing whose active violations are listed. */
    thingName?: string;
    /** The name of the Device Defender security profile for which violations are listed. */
    securityProfileName?: string;
    /** The criteria for a behavior. */
    behaviorCriteriaType?: BehaviorCriteriaType;
    /** A list of all suppressed alerts. */
    listSuppressedAlerts?: boolean;
    /** The verification state of the violation (detect alarm). */
    verificationState?: VerificationState;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listActiveViolationsRequestSchema: Schema<ListActiveViolationsRequest> = s.lazySchema(() =>
    s.object<ListActiveViolationsRequest>({
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
      securityProfileName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      behaviorCriteriaType: s.optional(s.lazy(() => behaviorCriteriaTypeSchema)),
      listSuppressedAlerts: s.optional(s.boolean()),
      verificationState: s.optional(s.lazy(() => verificationStateSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class ListActiveViolationsError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListActiveViolationsError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
