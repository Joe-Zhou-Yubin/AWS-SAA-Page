# Cross-Domain Architecture Scenarios Quiz

These questions mix security, resilience, performance, and cost constraints. They are meant to feel closer to SAA-C03 scenario questions than service-by-service recall.

Related: [[01 - Exam Overview]] | [[Domain 1 - Secure Architectures/00 - Domain 1 Exam Map]] | [[Domain 2 - Resilient Architectures/00 - Domain 2 Exam Map]] | [[Domain 3 - High-Performing Architectures/00 - Domain 3 Exam Map]] | [[Domain 4 - Cost-Optimized Architectures/00 - Domain 4 Exam Map]]

## Multi-Tier Web Architectures

```quiz
A public web app must be highly available, keep EC2 instances private, and serve HTTPS traffic globally with caching. Which design best fits?
[ ] Public EC2 instances in one AZ with EIP
[c] CloudFront to ALB with private EC2 targets across AZs
[ ] S3 Glacier origin with NAT gateway
[ ] Direct Connect to a single EC2 instance

CloudFront improves global HTTPS delivery and caching, while an ALB can route to private EC2 targets across multiple AZs. Public single-AZ EC2 is not highly available. Glacier is archive storage, and Direct Connect is not an internet web front door.
```

```quiz
A workload has a stateless web tier and a relational database. It must survive one AZ failure with minimal application changes. Which combination is best?
[ ] Single EC2 instance and RDS Single-AZ
[c] ALB plus Auto Scaling across AZs and RDS Multi-AZ
[ ] CloudFront only and EBS snapshots
[ ] SQS FIFO and S3 One Zone-IA

ALB with Auto Scaling across AZs protects the web tier, and RDS Multi-AZ provides database failover. Single-AZ components remain vulnerable. CloudFront and snapshots help in other ways but do not provide live relational failover. SQS and One Zone-IA do not match the stated architecture.
```

```quiz
A company wants to reduce database load from repeated product catalog reads while keeping the relational database as source of truth. Which addition is most appropriate?
[ ] S3 Object Lock
[c] ElastiCache
[ ] AWS Artifact
[ ] VPC Flow Logs

ElastiCache can cache repeated reads and reduce load on a relational database while the database remains the source of truth. Object Lock handles immutability, Artifact provides compliance documents, and Flow Logs provide network metadata.
```

## Event-Driven And Decoupled Systems

```quiz
An order service must accept requests even when fulfillment workers are temporarily slow, and workers can retry failed jobs. Which pattern is best?
[ ] Synchronous HTTP from order service to workers
[c] SQS queue with worker Auto Scaling
[ ] RDS read replica between services
[ ] CloudFront signed URL to workers

SQS decouples producers and consumers, buffers spikes, and lets workers retry jobs. Synchronous calls propagate slowness and failures. RDS replicas and signed URLs do not provide durable work buffering.
```

```quiz
An event should trigger several independent consumers, and each consumer must have its own retry and backlog. Which design fits?
[ ] One shared SQS queue for all consumers
[c] SNS topic fan-out to separate SQS queues
[ ] One Lambda function with no DLQ
[ ] Single RDS table polled by all consumers

SNS fan-out to separate SQS queues gives each consumer an independent durable copy and retry path. A shared queue creates competing consumers. A single Lambda or polled table is more tightly coupled and less resilient.
```

```quiz
A SaaS partner event must be routed to different AWS targets based on event fields, with optional replay after fixes. Which service is best?
[ ] Amazon SNS only
[c] Amazon EventBridge
[ ] Amazon EBS
[ ] AWS Direct Connect

EventBridge supports SaaS event sources, rule-based routing, archives, and replay. SNS is useful pub/sub but has less event-bus routing and replay functionality. EBS and Direct Connect solve unrelated infrastructure needs.
```

## Data And Analytics

```quiz
Application logs land in S3 and are queried occasionally by analysts. The team wants the lowest operations approach. Which choice is best?
[ ] Load all logs into RDS
[c] Query S3 with Athena
[ ] Run EC2 grep jobs manually
[ ] Store logs in EBS snapshots

Athena provides serverless SQL directly over S3, making it low-operations for occasional analysis. RDS is not ideal for raw log lakes, EC2 grep jobs add operational burden, and EBS snapshots are backups rather than a query layer.
```

```quiz
A streaming telemetry system needs multiple real-time consumers and replay for up to several days. Which service should anchor the ingestion layer?
[ ] SQS Standard
[c] Kinesis Data Streams
[ ] S3 Glacier Deep Archive
[ ] AWS Batch only

Kinesis Data Streams supports real-time streaming, multiple consumers, and retention-based replay. SQS is a queue, not a replayable stream for multiple consumers. Glacier is archive storage, and Batch schedules jobs rather than stream ingestion.
```

