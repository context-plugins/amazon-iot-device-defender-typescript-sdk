import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsJobAbortConfigInternalSchema,
  awsJobAbortConfigSchema,
  type AwsJobAbortConfig,
} from "./aws-job-abort-config.js";
import {
  awsJobExecutionsRolloutConfigInternalSchema,
  awsJobExecutionsRolloutConfigSchema,
  type AwsJobExecutionsRolloutConfig,
} from "./aws-job-executions-rollout-config.js";
import {
  awsJobPresignedUrlConfigSchema,
  type AwsJobPresignedUrlConfig,
} from "./aws-job-presigned-url-config.js";
import { awsJobTimeoutConfigSchema, type AwsJobTimeoutConfig } from "./aws-job-timeout-config.js";
import { otaUpdateFileInternalSchema, otaUpdateFileSchema, type OtaUpdateFile } from "./ota-update-file.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";
import {
  targetSelectionOtaUpdatesRequestSchema,
  type TargetSelectionOtaUpdatesRequest,
} from "./target-selection-ota-updates-request.js";

export type OtaUpdatesRequest = {
  /** The description of the OTA update. */
  description?: string;
  /** The devices targeted to receive OTA updates. */
  targets: string[];
  /**
   * The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP,
   * MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.
   */
  protocols?: Protocol[];
  /**
   * Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all
   * the things specified as targets have completed the update (SNAPSHOT). If continuous, the update
   * may also be run on a thing when a change is detected in a target. For example, an update will
   * run on a thing when the thing is added to a target group, even after the update was completed
   * by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.
   */
  targetSelection?: TargetSelectionOtaUpdatesRequest;
  /** Configuration for the rollout of OTA updates. */
  awsJobExecutionsRolloutConfig?: AwsJobExecutionsRolloutConfig;
  /**
   * Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.
   */
  awsJobPresignedUrlConfig?: AwsJobPresignedUrlConfig;
  /** The criteria that determine when and how a job abort takes place. */
  awsJobAbortConfig?: AwsJobAbortConfig;
  /**
   * Specifies the amount of time each device has to finish its execution of the job. A timer is
   * started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution
   * status is not set to another terminal state before the timer expires, it will be automatically
   * set to <code>TIMED_OUT</code>.
   */
  awsJobTimeoutConfig?: AwsJobTimeoutConfig;
  /** The files to be streamed by the OTA update. */
  files: OtaUpdateFile[];
  /**
   * The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and
   * Amazon Web Services Code Signing resources to create an OTA update job.
   */
  roleArn: string;
  /** A list of additional OTA update parameters which are name-value pairs. */
  additionalParameters?: Record<string, string>;
  /** Metadata which can be used to manage updates. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const otaUpdatesRequestProperties: s.Shape<OtaUpdatesRequest> = {
  description: s.optional(s.string()),
  targets: s.array(s.string()),
  protocols: s.optional(s.array(s.lazy(() => protocolSchema))),
  targetSelection: s.optional(s.lazy(() => targetSelectionOtaUpdatesRequestSchema)),
  awsJobExecutionsRolloutConfig: s.optional(s.lazy(() => awsJobExecutionsRolloutConfigInternalSchema)),
  awsJobPresignedUrlConfig: s.optional(s.lazy(() => awsJobPresignedUrlConfigSchema)),
  awsJobAbortConfig: s.optional(s.lazy(() => awsJobAbortConfigInternalSchema)),
  awsJobTimeoutConfig: s.optional(s.lazy(() => awsJobTimeoutConfigSchema)),
  files: s.array(s.lazy(() => otaUpdateFileInternalSchema)),
  roleArn: s.string(),
  additionalParameters: s.optional(s.record(s.string(), s.string())),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const otaUpdatesRequestInternalSchema: Schema<OtaUpdatesRequest> = s.object<OtaUpdatesRequest>(
  otaUpdatesRequestProperties,
  { additionalProperties: s.json() },
);

export const otaUpdatesRequestSchema: Schema<OtaUpdatesRequest> = s.lazySchema(() =>
  s.object<OtaUpdatesRequest>(
    {
      ...otaUpdatesRequestProperties,
      description: s.optional(s.string().check(s.maxLength(2028), s.pattern("[^\\p{C}]+"))),
      targets: s.array(s.string()).check(s.minLength(1)),
      protocols: s.optional(s.array(s.lazy(() => protocolSchema)).check(s.minLength(1), s.maxLength(2))),
      awsJobExecutionsRolloutConfig: s.optional(s.lazy(() => awsJobExecutionsRolloutConfigSchema)),
      awsJobAbortConfig: s.optional(s.lazy(() => awsJobAbortConfigSchema)),
      files: s.array(s.lazy(() => otaUpdateFileSchema)).check(s.minLength(1)),
      roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
      additionalParameters: s.optional(
        s.record(s.string(), s.string().check(s.minLength(0), s.maxLength(4096), s.pattern("[\\s\\S]*"))),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
