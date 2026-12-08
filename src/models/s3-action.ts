import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cannedAccessControlListVariantYqpsasSchema,
  type CannedAccessControlListVariantYqpsas,
} from "./canned-access-control-list-variant-yqpsas.js";

/** Describes an action to write data to an Amazon S3 bucket. */
export type S3Action = {
  roleArn: string;
  bucketName: string;
  key: string;
  cannedAcl?: CannedAccessControlListVariantYqpsas;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ActionSchema: Schema<S3Action> = s.object<S3Action>(
  {
    roleArn: s.string(),
    bucketName: s.string(),
    key: s.string(),
    cannedAcl: s.optional(s.lazy(() => cannedAccessControlListVariantYqpsasSchema)),
  },
  { additionalProperties: s.json() },
);
