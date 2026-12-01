# Practice Quiz 1

65 distinct SAA-C03 practice questions spanning all four domains.

Some questions have multiple correct answers; select the number indicated in the question. Explanations appear after answering.

Related: [[01 - Exam Overview]] | [[Domain 1 - Secure Architectures/00 - Domain 1 Exam Map]] | [[Domain 2 - Resilient Architectures/00 - Domain 2 Exam Map]] | [[Domain 3 - High-Performing Architectures/00 - Domain 3 Exam Map]] | [[Domain 4 - Cost-Optimized Architectures/00 - Domain 4 Exam Map]]

## Questions

```quiz
A media company runs a photo-sharing web application that is accessed across three different countries. The application is deployed on several Amazon Elastic Compute Cloud (Amazon EC2) instances running behind an Application Load Balancer. With new government regulations, the company has been asked to block access from two countries and allow access only from the home country of the company. Which configuration should be used to meet this changed requirement?
[ ] Configure the security group on the Application Load Balancer
[ ] Use Geo Restriction feature of Amazon CloudFront in a Amazon Virtual Private Cloud (Amazon VPC)
[c] Configure AWS Web Application Firewall (AWS WAF) on the Application Load Balancer in a Amazon Virtual Private Cloud (Amazon VPC)
[ ] Configure the security group for the Amazon EC2 instances

AWS WAF is a web application firewall service that lets you monitor web requests and protect your web applications from malicious requests. You can use AWS WAF with your Application Load Balancer to allow or block requests based on the rules in a web access control list (web ACL). Geographic (Geo) Match Conditions in AWS WAF allows you to restrict application access based on the geographic location of your viewers. With geo match conditions you can choose the countries from which AWS WAF should allow access.

Incorrect options: Use Geo Restriction feature of Amazon CloudFront in a Amazon Virtual Private Cloud (Amazon VPC) — CloudFront works from edge locations and doesn't belong to a VPC. Configure the security group on the Application Load Balancer / Configure the security group for the Amazon EC2 instances — Security Groups cannot restrict access based on the user's geographic location.
```

```quiz
One of the biggest football leagues in Europe has granted the distribution rights for live streaming its matches in the USA to a silicon valley based streaming services company. As per the terms of distribution, the company must make sure that only users from the USA are able to live stream the matches on their platform. Users from other countries in the world must be denied access to these live-streamed matches. Which of the following options would allow the company to enforce these streaming restrictions? (Select two)
[ ] Use Amazon Route 53 based weighted routing policy to restrict distribution of content to only the locations in which you have distribution rights
[ ] Use Amazon Route 53 based failover routing policy to restrict distribution of content to only the locations in which you have distribution rights
[c] Use georestriction to prevent users in specific geographic locations from accessing content that you're distributing through a Amazon CloudFront web distribution
[c] Use Amazon Route 53 based geolocation routing policy to restrict distribution of content to only the locations in which you have distribution rights
[ ] Use Amazon Route 53 based latency-based routing policy to restrict distribution of content to only the locations in which you have distribution rights

Correct options: Route 53 geolocation routing lets you choose the resources that serve your traffic based on the geographic location of your users and can restrict distribution of content to only the locations in which you have distribution rights. CloudFront georestriction (geo-blocking) lets you allow or prevent users in specific countries from accessing your content via a whitelist or blacklist.

Incorrect options: Latency-based routing routes to the region that provides the lowest latency — it cannot restrict content by rights. Weighted routing controls traffic distribution percentages across resources. Failover routing routes to a secondary when the primary is unhealthy. None of these three can restrict distribution rights by geography.
```

```quiz
An IT security consultancy is working on a solution to protect data stored in Amazon S3 from any malicious activity as well as check for any vulnerabilities on Amazon EC2 instances. As a solutions architect, which of the following solutions would you suggest to help address the given requirement?
[ ] Use Amazon Inspector to monitor any malicious activity on data stored in Amazon S3. Use security assessments provided by Amazon Inspector to check for vulnerabilities on Amazon EC2 instances
[ ] Use Amazon Inspector to monitor any malicious activity on data stored in Amazon S3. Use security assessments provided by Amazon GuardDuty to check for vulnerabilities on Amazon EC2 instances
[ ] Use Amazon GuardDuty to monitor any malicious activity on data stored in Amazon S3. Use security assessments provided by Amazon GuardDuty to check for vulnerabilities on Amazon EC2 instances
[c] Use Amazon GuardDuty to monitor any malicious activity on data stored in Amazon S3. Use security assessments provided by Amazon Inspector to check for vulnerabilities on Amazon EC2 instances

Amazon GuardDuty offers threat detection that continuously monitors and protects your AWS accounts, workloads, and data stored in Amazon S3 by analyzing streams of meta-data from CloudTrail Events, VPC Flow Logs, and DNS Logs, using integrated threat intelligence and machine learning to identify threats. Amazon Inspector security assessments help you check for unintended network accessibility of your Amazon EC2 instances and for vulnerabilities on those EC2 instances, offered as pre-defined rules packages mapped to common security best practices and vulnerability definitions.
```

```quiz
A company uses Amazon S3 buckets for storing sensitive customer data. The company has defined different retention periods for different objects present in the Amazon S3 buckets, based on the compliance requirements. But, the retention rules do not seem to work as expected. Which of the following options represent a valid configuration for setting up retention periods for objects in Amazon S3 buckets? (Select two)
[ ] The bucket default settings will override any explicit retention mode or period you request on an object version
[ ] You cannot place a retention period on an object version through a bucket default setting
[c] Different versions of a single object can have different retention modes and periods
[ ] When you use bucket default settings, you specify a Retain Until Date for the object version
[c] When you apply a retention period to an object version explicitly, you specify a Retain Until Date for the object version

Correct options: When you apply a retention period to an object version explicitly, you specify a Retain Until Date for the object version — Amazon S3 stores this in the object version's metadata and protects the object version until the retention period expires. Different versions of a single object can have different retention modes and periods — retention periods apply to individual object versions.

Incorrect options: You cannot place a retention period on an object version through a bucket default setting — you can, either explicitly or through a bucket default setting. When you use bucket default settings, you specify a Retain Until Date — actually you specify a duration in days or years, not a Retain Until Date. The bucket default settings will override any explicit retention mode — actually explicit settings on an object version override bucket default settings.
```

```quiz
A healthcare company is developing a secure internal web portal hosted on AWS. The application must communicate with legacy systems that reside in the company's on-premises data centers. These data centers are connected to AWS via a site-to-site VPN. The company uses Amazon Route 53 as its DNS solution and requires the application to resolve private DNS records for the on-premises services from within its Amazon VPC. What is the MOST secure and appropriate way to meet these DNS resolution requirements?
[c] Create a Route 53 Resolver outbound endpoint. Define a forwarding rule that routes DNS queries for on-premises domains to the on-premises DNS server. Associate the rule with the VPC
[ ] Configure a Route 53 Resolver inbound endpoint and create a DNS forwarding rule. Enable recursive DNS resolution in the VPC to access on-premises services
[ ] Create a hybrid connectivity gateway and attach the on-premises DNS servers to Route 53 as authoritative zones for internal domains
[ ] Create a Route 53 private hosted zone for the on-premises domain. Associate the hosted zone with the VPC to allow the application to resolve DNS names of the on-premises services

A Route 53 Resolver outbound endpoint forwards DNS queries from the VPC to the on-premises DNS server across the site-to-site VPN. Forwarding rules determine which domain names are sent to the on-premises DNS server, and associating the rule with the VPC enables the application to securely resolve on-premises DNS records, following AWS best practices for hybrid DNS resolution.

Incorrect options: An inbound endpoint allows DNS queries from on-premises to resolve AWS-hosted private domains — the opposite direction. There is no "hybrid connectivity gateway" construct in AWS that attaches DNS servers to Route 53. A Route 53 private hosted zone is designed to resolve DNS names for AWS-hosted domains, not external on-premises DNS records — doing so would require manually duplicating records and introduces operational overhead and inconsistency.
```

```quiz
A biotech research company needs to perform data analytics on real-time lab results provided by a partner organization. The partner stores these lab results in an Amazon RDS for MySQL instance within the partner's own AWS account. The research company has a private VPC that does not have internet access, Direct Connect, or a VPN connection. However, the company must establish secure and private connectivity to the RDS database in the partner's VPC. The solution must allow the research company to connect from its VPC while minimizing complexity and complying with data security requirements. Which solution will meet these requirements?
[ ] Configure a client VPN endpoint in the company's account. Have researchers connect to the VPN from their local machines. Establish a Direct Connect gateway to the partner's VPC and route RDS traffic via this connection
[c] Instruct the partner to create a Network Load Balancer (NLB) in front of the Amazon RDS for MySQL instance. Use AWS PrivateLink to expose the NLB as an interface VPC endpoint in the research company's VPC
[ ] Instruct the partner to enable public access on the Amazon RDS instance and add a security group rule to allow inbound access from the company's IP range. The company accesses the database over the public internet through a NAT Gateway configured in a private subnet
[ ] Set up VPC peering between the company's VPC and the partner's VPC. Use AWS Transit Gateway in the partner's account to route traffic from the company's VPC to the database. Modify the RDS subnet route tables to allow access from the company's CIDR block

The partner creates an NLB in front of the RDS instance (e.g., via RDS Proxy or an EC2-based MySQL proxy), then creates a PrivateLink endpoint service. The research company connects via an interface VPC endpoint in its own VPC. Traffic stays entirely within the AWS network, with no internet gateway, VPN, or Direct Connect required.

Incorrect options: Client VPN is for user-based access, not VPC-to-VPC communication; Direct Connect is also explicitly not available. Enabling public RDS access and routing via NAT violates the no-internet-access requirement and raises serious security concerns. Using VPC peering and Transit Gateway together for the same pair of VPCs is an architectural contradiction — you use one or the other.
```

```quiz
A company has moved its business critical data to Amazon Elastic File System (Amazon EFS) which will be accessed by multiple Amazon EC2 instances. As an AWS Certified Solutions Architect - Associate, which of the following would you recommend to exercise access control such that only the permitted Amazon EC2 instances can read from the Amazon EFS file system? (Select two)
[ ] Use Amazon GuardDuty to curb unwanted access to Amazon EFS file system
[c] Use VPC security groups to control the network traffic to and from your file system
[ ] Use network access control list (network ACL) to control the network traffic to and from your Amazon EC2 instance
[ ] Set up the IAM policy root credentials to control and configure the clients accessing the Amazon EFS file system
[c] Use an IAM policy to control access for clients who can mount your file system with the required permissions

You control which Amazon EC2 instances can access your Amazon EFS file system by using VPC security group rules and AWS IAM policies. Use VPC security groups to control network traffic to and from your file system. Attach an IAM policy to your file system to control which clients can mount it and with what permissions. You may also use Amazon EFS Access Points to manage application access and POSIX-compliant user and group-level permissions for file and directory access.

Incorrect options: Network ACLs operate at the subnet level, not the instance level. "IAM policy root credentials" is not a real AWS construct and is a distractor. Amazon GuardDuty is a threat detection service — it cannot be used for access control to an EFS file system.
```

```quiz
A major bank is using Amazon Simple Queue Service (Amazon SQS) to migrate several core banking applications to the cloud to ensure high availability and cost efficiency while simplifying administrative complexity and overhead. The development team at the bank expects a peak rate of about 1000 messages per second to be processed via SQS. It is important that the messages are processed in order. Which of the following options can be used to implement this system?
[ ] Use Amazon SQS FIFO (First-In-First-Out) queue in batch mode of 2 messages per operation to process the messages at the peak rate
[ ] Use Amazon SQS standard queue to process the messages
[c] Use Amazon SQS FIFO (First-In-First-Out) queue in batch mode of 4 messages per operation to process the messages at the peak rate
[ ] Use Amazon SQS FIFO (First-In-First-Out) queue to process the messages

FIFO queues strictly preserve the order in which messages are sent and received. By default, FIFO queues support up to 300 messages per second. When you batch 10 messages per operation (maximum), FIFO queues can support up to 3,000 messages per second. Processing 4 messages per operation allows the FIFO queue to support up to 1,200 messages per second, which comfortably exceeds the 1,000 messages/second peak rate.

Incorrect options: Standard SQS queues offer only best-effort ordering and would not guarantee FIFO processing. FIFO without batching is capped at 300 msg/s — insufficient. Batching 2 messages per operation yields only 600 msg/s — still insufficient.
```

```quiz
A new DevOps engineer has just joined a development team and wants to understand the replication capabilities for Amazon RDS Multi-AZ deployment as well as Amazon RDS Read-replicas. Which of the following correctly summarizes these capabilities for the given database?
[ ] Multi-AZ follows asynchronous replication and spans at least two Availability Zones (AZs) within a single region. Read replicas follow synchronous replication and can be within an Availability Zone (AZ), Cross-AZ, or Cross-Region
[ ] Multi-AZ follows asynchronous replication and spans at least two Availability Zones (AZs) within a single region. Read replicas follow asynchronous replication and can be within an Availability Zone (AZ), Cross-AZ, or Cross-Region
[ ] Multi-AZ follows asynchronous replication and spans one Availability Zone (AZ) within a single region. Read replicas follow synchronous replication and can be within an Availability Zone (AZ), Cross-AZ, or Cross-Region
[c] Multi-AZ follows synchronous replication and spans at least two Availability Zones (AZs) within a single region. Read replicas follow asynchronous replication and can be within an Availability Zone (AZ), Cross-AZ, or Cross-Region

Amazon RDS Multi-AZ automatically creates a primary DB Instance and synchronously replicates the data to a standby instance in a different AZ. Multi-AZ spans at least two AZs within a single region. Amazon RDS Read Replicas use the engine's native asynchronous replication to update the replica whenever there is a change to the source DB instance. Read replicas can be within an AZ, Cross-AZ, or Cross-Region. Key exam point: Multi-AZ = synchronous; Read Replicas = asynchronous.
```

```quiz
A leading carmaker would like to build a new car-as-a-sensor service by leveraging fully serverless components that are provisioned and managed automatically by AWS. The development team at the carmaker does not want an option that requires the capacity to be manually provisioned, as it does not want to respond manually to changing volumes of sensor data. Given these constraints, which of the following solutions is the BEST fit to develop this car-as-a-sensor service?
[ ] Ingest the sensor data in Amazon Kinesis Data Streams, which is polled by an application running on an Amazon EC2 instance and the data is written into an auto-scaled Amazon DynamoDB table for downstream processing
[ ] Ingest the sensor data in an Amazon Simple Queue Service (Amazon SQS) standard queue, which is polled by an application running on an Amazon EC2 instance and the data is written into an auto-scaled Amazon DynamoDB table for downstream processing
[ ] Ingest the sensor data in Amazon Kinesis Data Firehose, which directly writes the data into an auto-scaled Amazon DynamoDB table for downstream processing
[c] Ingest the sensor data in an Amazon Simple Queue Service (Amazon SQS) standard queue, which is polled by an AWS Lambda function in batches and the data is written into an auto-scaled Amazon DynamoDB table for downstream processing

AWS Lambda runs code without provisioning or managing servers. SQS is fully managed, dynamically created, and scales automatically — there is no upfront cost or capacity to provision. Lambda polling SQS in batches with DynamoDB as the store is an entirely serverless architecture.

Incorrect options: Kinesis Data Firehose cannot directly write into a DynamoDB table. Both EC2-based options (polling Kinesis Data Streams or SQS) are ruled out because the carmaker wants fully serverless components — EC2 instances require capacity management.
```

