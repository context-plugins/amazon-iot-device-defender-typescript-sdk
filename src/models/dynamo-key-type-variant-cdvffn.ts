import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The range key type. Valid values are "STRING" or "NUMBER" */
export const DynamoKeyTypeVariantCdvffn = {
  String: "STRING",
  Number: "NUMBER",
} as const;
export type DynamoKeyTypeVariantCdvffn =
  | (typeof DynamoKeyTypeVariantCdvffn)[keyof typeof DynamoKeyTypeVariantCdvffn]
  | (string & {});

export const dynamoKeyTypeVariantCdvffnSchema: EnumSchema<DynamoKeyTypeVariantCdvffn> =
  s.enumOf<DynamoKeyTypeVariantCdvffn>(DynamoKeyTypeVariantCdvffn);
