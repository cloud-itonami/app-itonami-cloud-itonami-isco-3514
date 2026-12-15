import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePipelineState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alwaysEscalates: {
      displayName: 'AlwaysEscalates';
      multiplicity: false;
      nullable: true;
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
    operationCode: {
      displayName: 'OperationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineState: {
      displayName: 'PipelineState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresSiteBasis: {
      displayName: 'RequiresSiteBasis';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    submittedBy: {
      displayName: 'SubmittedBy';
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
   * Transition the proposal to the next StateGraph phase (intake → advise → govern → decide → commit/hold).
   */
  export interface Params {
    readonly alwaysEscalates?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationCode: ActionParam.PrimitiveType<'string'>;

    readonly pipelineState?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresSiteBasis?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly submittedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the proposal to the next StateGraph phase (intake → advise → govern → decide → commit/hold).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePipelineState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePipelineState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the proposal to the next StateGraph phase (intake → advise → govern → decide → commit/hold).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [alwaysEscalates]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationCode
 * @param {ActionParam.PrimitiveType<"string">} [pipelineState]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresSiteBasis]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} submittedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePipelineState extends ActionDefinition<advancePipelineState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePipelineState';
    description: 'Transition the proposal to the next StateGraph phase (intake → advise → govern → decide → commit/hold).';
    displayName: 'Advance Pipeline State';
    modifiedEntities: {
      WebTechnicianProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePipelineState.ParamsDefinition;
    rid: 'ri.action.advance-pipeline-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-pipeline-state';

    signatures: advancePipelineState.Signatures;
  };
  apiName: 'advancePipelineState';
  type: 'action';
  unsanitizedApiName: 'advance-pipeline-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePipelineState: advancePipelineState = {
  apiName: 'advancePipelineState',
  type: 'action',
  unsanitizedApiName: 'advance-pipeline-state',
  osdkMetadata: $osdkMetadata,
};
