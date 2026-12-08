import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Information that identifies a mitigation action. This information is returned by
 * ListMitigationActions.
 */
export type MitigationActionIdentifier = {
  actionName?: string;
  actionArn?: string;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mitigationActionIdentifierProperties: s.Shape<MitigationActionIdentifier> = {
  actionName: s.optional(s.string()),
  actionArn: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
};

export const mitigationActionIdentifierInternalSchema: Schema<MitigationActionIdentifier> =
  s.object<MitigationActionIdentifier>(mitigationActionIdentifierProperties, {
    additionalProperties: s.json(),
  });

export const mitigationActionIdentifierSchema: Schema<MitigationActionIdentifier> = s.lazySchema(() =>
  s.object<MitigationActionIdentifier>(
    {
      ...mitigationActionIdentifierProperties,
      actionName: s.optional(s.string().check(s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
