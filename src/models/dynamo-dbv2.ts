import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { putItemSchema, type PutItem } from "./put-item.js";

export type DynamoDBv2 = {
  roleArn: string;
  putItem: PutItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDBv2Schema: Schema<DynamoDBv2> = s.object<DynamoDBv2>(
  {
    roleArn: s.string(),
    putItem: putItemSchema,
  },
  { additionalProperties: s.json() },
);
