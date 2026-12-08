import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldTypeFieldSchema, type FieldTypeField } from "./field-type-field.js";

/** Describes the name and data type at a field. */
export type Field = {
  name?: string;
  type?: FieldTypeField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchema: Schema<Field> = s.object<Field>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => fieldTypeFieldSchema)),
  },
  { additionalProperties: s.json() },
);
