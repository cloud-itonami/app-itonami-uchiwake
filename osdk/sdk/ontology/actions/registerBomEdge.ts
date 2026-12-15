import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBomEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentLevel: {
      displayName: 'ComponentLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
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
    isSubstitutable: {
      displayName: 'IsSubstitutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityPerUnit: {
      displayName: 'QuantityPerUnit';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplierOrgDid: {
      displayName: 'SupplierOrgDid';
      multiplicity: false;
      nullable: true;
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
   * Registers a bill-of-materials edge connecting a trade item to a component or raw material, specifying quantity and substitutability.
   */
  export interface Params {
    readonly componentLevel: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSubstitutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityPerUnit: ActionParam.PrimitiveType<'double'>;

    readonly supplierOrgDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a bill-of-materials edge connecting a trade item to a component or raw material, specifying quantity and substitutability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBomEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBomEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a bill-of-materials edge connecting a trade item to a component or raw material, specifying quantity and substitutability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} componentLevel
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSubstitutable]
 * @param {ActionParam.PrimitiveType<"double">} quantityPerUnit
 * @param {ActionParam.PrimitiveType<"string">} [supplierOrgDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBomEdge extends ActionDefinition<registerBomEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBomEdge';
    description: 'Registers a bill-of-materials edge connecting a trade item to a component or raw material, specifying quantity and substitutability.';
    displayName: 'Register BOM Edge';
    modifiedEntities: {
      BomComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBomEdge.ParamsDefinition;
    rid: 'ri.action.register-bom-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-bom-edge';

    signatures: registerBomEdge.Signatures;
  };
  apiName: 'registerBomEdge';
  type: 'action';
  unsanitizedApiName: 'register-bom-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBomEdge: registerBomEdge = {
  apiName: 'registerBomEdge',
  type: 'action',
  unsanitizedApiName: 'register-bom-edge',
  osdkMetadata: $osdkMetadata,
};
