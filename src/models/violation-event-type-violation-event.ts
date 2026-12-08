import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of violation event. */
export const ViolationEventTypeViolationEvent = {
  InAlarm: "in-alarm",
  AlarmCleared: "alarm-cleared",
  AlarmInvalidated: "alarm-invalidated",
} as const;
export type ViolationEventTypeViolationEvent =
  | (typeof ViolationEventTypeViolationEvent)[keyof typeof ViolationEventTypeViolationEvent]
  | (string & {});

export const violationEventTypeViolationEventSchema: EnumSchema<ViolationEventTypeViolationEvent> =
  s.enumOf<ViolationEventTypeViolationEvent>(ViolationEventTypeViolationEvent);
