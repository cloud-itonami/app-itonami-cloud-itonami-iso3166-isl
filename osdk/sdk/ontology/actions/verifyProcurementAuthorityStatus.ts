import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyProcurementAuthorityStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityName: {
      displayName: 'AuthorityName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Verify whether a procurement authority is currently active or decommissioned.
   */
  export interface Params {
    readonly authorityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify whether a procurement authority is currently active or decommissioned.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyProcurementAuthorityStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyProcurementAuthorityStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify whether a procurement authority is currently active or decommissioned.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyProcurementAuthorityStatus extends ActionDefinition<verifyProcurementAuthorityStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyProcurementAuthorityStatus';
    description: 'Verify whether a procurement authority is currently active or decommissioned.';
    displayName: 'Verify Procurement Authority Status';
    modifiedEntities: {
      ProcurementAuthority: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyProcurementAuthorityStatus.ParamsDefinition;
    rid: 'ri.action.verify-procurement-authority-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-procurement-authority-status';

    signatures: verifyProcurementAuthorityStatus.Signatures;
  };
  apiName: 'verifyProcurementAuthorityStatus';
  type: 'action';
  unsanitizedApiName: 'verify-procurement-authority-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyProcurementAuthorityStatus: verifyProcurementAuthorityStatus = {
  apiName: 'verifyProcurementAuthorityStatus',
  type: 'action',
  unsanitizedApiName: 'verify-procurement-authority-status',
  osdkMetadata: $osdkMetadata,
};
