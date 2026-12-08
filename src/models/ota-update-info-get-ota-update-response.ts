import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalParametersInternalSchema,
  additionalParametersSchema,
  type AdditionalParameters,
} from "./additional-parameters.js";
import {
  awsJobExecutionsRolloutConfigOtaUpdateInfoInternalSchema,
  awsJobExecutionsRolloutConfigOtaUpdateInfoSchema,
  type AwsJobExecutionsRolloutConfigOtaUpdateInfo,
} from "./aws-job-executions-rollout-config-ota-update-info.js";
import {
  awsJobPresignedUrlConfigOtaUpdateInfoSchema,
  type AwsJobPresignedUrlConfigOtaUpdateInfo,
} from "./aws-job-presigned-url-config-ota-update-info.js";
import { errorInfoOtaUpdateInfoSchema, type ErrorInfoOtaUpdateInfo } from "./error-info-ota-update-info.js";
import { otaUpdateFileInternalSchema, otaUpdateFileSchema, type OtaUpdateFile } from "./ota-update-file.js";
import {
  otaUpdateStatusOtaUpdateInfoSchema,
  type OtaUpdateStatusOtaUpdateInfo,
} from "./ota-update-status-ota-update-info.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import {
  targetSelectionOtaUpdateInfoSchema,
  type TargetSelectionOtaUpdateInfo,
} from "./target-selection-ota-update-info.js";

export type OtaUpdateInfoGetOtaUpdateResponse = {
  otaUpdateId?: string;
  otaUpdateArn?: string;
  creationDate?: Date;
  lastModifiedDate?: Date;
  description?: string;
  targets?: string[];
  protocols?: Protocol[];
  awsJobExecutionsRolloutConfig?: AwsJobExecutionsRolloutConfigOtaUpdateInfo;
  awsJobPresignedUrlConfig?: AwsJobPresignedUrlConfigOtaUpdateInfo;
  targetSelection?: TargetSelectionOtaUpdateInfo;
  otaUpdateFiles?: OtaUpdateFile[];
  otaUpdateStatus?: OtaUpdateStatusOtaUpdateInfo;
  awsIotJobId?: string;
  awsIotJobArn?: string;
  errorInfo?: ErrorInfoOtaUpdateInfo;
  additionalParameters?: AdditionalParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const otaUpdateInfoGetOtaUpdateResponseProperties: s.Shape<OtaUpdateInfoGetOtaUpdateResponse> = {
  otaUpdateId: s.optional(s.string()),
  otaUpdateArn: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
  description: s.optional(s.string()),
  targets: s.optional(s.array(s.string())),
  protocols: s.optional(s.array(s.lazy(() => protocolSchema))),
  awsJobExecutionsRolloutConfig: s.optional(
    s.lazy(() => awsJobExecutionsRolloutConfigOtaUpdateInfoInternalSchema),
  ),
  awsJobPresignedUrlConfig: s.optional(s.lazy(() => awsJobPresignedUrlConfigOtaUpdateInfoSchema)),
  targetSelection: s.optional(s.lazy(() => targetSelectionOtaUpdateInfoSchema)),
  otaUpdateFiles: s.optional(s.array(s.lazy(() => otaUpdateFileInternalSchema))),
  otaUpdateStatus: s.optional(s.lazy(() => otaUpdateStatusOtaUpdateInfoSchema)),
  awsIotJobId: s.optional(s.string()),
  awsIotJobArn: s.optional(s.string()),
  errorInfo: s.optional(s.lazy(() => errorInfoOtaUpdateInfoSchema)),
  additionalParameters: s.optional(s.lazy(() => additionalParametersInternalSchema)),
};

export const otaUpdateInfoGetOtaUpdateResponseInternalSchema: Schema<OtaUpdateInfoGetOtaUpdateResponse> =
  s.object<OtaUpdateInfoGetOtaUpdateResponse>(otaUpdateInfoGetOtaUpdateResponseProperties, {
    additionalProperties: s.json(),
  });

export const otaUpdateInfoGetOtaUpdateResponseSchema: Schema<OtaUpdateInfoGetOtaUpdateResponse> =
  s.lazySchema(() =>
    s.object<OtaUpdateInfoGetOtaUpdateResponse>(
      {
        ...otaUpdateInfoGetOtaUpdateResponseProperties,
        otaUpdateId: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
        ),
        description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
        targets: s.optional(s.array(s.string()).check(s.minLength(1))),
        protocols: s.optional(s.array(s.lazy(() => protocolSchema)).check(s.minLength(1), s.maxLength(2))),
        awsJobExecutionsRolloutConfig: s.optional(
          s.lazy(() => awsJobExecutionsRolloutConfigOtaUpdateInfoSchema),
        ),
        otaUpdateFiles: s.optional(s.array(s.lazy(() => otaUpdateFileSchema)).check(s.minLength(1))),
        additionalParameters: s.optional(s.lazy(() => additionalParametersSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
