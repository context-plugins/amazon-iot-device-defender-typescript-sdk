import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudwatchAlarmSchema, type CloudwatchAlarm } from "./cloudwatch-alarm.js";
import { cloudwatchLogsSchema, type CloudwatchLogs } from "./cloudwatch-logs.js";
import { cloudwatchMetricSchema, type CloudwatchMetric } from "./cloudwatch-metric.js";
import { dynamoDbSchema, type DynamoDb } from "./dynamo-db.js";
import { dynamoDBv2Schema, type DynamoDBv2 } from "./dynamo-dbv2.js";
import { elasticsearchInternalSchema, elasticsearchSchema, type Elasticsearch } from "./elasticsearch.js";
import { firehoseInternalSchema, firehoseSchema, type Firehose } from "./firehose.js";
import { httpInternalSchema, httpSchema, type Http } from "./http.js";
import { iotAnalyticsSchema, type IotAnalytics } from "./iot-analytics.js";
import { iotEventsInternalSchema, iotEventsSchema, type IotEvents } from "./iot-events.js";
import { iotSiteWiseInternalSchema, iotSiteWiseSchema, type IotSiteWise } from "./iot-site-wise.js";
import { kafkaSchema, type Kafka } from "./kafka.js";
import { kinesisSchema, type Kinesis } from "./kinesis.js";
import { lambdaSchema, type Lambda } from "./lambda.js";
import { locationSchema, type Location } from "./location.js";
import { openSearchInternalSchema, openSearchSchema, type OpenSearch } from "./open-search.js";
import { republishInternalSchema, republishSchema, type Republish } from "./republish.js";
import { s3Schema, type S3 } from "./s3.js";
import { salesforceInternalSchema, salesforceSchema, type Salesforce } from "./salesforce.js";
import { snsSchema, type Sns } from "./sns.js";
import { sqsSchema, type Sqs } from "./sqs.js";
import { stepFunctionsSchema, type StepFunctions } from "./step-functions.js";
import { timestreamInternalSchema, timestreamSchema, type Timestream } from "./timestream.js";

export type ErrorAction = {
  dynamoDb?: DynamoDb;
  dynamoDBv2?: DynamoDBv2;
  lambda?: Lambda;
  sns?: Sns;
  sqs?: Sqs;
  kinesis?: Kinesis;
  republish?: Republish;
  s3?: S3;
  firehose?: Firehose;
  cloudwatchMetric?: CloudwatchMetric;
  cloudwatchAlarm?: CloudwatchAlarm;
  cloudwatchLogs?: CloudwatchLogs;
  elasticsearch?: Elasticsearch;
  salesforce?: Salesforce;
  iotAnalytics?: IotAnalytics;
  iotEvents?: IotEvents;
  iotSiteWise?: IotSiteWise;
  stepFunctions?: StepFunctions;
  timestream?: Timestream;
  http?: Http;
  kafka?: Kafka;
  openSearch?: OpenSearch;
  location?: Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorActionProperties: s.Shape<ErrorAction> = {
  dynamoDb: s.optional(s.lazy(() => dynamoDbSchema)),
  dynamoDBv2: s.optional(s.lazy(() => dynamoDBv2Schema)),
  lambda: s.optional(s.lazy(() => lambdaSchema)),
  sns: s.optional(s.lazy(() => snsSchema)),
  sqs: s.optional(s.lazy(() => sqsSchema)),
  kinesis: s.optional(s.lazy(() => kinesisSchema)),
  republish: s.optional(s.lazy(() => republishInternalSchema)),
  s3: s.optional(s.lazy(() => s3Schema)),
  firehose: s.optional(s.lazy(() => firehoseInternalSchema)),
  cloudwatchMetric: s.optional(s.lazy(() => cloudwatchMetricSchema)),
  cloudwatchAlarm: s.optional(s.lazy(() => cloudwatchAlarmSchema)),
  cloudwatchLogs: s.optional(s.lazy(() => cloudwatchLogsSchema)),
  elasticsearch: s.optional(s.lazy(() => elasticsearchInternalSchema)),
  salesforce: s.optional(s.lazy(() => salesforceInternalSchema)),
  iotAnalytics: s.optional(s.lazy(() => iotAnalyticsSchema)),
  iotEvents: s.optional(s.lazy(() => iotEventsInternalSchema)),
  iotSiteWise: s.optional(s.lazy(() => iotSiteWiseInternalSchema)),
  stepFunctions: s.optional(s.lazy(() => stepFunctionsSchema)),
  timestream: s.optional(s.lazy(() => timestreamInternalSchema)),
  http: s.optional(s.lazy(() => httpInternalSchema)),
  kafka: s.optional(s.lazy(() => kafkaSchema)),
  openSearch: s.optional(s.lazy(() => openSearchInternalSchema)),
  location: s.optional(s.lazy(() => locationSchema)),
  _keysMap: {
    dynamoDb: "dynamoDB",
  },
};

export const errorActionInternalSchema: Schema<ErrorAction> = s.object<ErrorAction>(errorActionProperties, {
  additionalProperties: s.json(),
});

export const errorActionSchema: Schema<ErrorAction> = s.lazySchema(() =>
  s.object<ErrorAction>(
    {
      ...errorActionProperties,
      republish: s.optional(s.lazy(() => republishSchema)),
      firehose: s.optional(s.lazy(() => firehoseSchema)),
      elasticsearch: s.optional(s.lazy(() => elasticsearchSchema)),
      salesforce: s.optional(s.lazy(() => salesforceSchema)),
      iotEvents: s.optional(s.lazy(() => iotEventsSchema)),
      iotSiteWise: s.optional(s.lazy(() => iotSiteWiseSchema)),
      timestream: s.optional(s.lazy(() => timestreamSchema)),
      http: s.optional(s.lazy(() => httpSchema)),
      openSearch: s.optional(s.lazy(() => openSearchSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
