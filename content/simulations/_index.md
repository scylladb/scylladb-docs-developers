---
title: "Simulations"
description: "Interactive simulations of ScyllaDB internals: high availability, tablets, compaction, repair, and materialized views."
---

Use these interactive simulations to see how ScyllaDB works. Each simulation runs in your browser. You do not need to install ScyllaDB.

{{< simulation-cards >}}
{{< simulation-card title="High Availability" link="/simulations/high-availability/" image="/img/simulations/scylladb-ha-demo.png" description="See how the replication factor and consistency level control which requests succeed when nodes or zones fail." >}}

{{< simulation-card title="Tablets" link="/simulations/tablets/" image="/img/simulations/scylladb-tablets-demo.png" description="Add, stop, and remove nodes, and see the load balancer move tablet replicas until the cluster is balanced." >}}

{{< simulation-card title="Compaction Strategies" link="/simulations/compaction/" image="/img/simulations/compaction-viz.png" description="See SSTables flush and merge, and compare the space, write, and read amplification of each compaction strategy." >}}

{{< simulation-card title="Incremental Repair" link="/simulations/incremental-repair/" image="/img/simulations/repair-viz.png" description="See how incremental repair reads only the SSTables that no earlier repair verified, and skips the rest." >}}

{{< simulation-card title="Materialized Views and Secondary Indexes" link="/simulations/materialized-views/" image="/img/simulations/scylladb-mv-viz.png" description="Compare materialized views, global indexes, local indexes, and ALLOW FILTERING for the same query." >}}
{{< /simulation-cards >}}

