import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";
import { connectivitySchema, type Connectivity } from "./connectivity.js";

/** The thing search index document. */
export type ThingDocument = {
  thingName?: string;
  thingId?: string;
  thingTypeName?: string;
  thingGroupNames?: string[];
  attributes?: Attributes;
  shadow?: string;
  deviceDefender?: string;
  connectivity?: Connectivity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingDocumentProperties: s.Shape<ThingDocument> = {
  thingName: s.optional(s.string()),
  thingId: s.optional(s.string()),
  thingTypeName: s.optional(s.string()),
  thingGroupNames: s.optional(s.array(s.string())),
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
  shadow: s.optional(s.string()),
  deviceDefender: s.optional(s.string()),
  connectivity: s.optional(s.lazy(() => connectivitySchema)),
};

export const thingDocumentInternalSchema: Schema<ThingDocument> = s.object<ThingDocument>(
  thingDocumentProperties,
  { additionalProperties: s.json() },
);

export const thingDocumentSchema: Schema<ThingDocument> = s.lazySchema(() =>
  s.object<ThingDocument>(
    {
      ...thingDocumentProperties,
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingGroupNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
      attributes: s.optional(s.lazy(() => attributesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
