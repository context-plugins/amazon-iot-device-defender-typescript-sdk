import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ModelStatus = {
  PendingBuild: "PENDING_BUILD",
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type ModelStatus = (typeof ModelStatus)[keyof typeof ModelStatus] | (string & {});

export const modelStatusSchema: EnumSchema<ModelStatus> = s.enumOf<ModelStatus>(ModelStatus);
