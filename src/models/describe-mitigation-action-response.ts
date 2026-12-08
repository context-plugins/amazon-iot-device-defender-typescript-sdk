import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParamsInternalSchema, actionParamsSchema, type ActionParams } from "./action-params.js";
import {
  mitigationActionTypeDescribeMitigationActionResponseSchema,
  type MitigationActionTypeDescribeMitigationActionResponse,
} from "./mitigation-action-type-describe-mitigation-action-response.js";

export type DescribeMitigationActionResponse = {
  actionName?: string;
  actionType?: MitigationActionTypeDescribeMitigationActionResponse;
  actionArn?: string;
  actionId?: string;
  roleArn?: string;
  actionParams?: ActionParams;
  creationDate?: Date;
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeMitigationActionResponseProperties: s.Shape<DescribeMitigationActionResponse> = {
  actionName: s.optional(s.string()),
  actionType: s.optional(s.lazy(() => mitigationActionTypeDescribeMitigationActionResponseSchema)),
  actionArn: s.optional(s.string()),
  actionId: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  actionParams: s.optional(s.lazy(() => actionParamsInternalSchema)),
  creationDate: s.optional(s.dateTime()),
  lastModifiedDate: s.optional(s.dateTime()),
};

export const describeMitigationActionResponseInternalSchema: Schema<DescribeMitigationActionResponse> =
  s.object<DescribeMitigationActionResponse>(describeMitigationActionResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeMitigationActionResponseSchema: Schema<DescribeMitigationActionResponse> = s.lazySchema(
  () =>
    s.object<DescribeMitigationActionResponse>(
      {
        ...describeMitigationActionResponseProperties,
        actionName: s.optional(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
        roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
        actionParams: s.optional(s.lazy(() => actionParamsSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
