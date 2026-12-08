import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The name and ARN of a group. */
export type GroupNameAndArn = {
  groupName?: string;
  groupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const groupNameAndArnProperties: s.Shape<GroupNameAndArn> = {
  groupName: s.optional(s.string()),
  groupArn: s.optional(s.string()),
};

export const groupNameAndArnInternalSchema: Schema<GroupNameAndArn> = s.object<GroupNameAndArn>(
  groupNameAndArnProperties,
  { additionalProperties: s.json() },
);

export const groupNameAndArnSchema: Schema<GroupNameAndArn> = s.lazySchema(() =>
  s.object<GroupNameAndArn>(
    {
      ...groupNameAndArnProperties,
      groupName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
