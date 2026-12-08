import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  otaUpdateInfoGetOtaUpdateResponseInternalSchema,
  otaUpdateInfoGetOtaUpdateResponseSchema,
  type OtaUpdateInfoGetOtaUpdateResponse,
} from "./ota-update-info-get-ota-update-response.js";

export type GetOtaUpdateResponse = {
  otaUpdateInfo?: OtaUpdateInfoGetOtaUpdateResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getOtaUpdateResponseProperties: s.Shape<GetOtaUpdateResponse> = {
  otaUpdateInfo: s.optional(s.lazy(() => otaUpdateInfoGetOtaUpdateResponseInternalSchema)),
};

export const getOtaUpdateResponseInternalSchema: Schema<GetOtaUpdateResponse> =
  s.object<GetOtaUpdateResponse>(getOtaUpdateResponseProperties, { additionalProperties: s.json() });

export const getOtaUpdateResponseSchema: Schema<GetOtaUpdateResponse> = s.lazySchema(() =>
  s.object<GetOtaUpdateResponse>(
    {
      ...getOtaUpdateResponseProperties,
      otaUpdateInfo: s.optional(s.lazy(() => otaUpdateInfoGetOtaUpdateResponseSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
