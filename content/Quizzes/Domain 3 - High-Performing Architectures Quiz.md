# Domain 3 - High-Performing Architectures Quiz

Related study map: [[Domain 3 - High-Performing Architectures/00 - Domain 3 Exam Map]]

## EC2

```quiz
A tightly coupled HPC workload needs the lowest network latency between instances in one Availability Zone. Which placement strategy is best?
[ ] Spread placement group
[c] Cluster placement group
[ ] Partition placement group
[ ] Multi-Region active-active deployment

Cluster placement groups place instances close together in one AZ for low latency and high throughput. Spread placement separates instances for failure isolation. Partition placement separates large distributed systems into failure partitions. Multi-Region active-active adds distance and latency.
```

## Lambda

```quiz
A latency-sensitive API uses Lambda, and cold starts are causing unacceptable p95 latency. Which feature directly addresses this?
[ ] Lambda destinations
[c] Provisioned concurrency
[ ] S3 Transfer Acceleration
[ ] DynamoDB TTL

Provisioned concurrency keeps Lambda execution environments initialized ahead of requests. Destinations route async outcomes, Transfer Acceleration speeds S3 transfers, and TTL expires DynamoDB items.
```

## Containers

```quiz
A team wants to run containers without managing EC2 worker nodes, but they do not require Kubernetes APIs. Which option is the simplest fit?
[ ] ECS on EC2
[c] ECS with Fargate
[ ] EKS managed node group
[ ] EC2 Auto Scaling only

ECS with Fargate runs containers serverlessly without managing EC2 capacity and is simpler when Kubernetes compatibility is not required. ECS on EC2 and EKS node groups still involve node capacity. Auto Scaling alone is not a container orchestrator.
```

## CloudFront

```quiz
Global users repeatedly download static assets from S3, and the origin must remain private. Which design improves performance and security?
[ ] Public S3 bucket with ACLs
[c] CloudFront with Origin Access Control
[ ] Direct S3 website endpoint only
[ ] NAT gateway in front of S3

CloudFront caches content at edge locations and Origin Access Control keeps the S3 origin private. A public bucket weakens security. Direct S3 access lacks global edge caching, and NAT gateways are for VPC egress, not S3 origin protection.
```

## Direct Connect

```quiz
An enterprise needs consistent high-throughput private connectivity from its data center to AWS. Which service is the best match?
[ ] Site-to-Site VPN only
[c] AWS Direct Connect
[ ] VPC Flow Logs
[ ] Internet Gateway

Direct Connect provides dedicated network connectivity with more consistent performance than internet-based VPN. VPN can be useful and encrypted, but internet variability remains. Flow Logs are observability, and an internet gateway exposes public routing.
```

## Transit Gateway

```quiz
Thirty VPCs and an on-premises network need scalable hub-and-spoke routing. What should replace many individual peering links?
[ ] One NAT gateway
[c] AWS Transit Gateway
[ ] Security group referencing
[ ] Route 53 private hosted zone only

Transit Gateway centralizes routing across many VPCs and hybrid attachments. NAT gateway handles outbound internet access, security groups do not route traffic, and private hosted zones solve DNS naming, not network transit.
```

## Kinesis

```quiz
A clickstream needs near-real-time processing by multiple independent consumers with replay capability. Which service should you choose?
[ ] SQS Standard queue
[c] Kinesis Data Streams
[ ] Amazon MQ only
[ ] S3 Batch Operations

Kinesis Data Streams supports streaming records, multiple consumers, ordering per shard, and replay within the retention window. SQS is better for decoupled work queues. Amazon MQ is for broker compatibility, and S3 Batch Operations acts on existing S3 objects.
```

## Athena

```quiz
A team occasionally runs SQL queries over compressed log files stored in S3 and wants no cluster to manage. Which service fits?
[ ] Amazon Redshift provisioned cluster
[c] Amazon Athena
[ ] Amazon RDS MySQL
[ ] Amazon ElastiCache

Athena is serverless SQL over data in S3 and works well for ad hoc analysis. Redshift is powerful for data warehousing but requires more cluster/serverless warehouse planning. RDS is OLTP, and ElastiCache is an in-memory cache.
```

## Redshift

```quiz
A company needs high-performance analytics over a large structured warehouse with columnar storage and MPP query execution. Which service fits?
[ ] Amazon RDS for PostgreSQL
[c] Amazon Redshift
[ ] Amazon SQS
[ ] AWS Secrets Manager

Redshift is a managed data warehouse using columnar storage and massively parallel processing. RDS is for transactional relational workloads, SQS is messaging, and Secrets Manager stores credentials.
```

## OpenSearch

```quiz
An operations team needs fast full-text search and log analytics dashboards across application logs. Which service is the closest fit?
[ ] Amazon Athena only
[c] Amazon OpenSearch Service
[ ] Amazon EFS
[ ] AWS Certificate Manager

OpenSearch supports search, indexing, and log analytics dashboards. Athena can query S3 logs but is not a full-text search cluster. EFS is file storage, and ACM manages certificates.
```

## FSx

```quiz
A high-performance computing job needs a file system optimized for fast processing of datasets linked to S3. Which service is best?
[ ] Amazon EFS One Zone
[c] FSx for Lustre
[ ] S3 Glacier Flexible Retrieval
[ ] EBS sc1

FSx for Lustre is built for high-performance file workloads and can integrate with S3 datasets. EFS is general shared Linux file storage, Glacier is archive object storage, and sc1 is low-cost HDD block storage for infrequent throughput-oriented workloads.
```

