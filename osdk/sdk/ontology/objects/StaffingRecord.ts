import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RestaurantPractice } from './RestaurantPractice.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StaffingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hireDate'
    | 'isOnDuty'
    | 'practiceId'
    | 'roleTitle'
    | 'staffingId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weeklyHours';

  export interface Links {
    readonly employingPractice: $SingleLinkAccessor<RestaurantPractice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HireDate'
     */
    readonly hireDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOnDuty'
     */
    readonly isOnDuty: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PracticeId'
     */
    readonly practiceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoleTitle'
     */
    readonly roleTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StaffingId'
     */
    readonly staffingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WeeklyHours'
     */
    readonly weeklyHours: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StaffingRecord, StaffingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffingRecord.Props = keyof StaffingRecord.Props,
  > = $Osdk.Instance<StaffingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffingRecord.Props = keyof StaffingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StaffingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StaffingRecord';
  primaryKeyApiName: 'staffingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StaffingRecord.ObjectSet;
    props: StaffingRecord.Props;
    linksType: StaffingRecord.Links;
    strictProps: StaffingRecord.StrictProps;
    requiredProps: 'staffingId';
    apiName: 'StaffingRecord';
    description: 'Employment and scheduling record for personnel working at the restaurant practice.';
    displayName: 'Staffing Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      employingPractice: $ObjectMetadata.Link<RestaurantPractice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'staffingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HireDate'
       */
      hireDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOnDuty'
       */
      isOnDuty: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeId'
       */
      practiceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoleTitle'
       */
      roleTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StaffingId'
       */
      staffingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WeeklyHours'
       */
      weeklyHours: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.StaffingRecord';
    status: 'ACTIVE';
    titleProperty: 'staffingId';
    type: 'object';
    visibility: undefined;
  };
}

export const StaffingRecord = {
  type: 'object',
  apiName: 'StaffingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'staffingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StaffingRecord',
  },
} satisfies StaffingRecord & { internalDoNotUseMetadata: { rid: string } } as StaffingRecord;
