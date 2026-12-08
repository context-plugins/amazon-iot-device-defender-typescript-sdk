import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  thingTypeDefinitionInternalSchema,
  thingTypeDefinitionSchema,
  type ThingTypeDefinition,
} from "./thing-type-definition.js";

/** The output for the ListThingTypes operation. */
export type ListThingTypesResponse = {
  thingTypes?: ThingTypeDefinition[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingTypesResponseProperties: s.Shape<ListThingTypesResponse> = {
  thingTypes: s.optional(s.array(s.lazy(() => thingTypeDefinitionInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listThingTypesResponseInternalSchema: Schema<ListThingTypesResponse> =
  s.object<ListThingTypesResponse>(listThingTypesResponseProperties, { additionalProperties: s.json() });

export const listThingTypesResponseSchema: Schema<ListThingTypesResponse> = s.lazySchema(() =>
  s.object<ListThingTypesResponse>(
    {
      ...listThingTypesResponseProperties,
      thingTypes: s.optional(s.array(s.lazy(() => thingTypeDefinitionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
