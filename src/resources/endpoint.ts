import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  describeEndpointResponseSchema,
  type DescribeEndpointResponse,
} from "../models/describe-endpoint-response.js";
import type { Servers } from "../servers.js";

export class Endpoint {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon IoT Device Defender Describe Endpoint
   *
   * @remarks
   * Returns a unique endpoint specific to the Amazon Web Services account making the call.
   *
   * Requires permission to access the DescribeEndpoint action.
   *
   * @returns Success
   *
   * @throws {@link Endpoint.DescribeEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIotDeviceDefenderError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEndpoint(
    request: Endpoint.DescribeEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeEndpointResponse, Endpoint.DescribeEndpointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/endpoint"),
        auth: this.#auth.hmac,
        pathParams: [],
        query: [{ name: "endpointType", value: request.endpointType, schema: s.optional(s.string()) }],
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
        success: { kind: "json", schema: describeEndpointResponseSchema },
        errorFactory: Endpoint.DescribeEndpointError,
      },
      options,
    );
  }
}

export namespace Endpoint {
  export type DescribeEndpointRequest = {
    /**
     * <p>The endpoint type. Valid endpoint types include:</p> <ul> <li> <p> <code>iot:Data</code> -
     * Returns a VeriSign signed data endpoint.</p> </li> </ul> <ul> <li> <p>
     * <code>iot:Data-ATS</code> - Returns an ATS signed data endpoint.</p> </li> </ul> <ul> <li>
     * <p> <code>iot:CredentialProvider</code> - Returns an IoT credentials provider API
     * endpoint.</p> </li> </ul> <ul> <li> <p> <code>iot:Jobs</code> - Returns an IoT device
     * management Jobs API endpoint.</p> </li> </ul> <p>We strongly recommend that customers use the
     * newer <code>iot:Data-ATS</code> endpoint type to avoid issues related to the widespread
     * distrust of Symantec certificate authorities.</p>
     */
    endpointType?: string;
    xAmzContentSha256?: string;
    xAmzDate?: string;
    xAmzAlgorithm?: string;
    xAmzCredential?: string;
    xAmzSecurityToken?: string;
    xAmzSignature?: string;
    xAmzSignedHeaders?: string;
  };

  export const describeEndpointRequestSchema: Schema<DescribeEndpointRequest> = s.lazySchema(() =>
    s.object<DescribeEndpointRequest>({
      endpointType: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
      xAmzContentSha256: s.optional(s.string()),
      xAmzDate: s.optional(s.string()),
      xAmzAlgorithm: s.optional(s.string()),
      xAmzCredential: s.optional(s.string()),
      xAmzSecurityToken: s.optional(s.string()),
      xAmzSignature: s.optional(s.string()),
      xAmzSignedHeaders: s.optional(s.string()),
    }),
  );

  export class DescribeEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error480", unknown>
      | Declared<"error481", unknown>
      | Declared<"error482", unknown>
      | Declared<"error483", unknown>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEndpointError> = [
      { on: 480, kind: "error480", decode: { kind: "json", schema: s.unknown() } },
      { on: 481, kind: "error481", decode: { kind: "json", schema: s.unknown() } },
      { on: 482, kind: "error482", decode: { kind: "json", schema: s.unknown() } },
      { on: 483, kind: "error483", decode: { kind: "json", schema: s.unknown() } },
    ];
  }
}
