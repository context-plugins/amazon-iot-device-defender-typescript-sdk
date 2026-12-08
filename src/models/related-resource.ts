import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalInfoSchema, type AdditionalInfo } from "./additional-info.js";
import {
  resourceIdentifierVariantXkyjpsInternalSchema,
  resourceIdentifierVariantXkyjpsSchema,
  type ResourceIdentifierVariantXkyjps,
} from "./resource-identifier-variant-xkyjps.js";
import {
  resourceTypeRelatedResourceSchema,
  type ResourceTypeRelatedResource,
} from "./resource-type-related-resource.js";

/** Information about a related resource. */
export type RelatedResource = {
  resourceType?: ResourceTypeRelatedResource;
  resourceIdentifier?: ResourceIdentifierVariantXkyjps;
  additionalInfo?: AdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const relatedResourceProperties: s.Shape<RelatedResource> = {
  resourceType: s.optional(s.lazy(() => resourceTypeRelatedResourceSchema)),
  resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierVariantXkyjpsInternalSchema)),
  additionalInfo: s.optional(s.lazy(() => additionalInfoSchema)),
};

export const relatedResourceInternalSchema: Schema<RelatedResource> = s.object<RelatedResource>(
  relatedResourceProperties,
  { additionalProperties: s.json() },
);

export const relatedResourceSchema: Schema<RelatedResource> = s.lazySchema(() =>
  s.object<RelatedResource>(
    {
      ...relatedResourceProperties,
      resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierVariantXkyjpsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
