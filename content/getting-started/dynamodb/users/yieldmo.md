---
title: "Yieldmo"
description: "Yieldmo faced challenges with DynamoDB due to rising costs and limitations in cross-cloud deployment. They chose ScyllaDB for its cost-effectiveness, performance, and compatibility with DynamoDB."
keywords: ["ScyllaDB", "DynamoDB", "Yieldmo", "migration", "cost-effectiveness", "performance", "compatibility"]
---

{{< youtube id="sk0mIiaOwM8" >}}

## Facing Challenges with DynamoDB

Yieldmo, an advertising platform, faced challenges with DynamoDB due to rising costs and limitations in cross-cloud deployment, particularly when attempting to connect from GCP Amsterdam to AWS DynamoDB in Dublin. To address this, they sought an alternative database solution that offered cost reduction, cross-cloud compatibility, and maintained speed and reliability. They evaluated several options including:

1.  Caching Layer with DynamoDB
2.  Aerospike

## Why ScyllaDB?

Ultimately, Yieldmo chose ScyllaDB for its:

1.  Multiple cloud provider support
2.  Cost-effectiveness
3.  Good performance
4.  DynamoDB compatibility, which minimized code changes
5.  Support from ScyllaDB's team during the proof of concept (POC), making migration easier

## How Did They Migrate?

The migration process involved a POC, collaborative planning with ScyllaDB, addressing data migration challenges with multi-terabyte tables and continuous updates, and utilizing a Spark cluster and Kafka for data loading and synchronization. The impact of the migration included significant cost savings, enabled GCP integration with reduced latency, and modest speed improvements.
