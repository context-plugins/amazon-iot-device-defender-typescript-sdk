import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPropertyInternalSchema, userPropertySchema, type UserProperty } from "./user-property.js";

/**
 * Specifies MQTT Version 5.0 headers information. For more information, see <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html"> MQTT</a> from Amazon Web
 * Services IoT Core Developer Guide.
 */
export type MqttHeaders = {
  payloadFormatIndicator?: string;
  contentType?: string;
  responseTopic?: string;
  correlationData?: string;
  messageExpiry?: string;
  userProperties?: UserProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mqttHeadersProperties: s.Shape<MqttHeaders> = {
  payloadFormatIndicator: s.optional(s.string()),
  contentType: s.optional(s.string()),
  responseTopic: s.optional(s.string()),
  correlationData: s.optional(s.string()),
  messageExpiry: s.optional(s.string()),
  userProperties: s.optional(s.array(s.lazy(() => userPropertyInternalSchema))),
};

export const mqttHeadersInternalSchema: Schema<MqttHeaders> = s.object<MqttHeaders>(mqttHeadersProperties, {
  additionalProperties: s.json(),
});

export const mqttHeadersSchema: Schema<MqttHeaders> = s.lazySchema(() =>
  s.object<MqttHeaders>(
    {
      ...mqttHeadersProperties,
      payloadFormatIndicator: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      contentType: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      responseTopic: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      correlationData: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      messageExpiry: s.optional(s.string().check(s.minLength(0), s.maxLength(1024))),
      userProperties: s.optional(
        s.array(s.lazy(() => userPropertySchema)).check(s.minLength(1), s.maxLength(100)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
