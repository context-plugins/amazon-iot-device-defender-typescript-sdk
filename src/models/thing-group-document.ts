import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";

/** The thing group search index document. */
export type ThingGroupDocument = {
  thingGroupName?: string;
  thingGroupId?: string;
  thingGroupDescription?: string;
  attributes?: Attributes;
  parentGroupNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupDocumentProperties: s.Shape<ThingGroupDocument> = {
  thingGroupName: s.optional(s.string()),
  thingGroupId: s.optional(s.string()),
  thingGroupDescription: s.optional(s.string()),
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
  parentGroupNames: s.optional(s.array(s.string())),
};

export const thingGroupDocumentInternalSchema: Schema<ThingGroupDocument> = s.object<ThingGroupDocument>(
  thingGroupDocumentProperties,
  { additionalProperties: s.json() },
);

export const thingGroupDocumentSchema: Schema<ThingGroupDocument> = s.lazySchema(() =>
  s.object<ThingGroupDocument>(
    {
      ...thingGroupDocumentProperties,
      thingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      thingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
      thingGroupDescription: s.optional(s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*"))),
      attributes: s.optional(s.lazy(() => attributesSchema)),
      parentGroupNames: s.optional(
        s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
