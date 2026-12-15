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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2521 under ADR-2608130100 and ADR-0093.",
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

export const objDatabaseRecord = defineObject({
  apiName: "DatabaseRecord",
  displayName: "Database Record",
  pluralDisplayName: "Database Records",
  description: "A registered database instance under governance, tracking schema version, engine, and operational state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    databaseName: str(),
    schemaVersion: int(),
    engineType: str(),
    isRegistered: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBackupSnapshot = defineObject({
  apiName: "BackupSnapshot",
  displayName: "Backup Snapshot",
  pluralDisplayName: "Backup Snapshots",
  description: "A point-in-time backup of a database, version-locked to the source database's schema version.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    sourceSchemaVersion: int(),
    storageLocation: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "A proposed schema migration with version transition, rollback strategy, and approval status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromVersion: int(),
    toVersion: int(),
    rollbackStrategy: str(),
    approvalStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An outcome of the LangGraph state-machine pipeline (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    confidenceScore: dbl(),
    humanApprovalRequired: bool(),
    decidedAt: ts(),
    auditTrailRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiMeasurement = defineObject({
  apiName: "PhysicalAiMeasurement",
  displayName: "Physical AI Measurement",
  pluralDisplayName: "Physical AI Measurements",
  description: "A measurement probe result from the physical-AI bot (physai_measure.py) for database health or performance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measuredAt: ts(),
    isAnomalous: bool(),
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
  description: "An immutable, append-only record in the audit ledger for traceability of all governed actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    entryHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasBackupSnapshot = defineLink({
  apiName: "hasBackupSnapshot",
  one: {
    object: objDatabaseRecord,
    metadata: {
      apiName: "backupSnapshots",
      displayName: "backupSnapshots",
      pluralDisplayName: "backupSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBackupSnapshot,
    metadata: {
      apiName: "sourceDatabase",
      displayName: "sourceDatabase",
      pluralDisplayName: "sourceDatabase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsMigration = defineLink({
  apiName: "targetsMigration",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "targetDatabases",
      displayName: "targetDatabases",
      pluralDisplayName: "targetDatabases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatabaseRecord,
    metadata: {
      apiName: "migrationPlan",
      displayName: "migrationPlan",
      pluralDisplayName: "migrationPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesDecision = defineLink({
  apiName: "producesDecision",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceMigration",
      displayName: "sourceMigration",
      pluralDisplayName: "sourceMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasuresDatabase = defineLink({
  apiName: "measuresDatabase",
  one: {
    object: objPhysicalAiMeasurement,
    metadata: {
      apiName: "measuredDatabases",
      displayName: "measuredDatabases",
      pluralDisplayName: "measuredDatabases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatabaseRecord,
    metadata: {
      apiName: "measurement",
      displayName: "measurement",
      pluralDisplayName: "measurement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordedInLedger = defineLink({
  apiName: "recordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDatabase = defineCreateObjectAction({
  objectType: objDatabaseRecord,
  apiName: "register-database",
  displayName: "Register Database",
  description: "Formally register a new database instance into the ontology with initial schema version and engine metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    databaseName: reqStr(),
    schemaVersion: reqInt(),
    engineType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateBackupSnapshot = defineCreateObjectAction({
  objectType: objBackupSnapshot,
  apiName: "create-backup-snapshot",
  displayName: "Create Backup Snapshot",
  description: "Capture a version-locked backup of a registered database, enforcing backup-before-apply invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    sourceSchemaVersion: reqInt(),
    storageLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeMigration = defineCreateObjectAction({
  objectType: objMigrationPlan,
  apiName: "propose-migration",
  displayName: "Propose Migration",
  description: "Submit a new schema migration plan with from/to version bounds and rollback strategy for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fromVersion: reqInt(),
    toVersion: reqInt(),
    rollbackStrategy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Human-in-the-loop approval of a LangGraph pipeline decision at the interrupt node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    confidenceScore: reqDbl(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicalAiProbe = defineCreateObjectAction({
  objectType: objPhysicalAiMeasurement,
  apiName: "run-physical-ai-probe",
  displayName: "Run Physical AI Probe",
  description: "Execute a measurement probe via physai_measure.py against a target database and record results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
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
  description: "Write an immutable, hash-chained entry to the audit ledger for any governed action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
