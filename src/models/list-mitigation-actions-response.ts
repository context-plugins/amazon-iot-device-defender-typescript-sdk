import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mitigationActionIdentifierInternalSchema,
  mitigationActionIdentifierSchema,
  type MitigationActionIdentifier,
} from "./mitigation-action-identifier.js";

export type ListMitigationActionsResponse = {
  actionIdentifiers?: MitigationActionIdentifier[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMitigationActionsResponseProperties: s.Shape<ListMitigationActionsResponse> = {
  actionIdentifiers: s.optional(s.array(s.lazy(() => mitigationActionIdentifierInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listMitigationActionsResponseInternalSchema: Schema<ListMitigationActionsResponse> =
  s.object<ListMitigationActionsResponse>(listMitigationActionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listMitigationActionsResponseSchema: Schema<ListMitigationActionsResponse> = s.lazySchema(() =>
  s.object<ListMitigationActionsResponse>(
    {
      ...listMitigationActionsResponseProperties,
      actionIdentifiers: s.optional(s.array(s.lazy(() => mitigationActionIdentifierSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
