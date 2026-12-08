import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { putItemSchema, type PutItem } from "./put-item.js";

/**
 * <p>Describes an action to write to a DynamoDB table.</p> <p>This DynamoDB action writes each
 * attribute in the message payload into it's own column in the DynamoDB table.</p>
 */
export type DynamoDBv2Action = {
  roleArn: string;
  putItem: PutItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDBv2ActionSchema: Schema<DynamoDBv2Action> = s.object<DynamoDBv2Action>(
  {
    roleArn: s.string(),
    putItem: putItemSchema,
  },
  { additionalProperties: s.json() },
);
