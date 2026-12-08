import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CannedAccessControlList = {
  Private: "private",
  PublicRead: "public-read",
  PublicReadWrite: "public-read-write",
  AwsExecRead: "aws-exec-read",
  AuthenticatedRead: "authenticated-read",
  BucketOwnerRead: "bucket-owner-read",
  BucketOwnerFullControl: "bucket-owner-full-control",
  LogDeliveryWrite: "log-delivery-write",
} as const;
export type CannedAccessControlList =
  | (typeof CannedAccessControlList)[keyof typeof CannedAccessControlList]
  | (string & {});

export const cannedAccessControlListSchema: EnumSchema<CannedAccessControlList> =
  s.enumOf<CannedAccessControlList>(CannedAccessControlList);
