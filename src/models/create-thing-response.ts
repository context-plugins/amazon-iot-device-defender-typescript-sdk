import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output of the CreateThing operation. */
export type CreateThingResponse = {
  thingName?: string;
  thingArn?: string;
  thingId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createThingResponseProperties: s.Shape<CreateThingResponse> = {
  thingName: s.optional(s.string()),
  thingArn: s.optional(s.string()),
  thingId: s.optional(s.string()),
};

export const createThingResponseInternalSchema: Schema<CreateThingResponse> = s.object<CreateThingResponse>(
  createThingResponseProperties,
  { additionalProperties: s.json() },
);

export const createThingResponseSchema: Schema<CreateThingResponse> = s.lazySchema(() =>
  s.object<CreateThingResponse>(
    {
      ...createThingResponseProperties,
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
    },
    { additionalProperties: s.json() },
  ),
);
