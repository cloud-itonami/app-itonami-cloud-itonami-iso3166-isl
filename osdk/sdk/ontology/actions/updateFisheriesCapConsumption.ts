import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateFisheriesCapConsumption {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capExceeded: {
      displayName: 'CapExceeded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quotaAllocated: {
      displayName: 'QuotaAllocated';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quotaConsumed: {
      displayName: 'QuotaConsumed';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record additional fisheries quota consumption and check cap compliance.
   */
  export interface Params {
    readonly capExceeded: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quotaAllocated: ActionParam.PrimitiveType<'double'>;

    readonly quotaConsumed: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record additional fisheries quota consumption and check cap compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateFisheriesCapConsumption.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateFisheriesCapConsumption.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record additional fisheries quota consumption and check cap compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} capExceeded
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"double">} quotaAllocated
 * @param {ActionParam.PrimitiveType<"double">} quotaConsumed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateFisheriesCapConsumption extends ActionDefinition<updateFisheriesCapConsumption.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateFisheriesCapConsumption';
    description: 'Record additional fisheries quota consumption and check cap compliance.';
    displayName: 'Update Fisheries Cap Consumption';
    modifiedEntities: {
      FisheriesCapRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateFisheriesCapConsumption.ParamsDefinition;
    rid: 'ri.action.update-fisheries-cap-consumption';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-fisheries-cap-consumption';

    signatures: updateFisheriesCapConsumption.Signatures;
  };
  apiName: 'updateFisheriesCapConsumption';
  type: 'action';
  unsanitizedApiName: 'update-fisheries-cap-consumption';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateFisheriesCapConsumption: updateFisheriesCapConsumption = {
  apiName: 'updateFisheriesCapConsumption',
  type: 'action',
  unsanitizedApiName: 'update-fisheries-cap-consumption',
  osdkMetadata: $osdkMetadata,
};
