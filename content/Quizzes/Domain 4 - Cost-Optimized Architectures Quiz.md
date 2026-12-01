# Domain 4 - Cost-Optimized Architectures Quiz

Related study map: [[Domain 4 - Cost-Optimized Architectures/00 - Domain 4 Exam Map]]

## EC2 Pricing

```quiz
A steady web fleet runs all year, but the team wants flexibility across instance families, Regions, and operating systems. Which discount model is best?
[ ] Standard Reserved Instances
[c] Compute Savings Plans
[ ] Spot Instances only
[ ] Dedicated Hosts only

Compute Savings Plans provide broad flexibility across instance family, Region, OS, tenancy, and compute services while discounting steady usage. Standard RIs can be cheaper for fixed needs but are less flexible. Spot is interruptible, and Dedicated Hosts are mainly for licensing/compliance.
```

```quiz
A batch rendering workload checkpoints progress and can tolerate interruptions. Which purchasing model should minimize compute cost?
[ ] On-Demand only
[ ] Dedicated Instances
[c] Spot Instances
[ ] Zonal Reserved Instances only

Spot Instances offer the largest discounts for interruptible workloads that can retry or checkpoint. On-Demand is safer but more expensive. Dedicated Instances address hardware isolation. Zonal RIs target steady capacity, not interruptible low-cost bursts.
```

## S3 Cost Optimization

```quiz
Objects are frequently accessed for 30 days, rarely accessed for 6 months, then kept only for compliance archives. Which feature should automate cost reduction?
[ ] S3 Object Lambda
[c] S3 lifecycle policy
[ ] S3 Multi-Region Access Point only
[ ] S3 requester pays only

Lifecycle policies transition or expire objects based on age, prefix, or tags. Object Lambda transforms reads, Multi-Region Access Points simplify global access, and Requester Pays shifts charges but does not tier objects over time.
```

```quiz
Access patterns for millions of objects are unpredictable and change over time. The team wants automatic tiering with millisecond access for active data. Which class fits?
[ ] S3 One Zone-IA
[c] S3 Intelligent-Tiering
[ ] S3 Glacier Deep Archive only
[ ] EBS gp3

S3 Intelligent-Tiering automatically moves objects across access tiers based on usage and is intended for unknown or changing access patterns. One Zone-IA trades availability for cost, Deep Archive is for long retrieval times, and EBS gp3 is block storage.
```

## Database Cost Optimization

```quiz
A new DynamoDB-backed service has highly unpredictable launch traffic. Which capacity mode avoids overprovisioning?
[ ] Provisioned capacity fixed at peak
[c] On-demand capacity
[ ] RDS Reserved Instance
[ ] ElastiCache reserved node only

DynamoDB on-demand charges per request and avoids preplanning capacity for unpredictable workloads. Fixed provisioned capacity can overpay or throttle. RDS and ElastiCache purchasing options do not apply to DynamoDB table capacity.
```

```quiz
A stable production RDS database runs continuously with predictable utilization. What is a common way to reduce cost without changing the engine?
[ ] Move it to Spot Instances
[c] Buy an RDS Reserved Instance
[ ] Disable automated backups always
[ ] Replace Multi-AZ with a single NAT gateway

RDS Reserved Instances discount steady database usage while preserving the managed engine. RDS does not run on customer Spot Instances. Disabling backups can violate recovery needs, and NAT gateways are unrelated to database engine cost.
```

## Cost Management Tools

```quiz
A finance team wants alerts when monthly AWS spend is forecasted to exceed a threshold. Which tool is best?
[ ] AWS Config rule
[c] AWS Budgets
[ ] Amazon Inspector
[ ] AWS CloudHSM

AWS Budgets can alert on actual or forecasted cost and usage thresholds. Config evaluates resource compliance, Inspector scans vulnerabilities, and CloudHSM provides dedicated HSMs.
```

```quiz
A data team needs the most detailed billing dataset in S3 for Athena analysis. Which billing output should they enable?
[ ] Cost Explorer chart export only
[c] Cost and Usage Report
[ ] CloudWatch Logs Insights
[ ] Trusted Advisor refresh

The Cost and Usage Report is the detailed billing dataset delivered to S3 and commonly queried with Athena or loaded into BI tools. Cost Explorer is useful interactively but less granular. CloudWatch Logs Insights and Trusted Advisor are not raw billing datasets.
```

## Data Transfer Costs

```quiz
Private subnet instances download large volumes from S3 through a NAT gateway. What change usually reduces network cost?
[ ] Add another internet gateway
[c] Add an S3 gateway endpoint
[ ] Move S3 into the VPC
[ ] Use CloudHSM for S3 keys

An S3 gateway endpoint routes private VPC traffic to S3 without NAT gateway data processing charges. An internet gateway does not help private subnet cost. S3 is not moved into a customer VPC. CloudHSM changes key control, not transfer path.
```

