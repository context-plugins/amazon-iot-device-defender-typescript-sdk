import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  behaviorViolationEventInternalSchema,
  behaviorViolationEventSchema,
  type BehaviorViolationEvent,
} from "./behavior-violation-event.js";
import {
  metricValueViolationEventInternalSchema,
  metricValueViolationEventSchema,
  type MetricValueViolationEvent,
} from "./metric-value-violation-event.js";
import {
  verificationStateViolationEventSchema,
  type VerificationStateViolationEvent,
} from "./verification-state-violation-event.js";
import {
  violationEventAdditionalInfoViolationEventSchema,
  type ViolationEventAdditionalInfoViolationEvent,
} from "./violation-event-additional-info-violation-event.js";
import {
  violationEventTypeViolationEventSchema,
  type ViolationEventTypeViolationEvent,
} from "./violation-event-type-violation-event.js";

/** Information about a Device Defender security profile behavior violation. */
export type ViolationEvent = {
  violationId?: string;
  thingName?: string;
  securityProfileName?: string;
  behavior?: BehaviorViolationEvent;
  metricValue?: MetricValueViolationEvent;
  violationEventAdditionalInfo?: ViolationEventAdditionalInfoViolationEvent;
  violationEventType?: ViolationEventTypeViolationEvent;
  verificationState?: VerificationStateViolationEvent;
  verificationStateDescription?: string;
  violationEventTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const violationEventProperties: s.Shape<ViolationEvent> = {
  violationId: s.optional(s.string()),
  thingName: s.optional(s.string()),
  securityProfileName: s.optional(s.string()),
  behavior: s.optional(s.lazy(() => behaviorViolationEventInternalSchema)),
  metricValue: s.optional(s.lazy(() => metricValueViolationEventInternalSchema)),
  violationEventAdditionalInfo: s.optional(s.lazy(() => violationEventAdditionalInfoViolationEventSchema)),
  violationEventType: s.optional(s.lazy(() => violationEventTypeViolationEventSchema)),
  verificationState: s.optional(s.lazy(() => verificationStateViolationEventSchema)),
  verificationStateDescription: s.optional(s.string()),
  violationEventTime: s.optional(s.dateTime()),
};

export const violationEventInternalSchema: Schema<ViolationEvent> = s.object<ViolationEvent>(
  violationEventProperties,
  { additionalProperties: s.json() },
);

export const violationEventSchema: Schema<ViolationEvent> = s.lazySchema(() =>
  s.object<ViolationEvent>(
    {
      ...violationEventProperties,
      violationId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128))),
      securityProfileName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      behavior: s.optional(s.lazy(() => behaviorViolationEventSchema)),
      metricValue: s.optional(s.lazy(() => metricValueViolationEventSchema)),
      verificationStateDescription: s.optional(
        s.string().check(s.maxLength(1000), s.pattern("[^\\p{Cntrl}]*")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
