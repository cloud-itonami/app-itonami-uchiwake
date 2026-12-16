import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeItem = defineObject({
  apiName: "TradeItem",
  displayName: "Trade Item",
  pluralDisplayName: "Trade Items",
  description: "A GS1-identified trade item (GTIN-keyed) representing a sellable product unit in the supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtin: str(),
    productName: str(),
    brandOwner: str(),
    isDiscontinued: bool(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBomComponent = defineObject({
  apiName: "BomComponent",
  displayName: "BOM Component",
  pluralDisplayName: "BOM Components",
  description: "A bill-of-materials component decomposed from a trade item (product → part → raw material).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    quantity: dbl(),
    unitOfMeasure: str(),
    sourceCountry: str(),
    isCritical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessStep = defineObject({
  apiName: "ProcessStep",
  displayName: "Process Step",
  pluralDisplayName: "Process Steps",
  description: "A manufacturing or assembly process step that transforms raw materials into trade items.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepName: str(),
    facilityLocation: str(),
    throughputRate: dbl(),
    isAutomated: bool(),
    lastAuditAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsLeg = defineObject({
  apiName: "LogisticsLeg",
  displayName: "Logistics Leg",
  pluralDisplayName: "Logistics Legs",
  description: "A logistics leg that moves a trade item or component between facilities or warehouses.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originFacility: str(),
    destinationFacility: str(),
    transitDays: int(),
    carrierName: str(),
    isRefrigerated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipEdge = defineObject({
  apiName: "OwnershipEdge",
  displayName: "Ownership Edge",
  pluralDisplayName: "Ownership Edges",
  description: "A GLEIF Level-2 ownership relationship edge rolling a brand-owning subsidiary to its ultimate parent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subsidiaryName: str(),
    parentName: str(),
    ownershipPercent: dbl(),
    gleifLevel: int(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceReport = defineObject({
  apiName: "ResilienceReport",
  displayName: "Resilience Report",
  pluralDisplayName: "Resilience Reports",
  description: "A published resilience report assessing supply-chain continuity and risk posture for a trade item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    riskScore: dbl(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasBomComponent = defineLink({
  apiName: "hasBomComponent",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "bomComponents",
      displayName: "bomComponents",
      pluralDisplayName: "bomComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBomComponent,
    metadata: {
      apiName: "parentTradeItem",
      displayName: "parentTradeItem",
      pluralDisplayName: "parentTradeItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvolvesProcessStep = defineLink({
  apiName: "involvesProcessStep",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "processSteps",
      displayName: "processSteps",
      pluralDisplayName: "processSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessStep,
    metadata: {
      apiName: "relatedTradeItems",
      displayName: "relatedTradeItems",
      pluralDisplayName: "relatedTradeItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTraversesLogisticsLeg = defineLink({
  apiName: "traversesLogisticsLeg",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "logisticsLegs",
      displayName: "logisticsLegs",
      pluralDisplayName: "logisticsLegs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsLeg,
    metadata: {
      apiName: "relatedTradeItems",
      displayName: "relatedTradeItems",
      pluralDisplayName: "relatedTradeItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnedByOwnershipEdge = defineLink({
  apiName: "ownedByOwnershipEdge",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "ownershipEdges",
      displayName: "ownershipEdges",
      pluralDisplayName: "ownershipEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipEdge,
    metadata: {
      apiName: "relatedTradeItems",
      displayName: "relatedTradeItems",
      pluralDisplayName: "relatedTradeItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessedByResilienceReport = defineLink({
  apiName: "assessedByResilienceReport",
  one: {
    object: objTradeItem,
    metadata: {
      apiName: "resilienceReports",
      displayName: "resilienceReports",
      pluralDisplayName: "resilienceReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceReport,
    metadata: {
      apiName: "assessedTradeItem",
      displayName: "assessedTradeItem",
      pluralDisplayName: "assessedTradeItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "uchiwakeBomGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "uchiwakeBomGraphGovernedRecords",
      displayName: "uchiwakeBomGraphGovernedRecords",
      pluralDisplayName: "uchiwakeBomGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItem,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "uchiwakeBomGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "uchiwakeBomGraphDomainItems",
      displayName: "uchiwakeBomGraphDomainItems",
      pluralDisplayName: "uchiwakeBomGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeItem,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterProduct = defineCreateObjectAction({
  objectType: objTradeItem,
  apiName: "register-product",
  displayName: "Register Product",
  description: "Registers a new trade item into the GTIN knowledge graph with validated GS1 GTIN and brand metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtin: reqStr(),
    productName: reqStr(),
    brandOwner: reqStr(),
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
  description: "Creates a bill-of-materials edge linking a component to its parent trade item with quantity and origin metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    quantity: reqDbl(),
    unitOfMeasure: reqStr(),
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
  displayName: "Register Ownership",
  description: "Registers a GLEIF Level-2 ownership edge connecting a subsidiary to its ultimate parent entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subsidiaryName: reqStr(),
    parentName: reqStr(),
    ownershipPercent: reqDbl(),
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
  description: "Runs a cross-check validation across BOM components, process steps, and logistics legs for a trade item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtin: reqStr(),
    productName: reqStr(),
    brandOwner: reqStr(),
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
  description: "Publishes a resilience report to the registry after passing validation digest verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    riskScore: reqDbl(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
