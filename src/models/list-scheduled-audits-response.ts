import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledAuditMetadataInternalSchema,
  scheduledAuditMetadataSchema,
  type ScheduledAuditMetadata,
} from "./scheduled-audit-metadata.js";

export type ListScheduledAuditsResponse = {
  scheduledAudits?: ScheduledAuditMetadata[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listScheduledAuditsResponseProperties: s.Shape<ListScheduledAuditsResponse> = {
  scheduledAudits: s.optional(s.array(s.lazy(() => scheduledAuditMetadataInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listScheduledAuditsResponseInternalSchema: Schema<ListScheduledAuditsResponse> =
  s.object<ListScheduledAuditsResponse>(listScheduledAuditsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listScheduledAuditsResponseSchema: Schema<ListScheduledAuditsResponse> = s.lazySchema(() =>
  s.object<ListScheduledAuditsResponse>(
    {
      ...listScheduledAuditsResponseProperties,
      scheduledAudits: s.optional(s.array(s.lazy(() => scheduledAuditMetadataSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
