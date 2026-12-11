---
title: "ScyllaDB Developers"
description: "Guides, hands-on labs and interactive simulations for developers building on ScyllaDB, the monstrously fast NoSQL database."
hero:
  title: "Developing Monster Scale"
  lead: "At ScyllaDB, we give developers the database technology required to achieve predictable performance at scale, so you can build robust, high-speed applications."
# Cards in the "Start here" grid. `icon` is a DS icon-font name.
paths:
  - title: "Getting Started"
    link: "/getting-started/"
    icon: "rocket"
    desc: "These guides will help you get started with ScyllaDB, from installation to running your first query."
  - title: "Switching from DynamoDB"
    link: "/getting-started/dynamodb/"
    icon: "swap"
    desc: "Costs, migration paths, hands-on labs and user stories for teams leaving DynamoDB."
  - title: "Switching from Aerospike"
    link: "/compare/aerospike/"
    icon: "swap"
    desc: "How ScyllaDB beats Aerospike at key-value, and brings wide-column flexibility, elasticity, and lower RAM costs at scale."
  - title: "Simulations"
    link: "/simulations/"
    icon: "play-circle-outline"
    desc: "See how ScyllaDB works with these interactive simulations of its internals."
  - title: "Labs"
    link: "https://scylladb.instruqt.com/pages/virtual-labs"
    icon: "terminal"
    desc: "Experiment with ScyllaDB in your browser with these interactive labs."
  - title: "University"
    link: "https://university.scylladb.com/"
    icon: "university"
    desc: "Level up your skills at your own pace, with our free NoSQL database courses."
---

### Run ScyllaDB

{{< tabs >}}
{{< tab title="Docker" >}}
Running ScyllaDB in Docker is the simplest way to experiment with ScyllaDB when you're getting started.

```shell
docker run --name scylladb -d scylladb/scylla
```
{{< /tab >}}
{{< tab title="Linux" >}}
For a production ready installation try our simple Linux installer.

```shell
curl -sSf get.scylladb.com/server | sudo bash
```
{{< /tab >}}
{{< /tabs >}}

See the [installation instructions](https://docs.scylladb.com/manual/stable/getting-started/install-scylla/index.html) for more options.

### Connect with a driver

{{< tabs >}}
{{< tab title="Rust" >}}
```shell
cargo add scylla
```
{{< /tab >}}
{{< tab title="Python" >}}
```shell
pip install scylla-driver
```
{{< /tab >}}
{{< tab title="Java" >}}
```xml
<dependency>
  <groupId>com.scylladb</groupId>
  <artifactId>java-driver-core</artifactId>
  <version>${driver.version}</version>
</dependency>

<dependency>
  <groupId>com.scylladb</groupId>
  <artifactId>java-driver-query-builder</artifactId>
  <version>${driver.version}</version>
</dependency>

<dependency>
  <groupId>com.scylladb</groupId>
  <artifactId>java-driver-mapper-runtime</artifactId>
  <version>${driver.version}</version>
</dependency>
```
{{< /tab >}}
{{< tab title="Go" >}}
Add this line to your project's `go.mod` file:

```text
github.com/scylladb/gocql latest
```
{{< /tab >}}
{{< tab title="JavaScript" >}}
```shell
yarn add cassandra-driver
```
{{< /tab >}}
{{< /tabs >}}

See the [full list of drivers](https://docs.scylladb.com/manual/stable/using-scylla/drivers/cql-drivers/) for more languages.
