import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTDestinationsApiSchema,
  type StatusAwsIoTDestinationsApi,
} from "./status-aws-io-tdestinations-api.js";

export type DestinationsRequestUpdateTopicRuleDestination = {
  /** The ARN of the topic rule destination. */
  arn: string;
  /**
   * <p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt>
   * <dd> <p>A topic rule destination was created but has not been confirmed. You can set
   * <code>status</code> to <code>IN_PROGRESS</code> by calling
   * <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes
   * a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd>
   * <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is
   * allowed. You can set <code>status</code> to <code>DISABLED</code> by calling
   * <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was
   * completed, and traffic to this destination is not allowed. You can set <code>status</code> to
   * <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd>
   * <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation
   * timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You
   * can set <code>status</code> to <code>IN_PROGRESS</code> by calling
   * <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes
   * a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>
   */
  status: StatusAwsIoTDestinationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationsRequestUpdateTopicRuleDestinationSchema: Schema<DestinationsRequestUpdateTopicRuleDestination> =
  s.object<DestinationsRequestUpdateTopicRuleDestination>(
    {
      arn: s.string(),
      status: statusAwsIoTDestinationsApiSchema,
    },
    { additionalProperties: s.json() },
  );
