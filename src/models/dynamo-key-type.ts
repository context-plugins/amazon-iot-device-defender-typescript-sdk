import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DynamoKeyType = {
  String: "STRING",
  Number: "NUMBER",
} as const;
export type DynamoKeyType = (typeof DynamoKeyType)[keyof typeof DynamoKeyType] | (string & {});

export const dynamoKeyTypeSchema: EnumSchema<DynamoKeyType> = s.enumOf<DynamoKeyType>(DynamoKeyType);
