import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  listSecurityProfilesForTargetResponseInternalSchema,
  type ListSecurityProfilesForTargetResponse,
} from "../models/list-security-profiles-for-target-response.js";
import type { Servers } from "../servers.js";

export class SecurityProfilesForTarget {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender List Security Profiles for Target
   *
   * @remarks
   * Lists the Device Defender security profiles attached to a target (thing group).
   *
   * Requires permission to access the ListSecurityProfilesForTarget action.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfilesForTarget.ListSecurityProfilesForTargetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSecurityProfilesForTarget(
    request: SecurityProfilesForTarget.ListSecurityProfilesForTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListSecurityProfilesForTargetResponse,
    SecurityProfilesForTarget.ListSecurityProfilesForTargetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles-for-target#securityProfileTargetArn"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "securityProfileTargetArn", value: request.securityProfileTargetArn, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "recursive", value: request.recursive, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: listSecurityProfilesForTargetResponseInternalSchema },
        errorFactory: SecurityProfilesForTarget.ListSecurityProfilesForTargetError,
      },
      options,
    );
  }
}

export namespace SecurityProfilesForTarget {
  export type ListSecurityProfilesForTargetRequest = {
    /** The ARN of the target (thing group) whose attached security profiles you want to get. */
    securityProfileTargetArn: string;
    /** The token for the next set of results. */
    nextToken?: string;
    /** The maximum number of results to return at one time. */
    maxResults?: number;
    /** If true, return child groups too. */
    recursive?: boolean;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const listSecurityProfilesForTargetRequestSchema: Schema<ListSecurityProfilesForTargetRequest> =
    s.lazySchema(() =>
      s.object<ListSecurityProfilesForTargetRequest>({
        securityProfileTargetArn: s.string(),
        nextToken: s.optional(s.string()),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(250))),
        recursive: s.optional(s.boolean()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class ListSecurityProfilesForTargetError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfilesForTargetError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
