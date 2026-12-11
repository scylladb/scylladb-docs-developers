---
title: "GE Healthcare"
description: "GE Healthcare’s Edison AI platform faced the challenge of deploying their AWS cloud-based Edison AI Workbench on-premises for research customers who required it within their own data centers. Learn how they avoided vendor lock-in with ScyllaDB."
keywords: ["ScyllaDB", "DynamoDB", "migration", "cost-effectiveness", "performance", "compatibility"]
---

{{< youtube id="tt7b81w63Do" >}}

## Avoiding Vendor Lock-In with ScyllaDB

GE Healthcare’s Edison AI platform faced the challenge of deploying their AWS cloud-based Edison AI Workbench on-premises for research customers who required it within their own data centers. The core issue was the Workbench’s dependency on DynamoDB, leading to the need to either rewrite the application or find a DynamoDB-compatible database.

## Why ScyllaDB?

To address this challenge, they chose ScyllaDB’s Project Alternator for its:

1.  DynamoDB API compatibility, enabling migration with minimal code changes.
2.  Kubernetes support, which facilitated microservice porting and deployment.
3.  Ability to run in hybrid topologies with DynamoDB.
4.  Developer-level support and effective partnership from the ScyllaDB team.

## How Did They Migrate?

The migration process involved a quick proof-of-concept (POC) to validate ScyllaDB’s DynamoDB API compatibility and on-premises deployment capabilities, which enabled the rapid deployment of the Edison AI Workbench on-premises, met customer requirements for local data center operations, and accelerated the delivery timeline for the Workbench solution.