```quiz
A public website serves the same large static files globally from S3, causing high internet egress and origin request load. Which service can reduce repeated origin transfer?
[ ] AWS Config
[c] Amazon CloudFront
[ ] AWS Organizations
[ ] Amazon Macie

CloudFront caches static content at edge locations, reducing repeated requests and transfer from the S3 origin while improving latency. Config, Organizations, and Macie do not provide CDN caching.
```

## Additional Scenario Set

```quiz
A private subnet sends frequent traffic to S3 through a NAT gateway. Which change usually reduces cost without reducing privacy?
[ ] Add a second NAT gateway
[c] Use an S3 gateway endpoint
[ ] Use a public subnet for all instances
[ ] Enable S3 Object Lock

An S3 gateway endpoint avoids NAT gateway processing for private S3 traffic. More NAT gateways can improve resilience but increase hourly cost. Public subnets reduce privacy, and Object Lock is for retention.
```

```quiz
An application uses gp2 volumes mostly for baseline performance but wants lower cost and independently tuned IOPS. Which EBS type is usually preferred?
[ ] st1
[c] gp3
[ ] sc1
[ ] io2 Block Express only

gp3 separates storage size from IOPS/throughput settings and is often cheaper than gp2 for equivalent baseline needs. st1 and sc1 are HDD throughput volumes. io2 Block Express is high-end provisioned IOPS storage.
```

```quiz
A team wants automated rightsizing recommendations for EC2 instances, Auto Scaling groups, EBS volumes, and Lambda functions. Which tool should they use?
[ ] AWS Artifact
[c] AWS Compute Optimizer
[ ] Amazon Macie
[ ] Route 53 Resolver

Compute Optimizer provides rightsizing recommendations for supported compute and storage resources. Artifact provides compliance reports, Macie scans S3 sensitive data, and Resolver handles DNS.
```

```quiz
A predictable Lambda workload runs often enough that duration and memory tuning matter. Which action can reduce cost while preserving performance?
[ ] Always lower memory to the minimum
[c] Test memory settings for best duration-cost balance
[ ] Move secrets into environment variables only
[ ] Disable CloudWatch Logs entirely

Lambda memory also affects CPU, so the cheapest setting is not always the lowest memory. Testing memory and duration finds the best cost/performance point. Secret placement and disabling logs do not directly optimize Lambda compute economics safely.
```

```quiz
A container workload runs continuously at high utilization and needs custom host-level agents. Which option may be more cost-effective than Fargate?
[ ] Lambda only
[c] ECS on EC2 with reserved capacity
[ ] S3 Batch Operations
[ ] API Gateway cache only

For steady high-utilization containers with host customization needs, ECS on EC2 can be cheaper, especially with Savings Plans or Reserved capacity. Fargate often wins for variable workloads and lower operations. The other services are not container capacity models.
```

```quiz
Archived records are rarely retrieved and can wait up to 12 hours for access. Which S3 class is usually the lowest-cost fit?
[ ] S3 Standard
[ ] S3 Standard-IA
[ ] S3 Glacier Instant Retrieval
[c] S3 Glacier Deep Archive

Glacier Deep Archive is designed for the lowest-cost long-term archive with hours-long retrieval. Standard and Standard-IA cost more for storage, and Glacier Instant Retrieval is for archive data requiring millisecond access.
```

```quiz
A workload requires guaranteed EC2 capacity in a specific AZ for an event but already has Savings Plans for discounts. What should be added?
[ ] Spot Fleet
[c] On-Demand Capacity Reservation
[ ] S3 lifecycle policy
[ ] AWS Budgets report

Savings Plans discount usage but do not guarantee capacity. On-Demand Capacity Reservations reserve capacity in a specific AZ. Spot can be interrupted, lifecycle policies manage S3 cost, and Budgets alerts on spend.
```

```quiz
A team needs to allocate monthly spend to applications and owners. What should be implemented first?
[ ] Disable consolidated billing
[c] Cost allocation tags
[ ] Store all logs in Deep Archive
[ ] Replace IAM roles with users

Cost allocation tags let billing data be grouped by application, owner, environment, or project after activation. Disabling consolidated billing reduces central visibility. Log archival and IAM user changes do not solve cost attribution.
```

```quiz
A workload sends large amounts of data across Availability Zones because NAT gateways are centralized in one AZ. What is the cost-aware resilience tradeoff?
[ ] Keep one NAT gateway because it is always most resilient
[c] Use NAT gateways per AZ when resilience outweighs extra hourly cost
[ ] Remove all private subnets
[ ] Replace NAT with CloudTrail

One NAT gateway can reduce hourly cost but creates AZ dependency and cross-AZ transfer charges. NAT per AZ costs more hourly but improves resilience and can reduce cross-AZ paths. Removing private subnets or using CloudTrail does not solve the routing tradeoff.
```

```quiz
A company wants to stop paying for stale unattached block storage after instance termination. What should be reviewed?
[ ] Route 53 hosted zones only
[c] Unattached EBS volumes
[ ] ACM public certificates only
[ ] S3 bucket names

Unattached EBS volumes continue to incur storage charges until deleted. Route 53 hosted zones, ACM certificates, and bucket names are separate cost/resource categories.
```

---

#aws #saa-c03 #quiz #domain4
