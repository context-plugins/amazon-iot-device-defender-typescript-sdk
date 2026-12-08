import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionInternalSchema, actionSchema, type Action } from "./action.js";
import { errorActionInternalSchema, errorActionSchema, type ErrorAction } from "./error-action.js";

export type Rule = {
  ruleName?: string;
  sql?: string;
  description?: string;
  createdAt?: Date;
  actions?: Action[];
  ruleDisabled?: boolean;
  awsIotSqlVersion?: string;
  errorAction?: ErrorAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleProperties: s.Shape<Rule> = {
  ruleName: s.optional(s.string()),
  sql: s.optional(s.string()),
  description: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
  actions: s.optional(s.array(s.lazy(() => actionInternalSchema))),
  ruleDisabled: s.optional(s.boolean()),
  awsIotSqlVersion: s.optional(s.string()),
  errorAction: s.optional(s.lazy(() => errorActionInternalSchema)),
};

export const ruleInternalSchema: Schema<Rule> = s.object<Rule>(ruleProperties, {
  additionalProperties: s.json(),
});

export const ruleSchema: Schema<Rule> = s.lazySchema(() =>
  s.object<Rule>(
    {
      ...ruleProperties,
      ruleName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("^[a-zA-Z0-9_]+$"))),
      actions: s.optional(s.array(s.lazy(() => actionSchema)).check(s.minLength(0), s.maxLength(10))),
      errorAction: s.optional(s.lazy(() => errorActionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
