import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mitigationActionParamsInternalSchema,
  mitigationActionParamsSchema,
  type MitigationActionParams,
} from "./mitigation-action-params.js";

export type MitigationactionsActionsRequestUpdateMitigationAction = {
  /** The ARN of the IAM role that is used to apply the mitigation action. */
  roleArn?: string;
  /**
   * The set of parameters for this mitigation action. You can specify only one type of parameter
   * (in other words, you can apply only one action for each defined mitigation action).
   */
  actionParams?: MitigationActionParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mitigationactionsActionsRequestUpdateMitigationActionProperties: s.Shape<MitigationactionsActionsRequestUpdateMitigationAction> =
  {
    roleArn: s.optional(s.string()),
    actionParams: s.optional(s.lazy(() => mitigationActionParamsInternalSchema)),
  };

export const mitigationactionsActionsRequestUpdateMitigationActionInternalSchema: Schema<MitigationactionsActionsRequestUpdateMitigationAction> =
  s.object<MitigationactionsActionsRequestUpdateMitigationAction>(
    mitigationactionsActionsRequestUpdateMitigationActionProperties,
    { additionalProperties: s.json() },
  );

export const mitigationactionsActionsRequestUpdateMitigationActionSchema: Schema<MitigationactionsActionsRequestUpdateMitigationAction> =
  s.lazySchema(() =>
    s.object<MitigationactionsActionsRequestUpdateMitigationAction>(
      {
        ...mitigationactionsActionsRequestUpdateMitigationActionProperties,
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        actionParams: s.optional(s.lazy(() => mitigationActionParamsSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
