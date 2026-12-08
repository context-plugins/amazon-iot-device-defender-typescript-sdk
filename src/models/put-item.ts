import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutItem = {
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putItemSchema: Schema<PutItem> = s.object<PutItem>(
  {
    tableName: s.string(),
  },
  { additionalProperties: s.json() },
);
