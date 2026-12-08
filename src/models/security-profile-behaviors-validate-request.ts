import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorInternalSchema, behaviorSchema, type Behavior } from "./behavior.js";

export type SecurityProfileBehaviorsValidateRequest = {
  /** Specifies the behaviors that, when violated by a device (thing), cause an alert. */
  behaviors: Behavior[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const securityProfileBehaviorsValidateRequestProperties: s.Shape<SecurityProfileBehaviorsValidateRequest> = {
  behaviors: s.array(s.lazy(() => behaviorInternalSchema)),
};

export const securityProfileBehaviorsValidateRequestInternalSchema: Schema<SecurityProfileBehaviorsValidateRequest> =
  s.object<SecurityProfileBehaviorsValidateRequest>(securityProfileBehaviorsValidateRequestProperties, {
    additionalProperties: s.json(),
  });

export const securityProfileBehaviorsValidateRequestSchema: Schema<SecurityProfileBehaviorsValidateRequest> =
  s.lazySchema(() =>
    s.object<SecurityProfileBehaviorsValidateRequest>(
      {
        ...securityProfileBehaviorsValidateRequestProperties,
        behaviors: s.array(s.lazy(() => behaviorSchema)).check(s.maxLength(100)),
      },
      { additionalProperties: s.json() },
    ),
  );
