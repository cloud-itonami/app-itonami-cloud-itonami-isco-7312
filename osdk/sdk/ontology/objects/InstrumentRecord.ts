import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkshopSession } from './WorkshopSession.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace InstrumentRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'instrumentId'
    | 'instrumentType'
    | 'lastTunedAt'
    | 'makerName'
    | 'qualityScore'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest'
    | 'yearOfOrigin';

  export interface Links {
    readonly coveredSessions: $SingleLinkAccessor<WorkshopSession>;
    readonly ledgerEntries: $SingleLinkAccessor<AuditLedgerEntry>;
  }

  export interface Props {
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
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'InstrumentId'
     */
    readonly instrumentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InstrumentType'
     */
    readonly instrumentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTunedAt'
     */
    readonly lastTunedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MakerName'
     */
    readonly makerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityScore'
     */
    readonly qualityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YearOfOrigin'
     */
    readonly yearOfOrigin: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InstrumentRecord, InstrumentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstrumentRecord.Props = keyof InstrumentRecord.Props,
  > = $Osdk.Instance<InstrumentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstrumentRecord.Props = keyof InstrumentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InstrumentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InstrumentRecord';
  primaryKeyApiName: 'instrumentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InstrumentRecord.ObjectSet;
    props: InstrumentRecord.Props;
    linksType: InstrumentRecord.Links;
    strictProps: InstrumentRecord.StrictProps;
    requiredProps: 'instrumentId';
    apiName: 'InstrumentRecord';
    description: 'A tracked musical instrument undergoing construction, tuning, repair, or quality assessment.';
    displayName: 'Instrument Record';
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
      coveredSessions: $ObjectMetadata.Link<WorkshopSession, false>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'instrumentId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InstrumentId'
       */
      instrumentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstrumentType'
       */
      instrumentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTunedAt'
       */
      lastTunedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MakerName'
       */
      makerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityScore'
       */
      qualityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YearOfOrigin'
       */
      yearOfOrigin: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.InstrumentRecord';
    status: 'ACTIVE';
    titleProperty: 'instrumentId';
    type: 'object';
    visibility: undefined;
  };
}

export const InstrumentRecord = {
  type: 'object',
  apiName: 'InstrumentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'instrumentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InstrumentRecord',
  },
} satisfies InstrumentRecord & { internalDoNotUseMetadata: { rid: string } } as InstrumentRecord;