```quiz
A data lake query is too slow and expensive because Athena scans entire raw JSON files. Which improvement usually helps most?
[ ] Store objects in S3 Standard only
[c] Convert to partitioned Parquet
[ ] Enable RDS Multi-AZ
[ ] Add a public bucket policy

Partitioning and columnar formats such as Parquet reduce scanned data and improve Athena performance and cost. Storage class alone does not reduce scanned bytes. RDS Multi-AZ and public access do not optimize Athena scans.
```

## Security And Compliance

```quiz
A private application in a VPC needs to call Secrets Manager without using NAT or public internet paths. Which design is appropriate?
[ ] Public subnet route to internet gateway
[c] Interface VPC endpoint for Secrets Manager
[ ] S3 gateway endpoint only
[ ] CloudFront distribution

Secrets Manager uses interface endpoints for private VPC access. Internet gateway routing would expose public paths. S3 gateway endpoints only cover S3 and DynamoDB gateway endpoint services. CloudFront is a CDN.
```

```quiz
A company must ensure all new accounts cannot create public S3 buckets, while developers keep admin permissions inside accounts. Which control should be central?
[ ] IAM user password policy only
[c] SCP or account-level guardrail
[ ] EC2 placement group
[ ] CloudWatch dashboard

SCPs and account-level guardrails can restrict actions across accounts even when local admins have broad IAM permissions. Password policy, placement groups, and dashboards do not prevent public bucket creation.
```

```quiz
An application stores encrypted customer documents in S3, and auditors need key-use records. Which encryption option gives stronger auditability?
[ ] SSE-S3 only
[c] SSE-KMS
[ ] No encryption with private bucket
[ ] S3 website endpoint

SSE-KMS records KMS API usage in CloudTrail and allows key-level access controls. SSE-S3 is encrypted but offers less customer key audit control. Private-only without encryption and website endpoints do not meet the audit goal.
```

```quiz
A security incident requires finding whether an exposed access key was used from unusual locations. Which service is most likely to surface a finding?
[ ] AWS Budgets
[c] Amazon GuardDuty
[ ] Amazon EFS
[ ] AWS Private CA

GuardDuty detects suspicious API behavior, unusual locations, and possible credential compromise. Budgets tracks costs, EFS stores files, and Private CA issues private certificates.
```

## Hybrid And Networking

```quiz
An on-premises application needs private, consistent high-throughput access to AWS, and encryption can be layered separately. Which connection is best?
[ ] Internet gateway
[c] Direct Connect
[ ] CloudFront signed cookies
[ ] SQS long polling

Direct Connect provides dedicated private connectivity with consistent throughput. Encryption can be added with VPN over Direct Connect or MACsec where supported. Internet gateways, signed cookies, and long polling solve other problems.
```

```quiz
Several VPCs must share services privately without overlapping CIDR routing complexity growing as a mesh. Which architecture scales best?
[ ] Full mesh VPC peering only
[c] Transit Gateway hub-and-spoke
[ ] One NAT gateway for all VPCs
[ ] S3 static hosting

Transit Gateway simplifies routing among many VPCs and on-premises networks. Full mesh peering grows complex and is non-transitive. NAT gateways and static hosting do not provide multi-VPC routing.
```

```quiz
An IPv6-only private subnet needs outbound internet access while blocking inbound initiation. Which component fits?
[ ] NAT gateway
[c] Egress-only internet gateway
[ ] Internet gateway with public IPv4
[ ] Gateway Load Balancer

Egress-only internet gateway allows outbound IPv6 from a VPC while preventing inbound-initiated connections. NAT gateways are for IPv4. Internet gateways allow bidirectional routing for public resources, and GWLB is for appliances.
```

## Disaster Recovery

```quiz
A critical global NoSQL application requires active-active writes in two Regions and low RTO. Which database choice fits?
[ ] RDS Single-AZ
[c] DynamoDB global tables
[ ] EBS snapshots copied nightly
[ ] S3 One Zone-IA

DynamoDB global tables provide active-active multi-Region NoSQL writes and low-RTO regional resilience. RDS Single-AZ and nightly snapshots have weaker availability and recovery. One Zone-IA is lower availability object storage.
```

