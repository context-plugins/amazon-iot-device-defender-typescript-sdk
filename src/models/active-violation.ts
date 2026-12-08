import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorActiveViolationInternalSchema,
  behaviorActiveViolationSchema,
  type BehaviorActiveViolation,
} from "./behavior-active-violation.js";
import {
  lastViolationValueInternalSchema,
  lastViolationValueSchema,
  type LastViolationValue,
} from "./last-violation-value.js";
import {
  verificationStateActiveViolationSchema,
  type VerificationStateActiveViolation,
} from "./verification-state-active-violation.js";
import {
  violationEventAdditionalInfoActiveViolationSchema,
  type ViolationEventAdditionalInfoActiveViolation,
} from "./violation-event-additional-info-active-violation.js";

/** Information about an active Device Defender security profile behavior violation. */
export type ActiveViolation = {
  violationId?: string;
  thingName?: string;
  securityProfileName?: string;
  behavior?: BehaviorActiveViolation;
  lastViolationValue?: LastViolationValue;
  violationEventAdditionalInfo?: ViolationEventAdditionalInfoActiveViolation;
  verificationState?: VerificationStateActiveViolation;
  verificationStateDescription?: string;
  lastViolationTime?: Date;
  violationStartTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const activeViolationProperties: s.Shape<ActiveViolation> = {
  violationId: s.optional(s.string()),
  thingName: s.optional(s.string()),
  securityProfileName: s.optional(s.string()),
  behavior: s.optional(s.lazy(() => behaviorActiveViolationInternalSchema)),
  lastViolationValue: s.optional(s.lazy(() => lastViolationValueInternalSchema)),
  violationEventAdditionalInfo: s.optional(s.lazy(() => violationEventAdditionalInfoActiveViolationSchema)),
  verificationState: s.optional(s.lazy(() => verificationStateActiveViolationSchema)),
  verificationStateDescription: s.optional(s.string()),
  lastViolationTime: s.optional(s.dateTime()),
  violationStartTime: s.optional(s.dateTime()),
};

export const activeViolationInternalSchema: Schema<ActiveViolation> = s.object<ActiveViolation>(
  activeViolationProperties,
  { additionalProperties: s.json() },
);

export const activeViolationSchema: Schema<ActiveViolation> = s.lazySchema(() =>
  s.object<ActiveViolation>(
    {
      ...activeViolationProperties,
      violationId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
      securityProfileName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      behavior: s.optional(s.lazy(() => behaviorActiveViolationSchema)),
      lastViolationValue: s.optional(s.lazy(() => lastViolationValueSchema)),
      verificationStateDescription: s.optional(
        s.string().check(s.maxLength(1000), s.pattern("[^\\p{Cntrl}]*")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
