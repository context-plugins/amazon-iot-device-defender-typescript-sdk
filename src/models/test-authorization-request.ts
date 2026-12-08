import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authInfoInternalSchema, authInfoSchema, type AuthInfo } from "./auth-info.js";

export type TestAuthorizationRequest = {
  /**
   * The principal. Valid principals are CertificateArn
   * (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn
   * (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId
   * (<i>region</i>:<i>id</i>).
   */
  principal?: string;
  /** The Cognito identity pool ID. */
  cognitoIdentityPoolId?: string;
  /**
   * A list of authorization info objects. Simulating authorization will create a response for each
   * <code>authInfo</code> object in the list.
   */
  authInfos: AuthInfo[];
  /**
   * When testing custom authorization, the policies specified here are treated as if they are
   * attached to the principal being authorized.
   */
  policyNamesToAdd?: string[];
  /**
   * When testing custom authorization, the policies specified here are treated as if they are not
   * attached to the principal being authorized.
   */
  policyNamesToSkip?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const testAuthorizationRequestProperties: s.Shape<TestAuthorizationRequest> = {
  principal: s.optional(s.string()),
  cognitoIdentityPoolId: s.optional(s.string()),
  authInfos: s.array(s.lazy(() => authInfoInternalSchema)),
  policyNamesToAdd: s.optional(s.array(s.string())),
  policyNamesToSkip: s.optional(s.array(s.string())),
};

export const testAuthorizationRequestInternalSchema: Schema<TestAuthorizationRequest> =
  s.object<TestAuthorizationRequest>(testAuthorizationRequestProperties, { additionalProperties: s.json() });

export const testAuthorizationRequestSchema: Schema<TestAuthorizationRequest> = s.lazySchema(() =>
  s.object<TestAuthorizationRequest>(
    {
      ...testAuthorizationRequestProperties,
      authInfos: s.array(s.lazy(() => authInfoSchema)).check(s.minLength(1), s.maxLength(10)),
      policyNamesToAdd: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      ),
      policyNamesToSkip: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[\\w+=,.@-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
