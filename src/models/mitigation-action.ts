import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParamsInternalSchema, actionParamsSchema, type ActionParams } from "./action-params.js";

/** Describes which changes should be applied as part of a mitigation action. */
export type MitigationAction = {
  name?: string;
  id?: string;
  roleArn?: string;
  actionParams?: ActionParams;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mitigationActionProperties: s.Shape<MitigationAction> = {
  name: s.optional(s.string()),
  id: s.optional(s.string()),
  roleArn: s.optional(s.string()),
  actionParams: s.optional(s.lazy(() => actionParamsInternalSchema)),
};

export const mitigationActionInternalSchema: Schema<MitigationAction> = s.object<MitigationAction>(
  mitigationActionProperties,
  { additionalProperties: s.json() },
);

export const mitigationActionSchema: Schema<MitigationAction> = s.lazySchema(() =>
  s.object<MitigationAction>(
    {
      ...mitigationActionProperties,
      name: s.optional(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
      roleArn: s.optional(s.string().check(s.minLength(20), s.maxLength(2048))),
      actionParams: s.optional(s.lazy(() => actionParamsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
