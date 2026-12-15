import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace crosscheckSupplyChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brandOwnerSubsidiaryDid: {
      displayName: 'BrandOwnerSubsidiaryDid';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    gtin: {
      displayName: 'Gtin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResilient: {
      displayName: 'IsResilient';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastResilienceReportAt: {
      displayName: 'LastResilienceReportAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productName: {
      displayName: 'ProductName';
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
   * Runs a crosscheck validation across a trade item's BOM components, process steps, and logistics legs to detect inconsistencies or gaps.
   */
  export interface Params {
    readonly brandOwnerSubsidiaryDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtin: ActionParam.PrimitiveType<'string'>;

    readonly isResilient?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastResilienceReportAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a crosscheck validation across a trade item's BOM components, process steps, and logistics legs to detect inconsistencies or gaps.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: crosscheckSupplyChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<crosscheckSupplyChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a crosscheck validation across a trade item's BOM components, process steps, and logistics legs to detect inconsistencies or gaps.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brandOwnerSubsidiaryDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gtin
 * @param {ActionParam.PrimitiveType<"boolean">} [isResilient]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastResilienceReportAt]
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface crosscheckSupplyChain extends ActionDefinition<crosscheckSupplyChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'crosscheckSupplyChain';
    description: "Runs a crosscheck validation across a trade item's BOM components, process steps, and logistics legs to detect inconsistencies or gaps.";
    displayName: 'Crosscheck Supply Chain';
    modifiedEntities: {
      TradeItem: {
        created: true;
        modified: false;
      };
    };
    parameters: crosscheckSupplyChain.ParamsDefinition;
    rid: 'ri.action.crosscheck-supply-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'crosscheck-supply-chain';

    signatures: crosscheckSupplyChain.Signatures;
  };
  apiName: 'crosscheckSupplyChain';
  type: 'action';
  unsanitizedApiName: 'crosscheck-supply-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const crosscheckSupplyChain: crosscheckSupplyChain = {
  apiName: 'crosscheckSupplyChain',
  type: 'action',
  unsanitizedApiName: 'crosscheck-supply-chain',
  osdkMetadata: $osdkMetadata,
};