```quiz
A healthcare company uses its on-premises infrastructure to run legacy applications that require specialized customizations to the underlying Oracle database as well as its host operating system (OS). The company also wants to improve the availability of the Oracle database layer. The company has hired you as an AWS Certified Solutions Architect – Associate to build a solution on AWS that meets these requirements while minimizing the underlying infrastructure maintenance effort. Which of the following options represents the best solution for this use case?
[c] Leverage multi-AZ configuration of Amazon RDS Custom for Oracle that allows the Database Administrator (DBA) to access and customize the database environment and the underlying operating system
[ ] Leverage cross AZ read-replica configuration of Amazon RDS for Oracle that allows the Database Administrator (DBA) to access and customize the database environment and the underlying operating system
[ ] Leverage multi-AZ configuration of Amazon RDS for Oracle that allows the Database Administrator (DBA) to access and customize the database environment and the underlying operating system
[ ] Deploy the Oracle database layer on multiple Amazon EC2 instances spread across two Availability Zones (AZs). This deployment configuration guarantees high availability and also allows the Database Administrator (DBA) to access and customize the database environment and the underlying operating system

Amazon RDS Custom for Oracle allows you to access and customize your database server host and operating system — for example, applying special patches and changing database software settings to support third-party applications that require privileged access. Set up in multi-AZ configuration for high availability, it provides these capabilities with minimum infrastructure maintenance effort.

Incorrect options: Standard Amazon RDS for Oracle (both multi-AZ and read-replica configurations) does not allow access to the host OS or customization of the database environment. Using EC2 instances gives full OS access but requires the team to manage server health, patching, multi-AZ placement, and Auto Scaling themselves — significant maintenance overhead that violates the requirement.
```

```quiz
The flagship application for a gaming company connects to an Amazon Aurora database and the entire technology stack is currently deployed in the United States. Now, the company has plans to expand to Europe and Asia for its operations. It needs the games table to be accessible globally but needs the users and games_played tables to be regional only. How would you implement this with minimal application refactoring?
[ ] Use an Amazon Aurora Global Database for the games table and use Amazon DynamoDB tables for the users and games_played tables
[ ] Use a Amazon DynamoDB global table for the games table and use Amazon Aurora for the users and games_played tables
[c] Use an Amazon Aurora Global Database for the games table and use Amazon Aurora for the users and games_played tables
[ ] Use a Amazon DynamoDB global table for the games table and use Amazon DynamoDB tables for the users and games_played tables

Amazon Aurora Global Database is designed for globally distributed applications, allowing a single Amazon Aurora database to span multiple AWS regions with no impact on database performance, fast local reads with low latency in each region, and disaster recovery from region-wide outages. Using two Aurora clusters — one global (games table) and one regional (users and games_played tables) — keeps the entire stack on Aurora SQL with no API changes.

Incorrect options: All three other options introduce Amazon DynamoDB for at least one component. Since Aurora is SQL and DynamoDB is NoSQL, mixing them requires significant application refactoring — violating the minimal-refactoring requirement.
```

```quiz
The engineering team at a Spanish professional football club has built a notification system for its website using Amazon Simple Notification Service (Amazon SNS) notifications which are then handled by an AWS Lambda function for end-user delivery. During the off-season, the notification systems need to handle about 100 requests per second. During the peak football season, the rate touches about 5000 requests per second and it is noticed that a significant number of the notifications are not being delivered to the end-users on the website. As a solutions architect, which of the following would you suggest as the BEST possible solution to this issue?
[ ] Amazon SNS has hit a scalability limit, so the team needs to contact AWS support to raise the account limit
[c] Amazon SNS message deliveries to AWS Lambda have crossed the account concurrency quota for AWS Lambda, so the team needs to contact AWS support to raise the account limit
[ ] The engineering team needs to provision more servers running the Amazon SNS service
[ ] The engineering team needs to provision more servers running the AWS Lambda service

AWS Lambda currently supports 1,000 concurrent executions per AWS account per region by default. When Amazon SNS message deliveries to Lambda contribute to crossing this concurrency quota, deliveries are throttled. The team needs to contact AWS support to raise the account-level concurrency limit.

Incorrect options: Amazon SNS is a fully managed service that dynamically scales — it does not hit scalability limits that require provisioning. Similarly, AWS Lambda is serverless and fully managed — neither service has servers to provision. SNS is not the bottleneck in this scenario.
```

```quiz
A healthcare startup needs to enforce compliance and regulatory guidelines for objects stored in Amazon S3. One of the key requirements is to provide adequate protection against accidental deletion of objects. As a solutions architect, what are your recommendations to address these guidelines? (Select two)
[c] Enable versioning on the Amazon S3 bucket
[ ] Create an event trigger on deleting any Amazon S3 object. The event invokes an Amazon Simple Notification Service (Amazon SNS) notification via email to the IT manager
[ ] Change the configuration on Amazon S3 console so that the user needs to provide additional confirmation while deleting any Amazon S3 object
[ ] Establish a process to get managerial approval for deleting Amazon S3 objects
[c] Enable multi-factor authentication (MFA) delete on the Amazon S3 bucket

Versioning preserves, retrieves, and restores every version of every object — if you delete an object, S3 inserts a delete marker instead of removing it permanently, allowing the previous version to be restored. MFA delete requires secondary authentication before objects can be permanently deleted, providing additional protection.

Incorrect options: An SNS event trigger fires after deletion — the object is already gone and this does not prevent accidental deletion. There is no Amazon S3 console configuration to require additional confirmation before deletion. Managerial approval processes are procedural distractors not enforced by AWS.
```

```quiz
A news network uses Amazon Simple Storage Service (Amazon S3) to aggregate the raw video footage from its reporting teams across the US. The news network has recently expanded into new geographies in Europe and Asia. The technical teams at the overseas branch offices have reported huge delays in uploading large video files to the destination Amazon S3 bucket. Which of the following are the MOST cost-effective options to improve the file upload speed into Amazon S3? (Select two)
[c] Use Amazon S3 Transfer Acceleration (Amazon S3TA) to enable faster file uploads into the destination S3 bucket
[ ] Create multiple AWS Site-to-Site VPN connections between the AWS Cloud and branch offices in Europe and Asia. Use these VPN connections for faster file uploads into Amazon S3
[c] Use multipart uploads for faster file uploads into the destination Amazon S3 bucket
[ ] Use AWS Global Accelerator for faster file uploads into the destination Amazon S3 bucket
[ ] Create multiple AWS Direct Connect connections between the AWS Cloud and branch offices in Europe and Asia. Use the direct connect connections for faster file uploads into Amazon S3

Amazon S3 Transfer Acceleration takes advantage of CloudFront's globally distributed edge locations — data arrives at an edge location and is routed to S3 over an optimized network path. Multipart upload improves throughput by uploading object parts independently and in parallel; it also provides resilience to network errors by avoiding full upload restarts.

Incorrect options: AWS Direct Connect takes significant time (several months) to provision and is overkill here. Site-to-site VPN does not accelerate S3 file transfer speeds. AWS Global Accelerator improves performance for TCP/UDP applications but does not accelerate S3 uploads.
```

```quiz
A gaming company is developing a mobile game that streams score updates to a backend processor and then publishes results on a leaderboard. The company has hired you as an AWS Certified Solutions Architect Associate to design a solution that can handle major traffic spikes, process the mobile game updates in the order of receipt, and store the processed updates in a highly available database. The company wants to minimize the management overhead required to maintain the solution. Which of the following will you recommend to meet these requirements?
[c] Push score updates to Amazon Kinesis Data Streams which uses an AWS Lambda function to process these updates and then store these processed updates in Amazon DynamoDB
[ ] Push score updates to Amazon Kinesis Data Streams which uses a fleet of Amazon EC2 instances (with Auto Scaling) to process the updates in Amazon Kinesis Data Streams and then store these processed updates in Amazon DynamoDB
[ ] Push score updates to an Amazon Simple Queue Service (Amazon SQS) queue which uses a fleet of Amazon EC2 instances (with Auto Scaling) to process these updates in the Amazon SQS queue and then store these processed updates in an Amazon RDS MySQL database
[ ] Push score updates to an Amazon Simple Notification Service (Amazon SNS) topic, subscribe an AWS Lambda function to this Amazon SNS topic to process the updates and then store these processed updates in a SQL database running on Amazon EC2 instance

Kinesis Data Streams can continuously capture gigabytes of data per second, preserving ordering of records and enabling read/replay in the same order for multiple applications. AWS Lambda integrates natively with Kinesis Data Streams — polling, checkpointing, and error handling complexities are abstracted. DynamoDB is a highly available, fully managed NoSQL database. This architecture is fully serverless and minimizes management overhead.

Incorrect options: The three remaining options all involve Amazon EC2 instances as part of the solution. EC2 instances require management of the guest OS, software updates, security patches, and — in the case of EC2-hosted SQL databases — additional infrastructure work. They do not minimize management overhead.
```

```quiz
The payroll department at a company initiates several computationally intensive workloads on Amazon EC2 instances at a designated hour on the last day of every month. The payroll department has noticed a trend of severe performance lag during this hour. The engineering team has figured out a solution by using Auto Scaling Group for these Amazon EC2 instances and making sure that 10 Amazon EC2 instances are available during this peak usage hour. For normal operations only 2 Amazon EC2 instances are enough to cater to the workload. As a solutions architect, which of the following steps would you recommend to implement the solution?
[ ] Configure your Auto Scaling group by creating a scheduled action that kicks-off at the designated hour on the last day of the month. Set the min count as well as the max count of instances to 10. This causes the scale-out to happen before peak traffic kicks in at the designated hour
[c] Configure your Auto Scaling group by creating a scheduled action that kicks-off at the designated hour on the last day of the month. Set the desired capacity of instances to 10. This causes the scale-out to happen before peak traffic kicks in at the designated hour
[ ] Configure your Auto Scaling group by creating a target tracking policy and setting the instance count to 10 at the designated hour. This causes the scale-out to happen before peak traffic kicks in at the designated hour
[ ] Configure your Auto Scaling group by creating a simple tracking policy and setting the instance count to 10 at the designated hour. This causes the scale-out to happen before peak traffic kicks in at the designated hour

Scheduled scaling lets you set scaling actions based on predictable traffic patterns. A scheduled action sets the minimum, maximum, and desired sizes as specified. For this use case, setting the desired capacity to 10 at the designated hour is the correct approach — when you want to specify a range of instances, you use min and max values; when you want exactly N instances, you set desired capacity.

Incorrect options: Setting min and max to 10 specifies a range, not an exact count. Target tracking policy and simple tracking policy cannot be configured to trigger a scaling action at a specific designated hour — they respond to metrics, not schedules. Both are distractors.
```

```quiz
The solo founder at a tech startup has just created a brand new AWS account. The founder has provisioned an Amazon EC2 instance 1A which is running in AWS Region A. Later, he takes a snapshot of the instance 1A and then creates a new Amazon Machine Image (AMI) in Region A from this snapshot. This AMI is then copied into another Region B. The founder provisions an instance 1B in Region B using this new AMI in Region B. At this point in time, what entities exist in Region B?
[c] 1 Amazon EC2 instance, 1 AMI and 1 snapshot exist in Region B
[ ] 1 Amazon EC2 instance and 1 snapshot exist in Region B
[ ] 1 Amazon EC2 instance and 2 AMIs exist in Region B
[ ] 1 Amazon EC2 instance and 1 AMI exist in Region B

When the new AMI is copied from Region A into Region B, it automatically creates a snapshot in Region B because AMIs are based on the underlying snapshots. An instance is then created from this AMI in Region B. Therefore Region B contains: 1 EC2 instance, 1 AMI, and 1 snapshot.
```

```quiz
The engineering team at a data analytics company has observed that its flagship application functions at its peak performance when the underlying Amazon Elastic Compute Cloud (Amazon EC2) instances have a CPU utilization of about 50%. The application is built on a fleet of Amazon EC2 instances managed under an Auto Scaling group. The workflow requests are handled by an internal Application Load Balancer that routes the requests to the instances. As a solutions architect, what would you recommend so that the application runs near its peak performance state?
[c] Configure the Auto Scaling group to use target tracking policy and set the CPU utilization as the target metric with a target value of 50%
[ ] Configure the Auto Scaling group to use simple scaling policy and set the CPU utilization as the target metric with a target value of 50%
[ ] Configure the Auto Scaling group to use a Amazon Cloudwatch alarm triggered on a CPU utilization threshold of 50%
[ ] Configure the Auto Scaling group to use step scaling policy and set the CPU utilization as the target metric with a target value of 50%

With target tracking scaling policies, you select a scaling metric and set a target value. Amazon EC2 Auto Scaling creates and manages the CloudWatch alarms, calculates the scaling adjustment, and adds or removes capacity as required to keep the metric at or close to the specified target value — for example, keeping average aggregate CPU utilization at 50%.

Incorrect options: Step scaling and simple scaling use CloudWatch alarms with thresholds — neither can be configured to use a target metric value for CPU utilization. An Auto Scaling group cannot directly use a CloudWatch alarm as the source for a scale-in or scale-out event.
```

```quiz
The product team at a startup has figured out a market need to support both stateful and stateless client-server communications via the application programming interface (APIs) developed using its platform. You have been hired by the startup as a solutions architect to build a solution to fulfill this market need using Amazon API Gateway. Which of the following would you identify as correct?
[ ] Amazon API Gateway creates RESTful APIs that enable stateless client-server communication and Amazon API Gateway also creates WebSocket APIs that adhere to the WebSocket protocol, which enables stateless, full-duplex communication between client and server
[c] Amazon API Gateway creates RESTful APIs that enable stateless client-server communication and Amazon API Gateway also creates WebSocket APIs that adhere to the WebSocket protocol, which enables stateful, full-duplex communication between client and server
[ ] Amazon API Gateway creates RESTful APIs that enable stateful client-server communication and Amazon API Gateway also creates WebSocket APIs that adhere to the WebSocket protocol, which enables stateless, full-duplex communication between client and server
[ ] Amazon API Gateway creates RESTful APIs that enable stateful client-server communication and Amazon API Gateway also creates WebSocket APIs that adhere to the WebSocket protocol, which enables stateful, full-duplex communication between client and server

Amazon API Gateway creates RESTful APIs that are HTTP-based, enable stateless client-server communication, and implement standard HTTP methods (GET, POST, PUT, PATCH, DELETE). It also creates WebSocket APIs that adhere to the WebSocket protocol, which enables stateful, full-duplex communication between client and server, routing incoming messages based on message content. REST = stateless; WebSocket = stateful.
```

