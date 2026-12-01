# AWS Solutions Architect Associate (SAA-C03) - Study Checklist

## Exam Overview
- **Exam Code:** SAA-C03
- **Duration:** 130 minutes
- **Questions:** 65 total (50 scored + 15 unscored)
- **Passing Score:** 720/1000
- **Format:** Multiple choice & multiple response

---

## Domain 1: Design Secure Architectures (30%)

Study map: [[Domain 1 - Secure Architectures/00 - Domain 1 Exam Map]]

### IAM & Access Management
- [ ] IAM Users, Groups, Roles, Policies
- [ ] IAM Identity Center (SSO)
- [ ] AWS Organizations & SCPs
- [ ] Resource-based vs Identity-based policies
- [ ] Cross-account access
- [ ] Federation (SAML, Web Identity)
- [ ] Amazon Cognito

### Data Protection
- [ ] AWS KMS (CMKs, encryption types)
- [ ] AWS CloudHSM
- [ ] AWS Certificate Manager (ACM)
- [ ] AWS Secrets Manager
- [ ] S3 encryption (SSE-S3, SSE-KMS, SSE-C)
- [ ] EBS encryption
- [ ] RDS encryption & SSL
- [ ] Data in transit vs at rest

### Network Security
- [ ] VPC Security Groups
- [ ] Network ACLs (NACLs)
- [ ] AWS WAF
- [ ] AWS Shield (Standard & Advanced)
- [ ] AWS Network Firewall
- [ ] AWS Firewall Manager
- [ ] VPC Flow Logs
- [ ] AWS PrivateLink / VPC Endpoints

### Monitoring & Compliance
- [ ] AWS CloudTrail
- [ ] Amazon GuardDuty
- [ ] Amazon Inspector
- [ ] Amazon Macie
- [ ] Amazon Detective
- [ ] AWS Security Hub
- [ ] AWS Config
- [ ] AWS Audit Manager
- [ ] AWS Artifact

---

## Domain 2: Design Resilient Architectures (26%)

Study map: [[Domain 2 - Resilient Architectures/00 - Domain 2 Exam Map]]

### Compute Resilience
- [ ] EC2 Auto Scaling (launch templates, policies, lifecycle hooks)
- [ ] Elastic Load Balancing (ALB, NLB, GLB, CLB)
- [ ] EC2 placement groups
- [ ] EC2 instance store vs EBS

### Storage Resilience
- [ ] S3 storage classes & lifecycle policies
- [ ] S3 versioning & replication (CRR, SRR)
- [ ] S3 Glacier & retrieval options
- [ ] EBS volume types & snapshots
- [ ] EFS (performance modes, throughput modes)
- [ ] AWS Backup

### Database Resilience
- [ ] RDS Multi-AZ deployments
- [ ] RDS Read Replicas
- [ ] Amazon Aurora (replicas, Global Database, failover)
- [ ] DynamoDB (global tables, DAX, streams)
- [ ] ElastiCache (Redis cluster mode, replication)

### Architecture Patterns
- [ ] Multi-AZ vs Multi-Region
- [ ] Disaster Recovery strategies (Backup/Restore, Pilot Light, Warm Standby, Active-Active)
- [ ] Decoupled architectures (SQS, SNS, EventBridge)
- [ ] Stateless application design
- [ ] AWS Global Accelerator
- [ ] Route 53 routing policies & health checks

---

## Domain 3: Design High-Performing Architectures (24%)

Study map: [[Domain 3 - High-Performing Architectures/00 - Domain 3 Exam Map]]

### Compute Performance
- [ ] EC2 instance types & selection
- [ ] EC2 Enhanced Networking (ENA, EFA)
- [ ] Lambda (concurrency, layers, destinations)
- [ ] AWS Batch
- [ ] Containers (ECS, EKS, Fargate)
- [ ] Elastic Beanstalk

### Storage Performance
- [ ] EBS volume types (gp3, io2, st1, sc1)
- [ ] EBS IOPS & throughput optimization
- [ ] S3 Transfer Acceleration
- [ ] S3 multipart upload
- [ ] S3 Select & Glacier Select
- [ ] Amazon FSx (Windows, Lustre, NetApp, OpenZFS)
- [ ] AWS Storage Gateway

### Database Performance
- [ ] RDS instance types & read replicas
- [ ] Aurora Serverless
- [ ] DynamoDB (capacity modes, partition keys, GSI/LSI)
- [ ] Amazon Redshift
- [ ] Amazon DocumentDB
- [ ] Amazon Keyspaces
- [ ] Amazon Neptune

