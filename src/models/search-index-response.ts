import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { thingDocumentInternalSchema, thingDocumentSchema, type ThingDocument } from "./thing-document.js";
import {
  thingGroupDocumentInternalSchema,
  thingGroupDocumentSchema,
  type ThingGroupDocument,
} from "./thing-group-document.js";

export type SearchIndexResponse = {
  nextToken?: string;
  things?: ThingDocument[];
  thingGroups?: ThingGroupDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchIndexResponseProperties: s.Shape<SearchIndexResponse> = {
  nextToken: s.optional(s.string()),
  things: s.optional(s.array(s.lazy(() => thingDocumentInternalSchema))),
  thingGroups: s.optional(s.array(s.lazy(() => thingGroupDocumentInternalSchema))),
};

export const searchIndexResponseInternalSchema: Schema<SearchIndexResponse> = s.object<SearchIndexResponse>(
  searchIndexResponseProperties,
  { additionalProperties: s.json() },
);

export const searchIndexResponseSchema: Schema<SearchIndexResponse> = s.lazySchema(() =>
  s.object<SearchIndexResponse>(
    {
      ...searchIndexResponseProperties,
      things: s.optional(s.array(s.lazy(() => thingDocumentSchema))),
      thingGroups: s.optional(s.array(s.lazy(() => thingGroupDocumentSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