```quiz
The sourcing team at the US headquarters of a global e-commerce company is preparing a spreadsheet of the new product catalog. The spreadsheet is saved on an Amazon Elastic File System (Amazon EFS) created in us-east-1 region. The sourcing team counterparts from other AWS regions such as Asia Pacific and Europe also want to collaborate on this spreadsheet. As a solutions architect, what is your recommendation to enable this collaboration with the LEAST amount of operational overhead?
[ ] The spreadsheet data will have to be moved into an Amazon RDS for MySQL database which can then be accessed from any AWS region
[ ] The spreadsheet will have to be copied in Amazon S3 which can then be accessed from any AWS region
[ ] The spreadsheet will have to be copied into Amazon EFS file systems of other AWS regions as Amazon EFS is a regional service and it does not allow access from other AWS regions
[c] The spreadsheet on the Amazon Elastic File System (Amazon EFS) can be accessed in other AWS regions by using an inter-region VPC peering connection

Amazon EFS is a regional service that stores data within and across multiple AZs. Amazon EC2 instances can access your file system across AZs, regions, and VPCs using an inter-region VPC peering connection, and from on-premises servers using AWS Direct Connect or AWS VPN.

Incorrect options: Copying to S3 or moving to RDS introduces significant operational overhead — S3 is not POSIX-compliant and doesn't support in-place edits natively; RDS would require custom application code to replicate spreadsheet functionality. Copying into separate regional EFS file systems would mean each team works on its own separate copy rather than a single collaborative file.
```

```quiz
A gaming company is looking at improving the availability and performance of its global flagship application which utilizes User Datagram Protocol and needs to support fast regional failover in case an AWS Region goes down. The company wants to continue using its own custom Domain Name System (DNS) service. Which of the following AWS services represents the best solution for this use-case?
[ ] Amazon Route 53
[c] AWS Global Accelerator
[ ] AWS Elastic Load Balancing (ELB)
[ ] Amazon CloudFront

AWS Global Accelerator utilizes the Amazon global network to improve application performance by lowering first-byte latency and jitter while increasing throughput compared to the public internet. It proxies packets at the edge to applications running in one or more AWS Regions and is a good fit for non-HTTP use cases such as gaming (UDP), IoT (MQTT), or Voice over IP, as well as HTTP use cases requiring static IP addresses or deterministic, fast regional failover.

Incorrect options: Amazon CloudFront improves performance for cacheable and dynamic HTTP content but is not designed for UDP. ELB provides load balancing within one Region; Global Accelerator provides traffic management across multiple Regions. Amazon Route 53 is the AWS DNS service — the company wants to continue using its own custom DNS service, ruling out Route 53.
```

```quiz
A data analytics company measures what the consumers watch and what advertising they're exposed to. This real-time data is ingested into its on-premises data center and subsequently, the daily data feed is compressed into a single file and uploaded on Amazon S3 for backup. The typical compressed file size is around 2 gigabytes. Which of the following is the fastest way to upload the daily compressed file into Amazon S3?
[ ] Upload the compressed file in a single operation
[c] Upload the compressed file using multipart upload with Amazon S3 Transfer Acceleration (Amazon S3TA)
[ ] Upload the compressed file using multipart upload
[ ] FTP the compressed file into an Amazon EC2 instance that runs in the same region as the Amazon S3 bucket. Then transfer the file from the Amazon EC2 instance into the Amazon S3 bucket

Amazon S3 Transfer Acceleration enables fast, easy, and secure transfers over long distances by routing data through CloudFront's globally distributed edge locations and then to S3 over an optimized network path. Multipart upload allows uploading object parts independently and in any order, improving throughput via parallel uploads and providing resilience to network errors. Combining both gives the fastest possible upload.

Incorrect options: Single operation upload is not recommended once file size reaches 100 MB — multipart provides higher throughput. Multipart alone is faster than single operation, but adding S3TA further improves speed. FTP to EC2 then to S3 is a roundabout process requiring scripting and is not the fastest approach.
```

```quiz
A company runs a data processing workflow that takes about 60 minutes to complete. The workflow can withstand disruptions and it can be started and stopped multiple times. Which is the most cost-effective solution to build a solution for the workflow?
[c] Use Amazon EC2 spot instances to run the workflow processes
[ ] Use AWS Lambda function to run the workflow processes
[ ] Use Amazon EC2 on-demand instances to run the workflow processes
[ ] Use Amazon EC2 reserved instances to run the workflow processes

Amazon EC2 Spot instances provide spare capacity for up to 90% off the On-Demand price. They are ideal for workloads with flexible start/end times that can withstand disruptions. For a 1-hour process needing ~1 GB of memory, a t2.micro Spot instance costs ~$0.0035/hour, compared to ~$0.06/hour for an equivalent Lambda function — making Spot ~20x more cost effective.

Incorrect options: Lambda is ~20x more expensive for this use case and has a 15-minute maximum execution limit, meaning the 60-minute workflow would definitely be disrupted. On-demand instances are more expensive than Spot. Reserved instances are even more expensive upfront and require 1- or 3-year terms, making them unsuitable for this workflow.
```

```quiz
A leading social media analytics company is contemplating moving its dockerized application stack into AWS Cloud. The company is not sure about the pricing for using Amazon Elastic Container Service (Amazon ECS) with the EC2 launch type compared to the Amazon Elastic Container Service (Amazon ECS) with the Fargate launch type. Which of the following is correct regarding the pricing for these two services?
[c] Amazon ECS with EC2 launch type is charged based on EC2 instances and EBS volumes used. Amazon ECS with Fargate launch type is charged based on vCPU and memory resources that the containerized application requests
[ ] Both Amazon ECS with EC2 launch type and Amazon ECS with Fargate launch type are charged based on Amazon EC2 instances and Amazon EBS Elastic Volumes used
[ ] Both Amazon ECS with EC2 launch type and Amazon ECS with Fargate launch type are charged based on vCPU and memory resources that the containerized application requests
[ ] Both Amazon ECS with EC2 launch type and Amazon ECS with Fargate launch type are just charged based on Elastic Container Service used per hour

With the Fargate launch type, you pay for the amount of vCPU and memory resources your containerized application requests, calculated from the time container images are pulled until the ECS Task terminates, rounded up to the nearest second. With the EC2 launch type, there is no additional charge for ECS itself — you pay for the AWS resources (EC2 instances, EBS volumes) you create to store and run your application.

Incorrect options: Charging both by EC2/EBS or both by vCPU/memory misrepresent the different billing models. "Charged per hour for Elastic Container Service" is a made-up distractor — ECS itself has no per-hour charge regardless of launch type.
```

```quiz
A technology blogger wants to write a review on the comparative pricing for various storage types available on AWS Cloud. The blogger has created a test file of size 1 gigabytes with some random data. Next he copies this test file into AWS S3 Standard storage class, provisions an Amazon EBS volume (General Purpose SSD (gp2)) with 100 gigabytes of provisioned storage and copies the test file into the Amazon EBS volume, and lastly copies the test file into an Amazon EFS Standard Storage filesystem. At the end of the month, he analyses the bill for costs incurred on the respective storage types for the test file. What is the correct order of the storage charges incurred for the test file on these three storage types?
[c] Cost of test file storage on Amazon S3 Standard < Cost of test file storage on Amazon EFS < Cost of test file storage on Amazon EBS
[ ] Cost of test file storage on Amazon EFS < Cost of test file storage on Amazon S3 Standard < Cost of test file storage on Amazon EBS
[ ] Cost of test file storage on Amazon EBS < Cost of test file storage on Amazon S3 Standard < Cost of test file storage on Amazon EFS
[ ] Cost of test file storage on Amazon S3 Standard < Cost of test file storage on Amazon EBS < Cost of test file storage on Amazon EFS

S3 Standard pricing: $0.023/GB/month → $0.023 for the 1 GB test file. EFS Standard Storage pricing: $0.30/GB/month → $0.30 for the 1 GB test file. EBS gp2 pricing: $0.10/GB-month of provisioned storage → $0.10 × 100 GB = $10.00 (EBS charges for provisioned capacity, not actual usage). Therefore: S3 ($0.023) < EFS ($0.30) < EBS ($10.00).
```

```quiz
A media agency stores its re-creatable assets on Amazon Simple Storage Service (Amazon S3) buckets. The assets are accessed by a large number of users for the first few days and the frequency of access falls down drastically after a week. Although the assets would be accessed occasionally after the first week, but they must continue to be immediately accessible when required. The cost of maintaining all the assets on Amazon S3 storage is turning out to be very expensive and the agency is looking at reducing costs as much as possible. As an AWS Certified Solutions Architect – Associate, can you suggest a way to lower the storage costs while fulfilling the business requirements?
[ ] Configure a lifecycle policy to transition the objects to Amazon S3 One Zone-Infrequent Access (S3 One Zone-IA) after 7 days
[ ] Configure a lifecycle policy to transition the objects to Amazon S3 Standard-Infrequent Access (S3 Standard-IA) after 7 days
[c] Configure a lifecycle policy to transition the objects to Amazon S3 One Zone-Infrequent Access (S3 One Zone-IA) after 30 days
[ ] Configure a lifecycle policy to transition the objects to Amazon S3 Standard-Infrequent Access (S3 Standard-IA) after 30 days

Amazon S3 One Zone-IA stores data in a single AZ and costs 20% less than S3 Standard-IA. It is ideal for infrequently accessed, re-creatable data that does not require the multi-AZ availability of Standard-IA. The minimum storage duration before transitioning from S3 Standard to One Zone-IA or Standard-IA is 30 days. Since the data is re-creatable, the single-AZ risk of One Zone-IA is acceptable, making it more cost-effective than Standard-IA.

Incorrect options: Transitioning after 7 days violates the 30-day minimum storage duration requirement for both IA classes — both are added as distractors. Standard-IA after 30 days is valid timing but costs more than One Zone-IA and the extra multi-AZ resilience is unnecessary since the assets are re-creatable.
```

```quiz
A leading video streaming service delivers billions of hours of content from Amazon Simple Storage Service (Amazon S3) to customers around the world. Amazon S3 also serves as the data lake for its big data analytics solution. The data lake has a staging zone where intermediary query results are kept only for 24 hours. These results are also heavily referenced by other parts of the analytics pipeline. Which of the following is the MOST cost-effective strategy for storing this intermediary query data?
[ ] Store the intermediary query results in Amazon S3 Standard-Infrequent Access storage class
[ ] Store the intermediary query results in Amazon S3 Glacier Instant Retrieval storage class
[c] Store the intermediary query results in Amazon S3 Standard storage class
[ ] Store the intermediary query results in Amazon S3 One Zone-Infrequent Access storage class

S3 Standard offers high durability, availability, and performance for frequently accessed data with low latency and high throughput. Critically, it has no minimum storage duration charge and no retrieval fee — both important given that the data is only kept for 24 hours and is heavily referenced by other parts of the pipeline.

Incorrect options: S3 Glacier Instant Retrieval has a 90-day minimum storage duration charge — storing data for only 24 hours means paying for 90 days. S3 Standard-IA has a 30-day minimum storage duration charge and a per-GB retrieval fee — both disadvantageous given heavy referencing and 24-hour retention. S3 One Zone-IA also has a 30-day minimum storage duration charge and retrieval fees — same problem.
```

```quiz
A video analytics company runs data-intensive batch processing workloads that generate large log files and metadata daily. These files are currently stored in an on-premises NFS-based storage system located in the company's primary data center. However, the storage system is becoming increasingly difficult to scale and is unable to meet the company's growing storage demands. The IT team wants to migrate to a cloud-based storage solution that minimizes costs, retains NFS compatibility, and supports automated tiering of rarely accessed data to lower-cost storage. The team prefers to continue using existing NFS-based tools and protocols for compatibility with their current application stack. Which solution will meet these requirements MOST cost-effectively?
[ ] Provision an Amazon Elastic File System (Amazon EFS) file system with the One Zone–IA storage class. Use AWS DataSync to migrate the NFS data to EFS. Configure the application to mount the file system over NFS and activate lifecycle management to tier infrequently accessed files
[c] Deploy an AWS Storage Gateway File Gateway on premises. Configure it to present an NFS-compatible file share to the workloads. Store the uploaded files in Amazon S3, and use S3 Lifecycle policies to automatically transition infrequently accessed objects to lower-cost storage classes
[ ] Use Amazon FSx for Windows File Server to replace the NFS workload. Enable data deduplication and automatic backups. Use Amazon S3 Glacier to move snapshots to a cost-efficient storage tier. Reconfigure the analytics application to access files using SMB protocol
[ ] Deploy an AWS Storage Gateway Volume Gateway in cached mode. Attach it as a block device to an on-premises file server and mount NFS on top. Store snapshots in Amazon S3 Glacier Deep Archive, and use AWS Backup to manage recovery operations and tiering

File Gateway presents an NFS-compatible interface to on-premises applications, allowing existing workloads to write to it exactly as they would to a traditional NFS server. Data is stored in Amazon S3, providing virtually unlimited scalability. S3 Lifecycle policies automatically transition files to lower-cost storage classes (S3 Standard-IA, Glacier, etc.), optimizing costs over time. Minimal application changes are required.

Incorrect options: EFS with DataSync assumes a full migration and reconfiguration; One Zone-IA stores in a single AZ reducing resilience; this is less optimal for hybrid setups. Volume Gateway provides iSCSI block storage — not file-based NFS access — and lacks native S3 lifecycle tiering. FSx for Windows File Server is designed for SMB workloads and would require the application to be rewritten to use SMB instead of NFS.
```

```quiz
The engineering team at an e-commerce company wants to establish a dedicated, encrypted, low latency, and high throughput connection between its data center and AWS Cloud. The engineering team has set aside sufficient time to account for the operational overhead of establishing this connection. As a solutions architect, which of the following solutions would you recommend to the company?
[ ] Use AWS site-to-site VPN to establish a connection between the data center and AWS Cloud
[ ] Use AWS Direct Connect to establish a connection between the data center and AWS Cloud
[c] Use AWS Direct Connect plus virtual private network (VPN) to establish a connection between the data center and AWS Cloud
[ ] Use AWS Transit Gateway to establish a connection between the data center and AWS Cloud

AWS Direct Connect plus VPN combines one or more dedicated Direct Connect network connections with Amazon VPC VPN. This combination provides an IPsec-encrypted private connection that reduces network costs, increases bandwidth throughput, and provides a more consistent network experience than internet-based VPN connections — meeting all requirements: dedicated, encrypted, low latency, and high throughput.

Incorrect options: Site-to-site VPN alone uses the public internet and cannot guarantee low latency or high throughput. AWS Direct Connect alone provides dedicated, low-latency, high-throughput connectivity but does not provide encryption by itself. AWS Transit Gateway is a network transit hub for interconnecting VPCs and on-premises networks — it cannot by itself establish a low latency, high throughput, encrypted connection from a data center to AWS.
```

