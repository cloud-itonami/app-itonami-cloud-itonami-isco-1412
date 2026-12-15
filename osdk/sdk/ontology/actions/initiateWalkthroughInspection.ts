import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateWalkthroughInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionCount: {
      displayName: 'InspectionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    practiceId: {
      displayName: 'PracticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Dispatches the kitchen-walkthrough robot to perform a food-safety checklist inspection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionCount: ActionParam.PrimitiveType<'integer'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly practiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches the kitchen-walkthrough robot to perform a food-safety checklist inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateWalkthroughInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateWalkthroughInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches the kitchen-walkthrough robot to perform a food-safety checklist inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} inspectionCount
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspectionAt
 * @param {ActionParam.PrimitiveType<"string">} [practiceId]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateWalkthroughInspection extends ActionDefinition<initiateWalkthroughInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateWalkthroughInspection';
    description: 'Dispatches the kitchen-walkthrough robot to perform a food-safety checklist inspection.';
    displayName: 'Initiate Walkthrough Inspection';
    modifiedEntities: {
      KitchenWalkthroughRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateWalkthroughInspection.ParamsDefinition;
    rid: 'ri.action.initiate-walkthrough-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-walkthrough-inspection';

    signatures: initiateWalkthroughInspection.Signatures;
  };
  apiName: 'initiateWalkthroughInspection';
  type: 'action';
  unsanitizedApiName: 'initiate-walkthrough-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateWalkthroughInspection: initiateWalkthroughInspection = {
  apiName: 'initiateWalkthroughInspection',
  type: 'action',
  unsanitizedApiName: 'initiate-walkthrough-inspection',
  osdkMetadata: $osdkMetadata,
};
