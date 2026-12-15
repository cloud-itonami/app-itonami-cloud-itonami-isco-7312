export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.musicalinstrumentworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Musical Instrument Workshop Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 7312 (Musical Instrument Makers and Tuners) covering workshop scheduling, crew management, supply coordination, and instrument lifecycle tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/musical-instrument-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopSession": "sessionId",
  "CrewMember": "crewId",
  "InstrumentRecord": "instrumentId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-workshop-session": {
    "objectType": "WorkshopSession",
    "primaryKey": "sessionId"
  },
  "assign-crew-to-session": {
    "objectType": "WorkshopSession",
    "primaryKey": "sessionId"
  },
  "approve-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "record-instrument-quality": {
    "objectType": "InstrumentRecord",
    "primaryKey": "instrumentId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
