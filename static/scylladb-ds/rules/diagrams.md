# ScyllaDB Design System — Diagram Kit

Rules for drawing **on-brand architecture diagrams** (the "architecture-diagram
glossary"). Use this when generating diagrams for ScyllaDB — by hand, with Mermaid,
or via an AI tool. Colors mirror the design tokens and the editable diagram theme.

> **Generated — do not edit by hand.** Source of truth: `generate-diagrams.mjs` +
> the token JSON + `scylladb-diagrams.json` + `src/data/diagrams.ts`. Re-run
> `npm run generate:diagrams`.

---

## Color roles

Every node carries a **role**, never a one-off color. Roles map to the diagram theme.

| Class | Role | Use | Colors |
|---|---|---|---|
| `:::scylla` | ScyllaDB | Core ScyllaDB components — nodes, clusters, shards, operator, manager. | fill `#c4f5fe` · stroke `#1099c9` · text `#102e45` |
| `:::client` | Client / external | Applications, drivers, APIs and other systems that talk to the cluster. | fill `#f2f5fe` · stroke `#6b7a9a` · text `#102e45` |
| `:::stream` | Stream / CDC | Change Data Capture, streaming pipelines and downstream data flow. | fill `#eef5ff` · stroke `#6b7a9a` · text `#102e45` |
| `:::infra` | Infrastructure | Network, load balancers, monitoring, storage and region/VPC boundaries. | fill `transparent` · stroke `#6b7a9a` · text `#102e45` |

## Node glossary

Each architecture concept has one brand icon (from `assets/brand-icons/`) and one role.

| Concept | Brand icon | Role | Notes |
|---|---|---|---|
| ScyllaDB Node | `data-storage` | `:::scylla` (ScyllaDB) | A single ScyllaDB node. |
| Cluster | `cluster-admin` | `:::scylla` (ScyllaDB) | A cluster / ring of nodes. |
| Shard (per-core) | `core` | `:::scylla` (ScyllaDB) | Shard-per-core unit inside a node. |
| Operator (K8s) | `operator` | `:::scylla` (ScyllaDB) | Scylla Operator on Kubernetes. |
| Scylla Manager | `manager` | `:::scylla` (ScyllaDB) | Backup, repair and task management. |
| Client / App | `connect` | `:::client` (Client / external) | Application or driver connecting to the cluster. |
| Alternator | `dynamodb-api` | `:::client` (Client / external) | DynamoDB-compatible API endpoint. |
| Cache layer | `integrate-cache` | `:::client` (Client / external) | Caching / integration layer in front of the DB. |
| CDC Pipeline | `cdc-pipeline` | `:::stream` (Stream / CDC) | Change Data Capture pipeline. |
| Streaming | `streaming-data` | `:::stream` (Stream / CDC) | Streaming / Kafka connector flow. |
| Vector Search | `vector-search` | `:::stream` (Stream / CDC) | Vector search workload. |
| Monitoring | `monitoring` | `:::infra` (Infrastructure) | Monitoring stack (Prometheus / Grafana). |
| Region / VPC | `virtual-cloud` | `:::infra` (Infrastructure) | Cloud region, datacenter or VPC boundary. |
| Migration | `migration` | `:::infra` (Infrastructure) | Data migration (Scylla Migrator). |

## Connectors

Edge styles carry meaning — keep them consistent.

| Meaning | Mermaid syntax | Use |
|---|---|---|
| Request / query | `A --> B` | Client traffic, synchronous calls. |
| Replication (async) | `A -.-> B` | Async replication between nodes / DCs. |
| Stream / CDC | `A ==> B` | CDC and streaming data flow (thick edge). |
| Labelled edge | `A -->|label| B` | Name the protocol or payload on the edge. |

---

## Mermaid theme

Initialize Mermaid with the `base` theme and these variables (light surface; render
diagrams on a light/white background for consistent contrast):

```js
mermaid.initialize({
  theme: 'base',
  themeVariables: {
      "background": "transparent",
      "primaryColor": "#c4f5fe",
      "primaryTextColor": "#102e45",
      "primaryBorderColor": "#1099c9",
      "secondaryColor": "#f2f5fe",
      "tertiaryColor": "#eef5ff",
      "lineColor": "#6b7a9a",
      "mainBkg": "#c4f5fe",
      "nodeBorder": "#1099c9",
      "titleColor": "#102e45",
      "fontFamily": "Roboto Flex, system-ui, sans-serif",
      "fontSize": "14px"
  },
});
```

Append these `classDef`s to every flowchart, then tag nodes with `:::role`:

```
classDef scylla fill:#c4f5fe,stroke:#1099c9,color:#102e45,stroke-width:1.5px;
classDef client fill:#f2f5fe,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef stream fill:#eef5ff,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef infra fill:transparent,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
```

## Examples

### Single cluster

Clients reach the ring through a load balancer; nodes replicate around the ring.

```mermaid
flowchart LR
  app[Application]:::client
  lb[Load Balancer]:::infra
  subgraph cluster[ScyllaDB Cluster]
    n1[(Node 1)]:::scylla
    n2[(Node 2)]:::scylla
    n3[(Node 3)]:::scylla
  end
  app --> lb --> n1
  n1 -.->|replication| n2
  n2 -.->|replication| n3
  n3 -.->|replication| n1
classDef scylla fill:#c4f5fe,stroke:#1099c9,color:#102e45,stroke-width:1.5px;
classDef client fill:#f2f5fe,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef stream fill:#eef5ff,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef infra fill:transparent,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
```

### CDC streaming pipeline

Change Data Capture streams mutations downstream to Kafka and consumers.

```mermaid
flowchart LR
  app[Application]:::client --> cluster[(ScyllaDB Cluster)]:::scylla
  cluster ==>|CDC| cdc[CDC Pipeline]:::stream
  cdc ==> kafka[Kafka]:::stream
  kafka ==> sink[Consumer App]:::client
classDef scylla fill:#c4f5fe,stroke:#1099c9,color:#102e45,stroke-width:1.5px;
classDef client fill:#f2f5fe,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef stream fill:#eef5ff,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef infra fill:transparent,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
```

### Multi-region replication

Two regional clusters kept in sync with cross-DC async replication.

```mermaid
flowchart TB
  subgraph r1[Region: us-east]
    c1[(Cluster)]:::scylla
  end
  subgraph r2[Region: eu-west]
    c2[(Cluster)]:::scylla
  end
  a1[App]:::client --> c1
  a2[App]:::client --> c2
  c1 <-.->|async replication| c2
classDef scylla fill:#c4f5fe,stroke:#1099c9,color:#102e45,stroke-width:1.5px;
classDef client fill:#f2f5fe,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef stream fill:#eef5ff,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef infra fill:transparent,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
```

### Multi-DC encryption key replication

Provisioning a second datacenter with customer-managed keys: the Key Service creates a replica key and the DC1 key is copied to the new region’s KMS, so each encrypted cluster decrypts against its local KMS. (Recreates the ScyllaDB Cloud multi-DC keys diagram.)

```mermaid
flowchart LR
  ks@{ icon: "scylla:manager", form: "rounded", label: "ScyllaDB Cloud Key Service" }
  subgraph dc1[DC 1 - eu-central-1]
    c1@{ icon: "scylla:data-storage", form: "rounded", label: "Cluster - encrypted" }
  end
  subgraph dc2[DC 2 - us-east-2 Ohio]
    c2@{ icon: "scylla:data-storage", form: "rounded", label: "Cluster - encrypted" }
  end
  kms1@{ icon: "scylla:security", form: "rounded", label: "KMS eu-central-1" }
  kms2@{ icon: "scylla:security", form: "rounded", label: "KMS us-east-2" }
  ks -->|Create replica key in us-east-2| dc1
  ks -->|Provision new DC| dc2
  c1 -->|encrypted + key ID| kms1
  c2 -->|encrypted + key ID| kms2
  kms1 ==>|Copy DC1 key to us-east-2| kms2
  class ks,c1,c2 scylla
  class kms1,kms2 infra
classDef scylla fill:#c4f5fe,stroke:#1099c9,color:#102e45,stroke-width:1.5px;
classDef client fill:#f2f5fe,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef stream fill:#eef5ff,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
classDef infra fill:transparent,stroke:#6b7a9a,color:#102e45,stroke-width:1.5px;
```

---

## Instructions for AI / external generators

1. **Pick a role for every node** — `:::scylla` (ScyllaDB core), `:::client`
   (apps/drivers/APIs), `:::stream` (CDC/streaming), `:::infra` (network, monitoring,
   regions). Never invent colors; use the role classDefs above.
2. **Match concepts to the brand icon** in the glossary (e.g. a node → `data-storage`,
   a cluster → `cluster-admin`, a client → `connect`). Brand icon SVGs are available
   through `list-assets` / `get-asset` (category `brand-icons`).
3. **Use the connector conventions** — solid for requests, dashed for async
   replication, thick (`==>`) for CDC/streaming, and label edges with the protocol.
4. **Group with subgraphs** for regions / datacenters / VPCs (they inherit the cluster
   theme colors).
5. **Render on a light surface** — the palette is tuned for light backgrounds.
6. For exact token values and other color spaces, read `ds://tokens/palettes` or call
   `get-palette` (supports `colorSpace` and `colorSubset`).
