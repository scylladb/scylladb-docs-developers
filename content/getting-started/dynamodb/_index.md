---
title: "Switching from DynamoDB"
description: "Switching from DynamoDB to ScyllaDB. This guide covers the differences between the two databases and how to migrate your data."
keywords: ["DynamoDB", "ScyllaDB", "migration", "switch", "guide"]
---

## Ditch the DynamoDB Tax

ScyllaDB is a cost-effective and flexible alternative to [DynamoDB](https://aws.amazon.com/dynamodb/) – at least 50% lower cost and lower latency under most workloads. This exceptional price-performance results from a close-to-the-metal architecture and numerous engineering optimizations for performance, elasticity, and efficiency. Another advantage: with ScyllaDB, you can take your DynamoDB workloads beyond AWS and run on any cloud, bare metal, or hybrid.

To simplify migration, we offer [ScyllaDB Alternator](https://docs.scylladb.com/manual/stable/alternator/alternator.html), a DynamoDB-compatible API. You redirect your application to ScyllaDB and it “just works” (actually, it listens on a specific port that understands the DynamoDB API). In most cases, minimal code changes are required.

{{< figure src="/getting-started/dynamodb/images/monster-dynamo.png" alt="Ditch the DynamoDB Tax" width="200px" >}}

## Featured Labs

Follow a code-complete, hands-on tutorial to learn about switching to ScyllaDB from DynamoDB.

{{< cards >}}
{{< card title="ScyllaDB Alternator" link="/getting-started/dynamodb/labs/simple-application/" icon="/icons/alternator.svg" >}}

{{< card title="Load Balancing" link="/getting-started/dynamodb/labs/load-balancing/" icon="/icons/load_balancing.svg" >}}
{{< /cards >}}

[Try more labs](/getting-started/dynamodb/labs/)

## Practical Guides

{{< cards >}}
{{< card title="DynamoDB Cost Calculator" link="/getting-started/dynamodb/guides/costs/calculator/" description="Estimate costs for DynamoDB with our handy calculator." >}}

{{< card title="Real World Scenarios" link="/getting-started/dynamodb/guides/costs/scenarios/" description="Understand the true cost of DynamoDB and how ScyllaDB compares." >}}

{{< card title="Migrating from DynamoDB" link="/getting-started/dynamodb/guides/migration/" description="A step-by-step look at what a migration involves and how to avoid pitfalls." >}}
{{< /cards >}}

[See more guides](/getting-started/dynamodb/guides/)

## Popular Use Cases

{{< cards >}}
{{< card title="Yieldmo" link="/getting-started/dynamodb/users/yieldmo/" description="Yieldmo moved from DynamoDB for lower costs, improved latencies, and the freedom to run on GCP as well as AWS." >}}

{{< card title="Digital Turbine" link="/getting-started/dynamodb/users/digital-turbine/" description="As part of an organization-wide AWS to GCP migration, Digital Turbine moved their DynamoDB workloads to GCP in just one sprint." >}}

{{< card title="iFood" link="/getting-started/dynamodb/users/ifood/" description="iFood migrated from DynamoDB to ScyllaDB for lower costs, better performance, and the ability to run on any cloud." >}}
{{< /cards >}}

[Hear more user stories](/getting-started/dynamodb/users/)

## Featured Documentation

{{< cards >}}
{{< card title="Alternator DynamoDB API" link="https://docs.scylladb.com/manual/stable/alternator/alternator.html" description="Project Alternator is an Amazon DynamoDB compatible API written in C++." >}}

{{< card title="Alternator API differences" link="https://docs.scylladb.com/manual/stable/alternator/compatibility.html" description="The Alternator API is designed to be compatible with the DynamoDB API, but there are some differences." >}}

{{< card title="Alternator specific APIs" link="https://docs.scylladb.com/manual/stable/alternator/new-apis.html" description="The Alternator API has several additional features and APIs that are not available in DynamoDB." >}}
{{< /cards >}}

[Read more documentation](https://docs.scylladb.com/stable/index.html)
