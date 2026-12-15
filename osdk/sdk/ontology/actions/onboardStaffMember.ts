import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace onboardStaffMember {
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
    hireDate: {
      displayName: 'HireDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isOnDuty: {
      displayName: 'IsOnDuty';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    practiceId: {
      displayName: 'PracticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roleTitle: {
      displayName: 'RoleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    staffingId: {
      displayName: 'StaffingId';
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
    weeklyHours: {
      displayName: 'WeeklyHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Creates a new staffing record for a personnel member joining the restaurant practice.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hireDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isOnDuty?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly practiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roleTitle: ActionParam.PrimitiveType<'string'>;

    readonly staffingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weeklyHours: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new staffing record for a personnel member joining the restaurant practice.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: onboardStaffMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<onboardStaffMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new staffing record for a personnel member joining the restaurant practice.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} hireDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnDuty]
 * @param {ActionParam.PrimitiveType<"string">} [practiceId]
 * @param {ActionParam.PrimitiveType<"string">} roleTitle
 * @param {ActionParam.PrimitiveType<"string">} staffingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} weeklyHours
 */
export interface onboardStaffMember extends ActionDefinition<onboardStaffMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'onboardStaffMember';
    description: 'Creates a new staffing record for a personnel member joining the restaurant practice.';
    displayName: 'Onboard Staff Member';
    modifiedEntities: {
      StaffingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: onboardStaffMember.ParamsDefinition;
    rid: 'ri.action.onboard-staff-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'onboard-staff-member';

    signatures: onboardStaffMember.Signatures;
  };
  apiName: 'onboardStaffMember';
  type: 'action';
  unsanitizedApiName: 'onboard-staff-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const onboardStaffMember: onboardStaffMember = {
  apiName: 'onboardStaffMember',
  type: 'action',
  unsanitizedApiName: 'onboard-staff-member',
  osdkMetadata: $osdkMetadata,
};
