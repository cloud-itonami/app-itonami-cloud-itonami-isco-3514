import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPhysicsMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    botIdentifier: {
      displayName: 'BotIdentifier';
      multiplicity: false;
      nullable: true;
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
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    measurementType: {
      displayName: 'MeasurementType';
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
    withinTolerance: {
      displayName: 'WithinTolerance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Record a physics measurement from the physai_measure.py script for process-physics validation.
   */
  export interface Params {
    readonly botIdentifier?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly measurementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly measurementType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly withinTolerance?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a physics measurement from the physai_measure.py script for process-physics validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPhysicsMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPhysicsMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a physics measurement from the physai_measure.py script for process-physics validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [botIdentifier]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"timestamp">} measurementTimestamp
 * @param {ActionParam.PrimitiveType<"string">} measurementType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [withinTolerance]
 */
export interface logPhysicsMeasurement extends ActionDefinition<logPhysicsMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPhysicsMeasurement';
    description: 'Record a physics measurement from the physai_measure.py script for process-physics validation.';
    displayName: 'Log Physics Measurement';
    modifiedEntities: {
      PhysicsMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: logPhysicsMeasurement.ParamsDefinition;
    rid: 'ri.action.log-physics-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-physics-measurement';

    signatures: logPhysicsMeasurement.Signatures;
  };
  apiName: 'logPhysicsMeasurement';
  type: 'action';
  unsanitizedApiName: 'log-physics-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPhysicsMeasurement: logPhysicsMeasurement = {
  apiName: 'logPhysicsMeasurement',
  type: 'action',
  unsanitizedApiName: 'log-physics-measurement',
  osdkMetadata: $osdkMetadata,
};
