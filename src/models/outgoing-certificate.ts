import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A certificate that has been transferred but not yet accepted. */
export type OutgoingCertificate = {
  certificateArn?: string;
  certificateId?: string;
  transferredTo?: string;
  transferDate?: Date;
  transferMessage?: string;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const outgoingCertificateProperties: s.Shape<OutgoingCertificate> = {
  certificateArn: s.optional(s.string()),
  certificateId: s.optional(s.string()),
  transferredTo: s.optional(s.string()),
  transferDate: s.optional(s.dateTime()),
  transferMessage: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
};

export const outgoingCertificateInternalSchema: Schema<OutgoingCertificate> = s.object<OutgoingCertificate>(
  outgoingCertificateProperties,
  { additionalProperties: s.json() },
);

export const outgoingCertificateSchema: Schema<OutgoingCertificate> = s.lazySchema(() =>
  s.object<OutgoingCertificate>(
    {
      ...outgoingCertificateProperties,
      certificateId: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
      transferredTo: s.optional(s.string().check(s.minLength(12), s.maxLength(12), s.pattern("[0-9]+"))),
      transferMessage: s.optional(s.string().check(s.maxLength(128), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
