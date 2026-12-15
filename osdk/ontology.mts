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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7312 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopSession = defineObject({
  apiName: "WorkshopSession",
  displayName: "Workshop Session",
  pluralDisplayName: "Workshop Sessions",
  description: "A scheduled workshop session where instrument-making or tuning work is performed by a crew.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    workshopLocation: str(),
    sessionStatus: str(),
    orderId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewMember = defineObject({
  apiName: "CrewMember",
  displayName: "Crew Member",
  pluralDisplayName: "Crew Members",
  description: "An individual craftsperson or tuner assigned to workshop sessions.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    craftName: str(),
    specialty: str(),
    certificationLevel: int(),
    isAvailable: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstrumentRecord = defineObject({
  apiName: "InstrumentRecord",
  displayName: "Instrument Record",
  pluralDisplayName: "Instrument Records",
  description: "A tracked musical instrument undergoing construction, tuning, repair, or quality assessment.",
  primaryKeyPropertyApiName: "instrumentId",
  titlePropertyApiName: "instrumentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    instrumentId: str(),
    instrumentType: str(),
    makerName: str(),
    yearOfOrigin: int(),
    qualityScore: dbl(),
    lastTunedAt: ts(),
    sessionId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or material supply order for workshop raw materials and components.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    materialCategory: str(),
    quantity: int(),
    estimatedCost: dbl(),
    orderStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governance decision record produced by the InstrumentMakerGovernor for approval or escalation.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    governorRationale: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions and actions in the workshop coordination system.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionAssignedCrew = defineLink({
  apiName: "sessionAssignedCrew",
  one: {
    object: objWorkshopSession,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewMember,
    metadata: {
      apiName: "assignedSessions",
      displayName: "assignedSessions",
      pluralDisplayName: "assignedSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionCoversInstrument = defineLink({
  apiName: "sessionCoversInstrument",
  one: {
    object: objWorkshopSession,
    metadata: {
      apiName: "instruments",
      displayName: "instruments",
      pluralDisplayName: "instruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstrumentRecord,
    metadata: {
      apiName: "coveredSessions",
      displayName: "coveredSessions",
      pluralDisplayName: "coveredSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkOrderFulfillsSession = defineLink({
  apiName: "orderFulfillsSession",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "fulfilledSessions",
      displayName: "fulfilledSessions",
      pluralDisplayName: "fulfilledSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopSession,
    metadata: {
      apiName: "fulfillingOrders",
      displayName: "fulfillingOrders",
      pluralDisplayName: "fulfillingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkGovernorReviewsDecision = defineLink({
  apiName: "governorReviewsDecision",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "reviewedSessions",
      displayName: "reviewedSessions",
      pluralDisplayName: "reviewedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopSession,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "instrumentEntries",
      displayName: "instrumentEntries",
      pluralDisplayName: "instrumentEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInstrumentRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionScheduleWorkshopSession = defineCreateObjectAction({
  objectType: objWorkshopSession,
  apiName: "schedule-workshop-session",
  displayName: "Schedule Workshop Session",
  description: "Creates a new workshop session with assigned crew and time window, subject to governor approval.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    workshopLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToSession = defineCreateObjectAction({
  objectType: objWorkshopSession,
  apiName: "assign-crew-to-session",
  displayName: "Assign Crew to Session",
  description: "Links a crew member to an existing workshop session, validating availability and specialty match.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    workshopLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "approve-supply-order",
  displayName: "Approve Supply Order",
  description: "Transitions a supply order from pending to approved status, gated by the governor decision.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    materialCategory: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInstrumentQuality = defineCreateObjectAction({
  objectType: objInstrumentRecord,
  apiName: "record-instrument-quality",
  displayName: "Record Instrument Quality",
  description: "Updates the quality score and last-tuned timestamp for an instrument after assessment.",
  status: "active",
  parameterConfiguration: {
    instrumentId: reqStr(),
    instrumentType: reqStr(),
    makerName: reqStr(),
    yearOfOrigin: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Flags a governor decision for human-in-the-loop review when automated approval thresholds are exceeded.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    governorRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the audit ledger recording a state transition or action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
