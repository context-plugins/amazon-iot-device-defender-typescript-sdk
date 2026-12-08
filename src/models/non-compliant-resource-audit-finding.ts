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

export type NonCompliantResourceAuditFinding = {
  resourceType?: ResourceTypeNonCompliantResource;
  resourceIdentifier?: ResourceIdentifierVariantXkyjps;
  additionalInfo?: AdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const nonCompliantResourceAuditFindingProperties: s.Shape<NonCompliantResourceAuditFinding> = {
  resourceType: s.optional(s.lazy(() => resourceTypeNonCompliantResourceSchema)),
  resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierVariantXkyjpsInternalSchema)),
  additionalInfo: s.optional(s.lazy(() => additionalInfoSchema)),
};

export const nonCompliantResourceAuditFindingInternalSchema: Schema<NonCompliantResourceAuditFinding> =
  s.object<NonCompliantResourceAuditFinding>(nonCompliantResourceAuditFindingProperties, {
    additionalProperties: s.json(),
  });

export const nonCompliantResourceAuditFindingSchema: Schema<NonCompliantResourceAuditFinding> = s.lazySchema(
  () =>
    s.object<NonCompliantResourceAuditFinding>(
      {
        ...nonCompliantResourceAuditFindingProperties,
        resourceIdentifier: s.optional(s.lazy(() => resourceIdentifierVariantXkyjpsSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
