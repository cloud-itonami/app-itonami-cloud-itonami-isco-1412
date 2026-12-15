import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateRestaurantPractice {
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
    foundedAt: {
      displayName: 'FoundedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practiceId: {
      displayName: 'PracticeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practiceName: {
      displayName: 'PracticeName';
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
   * Sets the restaurant practice to inactive status, halting all robot dispatches.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foundedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly practiceId: ActionParam.PrimitiveType<'string'>;

    readonly practiceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the restaurant practice to inactive status, halting all robot dispatches.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateRestaurantPractice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateRestaurantPractice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the restaurant practice to inactive status, halting all robot dispatches.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [foundedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} practiceId
 * @param {ActionParam.PrimitiveType<"string">} practiceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateRestaurantPractice extends ActionDefinition<deactivateRestaurantPractice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateRestaurantPractice';
    description: 'Sets the restaurant practice to inactive status, halting all robot dispatches.';
    displayName: 'Deactivate Restaurant Practice';
    modifiedEntities: {
      RestaurantPractice: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateRestaurantPractice.ParamsDefinition;
    rid: 'ri.action.deactivate-restaurant-practice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-restaurant-practice';

    signatures: deactivateRestaurantPractice.Signatures;
  };
  apiName: 'deactivateRestaurantPractice';
  type: 'action';
  unsanitizedApiName: 'deactivate-restaurant-practice';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateRestaurantPractice: deactivateRestaurantPractice = {
  apiName: 'deactivateRestaurantPractice',
  type: 'action',
  unsanitizedApiName: 'deactivate-restaurant-practice',
  osdkMetadata: $osdkMetadata,
};
