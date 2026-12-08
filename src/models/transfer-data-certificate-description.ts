import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransferDataCertificateDescription = {
  transferMessage?: string;
  rejectReason?: string;
  transferDate?: Date;
  acceptDate?: Date;
  rejectDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const transferDataCertificateDescriptionProperties: s.Shape<TransferDataCertificateDescription> = {
  transferMessage: s.optional(s.string()),
  rejectReason: s.optional(s.string()),
  transferDate: s.optional(s.dateTime()),
  acceptDate: s.optional(s.dateTime()),
  rejectDate: s.optional(s.dateTime()),
};

export const transferDataCertificateDescriptionInternalSchema: Schema<TransferDataCertificateDescription> =
  s.object<TransferDataCertificateDescription>(transferDataCertificateDescriptionProperties, {
    additionalProperties: s.json(),
  });

export const transferDataCertificateDescriptionSchema: Schema<TransferDataCertificateDescription> =
  s.lazySchema(() =>
    s.object<TransferDataCertificateDescription>(
      {
        ...transferDataCertificateDescriptionProperties,
        transferMessage: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
        rejectReason: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
      },
      { additionalProperties: s.json() },
    ),
  );
