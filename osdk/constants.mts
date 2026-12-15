export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3514" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco3514webtechnicians" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3514" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-08 3514 Web Technicians Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the ISCO-08 3514 Web Technicians occupation, modeling the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold) with operations registry, site-basis val" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-3514-web-technicians-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WebTechnicianProposal": "entityId",
  "OperationsRegistryEntry": "entityId",
  "GovernanceDecision": "entityId",
  "SiteBasisRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhysicsMeasurement": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-proposal": {
    "objectType": "WebTechnicianProposal",
    "primaryKey": "entityId"
  },
  "advance-pipeline-state": {
    "objectType": "WebTechnicianProposal",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "attest-site-basis": {
    "objectType": "SiteBasisRecord",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "log-physics-measurement": {
    "objectType": "PhysicsMeasurement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