```quiz
A biotechnology firm runs genomics data analysis workloads using AWS Lambda functions deployed inside a VPC in their central AWS account. The input data for these workloads consists of large files stored in an Amazon Elastic File System (Amazon EFS) that resides in a separate AWS account managed by a research partner. The firm wants the Lambda function in their account to access the shared EFS storage directly. The access pattern and file volume are expected to grow as additional research datasets are added over time, so the solution must be scalable and cost-efficient, and should require minimal operational overhead. Which solution best meets these requirements in the MOST cost-effective way?
[ ] Package the genomic input data as a Lambda layer and publish it in the research partner's account. Share the layer across accounts by modifying its resource policy and attach the layer to the Lambda function in the central account to access the data during execution
[c] Use Amazon EFS resource policies to allow cross-account access to the file system from the central account. Attach the EFS mount target to a shared VPC or peered VPC, and mount the file system in the Lambda function configuration using an EFS access point
[ ] Set up an Amazon S3 bucket in the research partner's account and periodically copy EFS contents into the bucket using scheduled AWS DataSync jobs. Use Amazon S3 Access Points to expose the data to the Lambda function in the central account, allowing access via S3 API calls instead of file system mounts
[ ] Create a second Lambda function in the research partner's account that mounts the EFS file system locally. Have the main Lambda function in the central account invoke this secondary Lambda via Amazon API Gateway for data access and computation. Use IAM cross-account permissions to allow invocation

This solution uses native AWS support for cross-account access to EFS via resource policies, combined with EFS access points and VPC-level networking (VPC peering or shared VPC). The Lambda function in the central account can mount the file system directly using the EFS mount target and access point as if it were in the same account. This method supports automatic scaling, secure access, and avoids any need for data duplication or proxy functions. It is the most cost-effective and operationally efficient solution.

Incorrect options: Set up an Amazon S3 bucket in the research partner's account and periodically copy EFS contents into the bucket using scheduled AWS DataSync jobs — While this approach enables cross-account access to data using Amazon S3 Access Points, it introduces significant storage duplication and recurring transfer costs. EFS contents must be periodically copied to S3 using AWS DataSync, which adds operational complexity and delay. This solution also does not support real-time or low-latency file system operations, which may be required by the workloads. Create a second Lambda function in the research partner's account that mounts the EFS file system locally — This option introduces additional latency and architectural complexity by involving a proxy Lambda function in a separate account, which acts as an intermediary for file access. It breaks the direct file system access model, limits performance, and requires managing a custom API layer. It also increases operational overhead, and any scaling of the secondary function will incur further compute cost and complexity. Package the genomic input data as a Lambda layer — Lambda layers are designed for shared code and dependencies, not for large or dynamic datasets like genomic files. There are strict size limits (250 MB unzipped) on Lambda layers, and they are immutable once published. Sharing large or growing data sets via Lambda layers is infeasible and not scalable. This method is both cost-ineffective and technically unsuitable for the given use case.
```

```quiz
The IT department at a consulting firm is conducting a training workshop for new developers. As part of an evaluation exercise on Amazon S3, the new developers were asked to identify the invalid storage class lifecycle transitions for objects stored on Amazon S3. Can you spot the INVALID lifecycle transitions from the options below? (Select two)
[ ] Amazon S3 Standard => Amazon S3 Intelligent-Tiering
[ ] Amazon S3 Standard-IA => Amazon S3 One Zone-IA
[ ] Amazon S3 Standard-IA => Amazon S3 Intelligent-Tiering
[c] Amazon S3 One Zone-IA => Amazon S3 Standard-IA
[c] Amazon S3 Intelligent-Tiering => Amazon S3 Standard

As the question wants to know about the INVALID lifecycle transitions, the following options are the correct answers — Amazon S3 Intelligent-Tiering => Amazon S3 Standard and Amazon S3 One Zone-IA => Amazon S3 Standard-IA. Following are the unsupported life cycle transitions for S3 storage classes: Any storage class to the Amazon S3 Standard storage class. Any storage class to the Reduced Redundancy storage class. The Amazon S3 Intelligent-Tiering storage class to the Amazon S3 Standard-IA storage class. The Amazon S3 One Zone-IA storage class to the Amazon S3 Standard-IA or Amazon S3 Intelligent-Tiering storage classes.

Incorrect options: Amazon S3 Standard => Amazon S3 Intelligent-Tiering, Amazon S3 Standard-IA => Amazon S3 Intelligent-Tiering, and Amazon S3 Standard-IA => Amazon S3 One Zone-IA are all valid (supported) transitions. The S3 Standard storage class can transition to any other storage class. The S3 Standard-IA storage class can transition to the S3 Intelligent-Tiering or S3 One Zone-IA storage classes.
```

```quiz
An audit department generates and accesses the audit reports only twice in a financial year. The department uses AWS Step Functions to orchestrate the report creating process that has failover and retry scenarios built into the solution. The underlying data to create these audit reports is stored on Amazon S3, runs into hundreds of Terabytes and should be available with millisecond latency. As an AWS Certified Solutions Architect – Associate, which is the MOST cost-effective storage class that you would recommend to be used for this use-case?
[ ] Amazon S3 Intelligent-Tiering (S3 Intelligent-Tiering)
[c] Amazon S3 Standard-Infrequent Access (S3 Standard-IA)
[ ] Amazon S3 Glacier Deep Archive
[ ] Amazon S3 Standard

Since the data is accessed only twice in a financial year but needs rapid access when required, the most cost-effective storage class for this use-case is Amazon S3 Standard-IA. S3 Standard-IA storage class is for data that is accessed less frequently but requires rapid access when needed. S3 Standard-IA matches the high durability, high throughput, and low latency of S3 Standard, with a low per GB storage price and per GB retrieval fee. Amazon Standard-IA is designed for 99.9% availability compared to 99.99% availability of Amazon S3 Standard. However, the report creation process has failover and retry scenarios built into the workflow, so in case the data is not available owing to the 99.9% availability of Amazon S3 Standard-IA, the job will be auto re-invoked till data is successfully retrieved.

Incorrect options: Amazon S3 Standard — Amazon S3 Standard offers high durability, availability, and performance object storage for frequently accessed data. Amazon S3 Standard-IA storage is a better fit than Amazon S3 Standard, hence using S3 Standard is ruled out. Amazon S3 Intelligent-Tiering — For a small monthly object monitoring and automation charge, S3 Intelligent-Tiering monitors access patterns and automatically moves objects to lower-cost access tiers. S3 Standard-IA matches the high durability, high throughput, and low latency of S3 Intelligent-Tiering, with a low per GB storage price and per GB retrieval fee. Moreover, Standard-IA has the same availability as that of Amazon S3 Intelligent-Tiering, so it's cost-efficient to use S3 Standard-IA instead. Amazon S3 Glacier Deep Archive — Amazon S3 Glacier Deep Archive is a secure, durable, and low-cost storage class for data archiving. Amazon S3 Glacier Deep Archive does not support millisecond latency, so this option is ruled out.
```

```quiz
An enterprise runs a microservices-based application on Amazon EKS, deployed on EC2 worker nodes. The application includes a frontend UI service that interacts with Amazon DynamoDB and a data-processing service that stores and retrieves files from Amazon S3. The organization needs to strictly enforce least privilege access: the UI Pods must access only DynamoDB, and the data-processing Pods must access only S3. Which solution will best enforce these access controls within the EKS cluster?
[c] Create separate Kubernetes service accounts for the UI and data services. Use IAM Roles for Service Accounts (IRSA) to map each service account to an IAM role with only the required permissions. Assign DynamoDB access to the UI Pods and S3 access to the data Pods
[ ] Create IAM policies for DynamoDB and S3 access, and attach both to the EC2 instance profile used by the EKS nodes. Use Kubernetes role-based access control (RBAC) to control service-level permissions within the cluster
[ ] Create one Kubernetes service account shared across all Pods. Attach a single IAM role to this account with both AmazonS3FullAccess and AmazonDynamoDBFullAccess policies
[ ] Attach an IAM policy directly to each Pod using Kubernetes annotations. Assign the S3 policy to data-service Pods and the DynamoDB policy to UI Pods

This option is correct because it uses IAM Roles for Service Accounts (IRSA), which is the AWS-recommended method for providing fine-grained IAM permissions to individual Pods in an Amazon EKS cluster. By creating separate Kubernetes service accounts—one for the UI service and one for the data-processing service—and associating each with an IAM role scoped to only the required AWS permissions, the company ensures that each service can access only its designated AWS resource (DynamoDB for the UI, S3 for the data service). IRSA works by leveraging the OpenID Connect (OIDC) identity provider that EKS integrates with, allowing Pods to assume roles dynamically without sharing EC2 instance-level credentials. This approach enforces least privilege, ensures Pod-level isolation, and avoids the security and operational drawbacks of broader node-level roles.

Incorrect options: Create one Kubernetes service account shared across all Pods — This option defeats the purpose of enforcing least privilege. Sharing a single Kubernetes service account with a broad IAM role across all Pods gives both the UI and data service components unnecessary access. Even though IRSA could be used here, the identity boundary is not separated, so the UI Pods can access S3 and the data Pods can access DynamoDB—both of which violate the access requirements. Attach an IAM policy directly to each Pod using Kubernetes annotations — IAM policies cannot be directly attached to Pods using annotations. AWS IAM does not natively support Pod-level identity mappings outside of IRSA. Without IRSA, Pods only inherit permissions from the underlying node's IAM role, meaning all Pods on the same EC2 node will share the same set of permissions. This option is not technically feasible in EKS. Create IAM policies for DynamoDB and S3 access, and attach both to the EC2 instance profile — Attaching both IAM policies to the EC2 instance profile means that all Pods running on that node will inherit all permissions, violating least privilege. Kubernetes RBAC controls API access within the cluster, not access to AWS services like S3 or DynamoDB. Therefore, RBAC cannot enforce IAM policy-level restrictions, making this approach insecure and non-compliant with the requirements.
```

```quiz
A financial services company operates a containerized microservices architecture using Kubernetes in its on-premises data center. Due to strict industry regulations and internal security policies, all application data and workloads must remain physically within the on-premises environment. The company's infrastructure team wants to modernize its Kubernetes stack and take advantage of AWS-managed services and APIs, including automated Kubernetes upgrades, Amazon CloudWatch integration, and access to AWS IAM features — but without migrating any data or compute resources to the cloud. Which AWS solution will best meet the company's requirements for modernization while ensuring that all data remains on premises?
[ ] Deploy Amazon ECS with Fargate in a nearby AWS Local Zone. Use CloudWatch Logs to forward events to the primary region. Connect the Local Zone to the company's data center over a VPN. Configure containers to pull data from on-premises storage through a mounted file share
[ ] Use an AWS Snowball Edge Compute Optimized device to run EKS-compatible Docker containers on-site. Periodically export application logs and container snapshots to Amazon S3 using Snowball's offline data transfer features. Use the Snowball console to orchestrate workloads in batches
[c] Install an AWS Outposts rack in the company's data center. Use Amazon EKS Anywhere on Outposts to run containerized workloads locally while integrating with AWS APIs
[ ] Set up a dedicated AWS Direct Connect connection between the on-premises environment and an AWS Region. Deploy Amazon EKS in the cloud and connect it to the local Kubernetes cluster. Use IAM roles and API Gateway to integrate authentication and traffic flow for hybrid workloads

This is the only option that allows the company to run Amazon EKS-compatible Kubernetes clusters entirely on premises while maintaining full data residency and regulatory compliance. AWS Outposts Rack brings native AWS services, including EKS, EC2, S3, and CloudWatch, into the customer's local data center. Amazon EKS Anywhere is a deployment option for Amazon Elastic Kubernetes Service (EKS) that allows you to create and manage Kubernetes clusters on your own infrastructure — such as on-premises servers or edge locations, outside of AWS. With EKS Anywhere running on Outposts, the company can modernize its Kubernetes stack with familiar AWS tooling without sending any data to the cloud.

Incorrect options: Set up a dedicated AWS Direct Connect connection and deploy Amazon EKS in the cloud — Although AWS Direct Connect provides a private, low-latency connection between an on-prem data center and AWS, it does not meet data residency requirements, as workloads and data would still reside in the cloud. The use of Amazon EKS in the cloud violates the requirement to keep all workloads and data on premises. Deploy Amazon ECS with Fargate in a nearby AWS Local Zone — AWS Local Zones are designed to place compute, storage, and select services closer to end-users in metro areas but still operate outside the customer's data center and are managed by AWS. Using ECS in a Local Zone does not satisfy the strict requirement that all data remain physically in the company's data center. Additionally, ECS is not Kubernetes-based, and it doesn't support the same operational model as EKS. Use an AWS Snowball Edge Compute Optimized device — While Snowball Edge can run containerized applications using AWS IoT Greengrass or custom scripts, it is not intended for persistent production workloads or as a long-term infrastructure solution. Its primary use cases include offline data collection, edge processing, and bulk transfer to AWS. It lacks the scalability, lifecycle management, and Kubernetes support needed for this scenario.
```

```quiz
An organization wants to delegate access to a set of users from the development environment so that they can access some resources in the production environment which is managed under another AWS account. As a solutions architect, which of the following steps would you recommend?
[ ] It is not possible to access cross-account resources
[ ] Create new IAM user credentials for the production environment and share these credentials with the set of users from the development environment
[c] Create a new IAM role with the required permissions to access the resources in the production environment. The users can then assume this IAM role while accessing the resources from the production environment
[ ] Both IAM roles and IAM users can be used interchangeably for cross-account access

IAM roles allow you to delegate access to users or services that normally don't have access to your organization's AWS resources. IAM users or AWS services can assume a role to obtain temporary security credentials that can be used to make AWS API calls. Consequently, you don't have to share long-term credentials for access to a resource. Using IAM roles, it is possible to access cross-account resources.

Incorrect options: Create new IAM user credentials for the production environment and share these credentials with the set of users from the development environment — There is no need to create new IAM user credentials for the production environment, as you can use IAM roles to access cross-account resources. It is not possible to access cross-account resources — You can use IAM roles to access cross-account resources. Both IAM roles and IAM users can be used interchangeably for cross-account access — IAM roles and IAM users are separate IAM entities and should not be mixed. Only IAM roles can be used to access cross-account resources.
```

```quiz
An IT company wants to review its security best-practices after an incident was reported where a new developer on the team was assigned full access to Amazon DynamoDB. The developer accidentally deleted a couple of tables from the production environment while building out a new feature. Which is the MOST effective way to address this issue so that such incidents do not recur?
[ ] Remove full database access for all IAM users in the organization
[c] Use permissions boundary to control the maximum permissions employees can grant to the IAM principals
[ ] The CTO should review the permissions for each new developer's IAM user so that such incidents don't recur
[ ] Only root user should have full database access in the organization

A permissions boundary can be used to control the maximum permissions employees can grant to the IAM principals (that is, users and roles) that they create and manage. As the IAM administrator, you can define one or more permissions boundaries using managed policies and allow your employee to create a principal with this boundary. The employee can then attach a permissions policy to this principal. However, the effective permissions of the principal are the intersection of the permissions boundary and permissions policy. As a result, the new principal cannot exceed the boundary that you defined. Therefore, using the permissions boundary offers the right solution for this use-case.

Incorrect options: Remove full database access for all IAM users in the organization — It is not practical to remove full access for all IAM users in the organization because a select set of users need this access for database administration. The CTO should review the permissions for each new developer's IAM user — The CTO is not expected to review the permissions for each new developer's IAM user, as this is best done via an automated procedure. Only root user should have full database access in the organization — As a best practice, the root user should not access the AWS account to carry out any administrative procedures.
```

