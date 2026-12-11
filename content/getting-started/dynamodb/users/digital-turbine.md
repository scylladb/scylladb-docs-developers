---
title: "Digital Turbine"
description: "Digital Turbine migrated from DynamoDB to ScyllaDB to improve performance and cost efficiency. Learn how they did it."
keywords: ["ScyllaDB", "DynamoDB", "Digital Turbine", "migration", "performance", "cost efficiency"]
---

{{< youtube id="kkoi66MA9C4" >}}

## Improving Performance and Cost Efficiency

Digital Turbine, a mobile ad tech company, faced challenges with DynamoDB due to:

1.  Rising costs as they scaled.
2.  Performance issues with a high volume of read operations.
3.  A need to standardize on Google Cloud Platform (GCP) following acquisitions.

## Why ScyllaDB?

To address these challenges, they sought a database solution that offered cost reduction, improved performance, and seamless migration from DynamoDB without extensive refactoring. They evaluated several options and ultimately chose ScyllaDB for its:

1.  DynamoDB API compatibility (ScyllaDB Alternator), which minimized code changes.
2.  Better performance compared to DynamoDB, reducing the need for excessive scaling.
3.  Cost-effectiveness (an initial 20% cost savings, even with minimal cluster utilization).

## How Did They Migrate?

The migration process involved a thorough proof of concept (POC) to pressure-test ScyllaDB’s performance and reliability in a real-world scenario. The impact of the migration included improved performance, reduced infrastructure needs, and significant cost savings, positioning Digital Turbine for future scalability and competitiveness.
