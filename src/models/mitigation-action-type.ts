import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MitigationActionType = {
  UpdateDeviceCertificate: "UPDATE_DEVICE_CERTIFICATE",
  UpdateCaCertificate: "UPDATE_CA_CERTIFICATE",
  AddThingsToThingGroup: "ADD_THINGS_TO_THING_GROUP",
  ReplaceDefaultPolicyVersion: "REPLACE_DEFAULT_POLICY_VERSION",
  EnableIotLogging: "ENABLE_IOT_LOGGING",
  PublishFindingToSns: "PUBLISH_FINDING_TO_SNS",
} as const;
export type MitigationActionType =
  | (typeof MitigationActionType)[keyof typeof MitigationActionType]
  | (string & {});

export const mitigationActionTypeSchema: EnumSchema<MitigationActionType> =
  s.enumOf<MitigationActionType>(MitigationActionType);
