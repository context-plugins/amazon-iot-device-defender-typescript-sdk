import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relatedResourceInternalSchema,
  relatedResourceSchema,
  type RelatedResource,
} from "./related-resource.js";

export type ListRelatedResourcesForAuditFindingResponse = {
  relatedResources?: RelatedResource[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRelatedResourcesForAuditFindingResponseProperties: s.Shape<ListRelatedResourcesForAuditFindingResponse> =
  {
    relatedResources: s.optional(s.array(s.lazy(() => relatedResourceInternalSchema))),
    nextToken: s.optional(s.string()),
  };

export const listRelatedResourcesForAuditFindingResponseInternalSchema: Schema<ListRelatedResourcesForAuditFindingResponse> =
  s.object<ListRelatedResourcesForAuditFindingResponse>(
    listRelatedResourcesForAuditFindingResponseProperties,
    { additionalProperties: s.json() },
  );

export const listRelatedResourcesForAuditFindingResponseSchema: Schema<ListRelatedResourcesForAuditFindingResponse> =
  s.lazySchema(() =>
    s.object<ListRelatedResourcesForAuditFindingResponse>(
      {
        ...listRelatedResourcesForAuditFindingResponseProperties,
        relatedResources: s.optional(s.array(s.lazy(() => relatedResourceSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
