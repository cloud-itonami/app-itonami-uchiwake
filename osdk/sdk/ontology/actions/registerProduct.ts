import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProduct {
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
   * Registers a new trade item into the GTIN knowledge graph, validating the GTIN format and linking it to its brand-owning subsidiary.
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
     * Registers a new trade item into the GTIN knowledge graph, validating the GTIN format and linking it to its brand-owning subsidiary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProduct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProduct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new trade item into the GTIN knowledge graph, validating the GTIN format and linking it to its brand-owning subsidiary.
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
export interface registerProduct extends ActionDefinition<registerProduct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProduct';
    description: 'Registers a new trade item into the GTIN knowledge graph, validating the GTIN format and linking it to its brand-owning subsidiary.';
    displayName: 'Register Product';
    modifiedEntities: {
      TradeItem: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProduct.ParamsDefinition;
    rid: 'ri.action.register-product';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-product';

    signatures: registerProduct.Signatures;
  };
  apiName: 'registerProduct';
  type: 'action';
  unsanitizedApiName: 'register-product';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProduct: registerProduct = {
  apiName: 'registerProduct',
  type: 'action',
  unsanitizedApiName: 'register-product',
  osdkMetadata: $osdkMetadata,
};
