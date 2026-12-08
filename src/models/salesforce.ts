import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Salesforce = {
  token: string;
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const salesforceProperties: s.Shape<Salesforce> = {
  token: s.string(),
  url: s.string(),
};

export const salesforceInternalSchema: Schema<Salesforce> = s.object<Salesforce>(salesforceProperties, {
  additionalProperties: s.json(),
});

export const salesforceSchema: Schema<Salesforce> = s.lazySchema(() =>
  s.object<Salesforce>(
    {
      ...salesforceProperties,
      token: s.string().check(s.minLength(40)),
      url: s
        .string()
        .check(
          s.maxLength(2000),
          s.pattern(
            "https://ingestion-[a-zA-Z0-9]{1,12}\\.[a-zA-Z0-9]+\\.((sfdc-matrix\\.net)|(sfdcnow\\.com))/streams/\\w{1,20}/\\w{1,20}/event",
          ),
        ),
    },
    { additionalProperties: s.json() },
  ),
);
