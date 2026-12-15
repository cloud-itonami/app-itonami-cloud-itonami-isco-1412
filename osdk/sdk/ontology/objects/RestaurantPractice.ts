import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KitchenWalkthroughRobot } from './KitchenWalkthroughRobot.js';
import type { StaffingRecord } from './StaffingRecord.js';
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

export namespace RestaurantPractice {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'foundedAt'
    | 'governanceStatus'
    | 'isActive'
    | 'iscoCode'
    | 'licenseType'
    | 'practiceId'
    | 'practiceName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatedRobots: KitchenWalkthroughRobot.ObjectSet;
    readonly staffRecords: StaffingRecord.ObjectSet;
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
     *   display name: 'FoundedAt'
     */
    readonly foundedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PracticeId'
     */
    readonly practiceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PracticeName'
     */
    readonly practiceName: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RestaurantPractice, RestaurantPractice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RestaurantPractice.Props = keyof RestaurantPractice.Props,
  > = $Osdk.Instance<RestaurantPractice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RestaurantPractice.Props = keyof RestaurantPractice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RestaurantPractice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RestaurantPractice';
  primaryKeyApiName: 'practiceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RestaurantPractice.ObjectSet;
    props: RestaurantPractice.Props;
    linksType: RestaurantPractice.Links;
    strictProps: RestaurantPractice.StrictProps;
    requiredProps: 'practiceId';
    apiName: 'RestaurantPractice';
    description: 'An independent restaurant management practice governed under ISCO-08 code 1412.';
    displayName: 'Restaurant Practice';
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
      operatedRobots: $ObjectMetadata.Link<KitchenWalkthroughRobot, true>;
      staffRecords: $ObjectMetadata.Link<StaffingRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'practiceId';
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
       *   display name: 'FoundedAt'
       */
      foundedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeId'
       */
      practiceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeName'
       */
      practiceName: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.RestaurantPractice';
    status: 'ACTIVE';
    titleProperty: 'practiceId';
    type: 'object';
    visibility: undefined;
  };
}

export const RestaurantPractice = {
  type: 'object',
  apiName: 'RestaurantPractice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'practiceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RestaurantPractice',
  },
} satisfies RestaurantPractice & { internalDoNotUseMetadata: { rid: string } } as RestaurantPractice;