### Networking Performance
- [ ] CloudFront (caching, origins, behaviors)
- [ ] Route 53 (latency-based, geolocation, geoproximity routing)
- [ ] VPC peering
- [ ] AWS Transit Gateway
- [ ] AWS Direct Connect
- [ ] Site-to-Site VPN

### Data & Analytics
- [ ] Amazon Kinesis (Data Streams, Firehose)
- [ ] Amazon Athena
- [ ] AWS Glue
- [ ] Amazon EMR
- [ ] Amazon OpenSearch Service
- [ ] Amazon MSK
- [ ] AWS Lake Formation

---

## Domain 4: Design Cost-Optimized Architectures (20%)

Study map: [[Domain 4 - Cost-Optimized Architectures/00 - Domain 4 Exam Map]]

### Compute Cost Optimization
- [ ] EC2 pricing models (On-Demand, Reserved, Spot, Savings Plans, Dedicated)
- [ ] Spot Instances & Spot Fleets
- [ ] Right-sizing with AWS Compute Optimizer
- [ ] Lambda pricing model
- [ ] Fargate vs EC2 launch type cost comparison

### Storage Cost Optimization
- [ ] S3 storage class analysis & Intelligent-Tiering
- [ ] S3 lifecycle policies
- [ ] EBS volume optimization (gp3 vs gp2)
- [ ] Data transfer costs
- [ ] AWS Storage Gateway for hybrid

### Database Cost Optimization
- [ ] RDS Reserved Instances
- [ ] Aurora Serverless for variable workloads
- [ ] DynamoDB on-demand vs provisioned capacity
- [ ] ElastiCache vs DAX decision

### Cost Management Tools
- [ ] AWS Cost Explorer
- [ ] AWS Budgets
- [ ] AWS Cost and Usage Report
- [ ] Savings Plans
- [ ] AWS Trusted Advisor cost checks
- [ ] AWS Organizations consolidated billing

---

## Cross-Cutting Services

### Application Integration
- [ ] Amazon SQS (Standard & FIFO)
- [ ] Amazon SNS
- [ ] Amazon EventBridge
- [ ] AWS Step Functions
- [ ] Amazon MQ
- [ ] Amazon AppFlow
- [ ] AWS AppSync

### Migration & Transfer
- [ ] AWS Application Migration Service
- [ ] AWS DMS (Database Migration Service)
- [ ] AWS DataSync
- [ ] AWS Snow Family (Snowcone, Snowball, Snowmobile)
- [ ] AWS Transfer Family

### Management & Governance
- [ ] AWS CloudFormation
- [ ] AWS Systems Manager
- [ ] Amazon CloudWatch (metrics, alarms, logs, dashboards)
- [ ] AWS Auto Scaling
- [ ] AWS Control Tower
- [ ] AWS Service Catalog
- [ ] AWS License Manager
- [ ] AWS Well-Architected Tool
- [ ] AWS Health Dashboard

### Machine Learning (High-Level)
- [ ] Amazon Rekognition
- [ ] Amazon Transcribe
- [ ] Amazon Polly
- [ ] Amazon Translate
- [ ] Amazon Lex
- [ ] Amazon Comprehend
- [ ] Amazon Textract
- [ ] Amazon Kendra
- [ ] Amazon SageMaker AI

### Other Services
- [ ] AWS X-Ray
- [ ] AWS Amplify
- [ ] Amazon API Gateway
- [ ] AWS Outposts
- [ ] AWS Wavelength
- [ ] VMware Cloud on AWS
- [ ] Amazon Elastic Transcoder
- [ ] Amazon Kinesis Video Streams
- [ ] AWS Resource Access Manager (RAM)
- [ ] AWS Directory Service

---

## Study Progress

| Domain | Weight | Status |
|--------|--------|--------|
| Domain 1: Secure Architectures | 30% | ⬜ Not Started |
| Domain 2: Resilient Architectures | 26% | ⬜ Not Started |
| Domain 3: High-Performing Architectures | 24% | ⬜ Not Started |
| Domain 4: Cost-Optimized Architectures | 20% | ⬜ Not Started |

---

## Resources
- [[Resources/AWS Certified Solutions Architect Slides v47.pdf]]
- [AWS Official Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html)
- [[Resources/Reference Sources]]
- [[Quizzes/00 - Quiz Index]]
- Practice Exams
- Hands-on Labs