```quiz
A new DevOps engineer has joined a large financial services company recently. As part of his onboarding, the IT department is conducting a review of the checklist for tasks related to AWS Identity and Access Management (AWS IAM). As an AWS Certified Solutions Architect – Associate, which best practices would you recommend? (Select two)
[ ] Use user credentials to provide access specific permissions for Amazon EC2 instances
[c] Enable AWS Multi-Factor Authentication (AWS MFA) for privileged users
[c] Configure AWS CloudTrail to log all AWS Identity and Access Management (AWS IAM) actions
[ ] Grant maximum privileges to avoid assigning privileges again
[ ] Create a minimum number of accounts and share these account credentials among employees

Enable AWS Multi-Factor Authentication (AWS MFA) for privileged users — As per the AWS best practices, it is better to enable Multi Factor Authentication (MFA) for privileged users via an MFA-enabled mobile device or hardware MFA token. Configure AWS CloudTrail to log all AWS Identity and Access Management (AWS IAM) actions — AWS recommends to turn on AWS CloudTrail to log all IAM actions for monitoring and audit purposes.

Incorrect options: Create a minimum number of accounts and share these account credentials among employees — AWS recommends that user account credentials should not be shared between users. Grant maximum privileges to avoid assigning privileges again — AWS recommends granting the least privileges required to complete a certain job and avoid giving excessive privileges which can be misused. Use user credentials to provide access specific permissions for Amazon EC2 instances — It is highly recommended to use roles to grant access permissions for EC2 instances working on different AWS services.
```

```quiz
An IT security consultancy is working on a solution for a US-based healthcare startup building an interactive diagnostic tool for COVID-19 related assessments. The users would be required to capture their personal health records via this tool. As this is sensitive health information, the backup of the user data must be kept encrypted in Amazon Simple Storage Service (Amazon S3). The startup does not want to provide its own encryption keys but still wants to maintain an audit trail of when an encryption key was used and by whom. Which of the following is the BEST solution for this use-case?
[ ] Use server-side encryption with Amazon S3 managed keys (SSE-S3) to encrypt the user data on Amazon S3
[ ] Use client-side encryption with client provided keys and then upload the encrypted user data to Amazon S3
[ ] Use server-side encryption with customer-provided keys (SSE-C) to encrypt the user data on Amazon S3
[c] Use server-side encryption with AWS Key Management Service keys (SSE-KMS) to encrypt the user data on Amazon S3

AWS Key Management Service (AWS KMS) is a service that combines secure, highly available hardware and software to provide a key management system scaled for the cloud. When you use server-side encryption with AWS KMS (SSE-KMS), you can specify a customer-managed CMK that you have already created. SSE-KMS provides you with an audit trail that shows when your CMK was used and by whom. Therefore SSE-KMS is the correct solution for this use-case.

Incorrect options: Use server-side encryption with Amazon S3 managed keys (SSE-S3) — When you use SSE-S3, each object is encrypted with a unique key. However this option does not provide the ability to audit trail the usage of the encryption keys. Use server-side encryption with customer-provided keys (SSE-C) — With SSE-C, you manage the encryption keys and Amazon S3 manages the encryption, as it writes to disks, and decryption when you access your objects. However this option does not provide the ability to audit trail the usage of the encryption keys. Use client-side encryption with client provided keys and then upload the encrypted user data to Amazon S3 — Using client-side encryption is ruled out as the startup does not want to provide the encryption keys.
```

```quiz
While consolidating logs for the weekly reporting, a development team at an e-commerce company noticed that an unusually large number of illegal AWS application programming interface (API) queries were made sometime during the week. Due to the off-season, there was no visible impact on the systems. However, this event led the management team to seek an automated solution that can trigger near-real-time warnings in case such an event recurs. Which of the following represents the best solution for the given scenario?
[ ] Configure AWS CloudTrail to stream event data to Amazon Kinesis. Use Amazon Kinesis stream-level metrics in the Amazon CloudWatch to trigger an AWS Lambda function that will trigger an error workflow
[c] Create an Amazon CloudWatch metric filter that processes AWS CloudTrail logs having API call details and looks at any errors by factoring in all the error codes that need to be tracked. Create an alarm based on this metric's rate to send an Amazon SNS notification to the required team
[ ] Run Amazon Athena SQL queries against AWS CloudTrail log files stored in Amazon S3 buckets. Use Amazon QuickSight to generate reports for managerial dashboards
[ ] AWS Trusted Advisor publishes metrics about check results to Amazon CloudWatch. Create an alarm to track status changes for checks in the Service Limits category for the APIs. The alarm will then notify when the service quota is reached or exceeded

AWS CloudTrail log data can be ingested into Amazon CloudWatch to monitor and identify your AWS account activity against security threats. For the AWS CloudTrail logs available in Amazon CloudWatch Logs, you can begin searching and filtering the log data by creating one or more metric filters. Use these metric filters to turn log data into numerical CloudWatch metrics that you can graph or set a CloudWatch Alarm on. Note: AWS CloudTrail Insights helps AWS users identify and respond to unusual activity associated with write API calls by continuously analyzing CloudTrail management events.

Incorrect options: Configure AWS CloudTrail to stream event data to Amazon Kinesis — AWS CloudTrail cannot stream data to Amazon Kinesis. Amazon S3 buckets and Amazon CloudWatch Logs are the only destinations possible. Run Amazon Athena SQL queries against AWS CloudTrail log files stored in Amazon S3 buckets — Generating reports and visualizations help in understanding and analyzing patterns but is not useful as a near-real-time automatic solution for the given problem. AWS Trusted Advisor publishes metrics about check results to Amazon CloudWatch — The alarm triggered by Trusted Advisor is triggered only when the service limit is reached. We need a solution that raises an alarm when the number of API calls randomly increases or an abnormal pattern is detected. Hence, this option is not the right fit for the given use case.
```

```quiz
An IT consultant is helping the owner of a medium-sized business set up an AWS account. What are the security recommendations he must follow while creating the AWS account root user? (Select two)
[ ] Create AWS account root user access keys and share those keys only with the business owner
[c] Create a strong password for the AWS account root user
[ ] Send an email to the business owner with details of the login username and password for the AWS root user. This will help the business owner to troubleshoot any login issues in future
[c] Enable Multi Factor Authentication (MFA) for the AWS account root user account
[ ] Encrypt the access keys and save them on Amazon S3

Create a strong password for the AWS account root user — Use a strong password to help protect account-level access to the AWS Management Console. Enable Multi Factor Authentication (MFA) for the AWS account root user account — Enable AWS multi-factor authentication (MFA) on your AWS account root user account. Here are some of the best practices: Never share your AWS account root user password or access keys with anyone. If you do have an access key for your AWS account root user, delete it. If you must keep it, rotate (change) the access key regularly. If you don't already have an access key for your AWS account root user, don't create one unless you absolutely need to.

Incorrect options: Encrypt the access keys and save them on Amazon S3 — AWS recommends that if you don't already have an access key for your AWS account root user, don't create one unless you absolutely need to. Even an encrypted access key for the root user poses a significant security risk. Create AWS account root user access keys and share those keys only with the business owner — AWS recommends that if you don't already have an access key for your AWS account root user, don't create one unless you absolutely need to. Send an email to the business owner with details of the login username and password for the AWS root user — AWS recommends that you should never share your AWS account root user password or access keys with anyone. Sending an email with AWS account root user credentials creates a security risk.
```

```quiz
The development team at an e-commerce startup has set up multiple microservices running on Amazon EC2 instances under an Application Load Balancer. The team wants to route traffic to multiple back-end services based on the URL path of the HTTP header. So it wants requests for https://www.example.com/orders to go to a specific microservice and requests for https://www.example.com/products to go to another microservice. Which of the following features of Application Load Balancers can be used for this use-case?
[ ] HTTP header-based routing
[ ] Query string parameter-based routing
[ ] Host-based Routing
[c] Path-based Routing

Elastic Load Balancing automatically distributes incoming application traffic across multiple targets, such as Amazon EC2 instances, containers, IP addresses, and AWS Lambda functions. If your application is composed of several individual services, an Application Load Balancer can route a request to a service based on the content of the request. Path-based Routing: You can route a client request based on the URL path of the HTTP header. You can use path conditions to define rules that route requests based on the URL in the request (also known as path-based routing). The path pattern is applied only to the path of the URL, not to its query parameters.

Incorrect options: Query string parameter-based routing — You can route a client request based on the query string or query parameters, not the URL path. HTTP header-based routing — You can route a client request based on the value of any standard or custom HTTP header, not the URL path. Host-based Routing — You can route a client request based on the Host field of the HTTP header allowing you to route to multiple domains from the same load balancer. None of these three types of routing support requests based specifically on the URL path of the HTTP header.
```

```quiz
The DevOps team at an e-commerce company wants to perform some maintenance work on a specific Amazon EC2 instance that is part of an Auto Scaling group using a step scaling policy. The team is facing a maintenance challenge - every time the team deploys a maintenance patch, the instance health check status shows as out of service for a few minutes. This causes the Auto Scaling group to provision another replacement instance immediately. As a solutions architect, which are the MOST time/resource efficient steps that you would recommend so that the maintenance work can be completed at the earliest? (Select two)
[c] Put the instance into the Standby state and then update the instance by applying the maintenance patch. Once the instance is ready, you can exit the Standby state and then return the instance to service
[ ] Delete the Auto Scaling group and apply the maintenance fix to the given instance. Create a new Auto Scaling group and add all the instances again using the manual scaling policy
[ ] Take a snapshot of the instance, create a new Amazon Machine Image (AMI) and then launch a new instance using this AMI. Apply the maintenance patch to this new instance and then add it back to the Auto Scaling Group by using the manual scaling policy. Terminate the earlier instance that had the maintenance issue
[c] Suspend the ReplaceUnhealthy process type for the Auto Scaling group and apply the maintenance patch to the instance. Once the instance is ready, you can manually set the instance's health status back to healthy and activate the ReplaceUnhealthy process type again
[ ] Suspend the ScheduledActions process type for the Auto Scaling group and apply the maintenance patch to the instance. Once the instance is ready, you can manually set the instance's health status back to healthy and activate the ScheduledActions process type again

Put the instance into the Standby state and then update the instance by applying the maintenance patch — You can put an instance that is in the InService state into the Standby state, update some software or troubleshoot the instance, and then return the instance to service. Instances that are on standby are still part of the Auto Scaling group, but they do not actively handle application traffic. Suspend the ReplaceUnhealthy process type for the Auto Scaling group and apply the maintenance patch — The ReplaceUnhealthy process terminates instances that are marked as unhealthy and then creates new instances to replace them. Amazon EC2 Auto Scaling stops replacing instances that are marked as unhealthy. Instances that fail EC2 or Elastic Load Balancing health checks are still marked as unhealthy. As soon as you resume the ReplaceUnhealthy process, Amazon EC2 Auto Scaling replaces instances that were marked unhealthy while this process was suspended.

Incorrect options: Take a snapshot of the instance, create a new AMI and then launch a new instance — Taking the snapshot of the existing instance to create a new AMI and then creating a new instance in order to apply the maintenance patch is not time/resource optimal. Delete the Auto Scaling group and apply the maintenance fix to the given instance — It's not recommended to delete the Auto Scaling group just to apply a maintenance patch on a specific instance. Suspend the ScheduledActions process type — Amazon EC2 Auto Scaling does not execute scaling actions that are scheduled to run during the suspension period. This option is not relevant to the given use-case.
```

```quiz
A large financial institution operates an on-premises data center with hundreds of petabytes of data managed on Microsoft's Distributed File System (DFS). The CTO wants the organization to transition into a hybrid cloud environment and run data-intensive analytics workloads that support DFS. Which of the following AWS services can facilitate the migration of these workloads?
[ ] Amazon FSx for Lustre
[ ] AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD)
[c] Amazon FSx for Windows File Server
[ ] Microsoft SQL Server on AWS

Amazon FSx for Windows File Server provides fully managed, highly reliable file storage that is accessible over the industry-standard Service Message Block (SMB) protocol. It is built on Windows Server, delivering a wide range of administrative features such as user quotas, end-user file restore, and Microsoft Active Directory (AD) integration. Amazon FSx supports the use of Microsoft's Distributed File System (DFS) to organize shares into a single folder structure up to hundreds of PB in size.

Incorrect options: Amazon FSx for Lustre — Amazon FSx for Lustre makes it easy and cost-effective to launch and run the world's most popular high-performance file system. It is used for workloads such as machine learning, high-performance computing (HPC), video processing, and financial modeling. FSx for Lustre does not support Microsoft's Distributed File System (DFS). AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD) — AWS Managed Microsoft AD enables your directory-aware workloads and AWS resources to use managed Active Directory in the AWS Cloud. AWS Managed Microsoft AD does not support Microsoft's Distributed File System (DFS). Microsoft SQL Server on AWS — Microsoft SQL Server on AWS offers you the flexibility to run Microsoft SQL Server database on AWS Cloud. Microsoft SQL Server on AWS does not support Microsoft's Distributed File System (DFS).
```

```quiz
A software engineering intern at an e-commerce company is documenting the process flow to provision Amazon EC2 instances via the Amazon EC2 API. These instances are to be used for an internal application that processes Human Resources payroll data. He wants to highlight those volume types that cannot be used as a boot volume. Can you help the intern by identifying those storage volume types that CANNOT be used as boot volumes while creating the instances? (Select two)
[c] Cold Hard disk drive (sc1)
[ ] Instance Store
[ ] General Purpose Solid State Drive (gp2)
[ ] Provisioned IOPS Solid state drive (io1)
[c] Throughput Optimized Hard disk drive (st1)

The Amazon EBS volume types fall into two categories: Solid state drive (SSD) backed volumes optimized for transactional workloads involving frequent read/write operations with small I/O size, where the dominant performance attribute is IOPS. Hard disk drive (HDD) backed volumes optimized for large streaming workloads where throughput (measured in MiB/s) is a better performance measure than IOPS. Throughput Optimized HDD (st1) and Cold HDD (sc1) volume types CANNOT be used as a boot volume.

Incorrect options: General Purpose Solid State Drive (gp2), Provisioned IOPS Solid state drive (io1), and Instance Store can all be used as boot volumes.
```

