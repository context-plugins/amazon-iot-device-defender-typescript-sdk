import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingAttributeInternalSchema,
  thingAttributeSchema,
  type ThingAttribute,
} from "./thing-attribute.js";

/** The output from the ListThings operation. */
export type ListThingsResponse = {
  things?: ThingAttribute[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingsResponseProperties: s.Shape<ListThingsResponse> = {
  things: s.optional(s.array(s.lazy(() => thingAttributeInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listThingsResponseInternalSchema: Schema<ListThingsResponse> = s.object<ListThingsResponse>(
  listThingsResponseProperties,
  { additionalProperties: s.json() },
);

export const listThingsResponseSchema: Schema<ListThingsResponse> = s.lazySchema(() =>
  s.object<ListThingsResponse>(
    {
      ...listThingsResponseProperties,
      things: s.optional(s.array(s.lazy(() => thingAttributeSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
