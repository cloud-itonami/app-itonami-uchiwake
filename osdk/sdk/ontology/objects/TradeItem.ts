import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BomComponent } from './BomComponent.js';
import type { ProcessStep } from './ProcessStep.js';
import type { LogisticsLeg } from './LogisticsLeg.js';
import type { OwnershipEdge } from './OwnershipEdge.js';
import type { ResilienceReport } from './ResilienceReport.js';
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

export namespace TradeItem {
  export type PropertyKeys =
    | 'brandOwnerSubsidiaryDid'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'gtin'
    | 'isResilient'
    | 'lastResilienceReportAt'
    | 'productName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly tradeItem: BomComponent.ObjectSet;
    readonly tradeItemViaAssessedBy: ResilienceReport.ObjectSet;
    readonly tradeItemViaHasLogisticsLeg: LogisticsLeg.ObjectSet;
    readonly tradeItemViaHasProcessStep: ProcessStep.ObjectSet;
    readonly tradeItemViaOwnedBy: OwnershipEdge.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BrandOwnerSubsidiaryDid'
     */
    readonly brandOwnerSubsidiaryDid: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'Gtin'
     */
    readonly gtin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResilient'
     */
    readonly isResilient: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastResilienceReportAt'
     */
    readonly lastResilienceReportAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductName'
     */
    readonly productName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TradeItem, TradeItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeItem.Props = keyof TradeItem.Props,
  > = $Osdk.Instance<TradeItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TradeItem.Props = keyof TradeItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TradeItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TradeItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TradeItem.ObjectSet;
    props: TradeItem.Props;
    linksType: TradeItem.Links;
    strictProps: TradeItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TradeItem';
    description: "A trade item keyed on its GS1 GTIN, representing the product-level entity beneath kabuto's company-to-company supply edges.";
    displayName: 'Trade Item (GTIN)';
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
      tradeItem: $ObjectMetadata.Link<BomComponent, true>;
      tradeItemViaAssessedBy: $ObjectMetadata.Link<ResilienceReport, true>;
      tradeItemViaHasLogisticsLeg: $ObjectMetadata.Link<LogisticsLeg, true>;
      tradeItemViaHasProcessStep: $ObjectMetadata.Link<ProcessStep, true>;
      tradeItemViaOwnedBy: $ObjectMetadata.Link<OwnershipEdge, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BrandOwnerSubsidiaryDid'
       */
      brandOwnerSubsidiaryDid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Gtin'
       */
      gtin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResilient'
       */
      isResilient: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastResilienceReportAt'
       */
      lastResilienceReportAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductName'
       */
      productName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TradeItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TradeItem = {
  type: 'object',
  apiName: 'TradeItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TradeItem',
  },
} satisfies TradeItem & { internalDoNotUseMetadata: { rid: string } } as TradeItem;
