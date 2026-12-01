# Domain 2 - Resilient Architectures Quiz

Related study map: [[Domain 2 - Resilient Architectures/00 - Domain 2 Exam Map]]

## EC2 Auto Scaling

```quiz
A web tier must replace failed instances automatically and maintain capacity across two Availability Zones. What should you configure?
[ ] EC2 hibernation on each instance
[c] Auto Scaling group with a multi-AZ target group
[ ] Manual recovery alarm only
[ ] Single larger EC2 instance

An Auto Scaling group across multiple AZs replaces unhealthy instances and maintains desired capacity. Hibernation preserves memory state but does not create fleet resilience. Manual recovery and vertical scaling leave single points of failure.
```

## Elastic Load Balancing

```quiz
An application needs host-based and path-based routing for HTTPS traffic to multiple target groups. Which load balancer fits best?
[ ] Network Load Balancer
[c] Application Load Balancer
[ ] Gateway Load Balancer
[ ] Classic Load Balancer

Application Load Balancer operates at Layer 7 and supports host/path routing, HTTP headers, redirects, and target groups. NLB is for Layer 4 TCP/UDP/TLS performance. GWLB is for inspection appliances. Classic Load Balancer is legacy.
```

## S3

```quiz
A bucket must retain financial records in a write-once-read-many model for compliance. Which feature is required?
[ ] S3 Transfer Acceleration
[ ] S3 Select
[c] S3 Object Lock
[ ] S3 requester pays

S3 Object Lock provides WORM retention through governance or compliance mode and can also support legal holds. Transfer Acceleration improves network performance, S3 Select filters object contents, and Requester Pays shifts request costs.
```

## EBS

```quiz
An EBS-backed database volume must be backed up and restored into another Availability Zone after failure. What is the correct mechanism?
[ ] Attach the same EBS volume in the other AZ
[c] Create an EBS snapshot and restore a new volume in the target AZ
[ ] Enable S3 static website hosting
[ ] Move the ENI to the other AZ

EBS volumes are AZ-scoped, but snapshots are stored regionally and can create new volumes in another AZ. You cannot attach the same volume across AZs. S3 hosting and ENI movement do not recover block storage data.
```

## EFS

```quiz
Multiple Linux EC2 instances across Availability Zones need shared POSIX file storage. Which service is the best fit?
[ ] EBS gp3 volume
[c] Amazon EFS
[ ] S3 Glacier Deep Archive
[ ] EC2 instance store

EFS provides managed shared file storage for Linux clients and can span multiple AZs. EBS attaches to instances in one AZ and is not the default shared file answer. Glacier is archive object storage, and instance store is local ephemeral storage.
```

## RDS

```quiz
A relational database needs automatic failover inside one Region, but the standby does not need to serve reads. What should you use?
[ ] Read replica only
[c] RDS Multi-AZ deployment
[ ] DynamoDB global table
[ ] DAX cluster

RDS Multi-AZ synchronously replicates to a standby and provides automatic failover. Read replicas are asynchronous and mainly improve read scaling. DynamoDB global tables and DAX apply to DynamoDB, not a standard relational RDS HA requirement.
```

## Aurora

```quiz
A global relational workload needs low-latency reads in another Region and fast disaster recovery. Which Aurora feature best fits?
[ ] Aurora clone only
[ ] RDS single-AZ snapshot
[c] Aurora Global Database
[ ] ElastiCache Memcached

Aurora Global Database replicates to secondary Regions for low-latency reads and DR. Cloning is useful for fast copies in development/testing, snapshots are slower DR, and ElastiCache is not a relational database.
```

## DynamoDB

```quiz
A serverless shopping cart needs active-active writes in multiple Regions with managed conflict handling. Which option is best?
[ ] RDS Multi-AZ
[c] DynamoDB global tables
[ ] S3 cross-Region replication
[ ] ElastiCache read replica

DynamoDB global tables provide multi-Region active-active NoSQL replication. RDS Multi-AZ is single-Region HA. S3 replication is object storage replication, and ElastiCache is a cache rather than a durable active-active database.
```

## ElastiCache

```quiz
A session store needs sub-millisecond access and automatic failover with richer data structures. Which cache engine is usually preferred?
[ ] Memcached without replication
[c] Redis with replication group
[ ] Amazon Athena
[ ] S3 Standard-IA

Redis supports replication, automatic failover, persistence options, and richer data structures, making it a common fit for resilient session stores. Memcached is simpler and can scale horizontally but lacks the same HA and persistence features. Athena and S3 are not cache engines.
```

## Route 53

```quiz
A company wants DNS to send users to a primary endpoint unless its health check fails, then send users to a secondary endpoint. Which routing policy should be used?
[ ] Weighted routing
[ ] Latency-based routing
[c] Failover routing
[ ] Geoproximity routing only

Failover routing pairs primary and secondary records with health checks for active-passive DNS behavior. Weighted splits traffic by percentage, latency routing picks low-latency endpoints, and geoproximity routes by location bias.
```

## SQS

```quiz
Traffic spikes are overwhelming image-processing workers, and requests can be processed asynchronously. What improves resilience?
[ ] Direct synchronous calls from web tier to workers
[c] SQS queue between producers and workers
[ ] Larger root EBS volumes only
[ ] CloudFront signed cookies

SQS buffers work and decouples producers from consumers, allowing workers to scale based on backlog. Direct synchronous calls increase coupling and failure propagation. Storage size and signed cookies do not solve worker overload.
```

## SNS

```quiz
One event must notify email subscribers, invoke Lambda, and place a copy in separate queues for two teams. Which pattern fits?
[ ] One SQS queue shared by all consumers
[c] SNS fan-out to multiple subscriptions
[ ] RDS read replica fan-out
[ ] CloudTrail data event fan-out

SNS publishes one message to multiple subscribers, including email, Lambda, and SQS queues. A single shared queue creates competing consumers instead of independent copies. RDS and CloudTrail are not notification fan-out services.
```