```quiz
A digital wallet company plans to launch a new cloud-based service for processing user cash transfers and peer-to-peer payments. The application will receive transaction requests from mobile clients via a secure endpoint. Each transaction request must go through a lightweight validation step before being forwarded for backend processing, which includes fraud detection, ledger updates, and notifications. The backend workload is compute- and memory-intensive, requires scaling based on volume, and must run for a longer duration than typical short-lived tasks. The engineering team prefers a fully managed solution that minimizes infrastructure maintenance, including provisioning and patching of virtual machines or containers. Which solution will meet these requirements with the LEAST operational overhead?
[ ] Build a REST API using Amazon API Gateway. Integrate it with an AWS Step Functions state machine for validation. Launch the backend application using Amazon EKS with self-managed nodes, and use Kubernetes Jobs to handle transaction processing workflows. Manually scale the cluster based on demand
[c] Expose an Amazon API Gateway REST API endpoint to receive transaction requests from mobile clients. Integrate the API with AWS Lambda to perform basic validation. For backend processing, deploy the long-running application to Amazon ECS using the Fargate launch type, allowing ECS to manage compute and memory provisioning automatically, with no server management required
[ ] Create an Amazon API Gateway endpoint to receive transaction requests from mobile devices. Use AWS Lambda to validate the transactions. For backend processing, deploy the application on Amazon EKS Anywhere, running on on-premises servers in the company's data center. Use a custom provisioning script to scale Kubernetes worker nodes based on transaction volume
[ ] Configure Amazon SQS to receive encrypted payment notifications from mobile devices. Use Amazon EventBridge rules to extract the payload and perform validation. Route the messages to a backend system hosted on Amazon Lightsail instances with dynamic scaling policies based on memory thresholds and instance health checks

This architecture uses Amazon API Gateway to securely expose a RESTful endpoint, which integrates seamlessly with AWS Lambda for the lightweight validation logic. Once validated, the data is passed to Amazon ECS running on Fargate, a serverless container orchestration service that automatically provisions compute and memory resources based on task definitions. ECS with Fargate eliminates the need for cluster management, OS patching, or infrastructure provisioning. This makes the solution fully managed, highly scalable, and the most operationally efficient for long-running backend tasks.

Incorrect options: Build a REST API using Amazon API Gateway with Step Functions and Amazon EKS with self-managed nodes — Although Step Functions can manage workflows and EKS supports containerized apps, EKS with self-managed nodes introduces infrastructure complexity. You must provision and manage the worker nodes, monitor Kubernetes components, and maintain security patches. This goes against the company's requirement to avoid managing infrastructure. Configure Amazon SQS to receive encrypted payment notifications with Lightsail instances — This approach uses Amazon Lightsail, which is designed for simplified hosting of websites and smaller applications. While Lightsail supports scaling policies, it lacks the advanced orchestration, scalability, and managed features needed for enterprise-grade backend processing. Additionally, using EventBridge for validation is not correct — it's a routing service, not a transformation or logic execution engine. Create an Amazon API Gateway endpoint with Amazon EKS Anywhere — This solution introduces unnecessary infrastructure management, which contradicts the company's requirement to avoid managing infrastructure. Amazon EKS Anywhere is intended for organizations that need to run Kubernetes on-premises, often for latency, compliance, or hybrid cloud scenarios. However, it requires you to manage the entire infrastructure stack, including hardware, networking, OS patches, Kubernetes upgrades, and worker node scaling.
```

```quiz
A retail analytics company operates a large-scale data lake on Amazon S3, where they store daily logs of customer transactions, product views, and inventory updates. Each morning, they need to transform and load the data into a data warehouse to support fast analytical queries. The company also wants to enable data analysts to build and train machine learning (ML) models using familiar SQL syntax without writing custom Python code. The architecture must support massively parallel processing (MPP) for fast data aggregation and scoring, and must use serverless AWS services wherever possible to reduce infrastructure management and operational overhead. Which solution best meets these requirements?
[c] Use a daily AWS Glue job to transform and clean the data stored in Amazon S3. Load the transformed dataset into Amazon Redshift Serverless, which offers MPP capabilities in a serverless model. Enable analysts to use Amazon Redshift ML to build and train ML models
[ ] Run a daily AWS Glue job to process and transform the raw files in S3 and register the outputs as Amazon Athena tables in AWS Glue Data Catalog. Allow analysts to build ML models using Amazon Athena ML, with SQL-based predictions on top of S3 data without moving it to a warehouse
[ ] Provision and run a daily Amazon EMR cluster with Apache Spark to process and transform the S3 data. Load the results into Amazon Redshift (provisioned). Enable ML model development by integrating Redshift with Amazon SageMaker notebooks for advanced modeling tasks
[ ] Use an AWS Glue job to transform and load data into Amazon RDS for PostgreSQL. Allow analysts to run machine learning models using Amazon Aurora ML integrated with PostgreSQL, leveraging Amazon SageMaker endpoints behind the scenes

This solution is fully serverless and optimized for high-performance analytics and ML. AWS Glue provides serverless ETL, and Amazon Redshift Serverless offers an MPP data warehouse that scales compute independently. Amazon Redshift ML lets analysts create, train, and deploy ML models using SQL by integrating with Amazon SageMaker under the hood — abstracting away the complexity of building models. This architecture meets all core requirements: serverless, SQL-based ML, and scalable MPP analytics.

Incorrect options: Provision and run a daily Amazon EMR cluster with Apache Spark — While EMR is suitable for large-scale transformation using Spark and Redshift supports MPP, this solution requires managing both EMR clusters and Redshift clusters. Additionally, ML modeling via SageMaker notebooks requires Python coding skills and breaks the requirement for SQL-based ML. Run a daily AWS Glue job and use Amazon Athena ML — Although AWS Glue offers serverless ETL and Athena allows serverless queries, Athena is not an MPP data warehouse and does not have the same performance characteristics for large-scale analytical workloads. Use an AWS Glue job to load data into Amazon RDS for PostgreSQL — Using Amazon RDS for PostgreSQL does not meet the need for massively parallel processing or warehouse-scale analytics. RDS is optimized for transactional workloads rather than high-volume analytical processing, and it lacks the distributed query engine needed for fast aggregations across a large data lake.
```

```quiz
The engineering team at an in-home fitness company is evaluating multiple in-memory data stores with the ability to power its on-demand, live leaderboard. The company's leaderboard requires high availability, low latency, and real-time processing to deliver customizable user data for the community of users working out together virtually from the comfort of their home. As a solutions architect, which of the following solutions would you recommend? (Select two)
[c] Power the on-demand, live leaderboard using Amazon DynamoDB with DynamoDB Accelerator (DAX) as it meets the in-memory, high availability, low latency requirements
[ ] Power the on-demand, live leaderboard using Amazon Neptune as it meets the in-memory, high availability, low latency requirements
[ ] Power the on-demand, live leaderboard using Amazon RDS for Aurora as it meets the in-memory, high availability, low latency requirements
[c] Power the on-demand, live leaderboard using Amazon ElastiCache for Redis as it meets the in-memory, high availability, low latency requirements
[ ] Power the on-demand, live leaderboard using Amazon DynamoDB as it meets the in-memory, high availability, low latency requirements

Amazon ElastiCache for Redis is a blazing fast in-memory data store that provides sub-millisecond latency to power internet-scale real-time applications. Amazon ElastiCache for Redis is a great choice for real-time transactional and analytical processing use cases such as caching, chat/messaging, gaming leaderboards, geospatial, machine learning, media streaming, queues, real-time analytics, and session store. Amazon DynamoDB with DAX: DAX is a DynamoDB-compatible caching service that enables you to benefit from fast in-memory performance for demanding applications. So DynamoDB with DAX can be used to power the live leaderboard.

Incorrect options: Power the on-demand, live leaderboard using Amazon Neptune — Amazon Neptune is a fast, reliable, fully-managed graph database service. Neptune is not an in-memory database. Power the on-demand, live leaderboard using Amazon DynamoDB — DynamoDB is not an in-memory database. Power the on-demand, live leaderboard using Amazon RDS for Aurora — Amazon Aurora is a MySQL and PostgreSQL-compatible relational database built for the cloud. Aurora is not an in-memory database.
```

```quiz
An Electronic Design Automation (EDA) application produces massive volumes of data that can be divided into two categories. The 'hot data' needs to be both processed and stored quickly in a parallel and distributed fashion. The 'cold data' needs to be kept for reference with quick access for reads and updates at a low cost. Which of the following AWS services is BEST suited to accelerate the aforementioned chip design process?
[ ] Amazon FSx for Windows File Server
[c] Amazon FSx for Lustre
[ ] Amazon EMR
[ ] AWS Glue

Amazon FSx for Lustre makes it easy and cost-effective to launch and run the world's most popular high-performance file system. It is used for workloads such as machine learning, high-performance computing (HPC), video processing, and financial modeling. The open-source Lustre file system is designed for applications that require fast storage – where you want your storage to keep up with your compute. FSx for Lustre integrates with Amazon S3, making it easy to process data sets with the Lustre file system. When linked to an S3 bucket, an FSx for Lustre file system transparently presents S3 objects as files and allows you to write changed data back to S3. FSx for Lustre provides the ability to both process the 'hot data' in a parallel and distributed fashion as well as easily store the 'cold data' on Amazon S3.

Incorrect options: Amazon FSx for Windows File Server — Amazon FSx for Windows File Server provides fully managed file storage accessible over SMB protocol. FSx for Windows does not allow you to present S3 objects as files and does not allow you to write changed data back to S3. Therefore you cannot reference the "cold data" with quick access for reads and updates at low cost. Amazon EMR — Amazon EMR is the industry-leading cloud big data platform for processing vast amounts of data using open source tools. EMR does not offer the same storage and processing speed as FSx for Lustre. AWS Glue — AWS Glue is a fully managed extract, transform, and load (ETL) service. AWS Glue job is meant to be used for batch ETL data processing. AWS Glue does not offer the same storage and processing speed as FSx for Lustre.
```

```quiz
A digital event-ticketing platform hosts its core transaction-processing service on AWS. The service runs on Amazon EC2 instances and stores finalized transactions in an Amazon Aurora PostgreSQL database. During periods of high user activity - such as flash ticket sales or holiday promotions - the application begins timing out, causing failed or delayed purchases. A solutions architect has been asked to redesign the backend for scalability and cost-efficiency, without reengineering the database layer. Which combination of actions will meet these goals in the most cost-effective and scalable manner? (Select two)
[c] Modify the application to publish purchase events to an Amazon SQS queue. Launch an Auto Scaling group of EC2 workers that poll the queue and process purchases asynchronously
[c] Implement Amazon RDS Proxy between the application and the Aurora PostgreSQL cluster. Deploy EC2 instances in an Auto Scaling group to retry transactions as needed
[ ] Deploy an Amazon API Gateway with throttling and usage plans to slow down incoming purchase requests during peak times and maintain application stability
[ ] Use an Amazon ElastiCache cluster to cache database queries. Configure the application to store purchase transactions in the cache before writing to the database
[ ] Deploy read replicas for the Aurora database in another Region and configure EC2 instances to read and write from the nearest replica based on latency

Implement Amazon RDS Proxy between the application and the Aurora PostgreSQL cluster — Amazon RDS Proxy helps manage connection pooling and throttling, which are common causes of Aurora timeouts during high-load scenarios. It maintains a pool of database connections and reuses them across clients, reducing the overhead of frequent connection creation. Pairing this with an Auto Scaling group of EC2 instances ensures that application compute can scale dynamically based on demand. Modify the application to publish purchase events to an Amazon SQS queue — Introducing Amazon SQS decouples the web tier from the processing logic, allowing the system to buffer bursts in transaction load without overwhelming the database. EC2 workers in an Auto Scaling group can be dynamically scaled to consume and process queue messages based on throughput needs. This pattern ensures durability, resiliency, and elastic scalability, especially during peak usage.

Incorrect options: Use an Amazon ElastiCache cluster to cache database queries — While ElastiCache is effective for read-heavy workloads, it's not designed for durable transactional writes. Caching transactional data—especially before it is persisted in a database—risks data loss if the cache node fails. In addition, caching will not prevent database connection saturation under write-heavy load. Deploy an Amazon API Gateway with throttling and usage plans — While API Gateway usage plans and throttling can help protect backend services from overload, they do so by delaying or rejecting traffic, which could worsen the customer experience during peak demand. This does not address the need for backend scalability, and it doesn't improve throughput or processing capacity. Deploy read replicas for the Aurora database in another Region — While read replicas improve read scalability, they are read-only and cannot handle write traffic.
```

```quiz
A file-hosting service uses Amazon Simple Storage Service (Amazon S3) under the hood to power its storage offerings. Currently all the customer files are uploaded directly under a single Amazon S3 bucket. The engineering team has started seeing scalability issues where customer file uploads have started failing during the peak access hours with more than 5000 requests per second. Which of the following is the MOST resource efficient and cost-optimal way of addressing this issue?
[ ] Change the application architecture to create a new Amazon S3 bucket for each day's data and then upload the daily files directly under that day's bucket
[c] Change the application architecture to create customer-specific custom prefixes within the single Amazon S3 bucket and then upload the daily files into those prefixed locations
[ ] Change the application architecture to create a new Amazon S3 bucket for each customer and then upload each customer's files directly under the respective buckets
[ ] Change the application architecture to use Amazon Elastic File System (Amazon EFS) instead of Amazon S3 for storing the customers' uploaded files

Amazon S3 automatically scales to high request rates. Your application can achieve at least 3,500 PUT/COPY/POST/DELETE or 5,500 GET/HEAD requests per second per prefix in a bucket. There are no limits to the number of prefixes in a bucket. For example, if you create 10 prefixes in an Amazon S3 bucket to parallelize reads, you could scale your read performance to 55,000 read requests per second. Therefore creating customer-specific custom prefixes within the single bucket and then uploading the daily files into those prefixed locations is the BEST solution for the given constraints.

Incorrect options: Change the application architecture to create a new Amazon S3 bucket for each customer — Creating a new Amazon S3 bucket for each new customer is an inefficient way of handling resource availability (S3 buckets need to be globally unique) as some customers may use the service sparingly but the bucket name is locked for them forever. Moreover, this is really not required as we can use S3 prefixes to improve the performance. Change the application architecture to create a new Amazon S3 bucket for each day's data — Creating a new Amazon S3 bucket for each new day's data is also an inefficient way of handling resource availability (S3 buckets need to be globally unique) as some of the bucket names may not be available for daily data processing. Moreover, this is really not required as we can use S3 prefixes to improve the performance. Change the application architecture to use Amazon Elastic File System (Amazon EFS) — Amazon EFS is a costlier storage option compared to Amazon S3, so it is ruled out.
```

```quiz
An e-commerce company is looking for a solution with high availability, as it plans to migrate its flagship application to a fleet of Amazon Elastic Compute Cloud (Amazon EC2) instances. The solution should allow for content-based routing as part of the architecture. As a Solutions Architect, which of the following will you suggest for the company?
[ ] Use an Auto Scaling group for distributing traffic to the Amazon EC2 instances spread across different Availability Zones (AZs). Configure an elastic IP address (EIP) to mask any failure of an instance
[ ] Use an Auto Scaling group for distributing traffic to the Amazon EC2 instances spread across different Availability Zones (AZs). Configure a Public IP address to mask any failure of an instance
[ ] Use a Network Load Balancer for distributing traffic to the Amazon EC2 instances spread across different Availability Zones (AZs). Configure a Private IP address to mask any failure of an instance
[c] Use an Application Load Balancer for distributing traffic to the Amazon EC2 instances spread across different Availability Zones (AZs). Configure Auto Scaling group to mask any failure of an instance

The Application Load Balancer (ALB) is best suited for load balancing HTTP and HTTPS traffic and provides advanced request routing targeted at the delivery of modern application architectures, including microservices and containers. Operating at the individual request level (Layer 7), the Application Load Balancer routes traffic to targets within Amazon Virtual Private Cloud (Amazon VPC) based on the content of the request. This is the correct option since the question has a specific requirement for content-based routing which can be configured via the Application Load Balancer. Different Availability Zones (AZs) provide high availability to the overall architecture and Auto Scaling group will help mask any instance failures.

Incorrect options: Use a Network Load Balancer — Network Load Balancer cannot facilitate content-based routing so this option is incorrect. Use an Auto Scaling group for distributing traffic — Configure an elastic IP address (EIP) to mask any failure of an instance / Configure a Public IP address to mask any failure of an instance — Both these options are incorrect as you cannot use the Auto Scaling group to distribute traffic to the Amazon EC2 instances. An elastic IP address (EIP) is a static, public, IPv4 address allocated to your AWS account. With an Elastic IP address, you can mask the failure of an instance or software by rapidly remapping the address to another instance in your account. Elastic IPs do not change and remain allocated to your account until you delete them.
```

