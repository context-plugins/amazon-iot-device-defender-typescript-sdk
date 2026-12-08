import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AcceptCertificateTransfer } from "./resources/accept-certificate-transfer.js";
import { ActiveViolations } from "./resources/active-violations.js";
import { AttachedPolicies } from "./resources/attached-policies.js";
import { Audit } from "./resources/audit.js";
import { Authorizer } from "./resources/authorizer.js";
import { Authorizers } from "./resources/authorizers.js";
import { BehaviorModelTraining } from "./resources/behavior-model-training.js";
import { BillingGroups } from "./resources/billing-groups.js";
import { CacertificateApi } from "./resources/cacertificate-api.js";
import { Cacertificates } from "./resources/cacertificates.js";
import { CancelCertificateTransfer } from "./resources/cancel-certificate-transfer.js";
import { CertificateApi } from "./resources/certificate-api.js";
import { CertificatesByCa } from "./resources/certificates-by-ca.js";
import { CertificatesOutGoing } from "./resources/certificates-out-going.js";
import { Certificates } from "./resources/certificates.js";
import { Confirmdestination } from "./resources/confirmdestination.js";
import { CustomMetric } from "./resources/custom-metric.js";
import { CustomMetrics } from "./resources/custom-metrics.js";
import { DefaultAuthorizer } from "./resources/default-authorizer.js";
import { Destinations } from "./resources/destinations.js";
import { Detect } from "./resources/detect.js";
import { Dimensions } from "./resources/dimensions.js";
import { DomainConfigurations } from "./resources/domain-configurations.js";
import { DynamicThingGroups } from "./resources/dynamic-thing-groups.js";
import { EffectivePolicies } from "./resources/effective-policies.js";
import { Endpoint } from "./resources/endpoint.js";
import { EventConfigurationsApi } from "./resources/event-configurations-api.js";
import { FleetMetric } from "./resources/fleet-metric.js";
import { FleetMetrics } from "./resources/fleet-metrics.js";
import { Indexing } from "./resources/indexing.js";
import { Indices } from "./resources/indices.js";
import { JobTemplates } from "./resources/job-templates.js";
import { Jobs } from "./resources/jobs.js";
import { KeysAndCertificate } from "./resources/keys-and-certificate.js";
import { LoggingOptionsApi } from "./resources/logging-options-api.js";
import { ManagedJobTemplates } from "./resources/managed-job-templates.js";
import { MetricValues } from "./resources/metric-values.js";
import { Mitigationactions } from "./resources/mitigationactions.js";
import { OtaUpdates } from "./resources/ota-updates.js";
import { Policies } from "./resources/policies.js";
import { PolicyPrincipals } from "./resources/policy-principals.js";
import { PolicyTargets } from "./resources/policy-targets.js";
import { PrincipalPolicies } from "./resources/principal-policies.js";
import { Principals } from "./resources/principals.js";
import { ProvisioningTemplates } from "./resources/provisioning-templates.js";
import { Registrationcode } from "./resources/registrationcode.js";
import { RejectCertificateTransfer } from "./resources/reject-certificate-transfer.js";
import { RoleAliases } from "./resources/role-aliases.js";
import { Rules } from "./resources/rules.js";
import { SecurityProfileBehaviors } from "./resources/security-profile-behaviors.js";
import { SecurityProfilesForTarget } from "./resources/security-profiles-for-target.js";
import { SecurityProfiles } from "./resources/security-profiles.js";
import { Streams } from "./resources/streams.js";
import { Tags } from "./resources/tags.js";
import { TargetPolicies } from "./resources/target-policies.js";
import { TestAuthorization } from "./resources/test-authorization.js";
import { ThingGroups } from "./resources/thing-groups.js";
import { ThingRegistrationTasks } from "./resources/thing-registration-tasks.js";
import { ThingTypes } from "./resources/thing-types.js";
import { Things } from "./resources/things.js";
import { TransferCertificate } from "./resources/transfer-certificate.js";
import { Untag } from "./resources/untag.js";
import { V2LoggingLevel } from "./resources/v2-logging-level.js";
import { V2LoggingOptions } from "./resources/v2-logging-options.js";
import { ViolationEvents } from "./resources/violation-events.js";
import { Violations } from "./resources/violations.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * IoT IoT provides secure, bi-directional communication between Internet-connected devices (such as
 * sensors, actuators, embedded devices, or smart appliances) and the Amazon Web Services cloud. You
 * can discover your custom IoT-Data endpoint to communicate with, configure rules for data
 * processing and integration with other services, organize resources associated with each device
 * (Registry), configure logging, and create and manage policies and credentials to authenticate
 * devices.
 *
 * The service endpoints that expose this API are listed in Amazon Web Services IoT Core Endpoints
 * and Quotas. You must use the endpoint for the region that has the resources you want to access.
 *
 * The service name used by Amazon Web Services Signature Version 4 to sign the request is:
 * execute-api.
 *
 * For more information about how IoT works, see the Developer Guide.
 *
 * For information about how to use the credentials provider for IoT, see Authorizing Direct Calls
 * to Amazon Web Services Services.
 */
export class AmazonIotDeviceDefenderClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #acceptCertificateTransfer?: AcceptCertificateTransfer;
  #activeViolations?: ActiveViolations;
  #attachedPolicies?: AttachedPolicies;
  #audit?: Audit;
  #authorizer?: Authorizer;
  #authorizers?: Authorizers;
  #behaviorModelTraining?: BehaviorModelTraining;
  #billingGroups?: BillingGroups;
  #cacertificateApi?: CacertificateApi;
  #cacertificates?: Cacertificates;
  #cancelCertificateTransfer?: CancelCertificateTransfer;
  #certificateApi?: CertificateApi;
  #certificates?: Certificates;
  #certificatesByCa?: CertificatesByCa;
  #certificatesOutGoing?: CertificatesOutGoing;
  #confirmdestination?: Confirmdestination;
  #customMetric?: CustomMetric;
  #customMetrics?: CustomMetrics;
  #defaultAuthorizer?: DefaultAuthorizer;
  #destinations?: Destinations;
  #detect?: Detect;
  #dimensions?: Dimensions;
  #domainConfigurations?: DomainConfigurations;
  #dynamicThingGroups?: DynamicThingGroups;
  #effectivePolicies?: EffectivePolicies;
  #endpoint?: Endpoint;
  #eventConfigurationsApi?: EventConfigurationsApi;
  #fleetMetric?: FleetMetric;
  #fleetMetrics?: FleetMetrics;
  #indexing?: Indexing;
  #indices?: Indices;
  #jobTemplates?: JobTemplates;
  #jobs?: Jobs;
  #keysAndCertificate?: KeysAndCertificate;
  #loggingOptionsApi?: LoggingOptionsApi;
  #managedJobTemplates?: ManagedJobTemplates;
  #metricValues?: MetricValues;
  #mitigationactions?: Mitigationactions;
  #otaUpdates?: OtaUpdates;
  #policies?: Policies;
  #policyPrincipals?: PolicyPrincipals;
  #policyTargets?: PolicyTargets;
  #principalPolicies?: PrincipalPolicies;
  #principals?: Principals;
  #provisioningTemplates?: ProvisioningTemplates;
  #registrationcode?: Registrationcode;
  #rejectCertificateTransfer?: RejectCertificateTransfer;
  #roleAliases?: RoleAliases;
  #rules?: Rules;
  #securityProfileBehaviors?: SecurityProfileBehaviors;
  #securityProfiles?: SecurityProfiles;
  #securityProfilesForTarget?: SecurityProfilesForTarget;
  #streams?: Streams;
  #tags?: Tags;
  #targetPolicies?: TargetPolicies;
  #testAuthorization?: TestAuthorization;
  #thingGroups?: ThingGroups;
  #thingRegistrationTasks?: ThingRegistrationTasks;
  #thingTypes?: ThingTypes;
  #things?: Things;
  #transferCertificate?: TransferCertificate;
  #untag?: Untag;
  #v2LoggingLevel?: V2LoggingLevel;
  #v2LoggingOptions?: V2LoggingOptions;
  #violationEvents?: ViolationEvents;
  #violations?: Violations;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IOT_DEVICE_DEFENDER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIotDeviceDefenderClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get acceptCertificateTransfer(): AcceptCertificateTransfer {
    return (this.#acceptCertificateTransfer ??= new AcceptCertificateTransfer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get activeViolations(): ActiveViolations {
    return (this.#activeViolations ??= new ActiveViolations(this.#rawClient, this.#servers, this.#auth));
  }

  get attachedPolicies(): AttachedPolicies {
    return (this.#attachedPolicies ??= new AttachedPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get audit(): Audit {
    return (this.#audit ??= new Audit(this.#rawClient, this.#servers, this.#auth));
  }

  get authorizer(): Authorizer {
    return (this.#authorizer ??= new Authorizer(this.#rawClient, this.#servers, this.#auth));
  }

  get authorizers(): Authorizers {
    return (this.#authorizers ??= new Authorizers(this.#rawClient, this.#servers, this.#auth));
  }

  get behaviorModelTraining(): BehaviorModelTraining {
    return (this.#behaviorModelTraining ??= new BehaviorModelTraining(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get billingGroups(): BillingGroups {
    return (this.#billingGroups ??= new BillingGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get cacertificateApi(): CacertificateApi {
    return (this.#cacertificateApi ??= new CacertificateApi(this.#rawClient, this.#servers, this.#auth));
  }

  get cacertificates(): Cacertificates {
    return (this.#cacertificates ??= new Cacertificates(this.#rawClient, this.#servers, this.#auth));
  }

  get cancelCertificateTransfer(): CancelCertificateTransfer {
    return (this.#cancelCertificateTransfer ??= new CancelCertificateTransfer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get certificateApi(): CertificateApi {
    return (this.#certificateApi ??= new CertificateApi(this.#rawClient, this.#servers, this.#auth));
  }

  get certificates(): Certificates {
    return (this.#certificates ??= new Certificates(this.#rawClient, this.#servers, this.#auth));
  }

  get certificatesByCa(): CertificatesByCa {
    return (this.#certificatesByCa ??= new CertificatesByCa(this.#rawClient, this.#servers, this.#auth));
  }

  get certificatesOutGoing(): CertificatesOutGoing {
    return (this.#certificatesOutGoing ??= new CertificatesOutGoing(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get confirmdestination(): Confirmdestination {
    return (this.#confirmdestination ??= new Confirmdestination(this.#rawClient, this.#servers, this.#auth));
  }

  get customMetric(): CustomMetric {
    return (this.#customMetric ??= new CustomMetric(this.#rawClient, this.#servers, this.#auth));
  }

  get customMetrics(): CustomMetrics {
    return (this.#customMetrics ??= new CustomMetrics(this.#rawClient, this.#servers, this.#auth));
  }

  get defaultAuthorizer(): DefaultAuthorizer {
    return (this.#defaultAuthorizer ??= new DefaultAuthorizer(this.#rawClient, this.#servers, this.#auth));
  }

  get destinations(): Destinations {
    return (this.#destinations ??= new Destinations(this.#rawClient, this.#servers, this.#auth));
  }

  get detect(): Detect {
    return (this.#detect ??= new Detect(this.#rawClient, this.#servers, this.#auth));
  }

  get dimensions(): Dimensions {
    return (this.#dimensions ??= new Dimensions(this.#rawClient, this.#servers, this.#auth));
  }

  get domainConfigurations(): DomainConfigurations {
    return (this.#domainConfigurations ??= new DomainConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dynamicThingGroups(): DynamicThingGroups {
    return (this.#dynamicThingGroups ??= new DynamicThingGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get effectivePolicies(): EffectivePolicies {
    return (this.#effectivePolicies ??= new EffectivePolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get endpoint(): Endpoint {
    return (this.#endpoint ??= new Endpoint(this.#rawClient, this.#servers, this.#auth));
  }

  get eventConfigurationsApi(): EventConfigurationsApi {
    return (this.#eventConfigurationsApi ??= new EventConfigurationsApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get fleetMetric(): FleetMetric {
    return (this.#fleetMetric ??= new FleetMetric(this.#rawClient, this.#servers, this.#auth));
  }

  get fleetMetrics(): FleetMetrics {
    return (this.#fleetMetrics ??= new FleetMetrics(this.#rawClient, this.#servers, this.#auth));
  }

  get indexing(): Indexing {
    return (this.#indexing ??= new Indexing(this.#rawClient, this.#servers, this.#auth));
  }

  get indices(): Indices {
    return (this.#indices ??= new Indices(this.#rawClient, this.#servers, this.#auth));
  }

  get jobTemplates(): JobTemplates {
    return (this.#jobTemplates ??= new JobTemplates(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get keysAndCertificate(): KeysAndCertificate {
    return (this.#keysAndCertificate ??= new KeysAndCertificate(this.#rawClient, this.#servers, this.#auth));
  }

  get loggingOptionsApi(): LoggingOptionsApi {
    return (this.#loggingOptionsApi ??= new LoggingOptionsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get managedJobTemplates(): ManagedJobTemplates {
    return (this.#managedJobTemplates ??= new ManagedJobTemplates(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get metricValues(): MetricValues {
    return (this.#metricValues ??= new MetricValues(this.#rawClient, this.#servers, this.#auth));
  }

  get mitigationactions(): Mitigationactions {
    return (this.#mitigationactions ??= new Mitigationactions(this.#rawClient, this.#servers, this.#auth));
  }

  get otaUpdates(): OtaUpdates {
    return (this.#otaUpdates ??= new OtaUpdates(this.#rawClient, this.#servers, this.#auth));
  }

  get policies(): Policies {
    return (this.#policies ??= new Policies(this.#rawClient, this.#servers, this.#auth));
  }

  get policyPrincipals(): PolicyPrincipals {
    return (this.#policyPrincipals ??= new PolicyPrincipals(this.#rawClient, this.#servers, this.#auth));
  }

  get policyTargets(): PolicyTargets {
    return (this.#policyTargets ??= new PolicyTargets(this.#rawClient, this.#servers, this.#auth));
  }

  get principalPolicies(): PrincipalPolicies {
    return (this.#principalPolicies ??= new PrincipalPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get principals(): Principals {
    return (this.#principals ??= new Principals(this.#rawClient, this.#servers, this.#auth));
  }

  get provisioningTemplates(): ProvisioningTemplates {
    return (this.#provisioningTemplates ??= new ProvisioningTemplates(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get registrationcode(): Registrationcode {
    return (this.#registrationcode ??= new Registrationcode(this.#rawClient, this.#servers, this.#auth));
  }

  get rejectCertificateTransfer(): RejectCertificateTransfer {
    return (this.#rejectCertificateTransfer ??= new RejectCertificateTransfer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get roleAliases(): RoleAliases {
    return (this.#roleAliases ??= new RoleAliases(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get securityProfileBehaviors(): SecurityProfileBehaviors {
    return (this.#securityProfileBehaviors ??= new SecurityProfileBehaviors(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get securityProfiles(): SecurityProfiles {
    return (this.#securityProfiles ??= new SecurityProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get securityProfilesForTarget(): SecurityProfilesForTarget {
    return (this.#securityProfilesForTarget ??= new SecurityProfilesForTarget(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get streams(): Streams {
    return (this.#streams ??= new Streams(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get targetPolicies(): TargetPolicies {
    return (this.#targetPolicies ??= new TargetPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get testAuthorization(): TestAuthorization {
    return (this.#testAuthorization ??= new TestAuthorization(this.#rawClient, this.#servers, this.#auth));
  }

  get thingGroups(): ThingGroups {
    return (this.#thingGroups ??= new ThingGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get thingRegistrationTasks(): ThingRegistrationTasks {
    return (this.#thingRegistrationTasks ??= new ThingRegistrationTasks(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get thingTypes(): ThingTypes {
    return (this.#thingTypes ??= new ThingTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get things(): Things {
    return (this.#things ??= new Things(this.#rawClient, this.#servers, this.#auth));
  }

  get transferCertificate(): TransferCertificate {
    return (this.#transferCertificate ??= new TransferCertificate(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get untag(): Untag {
    return (this.#untag ??= new Untag(this.#rawClient, this.#servers, this.#auth));
  }

  get v2LoggingLevel(): V2LoggingLevel {
    return (this.#v2LoggingLevel ??= new V2LoggingLevel(this.#rawClient, this.#servers, this.#auth));
  }

  get v2LoggingOptions(): V2LoggingOptions {
    return (this.#v2LoggingOptions ??= new V2LoggingOptions(this.#rawClient, this.#servers, this.#auth));
  }

  get violationEvents(): ViolationEvents {
    return (this.#violationEvents ??= new ViolationEvents(this.#rawClient, this.#servers, this.#auth));
  }

  get violations(): Violations {
    return (this.#violations ??= new Violations(this.#rawClient, this.#servers, this.#auth));
  }
}
