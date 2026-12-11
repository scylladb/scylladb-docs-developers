---
title: "Migration Paths"
description: "Explore migration paths from DynamoDB to ScyllaDB via Alternator or CQL. Understand compatibility, required changes, and performance considerations."
---

{{< figure src="/getting-started/dynamodb/images/migration-paths-light.png" alt="Migration Paths" width="90%" theme="light" >}}

{{< figure src="/getting-started/dynamodb/images/migration-paths-dark.png" alt="Migration Paths" width="90%" theme="dark" >}}

The process for moving from DynamoDB to ScyllaDB depends on whether you decide to use Alternator or CQL. In general:

1.  **Migrating to ScyllaDB Alternator**: Minimal changes required. DynamoDB-compatible applications run natively without modifications. Tables and data types are fully compatible. This allows running DynamoDB-compatible workloads outside AWS, on any cloud or on-premises.
2.  **Migrating to ScyllaDB CQL**: Requires application refactoring. You need to rewrite the application to use CQL drivers and modify table schemas to fit CQL’s data model. The tradeoff is access to ScyllaDB’s richer feature set and higher performance.

## DynamoDB to Alternator

Migrating from DynamoDB to Alternator (ScyllaDB's DynamoDB-compatible API):

1.  No application rewrites needed
2.  Simply redirect the application endpoint to the Alternator cluster
3.  Existing table designs and application logic remain functional
4.  Enables running DynamoDB-compatible workloads in any environment

Note: Application adjustments may be necessary to work with Alternator's load balancing libraries.

## DynamoDB to CQL

Migrating from DynamoDB to CQL:

1.  Requires redesigning and changing application tables
2.  Offers benefits of a feature-rich, cluster-aware driver
3.  Enables higher performance computing
4.  Provides more efficient client-server communication

The CQL driver is specifically engineered for high performance, optimizing all aspects of communication between client and server within the ScyllaDB environment.
