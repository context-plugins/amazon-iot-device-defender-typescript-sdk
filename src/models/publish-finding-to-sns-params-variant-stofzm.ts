import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublishFindingToSnsParamsVariantStofzm = {
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const publishFindingToSnsParamsVariantStofzmProperties: s.Shape<PublishFindingToSnsParamsVariantStofzm> = {
  topicArn: s.string(),
};

export const publishFindingToSnsParamsVariantStofzmInternalSchema: Schema<PublishFindingToSnsParamsVariantStofzm> =
  s.object<PublishFindingToSnsParamsVariantStofzm>(publishFindingToSnsParamsVariantStofzmProperties, {
    additionalProperties: s.json(),
  });

export const publishFindingToSnsParamsVariantStofzmSchema: Schema<PublishFindingToSnsParamsVariantStofzm> =
  s.lazySchema(() =>
    s.object<PublishFindingToSnsParamsVariantStofzm>(
      {
        ...publishFindingToSnsParamsVariantStofzmProperties,
        topicArn: s.string().check(s.maxLength(350)),
      },
      { additionalProperties: s.json() },
    ),
  );
