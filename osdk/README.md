<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-uchiwake — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-uchiwake-v1`
- **Display Name**: Uchiwake Product BOM Knowledge Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `uchiwakeBomGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `uchiwakeBomGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TradeItem` (PK: `entityId`) — A GS1-identified trade item (GTIN-keyed) representing a sellable product unit in the supply chain.
- `BomComponent` (PK: `entityId`) — A bill-of-materials component decomposed from a trade item (product → part → raw material).
- `ProcessStep` (PK: `entityId`) — A manufacturing or assembly process step that transforms raw materials into trade items.
- `LogisticsLeg` (PK: `entityId`) — A logistics leg that moves a trade item or component between facilities or warehouses.
- `OwnershipEdge` (PK: `entityId`) — A GLEIF Level-2 ownership relationship edge rolling a brand-owning subsidiary to its ultimate parent.
- `ResilienceReport` (PK: `entityId`) — A published resilience report assessing supply-chain continuity and risk posture for a trade item.
