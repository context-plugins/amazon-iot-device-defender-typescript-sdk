import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";
import {
  RegionAwsIoTAcceptCertificateTransferApi,
  regionAwsIoTAcceptCertificateTransferApiSchema,
} from "./models/region-aws-io-taccept-certificate-transfer-api.js";
import { Region, regionSchema } from "./models/region.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
  quaternary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "http://iot.{region}.amazonaws.com")),
    region: s.of(s.defaulted(regionSchema, Region.UsEast1)),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://iot.{region}.amazonaws.com")),
    region: s.of(s.defaulted(regionSchema, Region.UsEast1)),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "http://iot.{region}.amazonaws.com.cn")),
    region: s.of(
      s.defaulted(
        regionAwsIoTAcceptCertificateTransferApiSchema,
        RegionAwsIoTAcceptCertificateTransferApi.CnNorth1,
      ),
    ),
  },
  quaternary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://iot.{region}.amazonaws.com.cn")),
    region: s.of(
      s.defaulted(
        regionAwsIoTAcceptCertificateTransferApiSchema,
        RegionAwsIoTAcceptCertificateTransferApi.CnNorth1,
      ),
    ),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    secondary: resolveBaseUrl(secondaryServer(options)),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
    quaternary: resolveBaseUrl(quaternaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
    quaternary: (subPath) => ({ baseUrl: base.quaternary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}

function quaternaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.quaternary.baseUrl.decode(options.serverOptions?.quaternary?.baseUrl),
    variables: { region: serverSchemas.quaternary.region.decode(options.serverOptions?.quaternary?.region) },
  };
}
