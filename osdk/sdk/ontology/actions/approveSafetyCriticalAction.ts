import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSafetyCriticalAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalCount: {
      displayName: 'ApprovalCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    checklistId: {
      displayName: 'ChecklistId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateLevel: {
      displayName: 'GateLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastApprovedAt: {
      displayName: 'LastApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records human sign-off for a high-risk or safety-critical action gated by the governor.
   */
  export interface Params {
    readonly approvalCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly checklistId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastApprovedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresHumanSignoff: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records human sign-off for a high-risk or safety-critical action gated by the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSafetyCriticalAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSafetyCriticalAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records human sign-off for a high-risk or safety-critical action gated by the governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [approvalCount]
 * @param {ActionParam.PrimitiveType<"string">} [checklistId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastApprovedAt
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanSignoff
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSafetyCriticalAction extends ActionDefinition<approveSafetyCriticalAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSafetyCriticalAction';
    description: 'Records human sign-off for a high-risk or safety-critical action gated by the governor.';
    displayName: 'Approve Safety-Critical Action';
    modifiedEntities: {
      GovernorGate: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSafetyCriticalAction.ParamsDefinition;
    rid: 'ri.action.approve-safety-critical-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-safety-critical-action';

    signatures: approveSafetyCriticalAction.Signatures;
  };
  apiName: 'approveSafetyCriticalAction';
  type: 'action';
  unsanitizedApiName: 'approve-safety-critical-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSafetyCriticalAction: approveSafetyCriticalAction = {
  apiName: 'approveSafetyCriticalAction',
  type: 'action',
  unsanitizedApiName: 'approve-safety-critical-action',
  osdkMetadata: $osdkMetadata,
};