```quiz
A logistics company is building a multi-tier application to track the location of its trucks during peak operating hours. The company wants these data points to be accessible in real-time in its analytics platform via a REST API. The company has hired you as an AWS Certified Solutions Architect Associate to build a multi-tier solution to store and retrieve this location data for analysis. Which of the following options addresses the given use case?
[c] Leverage Amazon API Gateway with Amazon Kinesis Data Analytics
[ ] Leverage Amazon Athena with Amazon S3
[ ] Leverage Amazon QuickSight with Amazon Redshift
[ ] Leverage Amazon API Gateway with AWS Lambda

You can use Kinesis Data Analytics to transform and analyze streaming data in real-time with Apache Flink. Kinesis Data Analytics enables you to quickly build end-to-end stream processing applications for log analytics, clickstream analytics, Internet of Things (IoT), ad tech, gaming, etc. Amazon API Gateway is a fully managed service that allows you to publish, maintain, monitor, and secure APIs at any scale. For the given use case, you can use Amazon API Gateway to create a REST API that handles incoming requests having location data from the trucks and sends it to the Kinesis Data Analytics application on the back end.

Incorrect options: Leverage Amazon Athena with Amazon S3 — Amazon Athena is an interactive query service that makes it easy to analyze data in Amazon S3 using standard SQL. Athena cannot be used to build a REST API to consume data from the source. So this option is incorrect. Leverage Amazon QuickSight with Amazon Redshift — QuickSight is a cloud-native, serverless business intelligence service. Quicksight cannot be used to build a REST API to consume data from the source. Redshift is a fully managed AWS cloud data warehouse. So this option is incorrect. Leverage Amazon API Gateway with AWS Lambda — You cannot use Lambda to store and retrieve the location data for analysis, so this option is incorrect.
```

```quiz
An ivy-league university is assisting NASA to find potential landing sites for exploration vehicles of unmanned missions to our neighboring planets. The university uses High Performance Computing (HPC) driven application architecture to identify these landing sites. Which of the following Amazon EC2 instance topologies should this application be deployed on?
[ ] The Amazon EC2 instances should be deployed in a spread placement group so that there are no correlated failures
[ ] The Amazon EC2 instances should be deployed in a partition placement group so that distributed workloads can be handled effectively
[ ] The Amazon EC2 instances should be deployed in an Auto Scaling group so that application meets high availability requirements
[c] The Amazon EC2 instances should be deployed in a cluster placement group so that the underlying workload can benefit from low network latency and high network throughput

HPC workloads need to achieve low-latency network performance necessary for tightly-coupled node-to-node communication that is typical of HPC applications. Cluster placement groups pack instances close together inside an Availability Zone. These are recommended for applications that benefit from low network latency, high network throughput, or both.

Incorrect options: The Amazon EC2 instances should be deployed in a partition placement group — A partition placement group spreads your instances across logical partitions such that groups of instances in one partition do not share the underlying hardware with groups of instances in different partitions. This strategy is typically used by large distributed and replicated workloads, such as Hadoop, Cassandra, and Kafka. Since a partition placement group can have partitions in multiple Availability Zones in the same region, instances will not have low-latency network performance. Hence the partition placement group is not the right fit for HPC applications. The Amazon EC2 instances should be deployed in a spread placement group — A spread placement group is a group of instances that are each placed on distinct racks, with each rack having its own network and power source. You can have a maximum of seven running instances per Availability Zone per group. Since a spread placement group can span multiple Availability Zones in the same Region, instances will not have low-latency network performance. Hence spread placement group is not the right fit for HPC applications. The Amazon EC2 instances should be deployed in an Auto Scaling group — An Auto Scaling group contains a collection of Amazon EC2 instances that are treated as a logical grouping for the purposes of automatic scaling. You do not use Auto Scaling groups per se to meet HPC requirements.
```

```quiz
A retail company's dynamic website is hosted using on-premises servers in its data center in the United States. The company is launching its website in Asia, and it wants to optimize the website loading times for new users in Asia. The website's backend must remain in the United States. The website is being launched in a few days, and an immediate solution is needed. What would you recommend?
[ ] Use Amazon CloudFront with a custom origin pointing to the DNS record of the website on Amazon Route 53
[ ] Leverage a Amazon Route 53 geo-proximity routing policy pointing to on-premises servers
[c] Use Amazon CloudFront with a custom origin pointing to the on-premises servers
[ ] Migrate the website to Amazon S3. Use S3 cross-region replication (S3 CRR) between AWS Regions in the US and Asia

Amazon CloudFront uses standard cache control headers you set on your files to identify static and dynamic content. You can use different origins for different types of content on a single site — e.g. Amazon S3 for static objects, Amazon EC2 for dynamic content, and custom origins for third-party content. An origin server stores the original, definitive version of your objects. If you're serving content over HTTP, your origin server is either an Amazon S3 bucket or an HTTP server, such as a web server. Your HTTP server can run on an Amazon EC2 instance or on a server that you manage; these servers are also known as custom origins. Amazon CloudFront employs a global network of edge locations and regional edge caches that cache copies of your content close to your viewers. As a result, viewer requests travel a short distance, improving performance for your viewers. Therefore for the given use case, the users in Asia will enjoy a low latency experience while using the website even though the on-premises servers continue to be in the US.

Incorrect options: Use Amazon CloudFront with a custom origin pointing to the DNS record of the website on Amazon Route 53 — CloudFront cannot have a custom origin pointing to the DNS record of the website on Route 53. Migrate the website to Amazon S3. Use S3 cross-region replication (S3 CRR) — The use case states that the company operates a dynamic website. Amazon S3 does not support server-side scripting. So this option is incorrect. Leverage a Amazon Route 53 geo-proximity routing policy pointing to on-premises servers — Since the on-premises servers continue to be in the US, even using a Route 53 geo-proximity routing policy that directs the users in Asia to the on-premises servers in the US would not reduce the latency for the users in Asia. So this option is incorrect.
```

```quiz
A junior scientist working with the Deep Space Research Laboratory at NASA is trying to upload a high-resolution image of a nebula into Amazon S3. The image size is approximately 3 gigabytes. The junior scientist is using Amazon S3 Transfer Acceleration (Amazon S3TA) for faster image upload. It turns out that Amazon S3TA did not result in an accelerated transfer. Given this scenario, which of the following is correct regarding the charges for this image transfer?
[ ] The junior scientist only needs to pay Amazon S3 transfer charges for the image upload
[ ] The junior scientist only needs to pay S3TA transfer charges for the image upload
[c] The junior scientist does not need to pay any transfer charges for the image upload
[ ] The junior scientist needs to pay both S3 transfer charges and S3TA transfer charges for the image upload

There are no S3 data transfer charges when data is transferred in from the internet. Also with S3TA, you pay only for transfers that are accelerated. Therefore the junior scientist does not need to pay any transfer charges for the image upload because S3TA did not result in an accelerated transfer.

Incorrect options: The junior scientist only needs to pay S3TA transfer charges for the image upload — Since S3TA did not result in an accelerated transfer, there are no S3TA transfer charges to be paid. The junior scientist only needs to pay Amazon S3 transfer charges for the image upload — There are no S3 data transfer charges when data is transferred in from the internet. So this option is incorrect. The junior scientist needs to pay both S3 transfer charges and S3TA transfer charges for the image upload — There are no Amazon S3 data transfer charges when data is transferred in from the internet. Since S3TA did not result in an accelerated transfer, there are no S3TA transfer charges to be paid.
```

```quiz
A retail company runs a customer management system backed by a Microsoft SQL Server database. The system is tightly integrated with applications that rely on T-SQL queries. The company wants to modernize its infrastructure by migrating to Amazon Aurora PostgreSQL, but it needs to avoid major modifications to the existing application logic. Which combination of actions should the company take to achieve this goal with minimal application refactoring? (Select two)
[c] Use AWS Schema Conversion Tool (AWS SCT) along with AWS Database Migration Service (AWS DMS) to migrate the schema and data
[c] Deploy Babelfish for Aurora PostgreSQL to enable support for T-SQL commands
[ ] Use Amazon Aurora Global Database to replicate data across regions for compatibility
[ ] Use AWS Glue to convert T-SQL queries to PostgreSQL-compatible SQL during the migration
[ ] Configure Amazon Aurora PostgreSQL with a custom endpoint that emulates Microsoft SQL Server behavior

Correct options: Deploy Babelfish for Aurora PostgreSQL to enable support for T-SQL commands — Babelfish allows Aurora PostgreSQL to understand T-SQL (Microsoft SQL Server's query language) and SQL Server wire protocol, enabling applications to communicate with Aurora using SQL Server-style queries with minimal code changes. This is ideal for minimizing application code refactoring. Use AWS Schema Conversion Tool (AWS SCT) along with AWS Database Migration Service (AWS DMS) to migrate the schema and data — The AWS Schema Conversion Tool (SCT) helps convert the SQL Server schema to PostgreSQL-compatible syntax, and AWS Database Migration Service (DMS) can move the actual data with minimal downtime. These tools are designed for database migration and are essential for schema and data transfer.

Incorrect options: Configure Amazon Aurora PostgreSQL with a custom endpoint that emulates Microsoft SQL Server behavior — Aurora endpoints do not provide protocol-level emulation of SQL Server unless Babelfish is explicitly enabled. There is no feature to make Aurora natively emulate SQL Server behavior without Babelfish. Use Amazon Aurora Global Database to replicate data across regions for compatibility — Aurora Global Database helps with cross-region disaster recovery and read scalability, but it does not assist with SQL Server compatibility or reduce application code changes. Use AWS Glue to convert T-SQL queries to PostgreSQL-compatible SQL during the migration — AWS Glue is primarily used for ETL and data transformation, not for application SQL query conversion. It cannot translate T-SQL into PostgreSQL syntax.
```

```quiz
A retail company has developed a REST API which is deployed in an Auto Scaling group behind an Application Load Balancer. The REST API stores the user data in Amazon DynamoDB and any static content, such as images, are served via Amazon Simple Storage Service (Amazon S3). On analyzing the usage trends, it is found that 90% of the read requests are for commonly accessed data across all users. As a Solutions Architect, which of the following would you suggest as the MOST efficient solution to improve the application performance?
[c] Enable Amazon DynamoDB Accelerator (DAX) for Amazon DynamoDB and Amazon CloudFront for Amazon S3
[ ] Enable ElastiCache Redis for DynamoDB and ElastiCache Memcached for Amazon S3
[ ] Enable ElastiCache Redis for DynamoDB and Amazon CloudFront for Amazon S3
[ ] Enable Amazon DynamoDB Accelerator (DAX) for Amazon DynamoDB and ElastiCache Memcached for Amazon S3

Amazon DynamoDB Accelerator (DAX) is a fully managed, highly available, in-memory cache for Amazon DynamoDB that delivers up to a 10 times performance improvement — from milliseconds to microseconds — even at millions of requests per second. DAX is API-compatible with Amazon DynamoDB, so you don't have to make any functional application code changes. Amazon CloudFront is a content delivery network (CDN) service that delivers static and dynamic web content, video streams, and APIs around the world, securely and at scale. By design, delivering data out of Amazon CloudFront can be more cost-effective than delivering it from S3 directly to your users. When a user requests content that you serve with CloudFront, their request is routed to a nearby Edge Location. If CloudFront has a cached copy of the requested file, CloudFront delivers it to the user, providing a fast (low-latency) response.

Incorrect options: Enable ElastiCache Redis for DynamoDB and Amazon CloudFront for Amazon S3 — Although you can integrate Redis with DynamoDB, it's much more involved than using DAX which is a much better fit. Enable Amazon DynamoDB Accelerator (DAX) for Amazon DynamoDB and ElastiCache Memcached for Amazon S3 / Enable ElastiCache Redis for DynamoDB and ElastiCache Memcached for Amazon S3 — Amazon ElastiCache for Memcached cannot be used as a cache to serve static content from Amazon S3, so both these options are incorrect.
```

```quiz
A healthcare analytics company centralizes clinical and operational datasets in an Amazon S3–based data lake. Incoming data is ingested in Apache Parquet format from multiple hospitals and wearable health devices. To ensure quality and standardization, the company applies several transformation steps: anomaly filtering, datetime normalization, and aggregation by patient cohort. The company needs a solution to support a code-free interface that enables data engineers and business analysts to collaborate on data preparation workflows. The company also requires data lineage tracking, data profiling capabilities, and an easy way to share transformation logic across teams without writing or managing code. Which AWS solution best meets these requirements?
[ ] Use Amazon AppFlow to move and transform Parquet files in S3. Configure AppFlow transformations and mappings within the visual interface. Share flows with collaborators through AWS IAM policies and scheduled executions
[c] Use AWS Glue DataBrew to visually build transformation workflows on top of the raw Parquet files in S3. Use DataBrew recipes to track, audit, and share the transformation steps with others. Enable data profiling to inspect column statistics, null values, and data types across datasets
[ ] Use AWS Glue Studio's visual canvas to design data transformation workflows on top of the Parquet files in Amazon S3. Configure Glue Studio jobs to run these transformations without writing code. Share the job definitions with team members for reuse. Use the visual job editor to track transformation progress and inspect profiling statistics for each dataset column
[ ] Create Amazon Athena SQL queries to perform transformation steps directly on S3. Store queries in AWS Glue Data Catalog and share saved queries with other users through Amazon Athena's query editor

AWS Glue DataBrew is a fully managed, serverless data preparation tool that enables users to visually clean, transform, and normalize raw datasets — all without writing any code. It is specifically designed for data analysts, business users, and data engineers who need to prepare data for analytics or machine learning workflows using an intuitive point-and-click interface. With DataBrew, users can perform transformation tasks through a drag-and-drop UI and configure complex workflows using reusable "recipes" — collections of ordered transformation steps that can be saved, versioned, and shared. DataBrew provides built-in data profiling capabilities: column-level statistics such as distributions, cardinality, null value counts, standard deviations, and outlier detection. DataBrew's recipe model supports auditability and traceability, satisfying the requirement for data lineage.

Incorrect options: Use Amazon AppFlow — Amazon AppFlow is used for data movement and basic transformation between SaaS applications and AWS services, but it does not support transforming or managing datasets already in S3 at scale. It also lacks comprehensive transformation workflows, data profiling, and data lineage capabilities required for complex ETL pipelines involving Parquet files. Create Amazon Athena SQL queries — Athena requires SQL skills, lacks a visual transformation interface, and does not provide built-in data profiling or visual lineage. While users can save and share queries, Athena is better suited for exploration and reporting than for building shareable, no-code transformation pipelines. Use AWS Glue Studio's visual canvas — While AWS Glue Studio does offer a low-code visual interface for building ETL workflows, it is still primarily intended for developers and data engineers. It does not natively provide built-in data profiling or column-level statistics unlike DataBrew, and is less suited for collaboration among non-technical users.
```

