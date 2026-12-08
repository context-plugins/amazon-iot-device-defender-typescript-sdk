import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Specifies the MQTT context to use for the test authorizer request */
export type MqttContext = {
  username?: string;
  password?: string;
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mqttContextProperties: s.Shape<MqttContext> = {
  username: s.optional(s.string()),
  password: s.optional(s.string()),
  clientId: s.optional(s.string()),
};

export const mqttContextInternalSchema: Schema<MqttContext> = s.object<MqttContext>(mqttContextProperties, {
  additionalProperties: s.json(),
});

export const mqttContextSchema: Schema<MqttContext> = s.lazySchema(() =>
  s.object<MqttContext>(
    {
      ...mqttContextProperties,
      username: s.optional(s.string().check(s.minLength(1), s.maxLength(65535), s.pattern("[\\s\\S]*"))),
      password: s.optional(s.string().check(s.minLength(1), s.maxLength(65535))),
      clientId: s.optional(s.string().check(s.minLength(1), s.maxLength(65535), s.pattern("[\\s\\S]*"))),
    },
    { additionalProperties: s.json() },
  ),
);
