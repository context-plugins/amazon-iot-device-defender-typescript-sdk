import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hash key type. Valid values are "STRING" or "NUMBER" */
export const DynamoKeyTypeVariantLxtxoa = {
  String: "STRING",
  Number: "NUMBER",
} as const;
export type DynamoKeyTypeVariantLxtxoa =
  | (typeof DynamoKeyTypeVariantLxtxoa)[keyof typeof DynamoKeyTypeVariantLxtxoa]
  | (string & {});

export const dynamoKeyTypeVariantLxtxoaSchema: EnumSchema<DynamoKeyTypeVariantLxtxoa> =
  s.enumOf<DynamoKeyTypeVariantLxtxoa>(DynamoKeyTypeVariantLxtxoa);
