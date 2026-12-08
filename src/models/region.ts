import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Region = {
  UsEast1: "us-east-1",
  UsEast2: "us-east-2",
  UsWest1: "us-west-1",
  UsWest2: "us-west-2",
  UsGovWest1: "us-gov-west-1",
  UsGovEast1: "us-gov-east-1",
  CaCentral1: "ca-central-1",
  EuNorth1: "eu-north-1",
  EuWest1: "eu-west-1",
  EuWest2: "eu-west-2",
  EuWest3: "eu-west-3",
  EuCentral1: "eu-central-1",
  EuSouth1: "eu-south-1",
  AfSouth1: "af-south-1",
  ApNortheast1: "ap-northeast-1",
  ApNortheast2: "ap-northeast-2",
  ApNortheast3: "ap-northeast-3",
  ApSoutheast1: "ap-southeast-1",
  ApSoutheast2: "ap-southeast-2",
  ApEast1: "ap-east-1",
  ApSouth1: "ap-south-1",
  SaEast1: "sa-east-1",
  MeSouth1: "me-south-1",
} as const;
export type Region = (typeof Region)[keyof typeof Region] | (string & {});

export const regionSchema: EnumSchema<Region> = s.enumOf<Region>(Region);
