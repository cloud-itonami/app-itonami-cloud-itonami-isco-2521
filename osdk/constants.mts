export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2521" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-252-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitydatabasepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2521" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Database Practice" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 2521 (Database Designers and Administrators) ontology governing database lifecycle management with backup-before-apply invariants, LangGraph state-machine governance, and physical-AI measureme" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-database-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DatabaseRecord": "entityId",
  "BackupSnapshot": "entityId",
  "MigrationPlan": "entityId",
  "GovernanceDecision": "entityId",
  "PhysicalAiMeasurement": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-database": {
    "objectType": "DatabaseRecord",
    "primaryKey": "entityId"
  },
  "create-backup-snapshot": {
    "objectType": "BackupSnapshot",
    "primaryKey": "entityId"
  },
  "propose-migration": {
    "objectType": "MigrationPlan",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "run-physical-ai-probe": {
    "objectType": "PhysicalAiMeasurement",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
