export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-isl" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.islmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Isl" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iceland Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating public-procurement registration, business/tax registration, and EEA single-market rules in Iceland under the Market-Entry Compliance Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isl-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementAuthority": "entityId",
  "MarketEntryOperator": "entityId",
  "ComplianceGovernor": "entityId",
  "StatuteProvision": "entityId",
  "ProcurementPhase": "entityId",
  "FisheriesCapRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-operator": {
    "objectType": "MarketEntryOperator",
    "primaryKey": "entityId"
  },
  "run-compliance-governor-check": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "verify-procurement-authority-status": {
    "objectType": "ProcurementAuthority",
    "primaryKey": "entityId"
  },
  "update-fisheries-cap-consumption": {
    "objectType": "FisheriesCapRecord",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
