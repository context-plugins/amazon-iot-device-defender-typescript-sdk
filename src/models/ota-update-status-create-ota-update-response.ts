import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The OTA update status. */
export const OtaUpdateStatusCreateOtaUpdateResponse = {
  CreatePending: "CREATE_PENDING",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type OtaUpdateStatusCreateOtaUpdateResponse =
  | (typeof OtaUpdateStatusCreateOtaUpdateResponse)[keyof typeof OtaUpdateStatusCreateOtaUpdateResponse]
  | (string & {});

export const otaUpdateStatusCreateOtaUpdateResponseSchema: EnumSchema<OtaUpdateStatusCreateOtaUpdateResponse> =
  s.enumOf<OtaUpdateStatusCreateOtaUpdateResponse>(OtaUpdateStatusCreateOtaUpdateResponse);
