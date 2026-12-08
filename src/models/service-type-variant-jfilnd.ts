import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of service delivered by the endpoint. */
export const ServiceTypeVariantJfilnd = {
  Data: "DATA",
  CredentialProvider: "CREDENTIAL_PROVIDER",
  Jobs: "JOBS",
} as const;
export type ServiceTypeVariantJfilnd =
  | (typeof ServiceTypeVariantJfilnd)[keyof typeof ServiceTypeVariantJfilnd]
  | (string & {});

export const serviceTypeVariantJfilndSchema: EnumSchema<ServiceTypeVariantJfilnd> =
  s.enumOf<ServiceTypeVariantJfilnd>(ServiceTypeVariantJfilnd);