```quiz
A research group runs its flagship application on a fleet of Amazon EC2 instances for a specialized task that must deliver high random I/O performance. Each instance in the fleet would have access to a dataset that is replicated across the instances by the application itself. Because of the resilient application architecture, the specialized task would continue to be processed even if any instance goes down, as the underlying application would ensure the replacement instance has access to the required dataset. Which of the following options is the MOST cost-optimal and resource-efficient solution to build this fleet of Amazon EC2 instances?
[ ] Use Amazon EC2 instances with access to Amazon S3 based storage
[ ] Use Amazon EC2 instances with Amazon EFS mount points
[c] Use Instance Store based Amazon EC2 instances
[ ] Use Amazon Elastic Block Store (Amazon EBS) based EC2 instances

An instance store provides temporary block-level storage for your instance. This storage is located on disks that are physically attached to the host instance. Instance store is ideal for the temporary storage of information that changes frequently such as buffers, caches, scratch data, and other temporary content, or for data that is replicated across a fleet of instances, such as a load-balanced pool of web servers. Instance store volumes are included as part of the instance's usage cost. As Instance Store based volumes provide high random I/O performance at low cost (as the storage is part of the instance's usage cost) and the resilient architecture can adjust for the loss of any instance, therefore you should use Instance Store based Amazon EC2 instances for this use-case.

Incorrect options: Use Amazon Elastic Block Store (Amazon EBS) based EC2 instances — Amazon EBS based volumes would need to use provisioned IOPS (io1) as the storage type and that would incur additional costs. As we are looking for the most cost-optimal solution, this option is ruled out. Use Amazon EC2 instances with Amazon EFS mount points — Using Amazon Elastic File System (Amazon EFS) implies that extra resources would have to be provisioned compared to using instance store where the storage is located on disks that are physically attached to the host instance itself. As we are looking for the most resource-efficient solution, this option is also ruled out. Use Amazon EC2 instances with access to Amazon S3 based storage — Using Amazon EC2 instances with access to Amazon S3 based storage does not deliver high random I/O performance, this option is just added as a distractor.
```

```quiz
An e-commerce company manages a digital catalog of consumer products submitted by third-party sellers. Each product submission includes a description stored as a text file in an Amazon S3 bucket. These descriptions may include ingredient information for consumable products like snacks, supplements, or beverages. The company wants to build a fully automated solution that extracts ingredient names from the uploaded product descriptions and uses those names to query an Amazon DynamoDB table, which returns precomputed health and safety scores for each ingredient. Non-food items and invalid submissions can be ignored without affecting application logic. The company has no in-house machine learning (ML) experts and is looking for the most cost-effective solution with minimal operational overhead. Which solution meets these requirements MOST cost-effectively?
[ ] Use Amazon SageMaker with a custom-trained NLP model to identify ingredients from the uploaded descriptions. Use Amazon EventBridge to invoke a Lambda function that forwards the document content to a SageMaker endpoint and stores the results in DynamoDB. Fine-tune the model using labeled ingredient datasets from open-source repositories and retrain it monthly
[ ] Create a workflow where Amazon Transcribe is used to convert synthetic audio versions (created from text of the product descriptions) back into text. Analyze the transcripts manually or using simple keyword matching within a Lambda function. Use Amazon SNS to notify the content moderation team for each processed file
[c] Configure S3 Event Notifications to trigger an AWS Lambda function whenever a new product description is uploaded. Inside the function, use Amazon Comprehend's custom entity recognition feature to extract ingredient names. Store these names in the DynamoDB table and let the front-end application query for health scores
[ ] Use Amazon Lookout for Vision to scan the uploaded text files in the S3 bucket and extract entities. Invoke this workflow using an S3-triggered Lambda function. Parse the output and use Amazon API Gateway to push updates to the frontend in real time

This option uses Amazon Comprehend's custom entity recognition feature to detect and extract ingredients from unstructured text. Since Comprehend is fully managed and doesn't require ML expertise, it aligns with the company's constraints. It integrates easily into a serverless pipeline using S3 Event Notifications and AWS Lambda. The ingredient names can then be used as lookup keys in a DynamoDB table to retrieve health or safety scores. This architecture is event-driven, scalable, cost-efficient, and requires minimal operational effort.

Incorrect options: Use Amazon SageMaker with a custom-trained NLP model — SageMaker requires ML expertise to train, deploy, and manage models. Fine-tuning and maintaining a custom NLP model involves substantial effort and cost. It also contradicts the company's requirement to avoid ML development overhead. This solution is over-engineered for the use case and not the most cost-effective. Create a workflow where Amazon Transcribe is used to convert synthetic audio versions — This approach is convoluted and inefficient. Generating synthetic audio from text, transcribing it back, and relying on manual or keyword-based analysis introduces redundant processing steps and delays. Using Amazon SNS to notify human reviewers increases operational burden and violates the requirement for a fully automated solution. Use Amazon Lookout for Vision — Amazon Lookout for Vision is designed for image-based anomaly detection, not text processing. It cannot extract entities or analyze structured/unstructured text documents, making it completely unsuitable for this use case.
```

```quiz
A government agency is developing an online application to assist users in submitting permit requests through a web-based interface. The system architecture consists of a front-end web application tier and a background processing tier that handles the validation and submission of the forms. The application is expected to see high traffic and it must ensure that every submitted request is processed exactly once, with no loss of data. Which design choice best satisfies these requirements?
[ ] Implement an Amazon SQS standard queue to reliably buffer and deliver form submissions from the web application layer to the processing tier
[ ] Leverage Amazon API Gateway to pass the form submissions to AWS Lambda for processing in real time
[c] Implement an Amazon SQS FIFO queue to reliably buffer and deliver form submissions from the web application layer to the processing tier
[ ] Leverage Amazon EventBridge to send events from the web application to the processing tier for asynchronous form handling

SQS FIFO (First-In-First-Out) queues are designed for exactly-once message processing with order preservation. They prevent duplicate deliveries, making them ideal for transactional workflows such as registration or permit submissions. FIFO queues guarantee that each message is delivered and processed once and only once, which satisfies the application's reliability and data integrity requirements.

Incorrect options: Implement an Amazon SQS standard queue — SQS standard queues do not guarantee exactly-once message delivery. Instead, they provide at-least-once delivery and best-effort ordering. In the context of form submissions or permit requests — where each submission must be processed exactly once and in the correct order — standard queues introduce the risk of duplicate messages or out-of-order processing. Leverage Amazon EventBridge — Amazon EventBridge does not guarantee exactly-once delivery. Instead, EventBridge provides at-least-once delivery semantics, which means events can be delivered more than once in certain failure scenarios. The key shortcomings for this use case are no built-in ordering of events and possible duplicate event delivery. Leverage Amazon API Gateway to pass the form submissions to AWS Lambda — While API Gateway with Lambda is effective for real-time synchronous processing, it does not inherently offer decoupling between tiers or a durable queue. It also lacks native support for guaranteed exactly-once processing across asynchronous workloads.
```

```quiz
The DevOps team at an e-commerce company has deployed a fleet of Amazon EC2 instances under an Auto Scaling group (ASG). The instances under the ASG span two Availability Zones (AZ) within the us-east-1 region. All the incoming requests are handled by an Application Load Balancer (ALB) that routes the requests to the Amazon EC2 instances under the Auto Scaling Group. As part of a test run, two instances (instance 1 and 2, belonging to AZ A) were manually terminated by the DevOps team causing the Availability Zones (AZ) to have unbalanced resources. Later that day, another instance (belonging to AZ B) was detected as unhealthy by the Application Load Balancer's health check. Can you identify the correct outcomes for these events? (Select two)
[ ] As the resources are unbalanced in the Availability Zones, Amazon EC2 Auto Scaling will compensate by rebalancing the Availability Zones. When rebalancing, Amazon EC2 Auto Scaling terminates old instances before launching new instances, so that rebalancing does not cause extra instances to be launched
[ ] Amazon EC2 Auto Scaling creates a new scaling activity for launching a new instance to replace the unhealthy instance. Later, Amazon EC2 Auto Scaling creates a new scaling activity for terminating the unhealthy instance and then terminates it
[c] Amazon EC2 Auto Scaling creates a new scaling activity for terminating the unhealthy instance and then terminates it. Later, another scaling activity launches a new instance to replace the terminated instance
[ ] Amazon EC2 Auto Scaling creates a new scaling activity to terminate the unhealthy instance and launch the new instance simultaneously
[c] As the resources are unbalanced in the Availability Zones, Amazon EC2 Auto Scaling will compensate by rebalancing the Availability Zones. When rebalancing, Amazon EC2 Auto Scaling launches new instances before terminating the old ones, so that rebalancing does not compromise the performance or availability of your application

Correct options: When rebalancing, Amazon EC2 Auto Scaling launches new instances before terminating the old ones, so that rebalancing does not compromise the performance or availability of your application. Actions such as changing the Availability Zones for your group or explicitly terminating or detaching instances can lead to the Auto Scaling group becoming unbalanced between Availability Zones. Amazon EC2 Auto Scaling compensates by rebalancing the Availability Zones. Amazon EC2 Auto Scaling creates a new scaling activity for terminating the unhealthy instance and then terminates it. Later, another scaling activity launches a new instance to replace the terminated instance — the scaling activity of Auto Scaling works in a different sequence compared to the rebalancing activity: Auto Scaling first terminates the unhealthy instance and then launches a new instance.

Incorrect options: When rebalancing, Amazon EC2 Auto Scaling terminates old instances before launching new instances — This contradicts the correct sequence for rebalancing activity. When rebalancing, Amazon EC2 Auto Scaling launches new instances before terminating the old ones. Amazon EC2 Auto Scaling creates a new scaling activity for launching a new instance to replace the unhealthy instance. Later, Amazon EC2 Auto Scaling creates a new scaling activity for terminating the unhealthy instance — This contradicts the correct sequence of events for scaling activity. Auto Scaling first terminates the unhealthy instance and then launches a new instance. Amazon EC2 Auto Scaling creates a new scaling activity to terminate the unhealthy instance and launch the new instance simultaneously — Both the terminate and launch activities cannot happen simultaneously. This option is a distractor.
```

```quiz
A software company has a globally distributed team of developers, that requires secure and compliant access to AWS environments. The company manages multiple AWS accounts under AWS Organizations and uses an on-premises Microsoft Active Directory for user authentication. To simplify access control and identity governance across projects and accounts, the company wants a centrally managed solution that integrates with their existing infrastructure. The solution should require the least amount of ongoing operational management. Which approach best meets the company's requirements?
[ ] Deploy an open-source identity provider (IdP) on Amazon EC2. Synchronize it with the on-premises Active Directory and use SAML to federate access to AWS accounts. Assign IAM roles to federated users based on SAML assertions
[ ] Use AWS Control Tower to enable account access for developers. Create AWS IAM roles in each member account and manually assign permissions. Instruct developers to assume roles across accounts using the AWS CLI
[ ] Deploy AWS Directory Service for Microsoft Active Directory in AWS. Establish a trust relationship with the on-premises Active Directory. Use IAM roles linked to AD groups to control access to AWS resources
[c] Use AWS Directory Service AD Connector to connect AWS to the on-premises Active Directory. Integrate AD Connector with AWS IAM Identity Center. Use permission sets to assign access to AWS accounts and resources based on Active Directory group membership

AD Connector acts as a proxy to the on-prem AD, eliminating the need to deploy or manage a separate directory in the cloud. By integrating IAM Identity Center (formerly AWS SSO) with AD Connector, the company can use existing Active Directory group memberships to assign permission sets that define what AWS accounts and resources each user can access. This allows fine-grained, role-based access control across multiple accounts managed by AWS Organizations. IAM Identity Center also provides a single sign-on portal, reducing friction for users while maintaining compliance and security. The entire solution requires minimal operational overhead and scales well with growing teams and AWS accounts.

Incorrect options: Deploy AWS Directory Service for Microsoft Active Directory in AWS — While this solution provides centralized identity integration via trust relationships, managing a self-hosted or AWS-managed AD in the cloud adds significant operational overhead. You must maintain the AWS Directory Service instance, monitor trust health, and manage role mappings manually. It introduces extra cost and maintenance that goes against the requirement for low operational effort. Deploy an open-source identity provider (IdP) on Amazon EC2 — Managing an open-source IdP on EC2 including scaling, patching, high availability, and synchronization with Active Directory is labor-intensive. It lacks the native integration, multi-account visibility, and permission set management offered by IAM Identity Center. Use AWS Control Tower to enable account access for developers — This approach involves manual creation and assignment of IAM roles in each account, which is not scalable. Developers must use CLI-based role assumption, and administrators must maintain custom trust policies and permission boundaries. There is no centralized management of access or visibility across accounts.
```

```quiz
A development team requires permissions to list an Amazon S3 bucket and delete objects from that bucket. A systems administrator has created the following IAM policy to provide access to the bucket and applied that policy to the group. The group is not able to delete objects in the bucket. The company follows the principle of least privilege. The existing policy grants s3:ListBucket and s3:DeleteObject on arn:aws:s3:::example-bucket with Effect Allow. Which statement should a solutions architect add to the policy to address this issue?
[ ] { "Action": [ "s3:*Object" ], "Resource": [ "arn:aws:s3:::example-bucket/*" ], "Effect": "Allow" }
[ ] { "Action": [ "s3:DeleteObject" ], "Resource": [ "arn:aws:s3:::example-bucket*" ], "Effect": "Allow" }
[ ] { "Action": [ "s3:*" ], "Resource": [ "arn:aws:s3:::example-bucket/*" ], "Effect": "Allow" }
[c] { "Action": [ "s3:DeleteObject" ], "Resource": [ "arn:aws:s3:::example-bucket/*" ], "Effect": "Allow" }

The main elements of a policy statement are: Effect (Allow or Deny), Action (the specific API action — DeleteObject here), and Resource (the ARN — example-bucket/* here). The original policy applied s3:DeleteObject to the bucket ARN (arn:aws:s3:::example-bucket), but DeleteObject must be applied to objects within the bucket (arn:aws:s3:::example-bucket/*). Adding the correct statement with the /* suffix on the resource grants the necessary delete permissions on the objects of the Amazon S3 bucket.

Incorrect options: { "Action": [ "s3:*Object" ] ... } — This policy is incorrect as the action value s3:*Object is invalid. { "Action": [ "s3:*" ] ... } — This policy is incorrect since it allows all actions on the resource, which violates the principle of least privilege, as required by the given use case. { "Action": [ "s3:DeleteObject" ], "Resource": [ "arn:aws:s3:::example-bucket*" ] ... } — This is incorrect, as the resource name is incorrect. The wildcard example-bucket* matches bucket names starting with "example-bucket" but does not target objects within the bucket. It should have a /* after the bucket name to target objects.
```
