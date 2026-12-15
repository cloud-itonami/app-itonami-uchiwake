import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-uchiwake under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeItem = defineObject({
  apiName: "TradeItem",
  displayName: "Trade Item (GTIN)",
  pluralDisplayName: "Trade Item (GTIN)s",
  description: "A trade item keyed on its GS1 GTIN, representing the product-level entity beneath kabuto's company-to-company supply edges.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtin: str(),
    productName: str(),
    brandOwnerSubsidiaryDid: str(),
    isResilient: bool(),
    lastResilienceReportAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBomComponent = defineObject({
  apiName: "BomComponent",
  displayName: "BOM Component (Part or Raw Material)",
  pluralDisplayName: "BOM Component (Part or Raw Material)s",
  description: "A component in the bill of materials, representing either a sub-part or a raw material input for a trade item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    componentLevel: str(),
    quantityPerUnit: dbl(),
    supplierOrgDid: str(),
    isSubstitutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessStep = defineObject({
  apiName: "ProcessStep",
  displayName: "Process Step",
  pluralDisplayName: "Process Steps",
  description: "A manufacturing or processing step that transforms raw materials into parts or finished trade items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepName: str(),
    stepSequence: int(),
    facilityOrgDid: str(),
    isAutomated: bool(),
    lastExecutedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsLeg = defineObject({
  apiName: "LogisticsLeg",
  displayName: "Logistics Leg",
  pluralDisplayName: "Logistics Legs",
  description: "A logistics leg that moves a trade item or component between supply-chain nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originOrgDid: str(),
    destinationOrgDid: str(),
    transportMode: str(),
    transitDays: int(),
    lastShippedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipEdge = defineObject({
  apiName: "OwnershipEdge",
  displayName: "Ownership Edge (Subsidiary Relationship)",
  pluralDisplayName: "Ownership Edge (Subsidiary Relationship)s",
  description: "A GLEIF Level-2 ownership edge rolling a brand-owning subsidiary up to its ultimate parent company.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subsidiaryOrgDid: str(),
    parentOrgDid: str(),
    ownershipPercent: dbl(),
    isUltimateParent: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceReport = defineObject({
  apiName: "ResilienceReport",
  displayName: "Resilience Report",
  pluralDisplayName: "Resilience Reports",
  description: "A published resilience report assessing supply-chain risk and corporate-power transparency for a trade item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    riskScore: dbl(),
    transparencyScore: dbl(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasBomComponent = defineLink({
  apiName: "hasBomComponent",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "tradeItem",
      displayName: "tradeItem",
      pluralDisplayName: "tradeItem",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBomComponent,
    metadata: {
      apiName: "bomComponents",
      displayName: "bomComponents",
      pluralDisplayName: "bomComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasProcessStep = defineLink({
  apiName: "hasProcessStep",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "tradeItemViaHasProcessStep",
      displayName: "tradeItemViaHasProcessStep",
      pluralDisplayName: "tradeItemViaHasProcessStep",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessStep,
    metadata: {
      apiName: "processSteps",
      displayName: "processSteps",
      pluralDisplayName: "processSteps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasLogisticsLeg = defineLink({
  apiName: "hasLogisticsLeg",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "tradeItemViaHasLogisticsLeg",
      displayName: "tradeItemViaHasLogisticsLeg",
      pluralDisplayName: "tradeItemViaHasLogisticsLeg",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsLeg,
    metadata: {
      apiName: "logisticsLegs",
      displayName: "logisticsLegs",
      pluralDisplayName: "logisticsLegs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnedBy = defineLink({
  apiName: "ownedBy",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "tradeItemViaOwnedBy",
      displayName: "tradeItemViaOwnedBy",
      pluralDisplayName: "tradeItemViaOwnedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "ownershipEdges",
      displayName: "ownershipEdges",
      pluralDisplayName: "ownershipEdges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessedBy = defineLink({
  apiName: "assessedBy",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "tradeItemViaAssessedBy",
      displayName: "tradeItemViaAssessedBy",
      pluralDisplayName: "tradeItemViaAssessedBy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceReport,
    metadata: {
      apiName: "resilienceReports",
      displayName: "resilienceReports",
      pluralDisplayName: "resilienceReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProduct = defineCreateObjectAction({
  objectType: objTradeItem,
  apiName: "register-product",
  displayName: "Register Product",
  description: "Registers a new trade item into the GTIN knowledge graph, validating the GTIN format and linking it to its brand-owning subsidiary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtin: reqStr(),
    productName: reqStr(),
    brandOwnerSubsidiaryDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBomEdge = defineCreateObjectAction({
  objectType: objBomComponent,
  apiName: "register-bom-edge",
  displayName: "Register BOM Edge",
  description: "Registers a bill-of-materials edge connecting a trade item to a component or raw material, specifying quantity and substitutability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    componentLevel: reqStr(),
    quantityPerUnit: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOwnership = defineCreateObjectAction({
  objectType: objOwnershipEdge,
  apiName: "register-ownership",
  displayName: "Register Ownership Edge",
  description: "Registers a GLEIF Level-2 ownership edge linking a subsidiary to its parent organization with ownership percentage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subsidiaryOrgDid: reqStr(),
    parentOrgDid: reqStr(),
    ownershipPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishResilienceReport = defineCreateObjectAction({
  objectType: objResilienceReport,
  apiName: "publish-resilience-report",
  displayName: "Publish Resilience Report",
  description: "Publishes a resilience report for a trade item, computing risk and transparency scores from BOM, logistics, and ownership data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    riskScore: reqDbl(),
    transparencyScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCrosscheckSupplyChain = defineCreateObjectAction({
  objectType: objTradeItem,
  apiName: "crosscheck-supply-chain",
  displayName: "Crosscheck Supply Chain",
  description: "Runs a crosscheck validation across a trade item's BOM components, process steps, and logistics legs to detect inconsistencies or gaps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtin: reqStr(),
    productName: reqStr(),
    brandOwnerSubsidiaryDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
