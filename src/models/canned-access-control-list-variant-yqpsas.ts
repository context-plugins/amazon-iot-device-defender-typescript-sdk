import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon S3 canned ACL that controls access to the object identified by the object key. For
 * more information, see <a
 * href="https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl">S3 canned
 * ACLs</a>.
 */
export const CannedAccessControlListVariantYqpsas = {
  Private: "private",
  PublicRead: "public-read",
  PublicReadWrite: "public-read-write",
  AwsExecRead: "aws-exec-read",
  AuthenticatedRead: "authenticated-read",
  BucketOwnerRead: "bucket-owner-read",
  BucketOwnerFullControl: "bucket-owner-full-control",
  LogDeliveryWrite: "log-delivery-write",
} as const;
export type CannedAccessControlListVariantYqpsas =
  | (typeof CannedAccessControlListVariantYqpsas)[keyof typeof CannedAccessControlListVariantYqpsas]
  | (string & {});

export const cannedAccessControlListVariantYqpsasSchema: EnumSchema<CannedAccessControlListVariantYqpsas> =
  s.enumOf<CannedAccessControlListVariantYqpsas>(CannedAccessControlListVariantYqpsas);