## EventBridge

```quiz
Several services need to react to SaaS events and AWS service events with rule-based routing and minimal coupling. Which service is best?
[ ] Amazon SNS only
[c] Amazon EventBridge
[ ] Amazon EFS
[ ] AWS CloudHSM

EventBridge is an event bus with rules, SaaS integrations, AWS service events, archives, and schema support. SNS is simpler pub/sub and can be right for direct fan-out, but EventBridge better matches event routing across systems. EFS and CloudHSM are unrelated.
```

## Disaster Recovery

```quiz
A workload must minimize cost, can tolerate hours of downtime, and needs infrastructure recreated after a regional disaster. Which DR strategy fits?
[c] Backup and restore
[ ] Warm standby
[ ] Active-active multi-site
[ ] Full duplicate production stack

Backup and restore has the lowest cost and longest RTO, matching a workload that can tolerate hours of downtime. Warm standby and active-active reduce RTO but cost more because infrastructure is already running.
```

## Additional Scenario Set

```quiz
An Auto Scaling group must run a script before terminating instances so they can drain jobs safely. Which feature should be used?
[ ] Scheduled scaling
[c] Lifecycle hook
[ ] Placement group
[ ] Warm pool only

Lifecycle hooks pause instance launch or termination so custom actions can complete. Scheduled scaling changes capacity on a timetable. Placement groups control placement, and warm pools speed launches but do not pause termination for draining.
```

```quiz
Security appliances must inspect traffic transparently before it reaches application instances. Which load balancer is designed for this?
[ ] Application Load Balancer
[ ] Network Load Balancer
[c] Gateway Load Balancer
[ ] Classic Load Balancer

Gateway Load Balancer is built for deploying and scaling third-party virtual appliances transparently. ALB handles Layer 7 HTTP routing, NLB handles Layer 4 performance, and CLB is legacy.
```

```quiz
A shared EFS file system has thousands of clients and needs the highest aggregate throughput, with slightly higher metadata latency acceptable. Which performance mode fits?
[ ] General Purpose
[c] Max I/O
[ ] One Zone-IA only
[ ] Provisioned IOPS SSD

EFS Max I/O supports higher aggregate throughput and more parallel clients at the cost of higher metadata latency. General Purpose is lower-latency for most workloads. One Zone-IA is a storage class, and Provisioned IOPS SSD is an EBS type.
```

```quiz
Two EC2 instances in the same Availability Zone need concurrent access to a shared block volume for a clustered application. Which EBS feature may fit?
[ ] EBS snapshot archive
[c] EBS Multi-Attach
[ ] S3 replication
[ ] EFS lifecycle policy

EBS Multi-Attach allows supported io1/io2 volumes to attach to multiple instances in the same AZ for clustered applications. Snapshots are backups, S3 replication is object replication, and EFS lifecycle policy manages file storage classes.
```

```quiz
An Aurora application needs to send writes to the current writer without tracking failovers manually. Which endpoint should it use?
[ ] Reader endpoint
[c] Cluster endpoint
[ ] Instance endpoint for a replica
[ ] Custom endpoint for reporting only

The Aurora cluster endpoint always points to the current writer, which simplifies failover handling. Reader endpoints balance reads across readers. Instance endpoints tie clients to a specific instance, and custom endpoints are for selected groups such as reporting replicas.
```

```quiz
A Redis cache should survive node failure with automatic failover. Which ElastiCache design is most appropriate?
[ ] Single-node Memcached
[c] Redis replication group with Multi-AZ
[ ] DAX cluster for RDS
[ ] S3 Intelligent-Tiering

Redis replication groups with Multi-AZ can provide replicas and automatic failover. Memcached has no built-in replication/failover in the same way. DAX is for DynamoDB, and S3 Intelligent-Tiering is object storage.
```

```quiz
An application must replay previously received application events after a bug fix. Which EventBridge feature helps?
[ ] EventBridge schema discovery only
[c] Event archive and replay
[ ] SQS visibility timeout
[ ] SNS raw message delivery

EventBridge archives can store events and replay them later to an event bus. Schema discovery documents event shapes, SQS visibility timeout hides in-flight messages, and SNS raw delivery changes message envelope format.
```

```quiz
A DNS answer should return multiple healthy records and act as a lightweight availability option, without full load balancer features. Which Route 53 policy fits?
[ ] Simple routing only
[ ] Geolocation routing
[c] Multivalue answer routing
[ ] Failover routing only

Multivalue answer routing returns multiple healthy records and can improve availability for simple endpoints. It is not a substitute for ELB, but it matches lightweight DNS-level health-aware responses. Simple routing has no health-aware multi-answer behavior by default.
```

```quiz
A company wants one policy to manage backups for EBS, RDS, EFS, and DynamoDB across accounts. Which service should be used?
[ ] AWS DataSync
[c] AWS Backup
[ ] Amazon S3 Inventory
[ ] AWS CloudTrail

AWS Backup centralizes backup policy management for many supported AWS services and can work across accounts. DataSync transfers data, S3 Inventory lists objects, and CloudTrail records API activity.
```

```quiz
Existing S3 objects must be replicated to another Region after replication was enabled late. Which feature handles the backfill?
[ ] Transfer Acceleration
[c] S3 Batch Replication
[ ] S3 Select
[ ] Object Lambda

S3 Batch Replication can replicate existing objects, including objects created before the replication rule. Normal replication handles new objects after it is configured. Transfer Acceleration, Select, and Object Lambda solve different problems.
```

---

#aws #saa-c03 #quiz #domain2
