import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  getBehaviorModelTrainingSummariesResponseInternalSchema,
  type GetBehaviorModelTrainingSummariesResponse,
} from "../models/get-behavior-model-training-summaries-response.js";
import type { Servers } from "../servers.js";

export class BehaviorModelTraining {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Get Behavior Model Training Summaries
   *
   * @remarks
   * Returns a Device Defender's ML Detect Security Profile training model's status.
   *
   * Requires permission to access the GetBehaviorModelTrainingSummaries action.
   *
   * @returns Success
   *
   * @throws {@link BehaviorModelTraining.GetBehaviorModelTrainingSummariesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBehaviorModelTrainingSummaries(
    request: BehaviorModelTraining.GetBehaviorModelTrainingSummariesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    GetBehaviorModelTrainingSummariesResponse,
    BehaviorModelTraining.GetBehaviorModelTrainingSummariesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/behavior-model-training/summaries"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [
          { name: "securityProfileName", value: request.securityProfileName, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: getBehaviorModelTrainingSummariesResponseInternalSchema },
        errorFactory: BehaviorModelTraining.GetBehaviorModelTrainingSummariesError,
      },
      options,
    );
  }
}

export namespace BehaviorModelTraining {
  export type GetBehaviorModelTrainingSummariesRequest = {
    /** The name of the security profile. */
    securityProfileName?: string;
    /** The maximum number of results to return at one time. The default is 10. */
    maxResults?: number;
    /** The token for the next set of results. */
    nextToken?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const getBehaviorModelTrainingSummariesRequestSchema: Schema<GetBehaviorModelTrainingSummariesRequest> =
    s.lazySchema(() =>
      s.object<GetBehaviorModelTrainingSummariesRequest>({
        securityProfileName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        maxResults: s.optional(s.int().check(s.gte(1), s.lte(10))),
        nextToken: s.optional(s.string()),
        xAmzContentSha256: s.optional(s.string()),
        xAmzDate: s.optional(s.string()),
        xAmzAlgorithm: s.optional(s.string()),
        xAmzCredential: s.optional(s.string()),
        xAmzSecurityToken: s.optional(s.string()),
        xAmzSignature: s.optional(s.string()),
        xAmzSignedHeaders: s.optional(s.string()),
      }),
    );

  export class GetBehaviorModelTrainingSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBehaviorModelTrainingSummariesError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
