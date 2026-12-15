import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KitchenWalkthroughRobot } from './KitchenWalkthroughRobot.js';
import type { GovernorGate } from './GovernorGate.js';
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

export namespace FoodSafetyChecklist {
  export type PropertyKeys =
    | 'checklistId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasCriticalViolation'
    | 'inspectionDate'
    | 'notes'
    | 'overallScore'
    | 'robotId'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationCount';

  export interface Links {
    readonly gatingChecklists: GovernorGate.ObjectSet;
    readonly producingRobot: $SingleLinkAccessor<KitchenWalkthroughRobot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChecklistId'
     */
    readonly checklistId: $PropType['string'];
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
     *   display name: 'HasCriticalViolation'
     */
    readonly hasCriticalViolation: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InspectionDate'
     */
    readonly inspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Notes'
     */
    readonly notes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OverallScore'
     */
    readonly overallScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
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
     *   display name: 'ViolationCount'
     */
    readonly violationCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FoodSafetyChecklist, FoodSafetyChecklist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FoodSafetyChecklist.Props = keyof FoodSafetyChecklist.Props,
  > = $Osdk.Instance<FoodSafetyChecklist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FoodSafetyChecklist.Props = keyof FoodSafetyChecklist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FoodSafetyChecklist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FoodSafetyChecklist';
  primaryKeyApiName: 'checklistId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FoodSafetyChecklist.ObjectSet;
    props: FoodSafetyChecklist.Props;
    linksType: FoodSafetyChecklist.Links;
    strictProps: FoodSafetyChecklist.StrictProps;
    requiredProps: 'checklistId';
    apiName: 'FoodSafetyChecklist';
    description: 'A structured record of food-safety inspection results produced by the walkthrough robot.';
    displayName: 'Food Safety Checklist';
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
      gatingChecklists: $ObjectMetadata.Link<GovernorGate, true>;
      producingRobot: $ObjectMetadata.Link<KitchenWalkthroughRobot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checklistId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChecklistId'
       */
      checklistId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HasCriticalViolation'
       */
      hasCriticalViolation: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InspectionDate'
       */
      inspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Notes'
       */
      notes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OverallScore'
       */
      overallScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ViolationCount'
       */
      violationCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.FoodSafetyChecklist';
    status: 'ACTIVE';
    titleProperty: 'checklistId';
    type: 'object';
    visibility: undefined;
  };
}

export const FoodSafetyChecklist = {
  type: 'object',
  apiName: 'FoodSafetyChecklist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checklistId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FoodSafetyChecklist',
  },
} satisfies FoodSafetyChecklist & { internalDoNotUseMetadata: { rid: string } } as FoodSafetyChecklist;
