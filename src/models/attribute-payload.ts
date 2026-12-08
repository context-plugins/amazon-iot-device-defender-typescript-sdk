import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";

/** The attribute payload. */
export type AttributePayload = {
  attributes?: Attributes;
  merge?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const attributePayloadProperties: s.Shape<AttributePayload> = {
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
  merge: s.optional(s.boolean()),
};

export const attributePayloadInternalSchema: Schema<AttributePayload> = s.object<AttributePayload>(
  attributePayloadProperties,
  { additionalProperties: s.json() },
);

export const attributePayloadSchema: Schema<AttributePayload> = s.lazySchema(() =>
  s.object<AttributePayload>(
    {
      ...attributePayloadProperties,
      attributes: s.optional(s.lazy(() => attributesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