```quiz
A relational application can tolerate minutes of downtime but wants a scaled-down full stack already running in another Region. Which DR strategy is this?
[ ] Backup and restore
[ ] Pilot light
[c] Warm standby
[ ] No backup strategy

Warm standby keeps a complete but smaller version of the environment running and scales up during disaster. Backup and restore starts from backups, while pilot light keeps only core components running. No backup strategy is not a DR pattern.
```

```quiz
A team copies EBS snapshots to another Region but has no IaC templates or runbook. What is the biggest recovery risk?
[ ] Snapshots are encrypted
[c] Infrastructure rebuild may be slow and manual
[ ] EBS snapshots cannot cross Regions
[ ] S3 cannot store snapshot data

Backups protect data, but without automated infrastructure recreation and tested runbooks, RTO may be much longer than expected. Encrypted snapshots can be copied with proper KMS setup. EBS snapshots can be copied across Regions, and AWS stores snapshot data durably.
```

## Cost And Tradeoffs

```quiz
A workload has variable traffic, no server management requirement, and short event-driven tasks. Which compute choice often optimizes cost and operations?
[ ] Always-on largest EC2 instance
[c] AWS Lambda
[ ] Dedicated Host
[ ] Manual cron on a bastion host

Lambda is well-suited to short event-driven tasks with variable traffic and low operational overhead. Always-on large EC2 and Dedicated Hosts are costly for variable usage. Manual cron on a bastion adds operational burden.
```

```quiz
Private workloads send high-volume DynamoDB traffic through NAT gateways. Which change reduces cost while preserving private routing?
[ ] Add CloudFront
[c] DynamoDB gateway endpoint
[ ] Use public IPs on all instances
[ ] Disable encryption

DynamoDB gateway endpoints route private VPC traffic to DynamoDB without NAT gateway processing charges. CloudFront does not front DynamoDB API access for private workloads. Public IPs and disabling encryption weaken the architecture.
```

```quiz
A data archive is accessed once or twice per year and can wait several hours for restore. Which S3 class is most cost aligned?
[ ] S3 Standard
[ ] S3 Standard-IA
[ ] S3 Glacier Instant Retrieval
[c] S3 Glacier Deep Archive

Glacier Deep Archive is designed for rarely accessed long-term archives with hours-long retrieval. Standard, Standard-IA, and Glacier Instant Retrieval trade higher storage cost for faster access.
```

```quiz
A company wants to lower compute cost but cannot tolerate interruption for its primary database. Which option is least appropriate?
[ ] RDS Reserved Instance
[ ] Compute Savings Plan for app tier
[c] Spot Instances for the database
[ ] Rightsizing overprovisioned instances

Spot Instances can be interrupted and are not suitable for a primary stateful database that cannot tolerate interruption. Reserved Instances, Savings Plans, and rightsizing can reduce cost while preserving more predictable operation.
```

## Service Selection Traps

```quiz
A question says "least operational overhead" for running containers and does not require Kubernetes. Which answer is usually more aligned?
[ ] EKS with self-managed nodes
[c] ECS on Fargate
[ ] EC2 instances with Docker manually installed
[ ] On-premises Kubernetes over VPN

ECS on Fargate removes server management and avoids Kubernetes control-plane complexity when Kubernetes is not required. The other options add node or platform operations.
```

```quiz
A question asks for file storage mounted by many Linux EC2 instances and also says object lifecycle policies are required. Which service pair best separates needs?
[ ] EBS only for all files and lifecycle
[c] EFS for mounted files and S3 for lifecycle-managed objects
[ ] Instance store for shared files and archive
[ ] RDS for file mounts and lifecycle

EFS handles shared Linux file mounts, while S3 handles object lifecycle policies. EBS is block storage for one AZ attachment patterns, instance store is ephemeral local storage, and RDS is a database service.
```

```quiz
A public REST API needs request throttling, auth integration, and Lambda backend with minimal server management. Which front door is best?
[ ] NAT gateway
[c] API Gateway
[ ] Direct Connect
[ ] EBS Multi-Attach

API Gateway provides managed API front door features such as throttling, authorization, and Lambda integration. NAT, Direct Connect, and EBS Multi-Attach solve networking or storage problems, not API management.
```

```quiz
A workload needs low-latency SQL transactions and complex joins. Which database choice is usually better than DynamoDB?
[ ] S3 Select
[c] Aurora or RDS
[ ] Kinesis Data Firehose
[ ] ElastiCache only

Aurora or RDS fit relational SQL transactions and joins. DynamoDB is excellent for key-value/document access patterns but not complex joins. S3 Select, Firehose, and ElastiCache are not relational transactional databases.
```

---

#aws #saa-c03 #quiz #cross-domain
