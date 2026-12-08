import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type ListTagsForResourceResponse = {
  tags?: Tag[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTagsForResourceResponseProperties: s.Shape<ListTagsForResourceResponse> = {
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listTagsForResourceResponseInternalSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(listTagsForResourceResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> = s.lazySchema(() =>
  s.object<ListTagsForResourceResponse>(
    {
      ...listTagsForResourceResponseProperties,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
