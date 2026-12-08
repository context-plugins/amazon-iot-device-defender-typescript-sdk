import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Data used to transfer a certificate to an Amazon Web Services account. */
export type TransferData = {
  transferMessage?: string;
  rejectReason?: string;
  transferDate?: Date;
  acceptDate?: Date;
  rejectDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const transferDataProperties: s.Shape<TransferData> = {
  transferMessage: s.optional(s.string()),
  rejectReason: s.optional(s.string()),
  transferDate: s.optional(s.dateTime()),
  acceptDate: s.optional(s.dateTime()),
  rejectDate: s.optional(s.dateTime()),
};

export const transferDataInternalSchema: Schema<TransferData> = s.object<TransferData>(
  transferDataProperties,
  { additionalProperties: s.json() },
);

export const transferDataSchema: Schema<TransferData> = s.lazySchema(() =>
  s.object<TransferData>(
    {
      ...transferDataProperties,
      transferMessage: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
      rejectReason: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
