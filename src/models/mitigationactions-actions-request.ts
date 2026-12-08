import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mitigationActionParamsInternalSchema,
  mitigationActionParamsSchema,
  type MitigationActionParams,
} from "./mitigation-action-params.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type MitigationactionsActionsRequest = {
  /** The ARN of the IAM role that is used to apply the mitigation action. */
  roleArn: string;
  /**
   * The set of parameters for this mitigation action. You can specify only one type of parameter
   * (in other words, you can apply only one action for each defined mitigation action).
   */
  actionParams: MitigationActionParams;
  /** Metadata that can be used to manage the mitigation action. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mitigationactionsActionsRequestProperties: s.Shape<MitigationactionsActionsRequest> = {
  roleArn: s.string(),
  actionParams: mitigationActionParamsInternalSchema,
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const mitigationactionsActionsRequestInternalSchema: Schema<MitigationactionsActionsRequest> =
  s.object<MitigationactionsActionsRequest>(mitigationactionsActionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const mitigationactionsActionsRequestSchema: Schema<MitigationactionsActionsRequest> = s.lazySchema(
  () =>
    s.object<MitigationactionsActionsRequest>(
      {
        ...mitigationactionsActionsRequestProperties,
        roleArn: s.string().check(s.minLength(20), s.maxLength(2048)),
        actionParams: mitigationActionParamsSchema,
        tags: s.optional(s.array(s.lazy(() => tagSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
