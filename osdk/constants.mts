export const REPO_FULL_NAME = "cloud-itonami/app-itonami-uchiwake" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-uchiwake-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uchiwakebomgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUchiwake" as const;
export const ONTOLOGY_DISPLAY_NAME = "Uchiwake Product BOM Knowledge Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the product-level bill-of-materials knowledge graph that decomposes trade items by GTIN into parts, raw materials, process steps, logistics legs, and ownership edges beneath the kabuto co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/uchiwake-bom-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeItem": "entityId",
  "BomComponent": "entityId",
  "ProcessStep": "entityId",
  "LogisticsLeg": "entityId",
  "OwnershipEdge": "entityId",
  "ResilienceReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-product": {
    "objectType": "TradeItem",
    "primaryKey": "entityId"
  },
  "register-bom-edge": {
    "objectType": "BomComponent",
    "primaryKey": "entityId"
  },
  "register-ownership": {
    "objectType": "OwnershipEdge",
    "primaryKey": "entityId"
  },
  "publish-resilience-report": {
    "objectType": "ResilienceReport",
    "primaryKey": "entityId"
  },
  "crosscheck-supply-chain": {
    "objectType": "TradeItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
