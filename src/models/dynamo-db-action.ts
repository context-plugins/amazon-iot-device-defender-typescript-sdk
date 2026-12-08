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

/**
 * <p>Describes an action to write to a DynamoDB table.</p> <p>The <code>tableName</code>,
 * <code>hashKeyField</code>, and <code>rangeKeyField</code> values must match the values used when
 * you created the table.</p> <p>The <code>hashKeyValue</code> and <code>rangeKeyvalue</code> fields
 * use a substitution template syntax. These templates provide data at runtime. The syntax is as
 * follows: ${<i>sql-expression</i>}.</p> <p>You can specify any valid expression in a WHERE or
 * SELECT clause, including JSON properties, comparisons, calculations, and functions. For example,
 * the following field uses the third level of the topic:</p> <p> <code>"hashKeyValue":
 * "${topic(3)}"</code> </p> <p>The following field uses the timestamp:</p> <p>
 * <code>"rangeKeyValue": "${timestamp()}"</code> </p>
 */
export type DynamoDbAction = {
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

export const dynamoDbActionSchema: Schema<DynamoDbAction> = s.object<DynamoDbAction>(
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
