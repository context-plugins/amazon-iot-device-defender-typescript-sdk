import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The output from the GetRegistrationCode operation. */
export type GetRegistrationCodeResponse = {
  registrationCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getRegistrationCodeResponseProperties: s.Shape<GetRegistrationCodeResponse> = {
  registrationCode: s.optional(s.string()),
};

export const getRegistrationCodeResponseInternalSchema: Schema<GetRegistrationCodeResponse> =
  s.object<GetRegistrationCodeResponse>(getRegistrationCodeResponseProperties, {
    additionalProperties: s.json(),
  });

export const getRegistrationCodeResponseSchema: Schema<GetRegistrationCodeResponse> = s.lazySchema(() =>
  s.object<GetRegistrationCodeResponse>(
    {
      ...getRegistrationCodeResponseProperties,
      registrationCode: s.optional(
        s.string().check(s.minLength(64), s.maxLength(64), s.pattern("(0x)?[a-fA-F0-9]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
