import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of mitigation action. */
export const MitigationActionTypeDescribeMitigationActionResponse = {
  UpdateDeviceCertificate: "UPDATE_DEVICE_CERTIFICATE",
  UpdateCaCertificate: "UPDATE_CA_CERTIFICATE",
  AddThingsToThingGroup: "ADD_THINGS_TO_THING_GROUP",
  ReplaceDefaultPolicyVersion: "REPLACE_DEFAULT_POLICY_VERSION",
  EnableIotLogging: "ENABLE_IOT_LOGGING",
  PublishFindingToSns: "PUBLISH_FINDING_TO_SNS",
} as const;
export type MitigationActionTypeDescribeMitigationActionResponse =
  | (typeof MitigationActionTypeDescribeMitigationActionResponse)[keyof typeof MitigationActionTypeDescribeMitigationActionResponse]
  | (string & {});

export const mitigationActionTypeDescribeMitigationActionResponseSchema: EnumSchema<MitigationActionTypeDescribeMitigationActionResponse> =
  s.enumOf<MitigationActionTypeDescribeMitigationActionResponse>(
    MitigationActionTypeDescribeMitigationActionResponse,
  );