## Storage Gateway

```quiz
An on-premises file application must keep using NFS/SMB while storing data durably in S3. Which gateway type fits?
[ ] Volume Gateway cached mode
[c] File Gateway
[ ] Tape Gateway only
[ ] NAT Gateway

File Gateway exposes NFS/SMB shares backed by S3 objects. Volume Gateway presents iSCSI block volumes, Tape Gateway emulates virtual tapes, and NAT Gateway is for VPC egress.
```

## API Gateway

```quiz
A serverless backend needs a managed public HTTPS front door with throttling and Lambda integration. Which service should be used?
[ ] Application Load Balancer only
[c] Amazon API Gateway
[ ] AWS Direct Connect
[ ] Amazon Route 53 Resolver only

API Gateway provides managed API endpoints, throttling, authorization options, and Lambda integrations. ALB can invoke Lambda in some patterns, but API Gateway is the common managed API front door. Direct Connect and Route 53 Resolver are network services.
```

## Additional Scenario Set

```quiz
A DynamoDB table has one partition key value receiving most writes and causing throttling. What is the most direct design issue?
[ ] Too many GSIs
[c] Hot partition key
[ ] Missing CloudFront cache
[ ] EBS throughput limit

A skewed partition key creates hot partitions, limiting DynamoDB performance even when table-level capacity appears sufficient. GSIs can add cost and capacity concerns, but the described symptom is concentrated writes. CloudFront and EBS do not fix DynamoDB key design.
```

```quiz
A Lambda function needs to process messages from an SQS queue in batches while AWS handles polling. What should be configured?
[ ] Lambda function URL
[c] Event source mapping
[ ] CloudFront behavior
[ ] VPC peering connection

Lambda event source mappings poll SQS, Kinesis, and DynamoDB Streams and invoke the function with batches. Function URLs expose HTTPS endpoints. CloudFront behavior and VPC peering do not poll queues.
```

```quiz
An API needs the lowest-cost API Gateway option for simple Lambda proxy routes with JWT authorization. Which API type is usually preferred?
[ ] REST API
[c] HTTP API
[ ] WebSocket API
[ ] PrivateLink endpoint service

HTTP APIs are lower-cost and lower-latency for common API Gateway use cases, including Lambda proxy and JWT authorizers. REST APIs offer more advanced features. WebSocket APIs are bidirectional, and PrivateLink endpoint services are not API Gateway API types.
```

```quiz
A CloudFront function must rewrite viewer request URLs at very high scale with minimal latency. Which edge compute option fits?
[c] CloudFront Functions
[ ] Lambda in a private subnet
[ ] AWS Batch job
[ ] Step Functions Express workflow

CloudFront Functions are designed for lightweight viewer request/response logic with very low latency. Lambda in a VPC, Batch, and Step Functions are not edge request rewrite tools.
```

```quiz
A workload needs static anycast IPs and improved global routing for TCP traffic to regional ALBs. Which service fits?
[ ] CloudFront only
[c] AWS Global Accelerator
[ ] Route 53 Resolver
[ ] VPC Flow Logs

Global Accelerator provides static anycast IPs and routes TCP/UDP traffic over the AWS global network to endpoints such as ALBs and NLBs. CloudFront is for HTTP content delivery. Resolver handles DNS, and Flow Logs provide network observability.
```

```quiz
An on-premises data center connects to multiple VPCs in different Regions through Direct Connect. Which component helps share the connection globally?
[ ] Internet gateway
[c] Direct Connect gateway
[ ] NAT instance
[ ] Egress-only internet gateway

Direct Connect gateway lets you connect Direct Connect to VPCs in different Regions through virtual private gateways or Transit Gateway. Internet gateways and NAT devices handle internet routing, not Direct Connect sharing.
```

```quiz
Data in S3 must be transformed into Parquet and cataloged for Athena queries with managed ETL. Which service is most appropriate?
[ ] Amazon SQS
[c] AWS Glue
[ ] AWS Shield
[ ] Amazon Cognito

AWS Glue provides managed ETL and Data Catalog capabilities for data lakes. SQS is messaging, Shield is DDoS protection, and Cognito handles application identity.
```

```quiz
A large Hadoop/Spark workload needs managed cluster processing over big data. Which service is the traditional AWS fit?
[ ] Amazon RDS
[c] Amazon EMR
[ ] Amazon Macie
[ ] AWS Certificate Manager

Amazon EMR manages big data frameworks such as Spark and Hadoop. RDS is transactional relational database service. Macie discovers sensitive data, and ACM manages certificates.
```

```quiz
An RDS-backed Lambda application opens too many database connections during bursts. What improves connection handling?
[ ] DynamoDB TTL
[c] RDS Proxy
[ ] S3 Object Lock
[ ] CloudFront invalidation

RDS Proxy pools and manages database connections, reducing connection storms from Lambda bursts and improving failover behavior. TTL, Object Lock, and invalidation solve unrelated problems.
```

```quiz
An application requires Windows SMB file shares with Active Directory integration. Which file service is the best match?
[ ] Amazon EFS
[c] FSx for Windows File Server
[ ] S3 Standard
[ ] EBS st1

FSx for Windows File Server provides managed Windows file shares over SMB and integrates with Active Directory. EFS is Linux POSIX file storage, S3 is object storage, and EBS st1 is block storage.
```

---

#aws #saa-c03 #quiz #domain3
