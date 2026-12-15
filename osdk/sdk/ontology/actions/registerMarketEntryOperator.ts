import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntryOperator {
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
    nonresidentClearanceObtained: {
      displayName: 'NonresidentClearanceObtained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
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
    vatAgentRegistered: {
      displayName: 'VatAgentRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Create a new market-entry operator record and initiate registration workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nonresidentClearanceObtained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatAgentRegistered: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new market-entry operator record and initiate registration workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntryOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntryOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new market-entry operator record and initiate registration workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [nonresidentClearanceObtained]
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} vatAgentRegistered
 */
export interface registerMarketEntryOperator extends ActionDefinition<registerMarketEntryOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntryOperator';
    description: 'Create a new market-entry operator record and initiate registration workflow.';
    displayName: 'Register Market-Entry Operator';
    modifiedEntities: {
      MarketEntryOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntryOperator.ParamsDefinition;
    rid: 'ri.action.register-market-entry-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry-operator';

    signatures: registerMarketEntryOperator.Signatures;
  };
  apiName: 'registerMarketEntryOperator';
  type: 'action';
  unsanitizedApiName: 'register-market-entry-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntryOperator: registerMarketEntryOperator = {
  apiName: 'registerMarketEntryOperator',
  type: 'action',
  unsanitizedApiName: 'register-market-entry-operator',
  osdkMetadata: $osdkMetadata,
};
