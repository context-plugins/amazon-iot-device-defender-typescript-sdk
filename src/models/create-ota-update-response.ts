import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  otaUpdateStatusCreateOtaUpdateResponseSchema,
  type OtaUpdateStatusCreateOtaUpdateResponse,
} from "./ota-update-status-create-ota-update-response.js";

export type CreateOtaUpdateResponse = {
  otaUpdateId?: string;
  awsIotJobId?: string;
  otaUpdateArn?: string;
  awsIotJobArn?: string;
  otaUpdateStatus?: OtaUpdateStatusCreateOtaUpdateResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createOtaUpdateResponseProperties: s.Shape<CreateOtaUpdateResponse> = {
  otaUpdateId: s.optional(s.string()),
  awsIotJobId: s.optional(s.string()),
  otaUpdateArn: s.optional(s.string()),
  awsIotJobArn: s.optional(s.string()),
  otaUpdateStatus: s.optional(s.lazy(() => otaUpdateStatusCreateOtaUpdateResponseSchema)),
};

export const createOtaUpdateResponseInternalSchema: Schema<CreateOtaUpdateResponse> =
  s.object<CreateOtaUpdateResponse>(createOtaUpdateResponseProperties, { additionalProperties: s.json() });

export const createOtaUpdateResponseSchema: Schema<CreateOtaUpdateResponse> = s.lazySchema(() =>
  s.object<CreateOtaUpdateResponse>(
    {
      ...createOtaUpdateResponseProperties,
      otaUpdateId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
