import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type TagsRequest = {
  /** The ARN of the resource. */
  resourceArn: string;
  /** The new or modified tags for the resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tagsRequestProperties: s.Shape<TagsRequest> = {
  resourceArn: s.string(),
  tags: s.array(s.lazy(() => tagInternalSchema)),
};

export const tagsRequestInternalSchema: Schema<TagsRequest> = s.object<TagsRequest>(tagsRequestProperties, {
  additionalProperties: s.json(),
});

export const tagsRequestSchema: Schema<TagsRequest> = s.lazySchema(() =>
  s.object<TagsRequest>(
    {
      ...tagsRequestProperties,
      tags: s.array(s.lazy(() => tagSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
