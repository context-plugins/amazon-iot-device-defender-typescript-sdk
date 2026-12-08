import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the field. */
export const FieldTypeField = {
  Number: "Number",
  String: "String",
  Boolean: "Boolean",
} as const;
export type FieldTypeField = (typeof FieldTypeField)[keyof typeof FieldTypeField] | (string & {});

export const fieldTypeFieldSchema: EnumSchema<FieldTypeField> = s.enumOf<FieldTypeField>(FieldTypeField);
