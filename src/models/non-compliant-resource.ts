import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalInfoSchema, type AdditionalInfo } from "./additional-info.js";
import {
  resourceIdentifierVariantXkyjpsInternalSchema,
  resourceIdentifierVariantXkyjpsSchema,
  type ResourceIdentifierVariantXkyjps,
} from "./resource-identifier-variant-xkyjps.js";
import {
  resourceTypeNonCompliantResourceSchema,
  type ResourceTypeNonCompliantResource,
} from "./resource-type-non-compliant-resource.js";

/** Information about the resource that was noncompliant with the audit check. */
export type NonCompliantResource = {
  resourceType?: ResourceTypeNonCompliantResource;
  resourceIdentifier?: ResourceIdentifierVariantXkyjps;
  additionalInfo?: AdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const nonCompliantResourceProperties: s.Shape<NonCompliantResource> = {
  resourceType: s.optional(s.lazy(() => resourceTypeNonCompliantResourceSchema)),
  resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierVariantXkyjpsInternalSchema)),
  additionalInfo: s.optional(s.lazy(() => additionalInfoSchema)),
};

export const nonCompliantResourceInternalSchema: Schema<NonCompliantResource> =
  s.object<NonCompliantResource>(nonCompliantResourceProperties, { additionalProperties: s.json() });

export const nonCompliantResourceSchema: Schema<NonCompliantResource> = s.lazySchema(() =>
  s.object<NonCompliantResource>(
    {
      ...nonCompliantResourceProperties,
      resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierVariantXkyjpsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
