import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dynamoKeyTypeVariantCdvffnSchema,
  type DynamoKeyTypeVariantCdvffn,
} from "./dynamo-key-type-variant-cdvffn.js";
import {
  dynamoKeyTypeVariantLxtxoaSchema,
  type DynamoKeyTypeVariantLxtxoa,
} from "./dynamo-key-type-variant-lxtxoa.js";

export type DynamoDb = {
  tableName: string;
  roleArn: string;
  operation?: string;
  hashKeyField: string;
  hashKeyValue: string;
  hashKeyType?: DynamoKeyTypeVariantLxtxoa;
  rangeKeyField?: string;
  rangeKeyValue?: string;
  rangeKeyType?: DynamoKeyTypeVariantCdvffn;
  payloadField?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbSchema: Schema<DynamoDb> = s.object<DynamoDb>(
  {
    tableName: s.string(),
    roleArn: s.string(),
    operation: s.optional(s.string()),
    hashKeyField: s.string(),
    hashKeyValue: s.string(),
    hashKeyType: s.optional(s.lazy(() => dynamoKeyTypeVariantLxtxoaSchema)),
    rangeKeyField: s.optional(s.string()),
    rangeKeyValue: s.optional(s.string()),
    rangeKeyType: s.optional(s.lazy(() => dynamoKeyTypeVariantCdvffnSchema)),
    payloadField: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
