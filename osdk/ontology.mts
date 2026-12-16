import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRestaurantPractice = defineObject({
  apiName: "RestaurantPractice",
  displayName: "Restaurant Practice",
  pluralDisplayName: "Restaurant Practices",
  description: "An independent restaurant management practice governed under ISCO-08 code 1412.",
  primaryKeyPropertyApiName: "practiceId",
  titlePropertyApiName: "practiceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    practiceId: str(),
    practiceName: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKitchenWalkthroughRobot = defineObject({
  apiName: "KitchenWalkthroughRobot",
  displayName: "Kitchen Walkthrough Robot",
  pluralDisplayName: "Kitchen Walkthrough Robots",
  description: "A robotics unit that performs food-safety checklist inspection and equipment-temperature checks.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    lastInspectionAt: ts(),
    inspectionCount: int(),
    isCalibrated: bool(),
    practiceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyChecklist = defineObject({
  apiName: "FoodSafetyChecklist",
  displayName: "Food Safety Checklist",
  pluralDisplayName: "Food Safety Checklists",
  description: "A structured record of food-safety inspection results produced by the walkthrough robot.",
  primaryKeyPropertyApiName: "checklistId",
  titlePropertyApiName: "checklistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistId: str(),
    inspectionDate: ts(),
    overallScore: dbl(),
    violationCount: int(),
    hasCriticalViolation: bool(),
    notes: str(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffingRecord = defineObject({
  apiName: "StaffingRecord",
  displayName: "Staffing Record",
  pluralDisplayName: "Staffing Records",
  description: "Employment and scheduling record for personnel working at the restaurant practice.",
  primaryKeyPropertyApiName: "staffingId",
  titlePropertyApiName: "staffingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    staffingId: str(),
    roleTitle: str(),
    hireDate: ts(),
    weeklyHours: int(),
    isOnDuty: bool(),
    practiceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance checkpoint that gates high-risk or safety-critical actions requiring human sign-off.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateLevel: str(),
    requiresHumanSignoff: bool(),
    lastApprovedAt: ts(),
    approvalCount: int(),
    checklistId: str(),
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
  description: "An immutable record in the audit ledger capturing actions, approvals, and governance decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPracticeOperatesRobot = defineLink({
  apiName: "practiceOperatesRobot",
  one: {
    object: objRestaurantPractice,
    metadata: {
      apiName: "operatedRobots",
      displayName: "operatedRobots",
      pluralDisplayName: "operatedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKitchenWalkthroughRobot,
    metadata: {
      apiName: "operatingPractice",
      displayName: "operatingPractice",
      pluralDisplayName: "operatingPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "practiceId",
});

export const linkRobotProducesChecklist = defineLink({
  apiName: "robotProducesChecklist",
  one: {
    object: objKitchenWalkthroughRobot,
    metadata: {
      apiName: "producedChecklists",
      displayName: "producedChecklists",
      pluralDisplayName: "producedChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyChecklist,
    metadata: {
      apiName: "producingRobot",
      displayName: "producingRobot",
      pluralDisplayName: "producingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkPracticeEmploysStaff = defineLink({
  apiName: "practiceEmploysStaff",
  one: {
    object: objRestaurantPractice,
    metadata: {
      apiName: "staffRecords",
      displayName: "staffRecords",
      pluralDisplayName: "staffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffingRecord,
    metadata: {
      apiName: "employingPractice",
      displayName: "employingPractice",
      pluralDisplayName: "employingPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "practiceId",
});

export const linkChecklistGatedByGovernor = defineLink({
  apiName: "checklistGatedByGovernor",
  one: {
    object: objFoodSafetyChecklist,
    metadata: {
      apiName: "gatingChecklists",
      displayName: "gatingChecklists",
      pluralDisplayName: "gatingChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "gatedChecklist",
      displayName: "gatedChecklist",
      pluralDisplayName: "gatedChecklist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checklistId",
});

export const linkGovernorLogsToLedger = defineLink({
  apiName: "governorLogsToLedger",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "loggedEntries",
      displayName: "loggedEntries",
      pluralDisplayName: "loggedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggingGovernor",
      displayName: "loggingGovernor",
      pluralDisplayName: "loggingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const actionInitiateWalkthroughInspection = defineCreateObjectAction({
  objectType: objKitchenWalkthroughRobot,
  apiName: "initiate-walkthrough-inspection",
  displayName: "Initiate Walkthrough Inspection",
  description: "Dispatches the kitchen-walkthrough robot to perform a food-safety checklist inspection.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    lastInspectionAt: reqTs(),
    inspectionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSafetyCriticalAction = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-safety-critical-action",
  displayName: "Approve Safety-Critical Action",
  description: "Records human sign-off for a high-risk or safety-critical action gated by the governor.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    lastApprovedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOnboardStaffMember = defineCreateObjectAction({
  objectType: objStaffingRecord,
  apiName: "onboard-staff-member",
  displayName: "Onboard Staff Member",
  description: "Creates a new staffing record for a personnel member joining the restaurant practice.",
  status: "active",
  parameterConfiguration: {
    staffingId: reqStr(),
    roleTitle: reqStr(),
    hireDate: reqTs(),
    weeklyHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRestaurantPractice = defineCreateObjectAction({
  objectType: objRestaurantPractice,
  apiName: "deactivate-restaurant-practice",
  displayName: "Deactivate Restaurant Practice",
  description: "Sets the restaurant practice to inactive status, halting all robot dispatches.",
  status: "active",
  parameterConfiguration: {
    practiceId: reqStr(),
    practiceName: reqStr(),
    iscoCode: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
