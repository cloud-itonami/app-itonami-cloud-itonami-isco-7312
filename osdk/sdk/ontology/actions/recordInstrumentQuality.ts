import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordInstrumentQuality {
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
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
    instrumentId: {
      displayName: 'InstrumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instrumentType: {
      displayName: 'InstrumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastTunedAt: {
      displayName: 'LastTunedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    makerName: {
      displayName: 'MakerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sessionId: {
      displayName: 'SessionId';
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
    yearOfOrigin: {
      displayName: 'YearOfOrigin';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Updates the quality score and last-tuned timestamp for an instrument after assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentId: ActionParam.PrimitiveType<'string'>;

    readonly instrumentType: ActionParam.PrimitiveType<'string'>;

    readonly lastTunedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly makerName: ActionParam.PrimitiveType<'string'>;

    readonly qualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yearOfOrigin: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the quality score and last-tuned timestamp for an instrument after assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordInstrumentQuality.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordInstrumentQuality.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the quality score and last-tuned timestamp for an instrument after assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentId
 * @param {ActionParam.PrimitiveType<"string">} instrumentType
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTunedAt]
 * @param {ActionParam.PrimitiveType<"string">} makerName
 * @param {ActionParam.PrimitiveType<"double">} [qualityScore]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} yearOfOrigin
 */
export interface recordInstrumentQuality extends ActionDefinition<recordInstrumentQuality.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordInstrumentQuality';
    description: 'Updates the quality score and last-tuned timestamp for an instrument after assessment.';
    displayName: 'Record Instrument Quality';
    modifiedEntities: {
      InstrumentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordInstrumentQuality.ParamsDefinition;
    rid: 'ri.action.record-instrument-quality';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-instrument-quality';

    signatures: recordInstrumentQuality.Signatures;
  };
  apiName: 'recordInstrumentQuality';
  type: 'action';
  unsanitizedApiName: 'record-instrument-quality';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordInstrumentQuality: recordInstrumentQuality = {
  apiName: 'recordInstrumentQuality',
  type: 'action',
  unsanitizedApiName: 'record-instrument-quality',
  osdkMetadata: $osdkMetadata,
};
