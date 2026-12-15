export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-141-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.restaurantmanagementisco1412" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Restaurant Management Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent restaurant management practice where a kitchen-walkthrough robot performs food-safety inspections under a governor-gated actor, maintaining staffing and safety records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/restaurant-management-isco-1412-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RestaurantPractice": "practiceId",
  "KitchenWalkthroughRobot": "robotId",
  "FoodSafetyChecklist": "checklistId",
  "StaffingRecord": "staffingId",
  "GovernorGate": "gateId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-walkthrough-inspection": {
    "objectType": "KitchenWalkthroughRobot",
    "primaryKey": "robotId"
  },
  "approve-safety-critical-action": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "onboard-staff-member": {
    "objectType": "StaffingRecord",
    "primaryKey": "staffingId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "deactivate-restaurant-practice": {
    "objectType": "RestaurantPractice",
    "primaryKey": "practiceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
