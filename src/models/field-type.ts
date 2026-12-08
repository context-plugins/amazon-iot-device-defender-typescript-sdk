import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FieldType = {
  Number: "Number",
  String: "String",
  Boolean: "Boolean",
} as const;
export type FieldType = (typeof FieldType)[keyof typeof FieldType] | (string & {});

export const fieldTypeSchema: EnumSchema<FieldType> = s.enumOf<FieldType>(FieldType);
