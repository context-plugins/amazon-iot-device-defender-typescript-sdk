import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output of the CreateThingType operation. */
export type CreateThingTypeResponse = {
  thingTypeName?: string;
  thingTypeArn?: string;
  thingTypeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createThingTypeResponseProperties: s.Shape<CreateThingTypeResponse> = {
  thingTypeName: s.optional(s.string()),
  thingTypeArn: s.optional(s.string()),
  thingTypeId: s.optional(s.string()),
};

export const createThingTypeResponseInternalSchema: Schema<CreateThingTypeResponse> =
  s.object<CreateThingTypeResponse>(createThingTypeResponseProperties, { additionalProperties: s.json() });

export const createThingTypeResponseSchema: Schema<CreateThingTypeResponse> = s.lazySchema(() =>
  s.object<CreateThingTypeResponse>(
    {
      ...createThingTypeResponseProperties,
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
