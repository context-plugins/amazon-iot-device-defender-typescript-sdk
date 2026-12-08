import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ThingsRequestRegisterThing = {
  /**
   * The provisioning template. See <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning
   * Devices That Have Device Certificates</a> for more information.
   */
  templateBody: string;
  /**
   * The parameters for provisioning a thing. See <a
   * href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning
   * Templates</a> for more information.
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingsRequestRegisterThingProperties: s.Shape<ThingsRequestRegisterThing> = {
  templateBody: s.string(),
  parameters: s.optional(s.record(s.string(), s.string())),
};

export const thingsRequestRegisterThingInternalSchema: Schema<ThingsRequestRegisterThing> =
  s.object<ThingsRequestRegisterThing>(thingsRequestRegisterThingProperties, {
    additionalProperties: s.json(),
  });

export const thingsRequestRegisterThingSchema: Schema<ThingsRequestRegisterThing> = s.lazySchema(() =>
  s.object<ThingsRequestRegisterThing>(
    {
      ...thingsRequestRegisterThingProperties,
      templateBody: s.string().check(s.minLength(0), s.maxLength(10240), s.pattern("[\\s\\S]*")),
      parameters: s.optional(
        s.record(s.string(), s.string().check(s.minLength(0), s.maxLength(4096), s.pattern("[\\s\\S]*"))),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
