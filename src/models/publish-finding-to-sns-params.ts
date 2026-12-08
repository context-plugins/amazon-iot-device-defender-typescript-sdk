import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Parameters to define a mitigation action that publishes findings to Amazon SNS. You can implement
 * your own custom actions in response to the Amazon SNS messages.
 */
export type PublishFindingToSnsParams = {
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const publishFindingToSnsParamsProperties: s.Shape<PublishFindingToSnsParams> = {
  topicArn: s.string(),
};

export const publishFindingToSnsParamsInternalSchema: Schema<PublishFindingToSnsParams> =
  s.object<PublishFindingToSnsParams>(publishFindingToSnsParamsProperties, {
    additionalProperties: s.json(),
  });

export const publishFindingToSnsParamsSchema: Schema<PublishFindingToSnsParams> = s.lazySchema(() =>
  s.object<PublishFindingToSnsParams>(
    {
      ...publishFindingToSnsParamsProperties,
      topicArn: s.string().check(s.maxLength(350)),
    },
    { additionalProperties: s.json() },
  ),
);
