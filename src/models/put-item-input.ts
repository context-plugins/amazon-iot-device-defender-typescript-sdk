import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The input for the DynamoActionVS action that specifies the DynamoDB table to which the message
 * data will be written.
 */
export type PutItemInput = {
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putItemInputSchema: Schema<PutItemInput> = s.object<PutItemInput>(
  {
    tableName: s.string(),
  },
  { additionalProperties: s.json() },
);
