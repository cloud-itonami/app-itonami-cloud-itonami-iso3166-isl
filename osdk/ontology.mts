import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-isl under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementAuthority = defineObject({
  apiName: "ProcurementAuthority",
  displayName: "Procurement Authority",
  pluralDisplayName: "Procurement Authoritys",
  description: "A central or sectoral public-procurement authority in Iceland (e.g. Fjársýslan/FMA, Ríkiskaup decommissioned).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityName: str(),
    isActive: bool(),
    iso3166Code: str(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryOperator = defineObject({
  apiName: "MarketEntryOperator",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated operator (blueprint fork) seeking to enter the Icelandic public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    registrationStatus: str(),
    vatAgentRegistered: bool(),
    nonresidentClearanceObtained: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Market-Entry Compliance Governor",
  pluralDisplayName: "Market-Entry Compliance Governors",
  description: "An independent governor that validates LLM-generated procurement advice against official spec-basis catalogs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    checkCount: int(),
    staleProcurementDetected: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A legal provision from Icelandic statute (e.g. Public Procurement Act 120/2016, Act No. 34/1991) used as spec-basis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actNumber: str(),
    provisionText: str(),
    sectorRestriction: bool(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A phase in the public-procurement lifecycle (registration, bidding, evaluation, award, contract).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFisheriesCapRecord = defineObject({
  apiName: "FisheriesCapRecord",
  displayName: "Fisheries Cap Record",
  pluralDisplayName: "Fisheries Cap Records",
  description: "A record tracking fisheries quota/cap compliance for market-entry operators in Iceland.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    quotaAllocated: dbl(),
    quotaConsumed: dbl(),
    capExceeded: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorOverseesOperator = defineLink({
  apiName: "governorOverseesOperator",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenOperators",
      displayName: "overseenOperators",
      pluralDisplayName: "overseenOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorEngagesAuthority = defineLink({
  apiName: "operatorEngagesAuthority",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "engagedAuthorities",
      displayName: "engagedAuthorities",
      pluralDisplayName: "engagedAuthorities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementAuthority,
    metadata: {
      apiName: "engagingOperator",
      displayName: "engagingOperator",
      pluralDisplayName: "engagingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorityEnactsProvision = defineLink({
  apiName: "authorityEnactsProvision",
  one: {
    object: objProcurementAuthority,
    metadata: {
      apiName: "enactedProvisions",
      displayName: "enactedProvisions",
      pluralDisplayName: "enactedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "enactingAuthority",
      displayName: "enactingAuthority",
      pluralDisplayName: "enactingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorParticipatesInPhase = defineLink({
  apiName: "operatorParticipatesInPhase",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "participatedPhases",
      displayName: "participatedPhases",
      pluralDisplayName: "participatedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "participatingOperator",
      displayName: "participatingOperator",
      pluralDisplayName: "participatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSubjectToCap = defineLink({
  apiName: "operatorSubjectToCap",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "capRecords",
      displayName: "capRecords",
      pluralDisplayName: "capRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFisheriesCapRecord,
    metadata: {
      apiName: "subjectOperator",
      displayName: "subjectOperator",
      pluralDisplayName: "subjectOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryOperator = defineCreateObjectAction({
  objectType: objMarketEntryOperator,
  apiName: "register-market-entry-operator",
  displayName: "Register Market-Entry Operator",
  description: "Create a new market-entry operator record and initiate registration workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    registrationStatus: reqStr(),
    vatAgentRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernorCheck = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-compliance-governor-check",
  displayName: "Run Compliance Governor Check",
  description: "Execute a compliance check against the spec-basis catalog for a given operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    checkCount: reqInt(),
    staleProcurementDetected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyProcurementAuthorityStatus = defineCreateObjectAction({
  objectType: objProcurementAuthority,
  apiName: "verify-procurement-authority-status",
  displayName: "Verify Procurement Authority Status",
  description: "Verify whether a procurement authority is currently active or decommissioned.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityName: reqStr(),
    isActive: reqBool(),
    iso3166Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFisheriesCapConsumption = defineCreateObjectAction({
  objectType: objFisheriesCapRecord,
  apiName: "update-fisheries-cap-consumption",
  displayName: "Update Fisheries Cap Consumption",
  description: "Record additional fisheries quota consumption and check cap compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    quotaAllocated: reqDbl(),
    quotaConsumed: reqDbl(),
    capExceeded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transition an operator's procurement engagement to the next phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
