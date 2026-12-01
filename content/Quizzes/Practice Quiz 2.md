# Practice Quiz 2

63 distinct SAA-C03 practice questions spanning all four domains.

Some questions have multiple correct answers; select the number indicated in the question. Explanations appear after answering.

Related: [[01 - Exam Overview]] | [[Domain 1 - Secure Architectures/00 - Domain 1 Exam Map]] | [[Domain 2 - Resilient Architectures/00 - Domain 2 Exam Map]] | [[Domain 3 - High-Performing Architectures/00 - Domain 3 Exam Map]] | [[Domain 4 - Cost-Optimized Architectures/00 - Domain 4 Exam Map]]

## Questions

```quiz
A media company is migrating its flagship application from its on-premises data center to AWS for improving the application's read-scaling capability as well as its availability. The existing architecture leverages a Microsoft SQL Server database that sees a heavy read load. The engineering team does a full copy of the production database at the start of the business day to populate a dev database. During this period, application users face high latency leading to a bad user experience. The company is looking at alternate database options and migrating database engines if required. What would you suggest?
[ ] Leverage Amazon Aurora MySQL with Multi-AZ Aurora Replicas and restore the dev database via mysqldump
[c] Leverage Amazon Aurora MySQL with Multi-AZ Aurora Replicas and create the dev database by restoring from the automated backups of Amazon Aurora
[ ] Leverage Amazon RDS for MySQL with a Multi-AZ deployment and use the standby instance as the dev database
[ ] Leverage Amazon RDS for SQL server with a Multi-AZ deployment and read replicas. Use the read replica as the dev database

Amazon Aurora (Aurora) is a fully managed relational database engine that's compatible with MySQL and PostgreSQL. An Amazon Aurora DB cluster consists of one or more DB instances and a cluster volume that manages the data for those DB instances. An Aurora cluster volume is a virtual database storage volume that spans multiple Availability Zones (AZs), with each Availability Zone (AZ) having a copy of the Amazon Aurora DB cluster data. Aurora supports Multi-AZ Aurora Replicas that improve the application's read-scaling and availability. Aurora backs up your cluster volume automatically and retains restore data for the length of the backup retention period. Aurora backups are continuous and incremental so you can quickly restore to any point within the backup retention period. No performance impact or interruption of database service occurs as backup data is being written. For the given use case, you can create the dev database by restoring from the automated backups of Amazon Aurora.

Incorrect options: Leverage Amazon Aurora MySQL with Multi-AZ Aurora Replicas and restore the dev database via mysqldump — Restoring the dev database via mysqldump would still result in a significant load on the primary DB, so this option fails to address the given requirement. Leverage Amazon RDS for MySQL with a Multi-AZ deployment and use the standby instance as the dev database — The standby is there just for handling failover in a Multi-AZ deployment. You cannot access the standby instance and use it as a dev database. Hence this option is incorrect. Leverage Amazon RDS for SQL server with a Multi-AZ deployment and read replicas. Use the read replica as the dev database — A read replica is only meant to serve read traffic. The primary purpose of the read replica is to replicate the data in the primary DB instance. A read replica cannot be used as a dev database because it does not allow any database write operations.
```

```quiz
A financial services company has deployed its flagship application on Amazon EC2 instances. Since the application handles sensitive customer data, the security team at the company wants to ensure that any third-party Secure Sockets Layer certificate (SSL certificate) SSL/Transport Layer Security (TLS) certificates configured on Amazon EC2 instances via the AWS Certificate Manager (ACM) are renewed before their expiry date. The company has hired you as an AWS Certified Solutions Architect Associate to build a solution that notifies the security team 30 days before the certificate expiration. The solution should require the least amount of scripting and maintenance effort. What will you recommend?
[c] Leverage AWS Config managed rule to check if any third-party SSL/TLS certificates imported into ACM are marked for expiration within 30 days. Configure the rule to trigger an Amazon SNS notification to the security team if any certificate expires within 30 days
[ ] Monitor the days to expiry Amazon CloudWatch metric for certificates created via ACM. Create a CloudWatch alarm to monitor such certificates based on the days to expiry metric and then trigger a custom action of notifying the security team
[ ] Leverage AWS Config managed rule to check if any SSL/TLS certificates created via ACM are marked for expiration within 30 days. Configure the rule to trigger an Amazon SNS notification to the security team if any certificate expires within 30 days
[ ] Monitor the days to expiry Amazon CloudWatch metric for certificates imported into ACM. Create a CloudWatch alarm to monitor such certificates based on the days to expiry metric and then trigger a custom action of notifying the security team

AWS Config provides AWS-managed rules, which are predefined, customizable rules that AWS Config uses to evaluate whether your AWS resources comply with common best practices. You can leverage an AWS Config managed rule to check if any ACM certificates in your account are marked for expiration within the specified number of days. Certificates provided by ACM are automatically renewed. ACM does not automatically renew the certificates that you import. The rule is NON_COMPLIANT if your certificates are about to expire. You can configure AWS Config to stream configuration changes and notifications to an Amazon SNS topic.

Incorrect options: Monitor the days to expiry Amazon CloudWatch metric for certificates imported into ACM — It is certainly possible to use the days to expiry CloudWatch metric to build a CloudWatch alarm to monitor the imported ACM certificates. The alarm will, in turn, trigger a notification to the security team. But this option needs more configuration effort than directly using the AWS Config managed rule that is available off-the-shelf. Leverage AWS Config managed rule to check if any SSL/TLS certificates created via ACM / Monitor the days to expiry Amazon CloudWatch metric for certificates created via ACM — Any SSL/TLS certificates created via ACM do not need any monitoring/intervention for expiration. ACM automatically renews such certificates. Hence both these options are incorrect.
```

```quiz
The engineering team at a logistics company has noticed that the Auto Scaling group (ASG) is not terminating an unhealthy Amazon EC2 instance. As a Solutions Architect, which of the following options would you suggest to troubleshoot the issue? (Select three)
[ ] A user might have updated the configuration of the Auto Scaling group (ASG) and increased the minimum number of instances forcing ASG to keep all instances alive
[c] The instance maybe in Impaired status
[c] The instance has failed the Elastic Load Balancing (ELB) health check status
[ ] The Amazon EC2 instance could be a spot instance type, which cannot be terminated by the Auto Scaling group (ASG)
[c] The health check grace period for the instance has not expired
[ ] A custom health check might have failed. The Auto Scaling group (ASG) does not terminate instances that are set unhealthy by custom checks

Correct options: The health check grace period for the instance has not expired — Amazon EC2 Auto Scaling doesn't terminate an instance that came into service based on Amazon EC2 status checks and Elastic Load Balancing (ELB) health checks until the health check grace period expires. The instance maybe in Impaired status — Amazon EC2 Auto Scaling does not immediately terminate instances with an Impaired status. Instead, Amazon EC2 Auto Scaling waits a few minutes for the instance to recover. The instance has failed the Elastic Load Balancing (ELB) health check status — By default, Amazon EC2 Auto Scaling doesn't use the results of ELB health checks to determine an instance's health status when the group's health check configuration is set to EC2. As a result, Amazon EC2 Auto Scaling doesn't terminate instances that fail ELB health checks. If an instance's status is OutofService on the ELB console, but the instance's status is Healthy on the Amazon EC2 Auto Scaling console, confirm that the health check type is set to ELB.

Incorrect options: The Amazon EC2 instance could be a spot instance type, which cannot be terminated by the Auto Scaling group (ASG) — This is an incorrect statement. Amazon EC2 Auto Scaling terminates Spot instances when capacity is no longer available or the Spot price exceeds your maximum price. A user might have updated the configuration of the Auto Scaling group (ASG) and increased the minimum number of instances forcing ASG to keep all instances alive — This statement is incorrect. If the configuration is updated and ASG needs more number of instances, ASG will launch new, healthy instances and does not keep unhealthy ones alive. A custom health check might have failed. The Auto Scaling group (ASG) does not terminate instances that are set unhealthy by custom checks — This statement is incorrect. You can define custom health checks in Amazon EC2 Auto Scaling. When a custom health check determines that an instance is unhealthy, the check manually triggers SetInstanceHealth and then sets the instance's state to Unhealthy. Amazon EC2 Auto Scaling then terminates the unhealthy instance.
```

```quiz
An e-commerce application uses an Amazon Aurora Multi-AZ deployment for its database. While analyzing the performance metrics, the engineering team has found that the database reads are causing high input/output (I/O) and adding latency to the write requests against the database. As an AWS Certified Solutions Architect Associate, what would you recommend to separate the read requests from the write requests?
[ ] Configure the application to read from the Multi-AZ standby instance
[ ] Provision another Amazon Aurora database and link it to the primary database as a read replica
[c] Set up a read replica and modify the application to use the appropriate endpoint
[ ] Activate read-through caching on the Amazon Aurora database

Aurora Replicas have two main purposes. You can issue queries to them to scale the read operations for your application. You typically do so by connecting to the reader endpoint of the cluster. That way, Aurora can spread the load for read-only connections across as many Aurora Replicas as you have in the cluster. Aurora Replicas also help to increase availability. While setting up a Multi-AZ deployment for Aurora, you create an Aurora replica or reader node in a different Availability Zone (AZ). You use the reader endpoint for read-only connections for your Aurora cluster. This endpoint uses a load-balancing mechanism to help your cluster handle a query-intensive workload.

Incorrect options: Provision another Amazon Aurora database and link it to the primary database as a read replica — You cannot provision another Aurora database and then link it as a read-replica for the primary database. This option is ruled out. Configure the application to read from the Multi-AZ standby instance — This option has been added as a distractor as Aurora does not have any entity called standby instance. You create a standby instance while setting up a Multi-AZ deployment for Amazon RDS and NOT for Aurora. Activate read-through caching on the Amazon Aurora database — Amazon Aurora does not have built-in support for read-through caching, so this option just serves as a distractor. To implement caching, you will need to integrate something like Amazon ElastiCache and that would need code changes for the application.
```

```quiz
A multinational logistics company is migrating its core systems to AWS. As part of this migration, the company has built an Amazon S3–based data lake to ingest and analyze supply chain data from external carriers and vendors. While some vendors have adopted the company's modern REST-based APIs for S3 uploads, others operate legacy systems that rely exclusively on SFTP for file transfers. These vendors are unable or unwilling to modify their workflows to support S3 APIs. The company wants to provide these vendors with an SFTP-compatible solution that allows direct uploads to Amazon S3, and must use fully managed AWS services to avoid managing any infrastructure. It must also support identity federation so that internal teams can map vendor access securely to specific S3 buckets or prefixes. Which combination of options will provide a scalable and low-maintenance solution for this use case? (Select two)
[ ] Use Amazon AppFlow to extract data from the legacy vendor systems and transform it into S3-compliant uploads. Schedule batch sync jobs to trigger every hour and send logs to CloudWatch for audit purposes
[ ] Use AWS Transfer Family with SFTP for file uploads. Integrate the SFTP access control with Amazon Route 53 private hosted zones to create vendor-specific upload subdomains pointing to the SFTP endpoint
[c] Deploy a fully managed AWS Transfer Family endpoint with SFTP enabled. Configure it to store uploaded files directly in an Amazon S3 bucket. Set up IAM roles mapped to each vendor for secure bucket or prefix access
[ ] Set up an Amazon EC2 instance with a custom SFTP server using OpenSSH. Configure cron jobs to upload received files to S3. Use Amazon CloudWatch to monitor EC2 health and disk usage
[c] Configure Amazon S3 bucket policies to use IAM role-based access control for each vendor. Combine this with Transfer Family identity provider integration using Amazon Cognito or a custom identity provider for fine-grained permissions

Correct options: Deploy a fully managed AWS Transfer Family endpoint with SFTP enabled — AWS Transfer Family allows vendors to use their existing SFTP clients to upload files, while the company seamlessly stores those files in Amazon S3. AWS Transfer Family supports mapping individual SFTP users to specific IAM roles, allowing fine-grained, isolated access per vendor. Configure Amazon S3 bucket policies to use IAM role-based access control for each vendor. Combine this with Transfer Family identity provider integration — Integrating AWS Transfer Family with an identity provider such as Amazon Cognito enables federated authentication, where users authenticate through the identity provider and are then dynamically mapped to IAM roles based on attributes like username or group membership.

Incorrect options: Set up an Amazon EC2 instance with a custom SFTP server using OpenSSH — Hosting your own SFTP server on Amazon EC2 introduces significant operational overhead including patching, security hardening, high availability, backup management, and scaling. It does not meet the requirement of using fully managed AWS services. Use AWS Transfer Family with SFTP for file uploads. Integrate the SFTP access control with Amazon Route 53 private hosted zones — Amazon Route 53 private hosted zones are used for internal DNS resolution and do not directly support public subdomain routing for SFTP endpoints. Route 53 is unnecessary here and does not simplify or enhance the solution. Use Amazon AppFlow to extract data from the legacy vendor systems — Amazon AppFlow is a SaaS integration service designed for API-based applications like Salesforce, Zendesk, or Google Analytics. It does not support SFTP-based integrations or custom connectors for legacy systems.
```

```quiz
A wildlife research organization uses IoT-based motion sensors attached to thousands of migrating animals to monitor their movement across regions. Every few minutes, a sensor checks for significant movement and sends updated location data to a backend application running on Amazon EC2 instances spread across multiple Availability Zones in a single AWS Region. Recently, an unexpected surge in motion data overwhelmed the application, leading to lost location records with no mechanism to replay missed data. A solutions architect must redesign the ingestion mechanism to prevent future data loss and to minimize operational overhead. What should the solutions architect do to meet these requirements?
[ ] Deploy an Amazon Data Firehose delivery stream to collect the motion data. Configure it to deliver data to an S3 bucket where the application scans and processes the files periodically
[ ] Implement an AWS IoT Core rule to route location updates directly from each sensor to Amazon SNS. Configure the application to poll the SNS topic for new messages
[ ] Set up a containerized service using Amazon ECS with an internal queue built into the application layer. Configure the motion sensors to send location updates directly to the container endpoints
[c] Create an Amazon Simple Queue Service (Amazon SQS) queue to buffer the incoming location data. Configure the backend application to poll the queue and process messages

Using Amazon Simple Queue Service (Amazon SQS) is the most appropriate and cost-effective solution for this scenario because it introduces a buffering layer between data ingestion and processing, which helps prevent data loss during traffic spikes. When the sensor detects movement and sends data, the message is stored in the SQS queue, allowing the backend EC2 application to process the data at its own pace. This asynchronous decoupling ensures high availability and scalability while significantly reducing the risk of dropped messages. SQS automatically scales to handle large volumes of messages and provides at-least-once delivery, making it resilient even during processing delays.

Incorrect options: Set up a containerized service using Amazon ECS with an internal queue built into the application layer — While using Amazon ECS with a custom-built queue may offer control, this solution introduces unnecessary complexity and operational overhead. The internal queue would need to handle scalability, durability, and retry logic, all of which are natively handled by AWS messaging services like SQS. Deploy an Amazon Data Firehose delivery stream — Amazon Data Firehose is well-suited for streaming analytics and data lake ingestion but is not optimized for event-by-event processing with immediate responsiveness. It also lacks a built-in retry mechanism for per-event failures unless additional services like Lambda are introduced. Implement an AWS IoT Core rule to route location updates directly from each sensor to Amazon SNS — SNS is designed for push-based, fan-out notification patterns — not for buffering or decoupled message processing. Applications cannot poll an SNS topic, as SNS pushes messages to subscribers rather than allowing pull-based consumption.
```

```quiz
The DevOps team at a major financial services company uses Multi-Availability Zone (Multi-AZ) deployment for its MySQL Amazon RDS database in order to automate its database replication and augment data durability. The DevOps team has scheduled a maintenance window for a database engine level upgrade for the coming weekend. Which of the following is the correct outcome during the maintenance window?
[ ] Any database engine level upgrade for an Amazon RDS database instance with Multi-AZ deployment triggers the primary database instance to be upgraded which is then followed by the upgrade of the standby database instance. This does not cause any downtime for the duration of the upgrade
[c] Any database engine level upgrade for an Amazon RDS database instance with Multi-AZ deployment triggers both the primary and standby database instances to be upgraded at the same time. This causes downtime until the upgrade is complete
[ ] Any database engine level upgrade for an Amazon RDS database instance with Multi-AZ deployment triggers both the primary and standby database instances to be upgraded at the same time. However, this does not cause any downtime until the upgrade is complete
[ ] Any database engine level upgrade for an Amazon RDS database instance with Multi-AZ deployment triggers the standby database instance to be upgraded which is then followed by the upgrade of the primary database instance. This does not cause any downtime for the duration of the upgrade

Upgrades to the database engine level require downtime. Even if your Amazon RDS DB instance uses a Multi-AZ deployment, both the primary and standby DB instances are upgraded at the same time. This causes downtime until the upgrade is complete, and the duration of the downtime varies based on the size of your database instance.

Incorrect options: Any database engine level upgrade triggers both the primary and standby database instances to be upgraded at the same time. However, this does not cause any downtime — For Amazon RDS database engine level upgrade, primary and standby database instances are upgraded at the same time and it causes downtime until the upgrade is complete, hence this option is incorrect. Any database engine level upgrade triggers the standby database instance to be upgraded which is then followed by the upgrade of the primary database instance. This does not cause any downtime — For Amazon RDS database engine level upgrade, primary and standby database instances are upgraded at the same time and it causes downtime until the upgrade is complete, hence this option is incorrect. Any database engine level upgrade triggers the primary database instance to be upgraded which is then followed by the upgrade of the standby database instance. This does not cause any downtime — For Amazon RDS database engine level upgrade, primary and standby database instances are upgraded at the same time and it causes downtime until the upgrade is complete, hence this option is incorrect.
```

```quiz
A manufacturing company receives unreliable service from its data center provider because the company is located in an area prone to natural disasters. The company is not ready to fully migrate to the AWS Cloud, but it wants a failover environment on AWS in case the on-premises data center fails. The company runs web servers that connect to external vendors. The data available on AWS and on-premises must be uniform. Which of the following solutions would have the LEAST amount of downtime?
[ ] Set up a Amazon Route 53 failover record. Set up an AWS Direct Connect connection between a VPC and the data center. Run application servers on Amazon EC2 in an Auto Scaling group. Run an AWS Lambda function to execute an AWS CloudFormation template to create an Application Load Balancer
[ ] Set up a Amazon Route 53 failover record. Execute an AWS CloudFormation template from a script to provision Amazon EC2 instances behind an Application Load Balancer. Set up AWS Storage Gateway with stored volumes to back up data to Amazon S3
[c] Set up a Amazon Route 53 failover record. Run application servers on Amazon EC2 instances behind an Application Load Balancer in an Auto Scaling group. Set up AWS Storage Gateway with stored volumes to back up data to Amazon S3
[ ] Set up a Amazon Route 53 failover record. Run an AWS Lambda function to execute an AWS CloudFormation template to launch two Amazon EC2 instances. Set up AWS Storage Gateway with stored volumes to back up data to Amazon S3. Set up an AWS Direct Connect connection between a VPC and the data center

If you have multiple resources that perform the same function, you can configure DNS failover so that Route 53 will route your traffic from an unhealthy resource to a healthy resource. Elastic Load Balancing is used to automatically distribute your incoming application traffic across all the Amazon EC2 instances that you are running. AWS Storage Gateway is a hybrid cloud storage service that gives you on-premises access to virtually unlimited cloud storage and integrates natively with Amazon S3.

Incorrect options: The three options involving AWS CloudFormation are incorrect. AWS CloudFormation takes time to provision the resources and hence is not the right solution when LEAST amount of downtime is mandated for the given use case. The option involving AWS Direct Connect is also not needed here — Direct Connect requires physical cables and takes about a month for setting up.
```

```quiz
Your company has a monthly big data workload, running for about 2 hours, which can be efficiently distributed across multiple servers of various sizes, with a variable number of CPUs. The solution for the workload should be able to withstand server failures. Which is the MOST cost-optimal solution for this workload?
[ ] Run the workload on Reserved Instances (RI)
[ ] Run the workload on Spot Instances
[ ] Run the workload on Dedicated Hosts
[c] Run the workload on a Spot Fleet

The Spot Fleet selects the Spot Instance pools that meet your needs and launches Spot Instances to meet the target capacity for the fleet. By default, Spot Fleets are set to maintain target capacity by launching replacement instances after Spot Instances in the fleet are terminated. A Spot Instance is an unused Amazon EC2 instance that is available for less than the On-Demand price. In this case, we want to use the most cost-optimal option and leave the selection of the cheapest spot instance to a Spot Fleet request, which can be optimized with the lowestPrice strategy.

Incorrect options: Run the workload on Spot Instances — Only spot fleets can maintain target capacity by launching replacement instances after Spot Instances in the fleet are terminated, so spot instances, by themselves, are not the right fit for this use-case. Run the workload on Reserved Instances (RI) — Reserved Instances are less cost-optimized than Spot Instances, and most efficient when used continuously. Here the workload is once a month, so this is not efficient. Run the workload on Dedicated Hosts — Amazon EC2 Dedicated Hosts are a physical server fully dedicated for your use. They're not particularly cost-efficient. So this option is not correct.
```

```quiz
A financial institution is transitioning its critical back-office systems to AWS. These systems currently rely on Microsoft SQL Server databases hosted on on-premises infrastructure. The data is highly sensitive and subject to regulatory compliance. The organization wants to enhance security and minimize database management tasks as part of the migration. Which solution will best meet these goals with the least operational burden?
[ ] Move the SQL Server data into Amazon Timestream to gain time series insights. Use AWS CloudTrail to monitor access to the data
[ ] Migrate the SQL Server databases to Amazon EC2 instances with encrypted EBS volumes. Use an AWS KMS customer managed key to enable encryption
[ ] Export the SQL Server databases to CSV format and store them in Amazon S3 with S3 bucket policies for access control. Use AWS Backup for data protection
[c] Migrate the SQL Server databases to a Multi-AZ Amazon RDS for SQL Server deployment. Enable encryption at rest by using an AWS Key Management Service (AWS KMS) managed key

Amazon RDS for SQL Server is a fully managed relational database service, which significantly reduces operational overhead by automating backups, patching, high availability, and monitoring. A Multi-AZ deployment ensures high availability and failover support, which is crucial for critical financial workloads. With RDS, encryption at rest using AWS KMS managed keys can be enabled easily for compliance and security.

Incorrect options: Migrate the SQL Server databases to Amazon EC2 instances with encrypted EBS volumes — While this provides control over database configuration, it also significantly increases operational overhead. The organization would need to manage OS-level patching, SQL Server updates, backups, scaling, and high availability. Export the SQL Server databases to CSV format and store them in Amazon S3 — This does not replicate the functionality of a relational database and introduces limitations around querying, indexing, and transactional consistency. This setup also does not offer real-time access to an operational database. Move the SQL Server data into Amazon Timestream — Amazon Timestream is designed for time series data such as telemetry and metrics, not general-purpose relational database workloads like those used in financial systems. It does not support SQL Server features like stored procedures, triggers, or complex joins.
```

```quiz
A company has recently launched a new mobile gaming application that the users are adopting rapidly. The company uses Amazon RDS MySQL as the database. The engineering team wants an urgent solution to this issue where the rapidly increasing workload might exceed the available database storage. As a solutions architect, which of the following solutions would you recommend so that it requires minimum development and systems administration effort to address this requirement?
[ ] Migrate Amazon RDS MySQL database to Amazon DynamoDB which automatically allocates storage space when required
[c] Enable storage auto-scaling for Amazon RDS MySQL
[ ] Migrate RDS MySQL database to Amazon Aurora which offers storage auto-scaling
[ ] Create read replica for Amazon RDS MySQL

If your workload is unpredictable, you can enable storage autoscaling for an Amazon RDS DB instance. With storage autoscaling enabled, when Amazon RDS detects that you are running out of free database space it automatically scales up your storage. Amazon RDS starts a storage modification for an autoscaling-enabled DB instance when free available space is less than 10 percent of the allocated storage, the low-storage condition lasts at least five minutes, and at least six hours have passed since the last storage modification.

Incorrect options: Migrate RDS MySQL database to Amazon Aurora which offers storage auto-scaling — Although Aurora offers automatic storage scaling, this option involves significant systems administration effort to migrate from Amazon RDS MySQL to Aurora. It is much easier to just enable storage auto-scaling for Amazon RDS MySQL. Migrate Amazon RDS MySQL database to Amazon DynamoDB — Amazon DynamoDB is a NoSQL database which implies significant development effort to change the application logic to connect and query data from the underlying database. It is much easier to just enable storage auto-scaling for Amazon RDS MySQL. Create read replica for Amazon RDS MySQL — Read replicas make it easy to elastically scale out beyond the capacity constraints of a single DB instance for read-heavy database workloads. Read replicas cannot help to automatically scale storage for the primary database.
```

```quiz
A financial services company is developing a Kubernetes-based microservices application in its on-premises data center. The application uses the Advanced Message Queuing Protocol (AMQP) to interact with a message queue. The company is experiencing rapid growth and its on-prem infrastructure cannot scale fast enough. The company wants to migrate the application to AWS with minimal code changes and reduce infrastructure management overhead. The messaging component must continue using AMQP, and the solution should offer high scalability and low operational effort. Which combination of options will together meet these requirements? (Select two)
[ ] Deploy the application to Amazon ECS on EC2, and integrate the messaging workflow using Amazon SNS for asynchronous pub/sub delivery
[ ] Run the application on Amazon EC2 Auto Scaling groups and use a self-hosted RabbitMQ instance on EC2 to preserve AMQP compatibility
[ ] Use Amazon Simple Queue Service (Amazon SQS) as the replacement for the AMQP message broker. Refactor the application to use SQS SDKs and polling logic
[c] Replace the current messaging system with Amazon MQ, a fully managed broker that supports AMQP natively. Integrate the application with the Amazon MQ endpoint without modifying the existing message format
[c] Deploy the containerized application to Amazon Elastic Kubernetes Service (Amazon EKS) using AWS Fargate to avoid managing EC2 nodes

Correct options: Deploy the containerized application to Amazon Elastic Kubernetes Service (Amazon EKS) using AWS Fargate — Amazon EKS provides a Kubernetes-compatible, managed container orchestration service, which allows the company to reuse its existing Kubernetes manifests, Helm charts, and service configurations. By deploying workloads using AWS Fargate, the company avoids provisioning and managing EC2 worker nodes, aligning with the goal of reducing infrastructure overhead. Replace the current messaging system with Amazon MQ — Amazon MQ is a fully managed message broker service that supports AMQP natively. This allows the company to retain its existing messaging code and AMQP configuration without any major changes.

Incorrect options: Use Amazon Simple Queue Service (Amazon SQS) as the replacement for the AMQP message broker — Amazon SQS does not support AMQP. To use SQS, the company would need to rewrite the messaging logic in the application to conform to SQS's polling-based message model and SDKs. This introduces significant rework and goes against the requirement of minimal code changes. Deploy the application to Amazon ECS on EC2, and integrate the messaging workflow using Amazon SNS — Using EC2 launch type introduces infrastructure management responsibilities. Additionally, Amazon SNS does not support AMQP and is intended for pub/sub, not point-to-point messaging. Run the application on Amazon EC2 Auto Scaling groups and use a self-hosted RabbitMQ instance on EC2 — Hosting RabbitMQ on EC2 can preserve AMQP compatibility, but it comes with the burden of managing the message broker, including patching, scaling, monitoring, and failover logic. This conflicts with the requirement of minimizing operational overhead.
```

```quiz
A silicon valley based startup has a content management application with the web-tier running on Amazon EC2 instances and the database tier running on Amazon Aurora. Currently, the entire infrastructure is located in us-east-1 region. The startup has 90% of its customers in the US and Europe. The engineering team is getting reports of deteriorated application performance from customers in Europe with high application load time. As a solutions architect, which of the following would you recommend addressing these performance issues? (Select two)
[c] Setup another fleet of Amazon EC2 instances for the web tier in the eu-west-1 region. Enable latency routing policy in Amazon Route 53
[ ] Create Amazon Aurora Multi-AZ standby instance in the eu-west-1 region
[ ] Setup another fleet of Amazon EC2 instances for the web tier in the eu-west-1 region. Enable geolocation routing policy in Amazon Route 53
[c] Create Amazon Aurora read replicas in the eu-west-1 region
[ ] Setup another fleet of Amazon EC2 instances for the web tier in the eu-west-1 region. Enable failover routing policy in Amazon Route 53

Correct options: Setup another fleet of Amazon EC2 instances for the web tier in the eu-west-1 region. Enable latency routing policy in Amazon Route 53 — Use latency based routing when you have resources in multiple AWS Regions and you want to route traffic to the region that provides the lowest latency. Create Amazon Aurora read replicas in the eu-west-1 region — Amazon Aurora read replicas can be used to scale out reads across regions. This will improve the application performance for users in Europe.

Incorrect options: Setup another fleet of Amazon EC2 instances for the web tier in the eu-west-1 region. Enable geolocation routing policy in Amazon Route 53 — Geolocation routing lets you choose the resources that serve your traffic based on the geographic location of your users. You cannot use geolocation routing to reduce latency, hence this option is incorrect. Setup another fleet of Amazon EC2 instances for the web tier in the eu-west-1 region. Enable failover routing policy in Amazon Route 53 — Failover routing lets you route traffic to a resource when the resource is healthy or to a different resource when the first resource is unhealthy. You cannot use failover routing to reduce latency, hence this option is incorrect. Create Amazon Aurora Multi-AZ standby instance in the eu-west-1 region — Amazon Aurora Multi-AZ enhances the availability and durability for the database, it does not help in read scaling, so it is not a correct option for the given use-case.
```

```quiz
A company is developing a global healthcare application that requires the least possible latency for database read/write operations from users in several geographies across the world. The company has hired you as an AWS Certified Solutions Architect Associate to build a solution using Amazon Aurora that offers an effective recovery point objective (RPO) of seconds and a recovery time objective (RTO) of a minute. Which of the following options would you recommend?
[ ] Set up an Amazon Aurora serverless Database cluster
[ ] Set up an Amazon Aurora multi-master Database cluster
[c] Set up an Amazon Aurora Global Database cluster
[ ] Set up an Amazon Aurora provisioned Database cluster

Amazon Aurora Global Database is designed for globally distributed applications, allowing a single Amazon Aurora database to span multiple AWS Regions. It replicates your data with no impact on database performance, enables fast local reads with low latency in each Region, and provides disaster recovery from Region-wide outages. If your primary Region suffers a performance degradation or outage, you can promote one of the secondary Regions to take read/write responsibilities. An Aurora cluster can recover in less than 1 minute, even in the event of a complete Regional outage. This provides your application with an effective recovery point objective (RPO) of 1 second and a recovery time objective (RTO) of less than 1 minute.

Incorrect options: Set up an Amazon Aurora serverless Database cluster / Set up an Amazon Aurora provisioned Database cluster — Both these options work in a single AWS Region, so these options are incorrect. Set up an Amazon Aurora multi-master Database cluster — AWS does not offer the multi-master feature in a Aurora database cluster, so this option acts as a distractor.
```

```quiz
A company is looking at storing their less frequently accessed files on AWS that can be concurrently accessed by hundreds of Amazon EC2 instances. The company needs the most cost-effective file storage service that provides immediate access to data whenever needed. Which of the following options represents the best solution for the given requirements?
[ ] Amazon Elastic Block Store (EBS)
[c] Amazon Elastic File System (EFS) Standard–IA storage class
[ ] Amazon S3 Standard-Infrequent Access (S3 Standard-IA) storage class
[ ] Amazon Elastic File System (EFS) Standard storage class

Amazon EFS is a file storage service for use with Amazon compute (EC2, containers, serverless) and on-premises servers. Amazon EFS provides a file system interface, file system access semantics (such as strong consistency and file locking), and concurrently accessible storage for up to thousands of Amazon EC2 instances. The Amazon EFS Standard–IA storage class reduces storage costs for files that are not accessed every day. It does this without sacrificing the high availability, high durability, elasticity, and POSIX file system access that Amazon EFS provides. AWS recommends Standard-IA storage if you need your full dataset to be readily accessible and want to automatically save on storage costs for files that are less frequently accessed.

Incorrect options: Amazon S3 Standard-Infrequent Access (S3 Standard-IA) storage class — Amazon S3 is an object storage service. Amazon S3 makes data available through an Internet API that can be accessed anywhere. It is not a file storage service, as is needed in the use case. Amazon Elastic File System (EFS) Standard storage class — The Amazon EFS Standard storage class is used for frequently accessed files. The company is also looking at cutting costs by optimally storing the infrequently accessed data. Hence, Amazon EFS standard storage class is not the right solution. Amazon Elastic Block Store (EBS) — Amazon EBS is a block-level storage service for use with Amazon EC2. Amazon EBS volume cannot be accessed by hundreds of Amazon EC2 instances concurrently. It is not a file storage service, as is needed in the use case.
```

```quiz
An IT company has built a solution wherein an Amazon Redshift cluster writes data to an Amazon S3 bucket belonging to a different AWS account. However, it is found that the files created in the Amazon S3 bucket using the UNLOAD command from the Amazon Redshift cluster are not even accessible to the Amazon S3 bucket owner. What could be the reason for this denial of permission for the bucket owner?
[ ] When two different AWS accounts are accessing an Amazon S3 bucket, both the accounts must share the bucket policies. An erroneous policy can lead to such permission failures
[ ] When objects are uploaded to Amazon S3 bucket from a different AWS account, the S3 bucket owner will get implicit permissions to access these objects. This issue seems to be due to an upload error that can be fixed by providing manual access from AWS console
[ ] The owner of an Amazon S3 bucket has implicit access to all objects in his bucket. Permissions are set on objects after they are completely copied to the target location. Since the owner is unable to access the uploaded files, the write operation may be still in progress
[c] By default, an Amazon S3 object is owned by the AWS account that uploaded it. So the Amazon S3 bucket owner will not implicitly have access to the objects written by the Amazon Redshift cluster

By default, an Amazon S3 object is owned by the AWS account that uploaded it. This is true even when the bucket is owned by another account. Because the Amazon Redshift data files from the UNLOAD command were put into your bucket by another account, you (the bucket owner) don't have default permission to access those files. To get access to the data files, an AWS Identity and Access Management (IAM) role with cross-account permissions must run the UNLOAD command again. Steps: 1. From the account of the Amazon S3 bucket, create an IAM role (Bucket Role) with permissions to the bucket. 2. From the account of the Amazon Redshift cluster, create another IAM role (Cluster Role) with permissions to assume the Bucket Role. 3. Update the Bucket Role to grant bucket access and create a trust relationship with the Cluster Role. 4. From the Amazon Redshift cluster, run the UNLOAD command using the Cluster Role and Bucket Role.

Incorrect options: When objects are uploaded to Amazon S3 bucket from a different AWS account, the S3 bucket owner will get implicit permissions — By default, an Amazon S3 object is owned by the AWS account that uploaded it. So, the bucket owner will not have any default permissions on the objects. Therefore, this option is incorrect. The owner of an Amazon S3 bucket has implicit access to all objects in his bucket — This is an incorrect statement, given only as a distractor. When two different AWS accounts are accessing an Amazon S3 bucket, both the accounts must share the bucket policies — This is an incorrect statement, given only as a distractor.
```

```quiz
A silicon valley based startup has a two-tier architecture using Amazon EC2 instances for its flagship application. The web servers (listening on port 443), which have been assigned security group A, are in public subnets across two Availability Zones (AZs) and the MSSQL based database instances (listening on port 1433), which have been assigned security group B, are in two private subnets across two Availability Zones (AZs). The DevOps team wants to review the security configurations of the application architecture. As a solutions architect, which of the following options would you select as the MOST secure configuration? (Select two)
[c] For security group A: Add an inbound rule that allows traffic from all sources on port 443. Add an outbound rule with the destination as security group B on port 1433
[ ] For security group A: Add an inbound rule that allows traffic from all sources on port 443. Add an outbound rule with the destination as security group B on port 443
[c] For security group B: Add an inbound rule that allows traffic only from security group A on port 1433
[ ] For security group B: Add an inbound rule that allows traffic only from all sources on port 1433
[ ] For security group B: Add an inbound rule that allows traffic only from security group A on port 443

For security group A: The web servers are listening for traffic on all sources on the HTTPS protocol on port 443. The web servers only allow outbound traffic to MSSQL servers in Security Group B on port 1433. For security group B: The MSSQL servers only accept traffic from web servers in security group A on port 1433.

Incorrect options: For security group A: Add an inbound rule that allows traffic from all sources on port 443. Add an outbound rule with the destination as security group B on port 443 — As the MSSQL based database instances are listening on port 1433, the outbound rule for security group A should be on port 1433 with the destination as security group B. For security group B: Add an inbound rule that allows traffic only from all sources on port 1433 — The inbound rule should allow traffic only from security group A on port 1433. Allowing traffic from all sources will compromise security. For security group B: Add an inbound rule that allows traffic only from security group A on port 443 — The inbound rule should allow traffic only from security group A on port 1433 because the MSSQL based database instances are listening on port 1433.
```

```quiz
To improve the performance and security of the application, the engineering team at a company has created an Amazon CloudFront distribution with an Application Load Balancer as the custom origin. The team has also set up an AWS Web Application Firewall (AWS WAF) with Amazon CloudFront distribution. The security team at the company has noticed a surge in malicious attacks from a specific IP address to steal sensitive data stored on the Amazon EC2 instances. As a solutions architect, which of the following actions would you recommend to stop the attacks?
[ ] Create a deny rule for the malicious IP in the network access control list (network ACL) associated with each of the instances
[c] Create an IP match condition in the AWS WAF to block the malicious IP address
[ ] Create a deny rule for the malicious IP in the Security Groups associated with each of the instances
[ ] Create a ticket with AWS support to take action against the malicious IP

AWS WAF is a web application firewall that helps protect your web applications or APIs against common web exploits. If you want to allow or block web requests based on the IP addresses that the requests originate from, create one or more IP match conditions. An IP match condition lists up to 10,000 IP addresses or IP address ranges that your requests originate from.

Incorrect options: Create a deny rule for the malicious IP in the network access control list (network ACL) associated with each of the instances — Network access control list (network ACL) are not associated with instances. So this option is also ruled out. Create a deny rule for the malicious IP in the Security Groups associated with each of the instances — You cannot deny rules in Security Groups. So this option is ruled out. Create a ticket with AWS support to take action against the malicious IP — Managing the security of your application is your responsibility, not that of AWS, so you cannot raise a ticket for this issue.
```

```quiz
Consider the following policy associated with an IAM group containing several users:
{
    "Version":"2012-10-17",
    "Id":"EC2TerminationPolicy",
    "Statement":[
        {
            "Effect":"Deny",
            "Action":"ec2:*",
            "Resource":"*",
            "Condition":{
                "StringNotEquals":{
                    "ec2:Region":"us-west-1"
                }
            }
        },
        {
            "Effect":"Allow",
            "Action":"ec2:TerminateInstances",
            "Resource":"*",
            "Condition":{
                "IpAddress":{
                    "aws:SourceIp":"10.200.200.0/24"
                }
            }
        }
    ]
}
Which of the following options is correct?
[ ] Users belonging to the IAM user group cannot terminate an Amazon EC2 instance in the us-west-1 region when the user's source IP is 10.200.200.200
[ ] Users belonging to the IAM user group can terminate an Amazon EC2 instance in the us-west-1 region when the EC2 instance's IP address is 10.200.200.200
[ ] Users belonging to the IAM user group can terminate an Amazon EC2 instance belonging to any region except the us-west-1 region when the user's source IP is 10.200.200.200
[c] Users belonging to the IAM user group can terminate an Amazon EC2 instance in the us-west-1 region when the user's source IP is 10.200.200.200

The given policy denies all EC2 specification actions on all resources when the region of the underlying resource is not us-west-1. The policy allows the terminate EC2 action on all resources when the source IP address is in the CIDR range 10.200.200.0/24, therefore it would allow the user with the source IP 10.200.200.200 to terminate the Amazon EC2 instance.

Incorrect options: Users belonging to the IAM user group cannot terminate an Amazon EC2 instance in the us-west-1 region when the user's source IP is 10.200.200.200 — This contradicts the explanation provided above. Users belonging to the IAM user group can terminate an Amazon EC2 instance in the us-west-1 region when the EC2 instance's IP address is 10.200.200.200 — The condition checks the source IP (caller's IP), not the EC2 instance's IP. Hence this option is incorrect. Users belonging to the IAM user group can terminate an Amazon EC2 instance belonging to any region except the us-west-1 region when the user's source IP is 10.200.200.200 — This contradicts the explanation; the Deny statement blocks all EC2 actions in regions other than us-west-1. Hence this option is incorrect.
```

```quiz
A financial services company wants to store confidential data in Amazon S3 and it needs to meet the following data security and compliance norms: 1. Encryption key usage must be logged for auditing purposes. 2. Encryption Keys must be rotated every year. 3. The data must be encrypted at rest. Which is the MOST operationally efficient solution?
[ ] Server-side encryption with AWS Key Management Service (AWS KMS) keys (SSE-KMS) with manual key rotation
[ ] Server-side encryption with customer-provided keys (SSE-C) with automatic key rotation
[ ] Server-side encryption (SSE-S3) with automatic key rotation
[c] Server-side encryption with AWS Key Management Service (AWS KMS) keys (SSE-KMS) with automatic key rotation

AWS KMS is a service that combines secure, highly available hardware and software to provide a key management system scaled for the cloud. Amazon S3 uses server-side encryption with AWS KMS (SSE-KMS) to encrypt your S3 object data. When you enable automatic key rotation for a KMS key, AWS KMS generates new cryptographic material for the KMS key every year. You can centrally view, edit, monitor, enable or disable, rotate, and schedule deletion of KMS keys, and audit their usage to prove that they are being used correctly.

Incorrect options: Server-side encryption with AWS Key Management Service (AWS KMS) keys (SSE-KMS) with manual key rotation — Although it is possible to manually rotate the AWS KMS key, it is not the best fit solution as it is not operationally efficient. Server-side encryption (SSE-S3) with automatic key rotation — With SSE-S3, you cannot log the usage of the encryption key for auditing purposes. So this option is incorrect. Server-side encryption with customer-provided keys (SSE-C) with automatic key rotation — It is possible to automatically rotate the customer-provided keys but you will need to develop the underlying solution to automate the key rotation. Therefore, this option is not operationally efficient.
```

```quiz
A retail company wants to rollout and test a blue-green deployment for its global application in the next 48 hours. Most of the customers use mobile phones which are prone to Domain Name System (DNS) caching. The company has only two days left for the annual Thanksgiving sale to commence. As a Solutions Architect, which of the following options would you recommend to test the deployment on as many users as possible in the given time frame?
[ ] Use Amazon Route 53 weighted routing to spread traffic across different deployments
[ ] Use Elastic Load Balancing (ELB) to distribute traffic across deployments
[ ] Use AWS CodeDeploy deployment options to choose the right deployment
[c] Use AWS Global Accelerator to distribute a portion of traffic to a particular deployment

AWS Global Accelerator uses endpoint weights to determine the proportion of traffic that is directed to endpoints in an endpoint group, and traffic dials to control the percentage of traffic that is directed to an endpoint group (an AWS region where your application is deployed). While relying on the DNS service is a great option for blue/green deployments, it may not fit use-cases that require a fast and controlled transition of the traffic. Some client devices and internet resolvers cache DNS answers for long periods. With AWS Global Accelerator, you can shift traffic gradually or all at once between the blue and the green environment and vice-versa without being subject to DNS caching on client devices and internet resolvers, traffic dials and endpoint weights changes are effective within seconds.

Incorrect options: Use Amazon Route 53 weighted routing to spread traffic across different deployments — Weighted routing lets you associate multiple resources with a single domain name and choose how much traffic is routed to each resource. As discussed earlier, DNS caching is a negative behavior for this use case and hence Amazon Route 53 is not a good option. Use Elastic Load Balancing (ELB) to distribute traffic across deployments — As the use-case refers to a global application, so this option cannot be used for a multi-Region solution which is needed for the given requirement. Use AWS CodeDeploy deployment options to choose the right deployment — AWS CodeDeploy is not meant to distribute traffic across instances, so this option is incorrect.
```

```quiz
A developer needs to implement an AWS Lambda function in AWS account A that accesses an Amazon Simple Storage Service (Amazon S3) bucket in AWS account B. As a Solutions Architect, which of the following will you recommend to meet this requirement?
[ ] The Amazon S3 bucket owner should make the bucket public so that it can be accessed by the AWS Lambda function in the other AWS account
[ ] AWS Lambda cannot access resources across AWS accounts. Use Identity federation to work around this limitation of Lambda
[ ] Create an IAM role for the AWS Lambda function that grants access to the Amazon S3 bucket. Set the IAM role as the Lambda function's execution role and that would give the AWS Lambda function cross-account access to the Amazon S3 bucket
[c] Create an IAM role for the AWS Lambda function that grants access to the Amazon S3 bucket. Set the IAM role as the AWS Lambda function's execution role. Make sure that the bucket policy also grants access to the AWS Lambda function's execution role

If the IAM role that you create for the Lambda function is in the same AWS account as the bucket, then you don't need to grant Amazon S3 permissions on both the IAM role and the bucket policy. However, if the IAM role and the bucket are in different accounts, then you need to grant Amazon S3 permissions on both the IAM role and the bucket policy.

Incorrect options: AWS Lambda cannot access resources across AWS accounts. Use Identity federation to work around this limitation of Lambda — This is an incorrect statement, used only as a distractor. Create an IAM role for the AWS Lambda function that grants access to the Amazon S3 bucket. Set the IAM role as the Lambda function's execution role and that would give the AWS Lambda function cross-account access — When the execution role of AWS Lambda and Amazon S3 bucket to be accessed are from different accounts, then you need to grant Amazon S3 bucket access permissions to the IAM role and also ensure that the bucket policy grants access to the AWS Lambda function's execution role. The Amazon S3 bucket owner should make the bucket public — Making the Amazon S3 bucket public for the given use-case will be considered as a security bad practice. Therefore this option is incorrect.
```

```quiz
A health-care solutions company wants to run their applications on single-tenant hardware to meet regulatory guidelines. Which of the following is the MOST cost-effective way of isolating their Amazon Elastic Compute Cloud (Amazon EC2) instances to a single tenant?
[ ] Spot Instances
[c] Dedicated Instances
[ ] Dedicated Hosts
[ ] On-Demand Instances

Dedicated Instances are Amazon EC2 instances that run in a virtual private cloud (VPC) on hardware that's dedicated to a single customer. Dedicated Instances that belong to different AWS accounts are physically isolated at a hardware level, even if those accounts are linked to a single-payer account.

Incorrect options: Spot Instances — A Spot Instance is an unused Amazon EC2 instance that is available for less than the On-Demand price. Even though this is cost-effective, it does not fulfill the single-tenant hardware requirement of the client and hence is not the correct option. Dedicated Hosts — An Amazon EC2 Dedicated Host is a physical server with EC2 instance capacity fully dedicated to your use. This option is costlier than the Dedicated Instance and hence is not the right choice for the current requirement. On-Demand Instances — Hardware isolation is not possible with on-demand instances and on-demand has one of the costliest instance charges and hence is not the correct answer for current requirements.
```

```quiz
A media production studio is building a content rendering and editing platform on AWS. The editing workstations and rendering tools require access to shared files over the SMB (Server Message Block) protocol. The studio wants a managed storage solution that is simple to set up, integrates easily with SMB clients, and minimizes ongoing operational tasks. Which solution will best meet the requirements with the LEAST administrative overhead?
[ ] Set up an AWS Storage Gateway Volume Gateway in cached volume mode. Attach the volume as an iSCSI device to the application server and configure a file system with SMB sharing enabled
[ ] Launch an Amazon EC2 Windows instance and manually configure a Windows file share. Use this instance to serve SMB access to application clients
[c] Provision an Amazon FSx for Windows File Server file system. Mount the file system using the SMB protocol on the media servers
[ ] Use Amazon S3 with Transfer Acceleration enabled. Configure the application to upload and download files over HTTPS using signed URLs

Amazon FSx for Windows File Server is the most appropriate solution for workloads that require SMB protocol access with minimal administrative effort. FSx is a fully managed file storage service built on Windows Server, natively supporting SMB protocol, NTFS file systems, DFS namespaces, and Windows ACLs. Unlike self-managed EC2-based file servers, FSx handles patching, backups, availability, and performance optimization automatically. It integrates easily with AWS Managed Microsoft AD or self-managed AD, enabling fine-grained access control through Active Directory groups and users.

Incorrect options: Use Amazon S3 with Transfer Acceleration enabled — Amazon S3 does not support SMB protocol, nor does it act as a traditional file system for concurrent file access by multiple clients. S3 is best suited for object-based storage, not file sharing. Launch an Amazon EC2 Windows instance and manually configure a Windows file share — This is a self-managed solution that requires the studio to handle OS maintenance, backups, patching, fault tolerance, and scaling. It adds significant administrative overhead and is not as resilient or cost-effective as Amazon FSx. Set up an AWS Storage Gateway Volume Gateway in cached volume mode — Volume Gateway does not natively support the SMB protocol required by the application. To enable SMB access, you would need to set up a file system manually and configure SMB sharing at the OS level, which increases administrative overhead.
```

```quiz
A retail company wants to share sensitive accounting data that is stored in an Amazon RDS database instance with an external auditor. The auditor has its own AWS account and needs its own copy of the database. Which of the following would you recommend to securely share the database with the auditor?
[c] Create an encrypted snapshot of the database, share the snapshot, and allow access to the AWS Key Management Service (AWS KMS) encryption key
[ ] Set up a read replica of the database and configure IAM standard database authentication to grant the auditor access
[ ] Create a snapshot of the database in Amazon S3 and assign an IAM role to the auditor to grant access to the object in that bucket
[ ] Export the database contents to text files, store the files in Amazon S3, and create a new IAM user for the auditor with access to that bucket

You can share the AWS Key Management Service (AWS KMS) key that was used to encrypt the snapshot with any accounts that you want to be able to access the snapshot. You can share AWS KMS Key with another AWS account by adding the other account to the AWS KMS key policy. Making an encrypted snapshot of the database will give the auditor a copy of the database, as required for the given use case.

Incorrect options: Create a snapshot of the database in Amazon S3 and assign an IAM role to the auditor — Amazon RDS stores the DB snapshots in the Amazon S3 bucket belonging to the same AWS region where the Amazon RDS instance is located. Amazon RDS stores these on your behalf and you do not have direct access to these snapshots in Amazon S3, so it's not possible to grant access to the snapshot objects in Amazon S3. Export the database contents to text files, store the files in Amazon S3, and create a new IAM user for the auditor — This solution requires a lot of unnecessary work and is difficult to audit when such bulk data is exported into text files. Set up a read replica of the database and configure IAM standard database authentication — Creating Read Replicas for audit purposes is overkill. Also, the question mentions that the auditor needs to have their own copy of the database, which is not possible with replicas.
```

```quiz
Upon a security review of your AWS account, an AWS consultant has found that a few Amazon RDS databases are unencrypted. As a Solutions Architect, what steps must be taken to encrypt the Amazon RDS databases?
[ ] Enable Multi-AZ for the database, and make sure the standby instance is encrypted. Stop the main database to that the standby database kicks in, then disable Multi-AZ
[c] Take a snapshot of the database, copy it as an encrypted snapshot, and restore a database from the encrypted snapshot. Terminate the previous database
[ ] Create a Read Replica of the database, and encrypt the read replica. Promote the read replica as a standalone database, and terminate the previous database
[ ] Enable encryption on the Amazon RDS database using the AWS Console

You can only enable encryption for an Amazon RDS DB instance when you create it, not after the DB instance is created. However, because you can encrypt a copy of an unencrypted DB snapshot, you can effectively add encryption to an unencrypted DB instance. Steps to encrypt an un-encrypted RDS database: 1. Create a snapshot of the un-encrypted database. 2. Copy the snapshot and enable encryption for the snapshot. 3. Restore the database from the encrypted snapshot. 4. Migrate applications to the new database, and delete the old database.

Incorrect options: Create a Read Replica of the database, and encrypt the read replica. Promote the read replica as a standalone database, and terminate the previous database — If the master is not encrypted, the read replicas cannot be encrypted. So this option is incorrect. Enable Multi-AZ for the database, and make sure the standby instance is encrypted. Stop the main database to that the standby database kicks in, then disable Multi-AZ — Multi-AZ is to help with High Availability, not encryption. So this option is incorrect. Enable encryption on the Amazon RDS database using the AWS Console — There is no direct option to encrypt an Amazon RDS database using the AWS Console.
```

```quiz
An enterprise uses a centralized Amazon S3 bucket to store logs and reports generated by multiple analytics services. Each service writes to and reads from a dedicated prefix (folder path) in the bucket. The company wants to enforce fine-grained access control so that each service can access only its own prefix, without being able to see or modify other services' data. The solution must support scalable and maintainable permissions management with minimal operational overhead. Which approach will best meet these requirements?
[ ] Create separate IAM users for each service. Manually assign inline IAM policies to grant read/write permissions to the S3 bucket. Reference specific object names in the policy for each user
[ ] Create a single S3 bucket policy that lists all object ARNs under each prefix and grants permissions accordingly. Use resource-level permissions to restrict access to individual services
[ ] Deploy Amazon Macie to classify the objects in the bucket by prefix and apply automated object-level access policies to each object based on service tags
[c] Configure individual S3 access points for each analytics service. Attach access point policies that restrict access to only the relevant prefix in the S3 bucket

Amazon S3 Access Points provide a scalable, manageable solution for managing permissions on shared buckets. By creating a dedicated access point for each service, and setting access point-level policies that scope access down to specific prefixes within the bucket, the company can enforce fine-grained, isolated access per application. This approach avoids complexity in the bucket policy and eliminates the need for per-object permissions management.

Incorrect options: Create separate IAM users for each service. Manually assign inline IAM policies — Using inline policies tied to IAM users introduces high operational complexity. Over time, as object names change or services evolve, these policies would require constant manual updates. Moreover, hardcoding object names reduces scalability. Deploy Amazon Macie to classify the objects in the bucket by prefix — Amazon Macie is designed for data discovery and classification, not for managing object-level access controls. Macie cannot automatically enforce S3 permissions or assign per-prefix policies. Create a single S3 bucket policy that lists all object ARNs under each prefix — Although it is possible to use a single S3 bucket policy with resource-level permissions, this approach does not scale well. As the number of objects and services grows, maintaining a flat bucket policy that enumerates specific ARNs becomes cumbersome and error-prone.
```

```quiz
An enterprise is building a secure business intelligence API using Amazon API Gateway to serve internal users with confidential analytics data. The API must be accessible only from a set of trusted IP addresses that are part of the organization's internal network ranges. No external IP traffic should be able to invoke the API. A solutions architect must design this access control mechanism with the least operational complexity. What should the architect do to meet these requirements?
[ ] Deploy the API Gateway as a regional API in a public subnet and associate the subnet with a security group that permits inbound traffic only from trusted IP ranges
[ ] Modify the security group that is attached to API Gateway to allow only traffic from specific IP addresses
[ ] Deploy the API Gateway resource to an on-premises server using AWS Outposts. Apply host-based firewall rules to filter allowed IPs
[c] Create a resource policy for the API Gateway API that explicitly denies access to all IP addresses except those listed in an allow list

This is the most appropriate and secure solution to restrict access to an Amazon API Gateway endpoint based on IP addresses. API Gateway supports resource policies, which are IAM-style JSON policies that you attach directly to your REST or HTTP APIs. These policies can use IpAddress and NotIpAddress conditions to enforce fine-grained network controls. By configuring a policy that explicitly denies all IPs except for the trusted internal IP ranges, the company can ensure that only requests originating from its internal network are allowed to invoke the API.

Incorrect options: Deploy the API Gateway as a regional API in a public subnet and associate the subnet with a security group — API Gateway is a fully managed service and does not run inside user-created subnets — public or private — so you cannot associate it with a subnet or a security group. Modify the security group that is attached to API Gateway — API Gateway does not use security groups because it is a managed service that is not deployed into a VPC by default. Security groups apply to resources like EC2 instances, RDS databases, or Lambda functions within a VPC. Deploy the API Gateway resource to an on-premises server using AWS Outposts — Deploying the API to an on-premises server via AWS Outposts is not only unnecessary but also misaligned with the use of API Gateway, which is a fully managed AWS service that resides in the cloud.
```

```quiz
A company has historically operated only in the us-east-1 region and stores encrypted data in Amazon S3 using SSE-KMS. As part of enhancing its security posture as well as improving the backup and recovery architecture, the company wants to store the encrypted data in Amazon S3 that is replicated into the us-west-1 AWS region. The security policies mandate that the data must be encrypted and decrypted using the same key in both AWS regions. Which of the following represents the best solution to address these requirements?
[ ] Enable replication for the current bucket in us-east-1 region into another bucket in us-west-1 region. Share the existing AWS KMS key from us-east-1 region to us-west-1 region
[c] Create a new Amazon S3 bucket in the us-east-1 region with replication enabled from this new bucket into another bucket in us-west-1 region. Enable SSE-KMS encryption on the new bucket in us-east-1 region by using an AWS KMS multi-region key. Copy the existing data from the current Amazon S3 bucket in us-east-1 region into this new Amazon S3 bucket in us-east-1 region
[ ] Create an Amazon CloudWatch scheduled rule to invoke an AWS Lambda function to copy the daily data from the source bucket in us-east-1 region to the destination bucket in us-west-1 region. Provide AWS KMS key access to the AWS Lambda function for encryption and decryption operations on the data in the source and destination Amazon S3 buckets
[ ] Change the AWS KMS single region key used for the current Amazon S3 bucket into an AWS KMS multi-region key. Enable Amazon S3 batch replication for the existing data in the current bucket in us-east-1 region into another bucket in us-west-1 region

AWS KMS supports multi-region keys, which are AWS KMS keys in different AWS regions that can be used interchangeably — as though you had the same key in multiple regions. Each set of related multi-region keys has the same key material and key ID, so you can encrypt data in one AWS region and decrypt it in a different AWS region without re-encrypting or making a cross-region call to AWS KMS. For the given use case, you must create a new bucket in the us-east-1 region with replication enabled and SSE-KMS encryption using a multi-region key. Since the existing data in the current bucket was encrypted using the AWS KMS key restricted to the us-east-1 region, data must be copied to the new bucket for replication and multi-region KMS key based encryption to kick-in.

Incorrect options: Change the AWS KMS single region key used for the current Amazon S3 bucket into an AWS KMS multi-region key — You cannot convert an existing single-Region key to a multi-Region key. This design ensures that all data protected with existing single-Region keys maintain the same data residency and data sovereignty properties. Enable replication for the current bucket in us-east-1 region into another bucket in us-west-1 region. Share the existing AWS KMS key from us-east-1 region to us-west-1 region — You cannot share an AWS KMS key to another region, so this option is incorrect. Create an Amazon CloudWatch scheduled rule to invoke an AWS Lambda function to copy the daily data — The daily frequency of data replication would result in significant data loss in case of a disaster. In addition, this option involves significant development effort. So this option is not the best fit.
```

```quiz
A systems administrator has created a private hosted zone and associated it with a Virtual Private Cloud (VPC). However, the Domain Name System (DNS) queries for the private hosted zone remain unresolved. As a Solutions Architect, can you identify the Amazon Virtual Private Cloud (Amazon VPC) options to be configured in order to get the private hosted zone to work?
[ ] Remove any overlapping namespaces for the private and public hosted zones
[c] Enable DNS hostnames and DNS resolution for private hosted zones
[ ] Fix conflicts between your private hosted zone and any Resolver rule that routes traffic to your network for the same domain name, as it results in ambiguity over the route to be taken
[ ] Fix the Name server (NS) record and Start Of Authority (SOA) records that may have been created with wrong configurations

DNS hostnames and DNS resolution are required settings for private hosted zones. DNS queries for private hosted zones can be resolved by the Amazon-provided VPC DNS server only. As a result, these options must be enabled for your private hosted zone to work. DNS hostnames: For non-default virtual private clouds that aren't created using the Amazon VPC wizard, this option is disabled by default. DNS resolution: Private hosted zones accept DNS queries only from a VPC DNS server. Enabling DNS resolution allows you to use the VPC DNS server as a Resolver for performing DNS resolution.

Incorrect options: Remove any overlapping namespaces for the private and public hosted zones — If you have private and public hosted zones that have overlapping namespaces, the Resolver routes traffic based on the most specific match. It won't result in unresolved queries, hence this option is wrong. Fix the Name server (NS) record and Start Of Authority (SOA) records — When you create a hosted zone, Amazon Route 53 automatically creates a name server (NS) record and a SOA record for the zone for public hosted zone. However, this issue is about the private hosted zone, hence this is an incorrect option. Fix conflicts between your private hosted zone and any Resolver rule — If you have a private hosted zone (example.com) and a Resolver rule that routes traffic to your network for the same domain name, the Resolver rule takes precedence. It won't result in unresolved queries.
```

```quiz
A social media application is hosted on an Amazon EC2 fleet running behind an Application Load Balancer. The application traffic is fronted by an Amazon CloudFront distribution. The engineering team wants to decouple the user authentication process for the application, so that the application servers can just focus on the business logic. As a Solutions Architect, which of the following solutions would you recommend to the development team so that it requires minimal development effort?
[ ] Use Amazon Cognito Authentication via Cognito User Pools for your Amazon CloudFront distribution
[c] Use Amazon Cognito Authentication via Cognito User Pools for your Application Load Balancer
[ ] Use Amazon Cognito Authentication via Cognito Identity Pools for your Application Load Balancer
[ ] Use Amazon Cognito Authentication via Cognito Identity Pools for your Amazon CloudFront distribution

Application Load Balancer can be used to securely authenticate users for accessing your applications. This enables you to offload the work of authenticating users to your load balancer so that your applications can focus on their business logic. You can use Cognito User Pools to authenticate users through well-known social IdPs, such as Amazon, Facebook, or Google, through the user pools supported by Amazon Cognito or through corporate identities, using SAML, LDAP, or Microsoft AD. You configure user authentication by creating an authenticate action for one or more listener rules.

Incorrect options: Use Amazon Cognito Authentication via Cognito Identity Pools for your Application Load Balancer — There is no such thing as using Amazon Cognito Authentication via Cognito Identity Pools for managing user authentication for the application. Amazon Cognito identity pools provide temporary AWS credentials for users who are guests (unauthenticated) and for users who have been authenticated and received a token. Use Amazon Cognito Authentication via Cognito User Pools for your Amazon CloudFront distribution — You cannot directly integrate Cognito User Pools with CloudFront distribution as you have to create a separate AWS Lambda@Edge function to accomplish the authentication via Cognito User Pools. This involves additional development effort. Use Amazon Cognito Authentication via Cognito Identity Pools for your Amazon CloudFront distribution — You cannot use Cognito Identity Pools for managing user authentication, so this option is not correct.
```

```quiz
You have a team of developers in your company, and you would like to ensure they can quickly experiment with AWS Managed Policies by attaching them to their accounts, but you would like to prevent them from doing an escalation of privileges, by granting themselves the AdministratorAccess managed policy. How should you proceed?
[ ] Attach an IAM policy to your developers, that prevents them from attaching the AdministratorAccess policy
[ ] Put the developers into an IAM group, and then define an IAM permission boundary on the group that will restrict the managed policies they can attach to themselves
[c] For each developer, define an IAM permission boundary that will restrict the managed policies they can attach to themselves
[ ] Create a Service Control Policy (SCP) on your AWS account that restricts developers from attaching themselves the AdministratorAccess policy

AWS supports permissions boundaries for IAM entities (users or roles). A permissions boundary is an advanced feature for using a managed policy to set the maximum permissions that an identity-based policy can grant to an IAM entity. An entity's permissions boundary allows it to perform only the actions that are allowed by both its identity-based policies and its permissions boundaries. IAM permission boundaries can only be applied to roles or users, not IAM groups.

Incorrect options: Create a Service Control Policy (SCP) on your AWS account — Since AWS Organizations is not mentioned in this question, so we can't apply an SCP. Attach an IAM policy to your developers, that prevents them from attaching the AdministratorAccess policy — This option is incorrect as the developers can remove this policy from themselves and escalate their privileges. Put the developers into an IAM group, and then define an IAM permission boundary on the group — IAM permission boundary can only be applied to roles or users, not IAM groups. Hence this option is incorrect.
```

```quiz
Which of the following IAM policies provides read-only access to the Amazon S3 bucket mybucket and its content?
[ ] { "Version":"2012-10-17", "Statement":[{ "Effect":"Allow", "Action":["s3:ListBucket","s3:GetObject"], "Resource":"arn:aws:s3:::mybucket" }] }
[ ] { "Version":"2012-10-17", "Statement":[{ "Effect":"Allow", "Action":["s3:ListBucket"], "Resource":"arn:aws:s3:::mybucket/*" },{ "Effect":"Allow", "Action":["s3:GetObject"], "Resource":"arn:aws:s3:::mybucket" }] }
[ ] { "Version":"2012-10-17", "Statement":[{ "Effect":"Allow", "Action":["s3:ListBucket","s3:GetObject"], "Resource":"arn:aws:s3:::mybucket/*" }] }
[c] { "Version":"2012-10-17", "Statement":[{ "Effect":"Allow", "Action":["s3:ListBucket"], "Resource":"arn:aws:s3:::mybucket" },{ "Effect":"Allow", "Action":["s3:GetObject"], "Resource":"arn:aws:s3:::mybucket/*" }] }

s3:ListBucket is applied to buckets, so the ARN is in the form "Resource":"arn:aws:s3:::mybucket", without a trailing /. s3:GetObject is applied to objects within the bucket, so the ARN is in the form "Resource":"arn:aws:s3:::mybucket/*", with a trailing /* to indicate all objects within the bucket mybucket.

Incorrect options: Policy with both s3:ListBucket and s3:GetObject applied to "arn:aws:s3:::mybucket" — This option is incorrect as it provides read-only access only to the bucket, not its contents. Policy with both s3:ListBucket and s3:GetObject applied to "arn:aws:s3:::mybucket/*" — This option is incorrect as it provides read-only access only to the objects within the bucket and it does not provide listBucket permissions to the bucket itself. Policy with s3:ListBucket applied to "arn:aws:s3:::mybucket/*" and s3:GetObject applied to "arn:aws:s3:::mybucket" — This option is incorrect as it provides listing access only to the bucket contents and GetObject access only to the bucket itself, reversing the required resource ARNs.
```

```quiz
What does this IAM policy do?
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "Mystery Policy",
      "Action": ["ec2:RunInstances"],
      "Effect": "Allow",
      "Resource": "*",
      "Condition": {
        "StringEquals": {
          "aws:RequestedRegion": "eu-west-1"
        }
      }
    }
  ]
}
[ ] It allows running Amazon EC2 instances in any region when the API call is originating from the eu-west-1 region
[ ] It allows running Amazon EC2 instances in the eu-west-1 region, when the API call is made from the eu-west-1 region
[ ] It allows running Amazon EC2 instances anywhere but in the eu-west-1 region
[c] It allows running Amazon EC2 instances only in the eu-west-1 region, and the API call can be made from anywhere in the world

You can use the aws:RequestedRegion key to compare the AWS Region that was called in the request with the Region that you specify in the policy. You can use this global condition key to control which Regions can be requested. aws:RequestedRegion represents the target of the API call. So in this example, we can only launch an Amazon EC2 instance in eu-west-1, and we can do this API call from anywhere.

Incorrect options: It allows running Amazon EC2 instances anywhere but in the eu-west-1 region / It allows running Amazon EC2 instances in any region when the API call is originating from the eu-west-1 region / It allows running Amazon EC2 instances in the eu-west-1 region, when the API call is made from the eu-west-1 region — To summarize, aws:RequestedRegion represents the target of the API call. So, we can only launch an Amazon EC2 instance in eu-west-1 region and we can do this API call from anywhere. Hence these options are incorrect.
```

```quiz
What does this IAM policy do?
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "Mystery Policy",
      "Action": ["ec2:RunInstances"],
      "Effect": "Allow",
      "Resource": "*",
      "Condition": {
        "IpAddress": {
          "aws:SourceIp": "34.50.31.0/24"
        }
      }
    }
  ]
}
[ ] It allows starting an Amazon EC2 instance only when they have a Private IP within the 34.50.31.0/24 CIDR block
[c] It allows starting an Amazon EC2 instance only when the IP where the call originates is within the 34.50.31.0/24 CIDR block
[ ] It allows starting an Amazon EC2 instance only when they have a Public IP within the 34.50.31.0/24 CIDR block
[ ] It allows starting an Amazon EC2 instance only when they have an Elastic IP within the 34.50.31.0/24 CIDR block

The aws:SourceIP in this condition always represents the IP of the caller of the API. That is very helpful if you want to restrict access to certain AWS API for example from the public IP of your on-premises infrastructure. Note: 34.50.31.0/24 is a public IP range, not a private IP range. Private IP ranges are: 192.168.0.0 - 192.168.255.255, 172.16.0.0 - 172.31.255.255, and 10.0.0.0 - 10.255.255.255.

Incorrect options: It allows starting an Amazon EC2 instance only when they have a Public IP within the 34.50.31.0/24 CIDR block / It allows starting an Amazon EC2 instance only when they have an Elastic IP within the 34.50.31.0/24 CIDR block / It allows starting an Amazon EC2 instance only when they have a Private IP within the 34.50.31.0/24 CIDR block — Each of these three options suggests that the IP addresses of the Amazon EC2 instances must belong to the 34.50.31.0/24 CIDR block. Actually, the policy states that the Amazon EC2 instance should start only when the IP where the call originates is within the 34.50.31.0/24 CIDR block. Hence these options are incorrect.
```

```quiz
An IT company is working on a client project to build a Supply Chain Management application. The web-tier of the application runs on an Amazon EC2 instance and the database tier is on Amazon RDS MySQL. For beta testing, all the resources are currently deployed in a single Availability Zone (AZ). The development team wants to improve application availability before the go-live. Given that all end users of the web application would be located in the US, which of the following would be the MOST resource-efficient solution?
[c] Deploy the web-tier Amazon EC2 instances in two Availability Zones (AZs), behind an Elastic Load Balancer. Deploy the Amazon RDS MySQL database in Multi-AZ configuration
[ ] Deploy the web-tier Amazon EC2 instances in two regions, behind an Elastic Load Balancer. Deploy the Amazon RDS MySQL database in read replica configuration
[ ] Deploy the web-tier Amazon EC2 instances in two Availability Zones (AZs), behind an Elastic Load Balancer. Deploy the Amazon RDS MySQL database in read replica configuration
[ ] Deploy the web-tier Amazon EC2 instances in two regions, behind an Elastic Load Balancer. Deploy the Amazon RDS MySQL database in Multi-AZ configuration

Elastic Load Balancing automatically distributes incoming application traffic across multiple targets, such as Amazon EC2 instances, containers, IP addresses, and Lambda functions. Amazon RDS Multi-AZ deployments provide enhanced availability and durability for RDS database (DB) instances. When you provision a Multi-AZ DB Instance, Amazon RDS automatically creates a primary DB Instance and synchronously replicates the data to a standby instance in a different Availability Zone (AZ).

Incorrect options: Deploy the web-tier Amazon EC2 instances in two Availability Zones (AZs). Deploy the Amazon RDS MySQL database in read replica configuration / Deploy the web-tier Amazon EC2 instances in two regions. Deploy the Amazon RDS MySQL database in read replica configuration — Amazon RDS Read Replicas provide enhanced performance and durability for read-heavy workloads. Read replicas are meant to address scalability issues. You cannot use read replicas for improving availability, so both these options are incorrect. Deploy the web-tier Amazon EC2 instances in two regions, behind an Elastic Load Balancer. Deploy the Amazon RDS MySQL database in Multi-AZ configuration — Elastic Load Balancing does not work across regions, so this option is incorrect.
```

```quiz
An e-commerce company operates multiple AWS accounts and has interconnected these accounts in a hub-and-spoke style using the AWS Transit Gateway. Amazon Virtual Private Cloud (Amazon VPCs) have been provisioned across these AWS accounts to facilitate network isolation. Which of the following solutions would reduce both the administrative overhead and the costs while providing shared access to services required by workloads in each of the VPCs?
[c] Build a shared services Amazon Virtual Private Cloud (Amazon VPC)
[ ] Use VPCs connected with AWS Direct Connect
[ ] Use Transit VPC to reduce cost and share the resources across Amazon Virtual Private Cloud (Amazon VPCs)
[ ] Use Fully meshed VPC Peering connection

Consider an organization that has built a hub-and-spoke network with AWS Transit Gateway. When deploying distributed architectures such as this, a popular approach is to build a "shared services VPC," which provides access to services required by workloads in each of the VPCs. This might include directory services or VPC endpoints. Sharing resources from a central location instead of building them in each VPC may reduce administrative overhead and cost. A VPC endpoint allows you to privately connect your VPC to supported AWS services without requiring an Internet gateway, NAT device, VPN connection, or AWS Direct Connect connection.

Incorrect options: Use Transit VPC — Transit VPC uses customer-managed Amazon Elastic Compute Cloud (Amazon EC2) VPN instances in a dedicated transit VPC with an Internet gateway. This design requires the customer to deploy, configure, and manage EC2-based VPN appliances, which will result in additional EC2, and potentially third-party product and licensing charges. Use Fully meshed VPC Peering connection — This approach creates multiple peering connections to facilitate the sharing of information between resources in different VPCs. With this configuration, as the number of VPCs grows, the route tables become difficult to maintain. AWS recommends a maximum of 125 peering connections per VPC. Use VPCs connected with AWS Direct Connect — AWS Direct Connect requires physical cables and takes about a month for setting up, this is not an ideal solution for the given scenario.
```

```quiz
A security consultant is designing a solution for a company that wants to provide developers with individual AWS accounts through AWS Organizations, while also maintaining standard security controls. Since the individual developers will have AWS account root user-level access to their own accounts, the consultant wants to ensure that the mandatory AWS CloudTrail configuration that is applied to new developer accounts is not modified. Which of the following actions meets the given requirements?
[c] Set up a service control policy (SCP) that prohibits changes to AWS CloudTrail, and attach it to the developer accounts
[ ] Configure a new trail in AWS CloudTrail from within the developer accounts with the organization trails option enabled
[ ] Set up an IAM policy that prohibits changes to AWS CloudTrail and attach it to the root user
[ ] Set up a service-linked role for AWS CloudTrail with a policy condition that allows changes only from an Amazon Resource Name (ARN) in the master account

Service control policy (SCP) is a type of organization policy that you can use to manage permissions in your organization. SCPs offer central control over the maximum available permissions for all accounts in your organization. An SCP restricts permissions for IAM users and roles in member accounts, including the member account's root user. If a permission is blocked at any level above the account, a user or role in the affected account can't use that permission, even if the account administrator attaches the AdministratorAccess IAM policy.

Incorrect options: Configure a new trail in AWS CloudTrail from within the developer accounts with the organization trails option enabled — Configuring each developer account individually is not a viable solution to start with. In addition, any configuration changes can be undone by the user once they are logged into their individual accounts as root users. Set up an IAM policy that prohibits changes to AWS CloudTrail and attach it to the root user — The root user can modify this IAM policy itself, so this option is not correct. Set up a service-linked role for AWS CloudTrail with a policy condition that allows changes only from an Amazon Resource Name (ARN) in the master account — The linked service defines the permissions of its service-linked roles, and the defined permissions policy cannot be attached to any other entity such as the ARN in the master account.
```

```quiz
An enterprise organization is expanding its cloud footprint and needs to centralize its security event data from various AWS accounts and services. The goal is to evaluate security posture across all environments and improve threat detection and response — without requiring significant custom code or manual integration. Which solution will fulfill these needs with the least development effort?
[ ] Deploy a custom Lambda function to aggregate security logs from multiple AWS accounts. Format the data into CSV files and upload them to a central S3 bucket for analysis
[ ] Use Amazon Athena with predefined SQL queries to scan security logs stored in multiple S3 buckets. Visualize the findings by exporting results to an Amazon QuickSight dashboard
[ ] Set up a data lake using AWS Lake Formation to collect and organize security event logs. Use AWS Glue to perform ETL operations and standardize the log formats for centralized analysis
[c] Use Amazon Security Lake to create a centralized data lake that automatically collects security-related logs and events from AWS services and third-party sources. Store the data in an Amazon S3 bucket managed by Security Lake

Amazon Security Lake is a fully managed, purpose-built service designed to automatically collect, normalize, and centralize security-related data from various AWS accounts, Regions, services, and even third-party sources. It stores this data in Amazon S3 buckets and formats it using the Open Cybersecurity Schema Framework (OCSF), which enhances compatibility with multiple analytics tools. Security Lake eliminates the need to build custom ETL pipelines or configure cross-service log ingestion manually, significantly reducing development effort. It also integrates natively with AWS services like CloudTrail, VPC Flow Logs, GuardDuty, and AWS Config.

Incorrect options: Deploy a custom Lambda function to aggregate security logs from multiple AWS accounts — This requires considerable custom development and maintenance, including cross-account access setup, log parsing logic, error handling, and consistent formatting. This option does not meet the requirement for minimal development effort. Use Amazon Athena with predefined SQL queries — This solution does not address centralized log collection or normalization. The organization would still need to manage the log ingestion, parsing, and schema management manually. It lacks out-of-the-box security-specific integrations and formatting. Set up a data lake using AWS Lake Formation — While AWS Lake Formation is a powerful service for building and securing data lakes, it is primarily designed for structured and semi-structured business data. Using Lake Formation requires custom pipelines, ETL jobs, and log parsers, significantly increasing development and operational overhead. Unlike Amazon Security Lake, it does not provide native support for ingesting logs from AWS security services.
```

```quiz
An HTTP application is deployed on an Auto Scaling Group, is accessible from an Application Load Balancer (ALB) that provides HTTPS termination, and accesses a PostgreSQL database managed by Amazon RDS. How should you configure the security groups? (Select three)
[ ] The security group of the Application Load Balancer should have an inbound rule from anywhere on port 80
[ ] The security group of Amazon RDS should have an inbound rule from the security group of the Amazon EC2 instances in the Auto Scaling group on port 80
[c] The security group of Amazon RDS should have an inbound rule from the security group of the Amazon EC2 instances in the Auto Scaling group on port 5432
[c] The security group of the Application Load Balancer should have an inbound rule from anywhere on port 443
[c] The security group of the Amazon EC2 instances should have an inbound rule from the security group of the Application Load Balancer on port 80
[ ] The security group of the Amazon EC2 instances should have an inbound rule from the security group of the Amazon RDS database on port 5432

The traffic goes like this: The client sends an HTTPS request to ALB on port 443. The ALB then forwards the request to one of the Amazon EC2 instances on port 80. The Amazon EC2 instance further accesses the PostgreSQL database managed by Amazon RDS on port 5432. PostgreSQL port = 5432, HTTP port = 80, HTTPS port = 443.

Incorrect options: The security group of the Application Load Balancer should have an inbound rule from anywhere on port 80 — The client sends an HTTPS request to ALB on port 443 and not on port 80, so this is incorrect. The security group of the Amazon EC2 instances should have an inbound rule from the security group of the Amazon RDS database on port 5432 — The security group of the Amazon EC2 instances should have an inbound rule from the security group of the Application Load Balancer and not from the security group of the Amazon RDS database, so this option is incorrect. The security group of Amazon RDS should have an inbound rule from the security group of the Amazon EC2 instances in the Auto Scaling group on port 80 — The Amazon EC2 instance further accesses the PostgreSQL database managed by Amazon RDS on port 5432 and not on port 80, so this option is incorrect.
```

```quiz
A SaaS company is modernizing one of its legacy web applications by migrating it to AWS. The company aims to improve the availability of the application during both normal and peak traffic periods. Additionally, the company wants to implement protection against common web exploits and malicious traffic. The architecture must be scalable and integrate AWS WAF to secure incoming traffic. Which solution will best meet these requirements with high availability and minimal configuration complexity?
[ ] Launch two EC2 instances in separate Availability Zones and register them as targets of an Application Load Balancer. Associate the ALB with AWS WAF to filter incoming traffic
[c] Deploy the application on multiple Amazon EC2 instances in an Auto Scaling group that spans two Availability Zones. Place an Application Load Balancer (ALB) in front of the group. Associate AWS WAF with the ALB
[ ] Create an Auto Scaling group with EC2 instances in multiple Availability Zones. Attach a Network Load Balancer (NLB) to distribute incoming traffic. Integrate AWS WAF directly with the Auto Scaling group for traffic filtering
[ ] Launch EC2 instances in a single Availability Zone and configure AWS Global Accelerator to route traffic to the instances. Attach AWS WAF to Global Accelerator for application protection

This solution provides a highly available, scalable, and secure architecture with minimal operational complexity. By using an Auto Scaling group across multiple Availability Zones, the application can automatically scale out during high traffic and maintain fault tolerance. Placing an Application Load Balancer (ALB) in front of the EC2 instances distributes incoming requests evenly and supports layer 7 routing. Most importantly, AWS WAF integrates directly with ALB, allowing the company to define and enforce web access control rules.

Incorrect options: Launch EC2 instances in a single Availability Zone and configure AWS Global Accelerator — This solution does not address high availability adequately because it deploys EC2 instances in a single Availability Zone, creating a single point of failure and offering no automatic scaling. Launch two EC2 instances in separate Availability Zones and register them as targets of an Application Load Balancer — While this setup does provide some availability and integrates WAF correctly via ALB, it lacks scalability. Without an Auto Scaling group, the system cannot respond to traffic spikes or recover automatically from instance failure. Create an Auto Scaling group with EC2 instances in multiple Availability Zones. Attach a Network Load Balancer (NLB) — AWS WAF cannot be directly associated with an Auto Scaling group or a Network Load Balancer. WAF only supports integration with Application Load Balancer (ALB), API Gateway, App Runner, CloudFront, and Global Accelerator. Since NLB operates at Layer 4 and AWS WAF protects Layer 7, this design fails to implement WAF protection.
```

```quiz
A social photo-sharing web application is hosted on Amazon Elastic Compute Cloud (Amazon EC2) instances behind an Elastic Load Balancer. The app gives the users the ability to upload their photos and also shows a leaderboard on the homepage of the app. The uploaded photos are stored in Amazon Simple Storage Service (Amazon S3) and the leaderboard data is maintained in Amazon DynamoDB. The Amazon EC2 instances need to access both Amazon S3 and Amazon DynamoDB for these features. As a solutions architect, which of the following solutions would you recommend as the MOST secure option?
[c] Attach the appropriate IAM role to the Amazon EC2 instance profile so that the instance can access Amazon S3 and Amazon DynamoDB
[ ] Configure AWS CLI on the Amazon EC2 instances using a valid IAM user's credentials. The application code can then invoke shell scripts to access Amazon S3 and Amazon DynamoDB via AWS CLI
[ ] Save the AWS credentials (access key Id and secret access token) in a configuration file within the application code on the Amazon EC2 instances. Amazon EC2 instances can use these credentials to access Amazon S3 and Amazon DynamoDB
[ ] Encrypt the AWS credentials via a custom encryption library and save it in a secret directory on the Amazon EC2 instances. The application code can then safely decrypt the AWS credentials to make the API calls to Amazon S3 and Amazon DynamoDB

Instead of storing AWS credentials directly within the Amazon EC2 instance, you should use an IAM role to manage temporary credentials for applications that run on an Amazon EC2 instance. When you use a role, you don't have to distribute long-term credentials (such as a username and password or access keys) to an Amazon EC2 instance. The role supplies temporary permissions that applications can use when they make calls to other AWS resources.

Incorrect options: Save the AWS credentials (access key Id and secret access token) in a configuration file within the application code / Configure AWS CLI on the Amazon EC2 instances using a valid IAM user's credentials / Encrypt the AWS credentials via a custom encryption library and save it in a secret directory — Keeping the AWS credentials (encrypted or plain text) on the Amazon EC2 instance is a bad security practice, therefore these three options using the AWS credentials are incorrect.
```

```quiz
An analytics company wants to improve the performance of its big data processing workflows running on Amazon Elastic File System (Amazon EFS). Which of the following performance modes should be used for Amazon EFS to address this requirement?
[ ] Provisioned Throughput
[ ] Bursting Throughput
[ ] General Purpose
[c] Max I/O

Max I/O performance mode is used to scale to higher levels of aggregate throughput and operations per second. This scaling is done with a tradeoff of slightly higher latencies for file metadata operations. Highly parallelized applications and workloads, such as big data analysis, media processing, and genomic analysis, can benefit from this mode.

Incorrect options: Provisioned Throughput / Bursting Throughput — These two options have been added as distractors as these refer to the throughput mode of Amazon EFS and not the performance mode. There are two throughput modes to choose from for your file system, Bursting Throughput and Provisioned Throughput. With Bursting Throughput mode, throughput on Amazon EFS scales as the size of your file system in the standard storage class grows. With Provisioned Throughput mode, you can instantly provision the throughput of your file system (in MiB/s) independent of the amount of data stored. General Purpose — General Purpose performance mode is ideal for latency-sensitive use cases, like web serving environments, content management systems, home directories, and general file serving. If you don't choose a performance mode when you create your file system, Amazon EFS selects the General Purpose mode for you by default.
```

```quiz
An engineering team wants to examine the feasibility of the user data feature of Amazon EC2 for an upcoming project. Which of the following are true about the Amazon EC2 user data configuration? (Select two)
[ ] When an instance is running, you can update user data by using root user credentials
[ ] By default, scripts entered as user data do not have root user privileges for executing
[c] By default, user data runs only during the boot cycle when you first launch an instance
[c] By default, scripts entered as user data are executed with root user privileges
[ ] By default, user data is executed every time an Amazon EC2 instance is re-started

User Data is generally used to perform common automated configuration tasks and even run scripts after the instance starts. By default, scripts entered as user data are executed with root user privileges — Scripts entered as user data are executed as the root user, hence do not need the sudo command in the script. Any files you create will be owned by root; if you need non-root users to have file access, you should modify the permissions accordingly in the script. By default, user data runs only during the boot cycle when you first launch an instance — By default, user data scripts and cloud-init directives run only during the boot cycle when you first launch an instance. You can update your configuration to ensure that your user data scripts and cloud-init directives run every time you restart your instance.

Incorrect options: By default, user data is executed every time an Amazon EC2 instance is re-started — As discussed above, this is not a default configuration of the system. But, can be achieved by explicitly configuring the instance. When an instance is running, you can update user data by using root user credentials — You can't change the user data if the instance is running (even by using root user credentials), but you can view it. By default, scripts entered as user data do not have root user privileges for executing — Scripts entered as user data are executed as the root user, hence do not need the sudo command in the script.
```

```quiz
A manufacturing analytics company has a large collection of automated scripts that perform data cleanup, validation, and system integration tasks. These scripts are currently run by a local Linux cron scheduler and have an execution time of up to 30 minutes. The company wants to migrate these scripts to AWS without significant changes, and would prefer a containerized, serverless architecture that automatically scales and can respond to event-based triggers in the future. The solution must minimize infrastructure management. Which solution will best meet these requirements with minimal refactoring and operational overhead?
[ ] Create a container image for each script. Use AWS Step Functions to define a workflow for all scheduled tasks. Use a Wait state to delay execution and run tasks using Step Functions' RunTask integration with ECS Fargate
[c] Package the scripts into a container image. Use Amazon EventBridge Scheduler to define cron-based recurring schedules. Configure EventBridge Scheduler to invoke AWS Fargate tasks using Amazon ECS
[ ] Package the scripts into a container image. Deploy the image to AWS Batch with a managed compute environment on Amazon EC2. Define scheduling policies in AWS Batch to trigger jobs according to cron expressions
[ ] Convert each script into a Lambda function and package it in a zip archive. Use Amazon EventBridge Scheduler to run the functions on a fixed schedule. Use Amazon S3 to store function outputs and logs

This solution best meets all the requirements. Amazon EventBridge Scheduler is a fully managed, serverless scheduler that allows you to define high-scale cron and rate-based jobs without maintaining any scheduling infrastructure. By packaging the legacy cron scripts as containers and running them as ECS Fargate tasks, the company avoids the need to provision EC2 instances or manage runtime environments. The solution is serverless, scalable, and compatible with future event-based triggers using EventBridge's native integration.

Incorrect options: Convert each script into a Lambda function — AWS Lambda functions have a hard timeout of 15 minutes. This makes them unsuitable for cron jobs that run up to 30 minutes. Additionally, refactoring each script into a separate Lambda function would require significant code and dependency changes, violating the requirement for minimal refactoring. Package the scripts into a container image. Deploy the image to AWS Batch — AWS Batch is designed for batch compute jobs with queues and dependency management, not for lightweight, cron-like container jobs. Batch also has longer setup and initialization times and typically requires more configuration and compute environment management. Using EC2-based compute environments increases operational overhead. Create a container image for each script. Use AWS Step Functions — AWS Step Functions can schedule tasks using Wait states, but this approach introduces unnecessary orchestration complexity for simple cron workloads. Step Functions are best suited for multi-step workflows, not individual recurring jobs.
```

```quiz
A media publishing company is migrating its legacy content management application to AWS. Currently, the application and its MySQL database run on a single on-premises virtual machine, which creates a single point of failure and limits scalability. As traffic has increased due to growing reader engagement and video uploads, the company needs to redesign the solution to ensure automatic scaling, high availability, and separation of application and database layers. The company wants to continue using a MySQL-compatible engine and needs a cost-effective, managed solution that minimizes operational overhead. Which AWS architecture will best fulfill these requirements?
[ ] Host the application on EC2 instances that are part of a target group for an Application Load Balancer. Create an Amazon RDS for MySQL Multi-AZ DB instance to provide high availability and automatic failover for the database
[ ] Deploy the application to EC2 instances registered in a Network Load Balancer target group. Use Amazon ElastiCache for Redis as the database and configure it with Redis Streams for persistent storage
[c] Migrate the application to Amazon EC2 instances in an Auto Scaling group behind an Application Load Balancer. Use Amazon Aurora Serverless v2 for MySQL to manage the database layer with auto-scaling and built-in high availability
[ ] Containerize the application and deploy it to Amazon ECS with EC2 launch type behind an Application Load Balancer. Use Amazon Neptune to store structured relational data with SQL-like queries

This architecture provides automatic horizontal scaling for the application via an Auto Scaling group and managed, serverless scaling for the database layer with Amazon Aurora Serverless v2 for MySQL. Aurora Serverless v2 automatically adjusts capacity based on workload, and offers multi-AZ high availability, backups, and failover — all without requiring the company to manage the underlying database servers. It supports MySQL compatibility and is a cost-effective alternative to provisioned RDS when workloads are variable.

Incorrect options: Deploy the application to EC2 instances registered in a Network Load Balancer target group. Use Amazon ElastiCache for Redis as the database — ElastiCache is a key-value store designed for caching, not as a replacement for a relational MySQL database. Redis does not support relational joins, transactions, or ACID compliance in the way MySQL does. Containerize the application and deploy it to Amazon ECS with EC2 launch type. Use Amazon Neptune — Amazon Neptune is a graph database designed for workloads that require graph models. It does not support SQL or relational schemas and is not compatible with MySQL. Host the application on EC2 instances that are part of a target group for an Application Load Balancer. Create an Amazon RDS for MySQL Multi-AZ DB instance — While Amazon RDS for MySQL with Multi-AZ offers high availability, it does not support automatic compute scaling for the database layer. If the workload grows, manual intervention is required to resize the instance. RDS Multi-AZ provides failover, but not the instantaneous, granular auto-scaling offered by Aurora Serverless v2.
```

```quiz
A video conferencing platform serves users worldwide through a globally distributed deployment of Amazon EC2 instances behind Network Load Balancers (NLBs) in several AWS Regions. The platform's architecture currently allows clients to connect to any Region via public endpoints, depending on how DNS resolves. However, users in regions far from the load balancers frequently experience high latency and slow connection times, especially during session initiation. The company wants to optimize the experience for global users by reducing end-to-end latency and load time while keeping the existing NLBs and EC2-based application infrastructure in place. Which solution will best meet these requirements?
[ ] Replace all Network Load Balancers (NLBs) with Application Load Balancers (ALBs) in each Region. Register the EC2 instances as targets behind the ALBs and use cross-zone load balancing for latency distribution
[ ] Deploy Amazon CloudFront with HTTP caching enabled in front of the NLBs. Use CloudFront edge locations to serve user requests faster and reduce the load on the backend EC2 instances
[c] Deploy a standard accelerator in AWS Global Accelerator and register the existing regional NLBs as endpoints. Use the accelerator to route user requests through AWS's global edge network to the closest healthy Regional NLB
[ ] Configure Amazon Route 53 with latency-based routing policies to direct users to the Region with the lowest response time. Use health checks to fail over to another Region if a specific NLB becomes unhealthy

AWS Global Accelerator provides static anycast IP addresses that route incoming user traffic through the AWS global edge network to the closest AWS Regional endpoint (in this case, the NLBs). It supports TCP and UDP, making it ideal for real-time applications. Global Accelerator reduces latency by using optimized AWS routes instead of the unpredictable public internet. By configuring existing NLBs as endpoints, the company avoids modifying its core infrastructure while dramatically improving global performance.

Incorrect options: Deploy Amazon CloudFront with HTTP caching enabled in front of the NLBs — Amazon CloudFront is a global CDN that excels at caching static and HTTP-based content, but it does not support TCP/UDP protocols that are typically used with Network Load Balancers. Since NLBs operate at Layer 4 (TCP/UDP) and CloudFront works at Layer 7 (HTTP/HTTPS), this integration is not possible. Replace all Network Load Balancers (NLBs) with Application Load Balancers (ALBs) in each Region — ALBs operate at Layer 7 and are designed for HTTP/HTTPS workloads, while NLBs operate at Layer 4 and are better suited for real-time, low-latency TCP/UDP traffic. Replacing NLBs with ALBs may break protocol compatibility. Cross-zone load balancing does not address global latency since it works only within a Region. Configure Amazon Route 53 with latency-based routing policies — Latency-based routing in Route 53 can help direct DNS queries to the Region with the lowest latency, but it does not guarantee global network optimization. It also relies on public DNS resolution and internet paths, which may not always route users optimally.
```

```quiz
A global media agency is developing a cultural analysis project to explore how major sports stories have evolved over the last five years. The team has collected thousands of archived news bulletins and magazine spreads stored in PDF format. These documents are rich in unstructured text and come from various sources with differing layouts and font styles. The agency wants to better understand how public tone and narrative have shifted over time. The team has chosen to use Amazon Textract for its ability to accurately extract printed and scanned text from complex PDF layouts. They need a solution that can then analyze the emotional tone and subject matter of the extracted text with the least possible operational burden, using fully managed AWS services where possible. Which solution will best meet these requirements?
[ ] Ingest the extracted data into Amazon Redshift using AWS Glue, and use Amazon Rekognition to analyze the tone of the document layouts for sentiment classification
[ ] Use Amazon SageMaker to train a custom sentiment analysis model. Store the model outputs in Amazon DynamoDB for structured querying by analysts
[ ] Process the extracted output with AWS Lambda to convert the text into CSV format. Query the data using Amazon Athena and visualize it using Amazon QuickSight
[c] Send the extracted text to Amazon Comprehend for entity detection and sentiment analysis. Store the results in Amazon S3 for further access or visualization

This solution offers the least operational overhead and leverages fully managed services. Amazon Textract efficiently extracts structured and unstructured text from complex PDF documents. The extracted content is then passed to Amazon Comprehend, which provides pre-trained NLP models capable of performing sentiment analysis, entity recognition, and topic classification. There is no need to build or train custom models. The results can be stored in Amazon S3, making them easily accessible for downstream processing or reporting. This approach is serverless, scalable, and ideal for unstructured data.

Incorrect options: Use Amazon SageMaker to train a custom sentiment analysis model — Although SageMaker provides a powerful platform for building custom ML models, using it here adds unnecessary complexity and overhead. You would need to collect training data, develop a sentiment model, and manage training infrastructure, which contradicts the requirement for low operational overhead. Process the extracted output with AWS Lambda to convert the text into CSV format — This solution involves multiple processing steps and intermediate transformations. Additionally, Athena is not built for sentiment analysis — it's a query engine for structured data. Ingest the extracted data into Amazon Redshift using AWS Glue, and use Amazon Rekognition — Amazon Rekognition is a computer vision service, designed to analyze images and videos — not the emotional tone of text. Loading textual data into Redshift via AWS Glue also involves multiple ETL steps and schema management, which increases overhead without improving the sentiment analysis capabilities.
```

```quiz
A Machine Learning research group uses a proprietary computer vision application hosted on an Amazon EC2 instance. Every time the instance needs to be stopped and started again, the application takes about 3 minutes to start as some auxiliary software programs need to be executed so that the application can function. The research group would like to minimize the application bootstrap time whenever the system needs to be stopped and then started at a later point in time. As a solutions architect, which of the following solutions would you recommend for this use-case?
[ ] Use Amazon EC2 User-Data
[c] Use Amazon EC2 Instance Hibernate
[ ] Create an Amazon Machine Image (AMI) and launch your Amazon EC2 instances from that
[ ] Use Amazon EC2 Meta-Data

When you hibernate an instance, AWS signals the operating system to perform hibernation (suspend-to-disk). Hibernation saves the contents from the instance memory (RAM) to your Amazon EBS root volume. When you start your instance: the Amazon EBS root volume is restored to its previous state, the RAM contents are reloaded, the processes that were previously running on the instance are resumed, and previously attached data volumes are reattached and the instance retains its instance ID. By using Amazon EC2 hibernate, we have the capability to resume it at any point of time, with the application already launched, thus helping us cut the 3 minutes start time.

Incorrect options: Use Amazon EC2 User-Data — Amazon EC2 instance user data is the data that you specified in the form of a configuration script while launching your instance. EC2 user data won't help us because it's just here to help us execute a list of commands, not speed them up. Use Amazon EC2 Meta-Data — Amazon EC2 instance metadata is data about your instance that you can use to configure or manage the running instance. The EC2 meta-data is a distractor and can only help us determine some metadata attributes on our EC2 instances. Create an Amazon Machine Image (AMI) and launch your Amazon EC2 instances from that — Creating an AMI may help with all the system dependencies, but it won't help us with speeding up the application start time.
```

```quiz
An IT company has an Access Control Management (ACM) application that uses Amazon RDS for MySQL but is running into performance issues despite using Read Replicas. The company has hired you as a solutions architect to address these performance-related challenges without moving away from the underlying relational database schema. The company has branch offices across the world, and it needs the solution to work on a global scale. Which of the following will you recommend as the MOST cost-effective and high-performance solution?
[c] Use Amazon Aurora Global Database to enable fast local reads with low latency in each region
[ ] Spin up a Amazon Redshift cluster in each AWS region. Migrate the existing data into Redshift clusters
[ ] Spin up Amazon EC2 instances in each AWS region, install MySQL databases and migrate the existing data into these new databases
[ ] Use Amazon DynamoDB Global Tables to provide fast, local, read and write performance in each region

Amazon Aurora Global Database is designed for globally distributed applications, allowing a single Amazon Aurora database to span multiple AWS regions. It replicates your data with no impact on database performance, enables fast local reads with low latency in each region, and provides disaster recovery from region-wide outages. Amazon Aurora Global Database is the correct choice for the given use-case.

Incorrect options: Use Amazon DynamoDB Global Tables — Given that the use-case wants you to continue with the underlying schema of the relational database, DynamoDB is not the right choice as it's a NoSQL database. Spin up a Amazon Redshift cluster in each AWS region — Amazon Redshift is a fully-managed petabyte-scale cloud-based data warehouse product. Amazon Redshift is not suited to be used as a transactional relational database, so this option is not correct. Spin up Amazon EC2 instances in each AWS region, install MySQL databases and migrate the existing data — Setting up Amazon EC2 instances in multiple regions with manually managed MySQL databases represents a maintenance nightmare and is not the correct choice for this use-case.
```

```quiz
You are establishing a monitoring solution for desktop systems, that will be sending telemetry data into AWS every 1 minute. Data for each system must be processed in order, independently, and you would like to scale the number of consumers to be possibly equal to the number of desktop systems that are being monitored. What do you recommend?
[ ] Use an Amazon Simple Queue Service (Amazon SQS) standard queue, and send the telemetry data as is
[ ] Use an Amazon Kinesis Data Stream, and send the telemetry data with a Partition ID that uses the value of the Desktop ID
[ ] Use an Amazon Simple Queue Service (Amazon SQS) FIFO (First-In-First-Out) queue, and send the telemetry data as is
[c] Use an Amazon Simple Queue Service (Amazon SQS) FIFO (First-In-First-Out) queue, and make sure the telemetry data is sent with a Group ID attribute representing the value of the Desktop ID

We need to use an SQS FIFO queue. If we don't specify a GroupID, then all the messages are in absolute order, but we can only have 1 consumer at most. To allow for multiple consumers to read data for each Desktop application, and to scale the number of consumers, we should use the "Group ID" attribute.

Incorrect options: Use an Amazon Simple Queue Service (Amazon SQS) FIFO (First-In-First-Out) queue, and send the telemetry data as is — If we send the telemetry data without a Group ID then we will not be able to scale the number of consumers to be equal to the number of desktop systems. We should use the "Group ID" attribute so that multiple consumers can read data for each Desktop application. Use an Amazon Simple Queue Service (Amazon SQS) standard queue, and send the telemetry data as is — An Amazon SQS standard queue has no ordering capability so that's ruled out. Use an Amazon Kinesis Data Stream, and send the telemetry data with a Partition ID that uses the value of the Desktop ID — A Kinesis Data Stream would work and would give us the data for each desktop application within shards, but we can only have as many consumers as shards in Kinesis (which is in practice, much less than the number of producers).
```

```quiz
A financial services company has developed its flagship application on AWS Cloud with data security requirements such that the encryption key must be stored in a custom application running on-premises. The company wants to offload the data storage as well as the encryption process to Amazon S3 but continue to use the existing encryption key. Which of the following Amazon S3 encryption options allows the company to leverage Amazon S3 for storing data with given constraints?
[ ] Client-Side Encryption with data encryption is done on the client-side before sending it to Amazon S3
[ ] Server-Side Encryption with Amazon S3 managed keys (SSE-S3)
[ ] Server-Side Encryption with AWS Key Management Service (AWS KMS) keys (SSE-KMS)
[c] Server-Side Encryption with Customer-Provided Keys (SSE-C)

For the given use-case, the company wants to manage the encryption keys via its custom application and let Amazon S3 manage the encryption, therefore you must use Server-Side Encryption with Customer-Provided Keys (SSE-C).

Incorrect options: Server-Side Encryption with Amazon S3 managed keys (SSE-S3) — When you use Server-Side Encryption with Amazon S3-Managed Keys (SSE-S3), each object is encrypted with a unique key and Amazon S3 manages the keys. So this option is incorrect. Server-Side Encryption with AWS Key Management Service (AWS KMS) keys (SSE-KMS) — With SSE-KMS, Amazon S3 uses server-side encryption with AWS KMS. The keys are stored in and managed by AWS KMS, not in a custom on-premises application. Client-Side Encryption with data encryption is done on the client-side before sending it to Amazon S3 — You can encrypt the data client-side and upload the encrypted data to Amazon S3. In this case, you manage the encryption process, the encryption keys, and related tools. However, the company specifically wants to offload the encryption process to Amazon S3, so this option does not meet the requirement.
```

```quiz
A media company has created an AWS Direct Connect connection for migrating its flagship application to the AWS Cloud. The on-premises application writes hundreds of video files into a mounted NFS file system daily. Post-migration, the company will host the application on an Amazon EC2 instance with a mounted Amazon Elastic File System (Amazon EFS) file system. Before the migration cutover, the company must build a process that will replicate the newly created on-premises video files to the Amazon EFS file system. Which of the following represents the MOST operationally efficient way to meet this requirement?
[ ] Configure an AWS DataSync agent on the on-premises server that has access to the NFS file system. Transfer data over the AWS Direct Connect connection to an AWS VPC peering endpoint for Amazon EFS by using a private VIF. Set up an AWS DataSync scheduled task to send the video files to the Amazon EFS file system every 24 hours
[c] Configure an AWS DataSync agent on the on-premises server that has access to the NFS file system. Transfer data over the AWS Direct Connect connection to an AWS PrivateLink interface VPC endpoint for Amazon EFS by using a private VIF. Set up an AWS DataSync scheduled task to send the video files to the Amazon EFS file system every 24 hours
[ ] Configure an AWS DataSync agent on the on-premises server that has access to the NFS file system. Transfer data over the AWS Direct Connect connection to an Amazon S3 bucket by using a VPC gateway endpoint for Amazon S3. Set up an AWS Lambda function to process event notifications from Amazon S3 and copy the video files from Amazon S3 to the Amazon EFS file system
[ ] Configure an AWS DataSync agent on the on-premises server that has access to the NFS file system. Transfer data over the AWS Direct Connect connection to an Amazon S3 bucket by using public VIF. Set up an AWS Lambda function to process event notifications from Amazon S3 and copy the video files from Amazon S3 to the Amazon EFS file system

AWS DataSync is an online data transfer service that simplifies, automates, and accelerates copying large amounts of data between on-premises storage systems and AWS Storage services. To establish a private connection between your VPC and the Amazon EFS API, you can create an interface VPC endpoint. You can also access the interface VPC endpoint from on-premises environments using AWS Direct Connect. AWS Direct Connect provides three types of virtual interfaces: public, private, and transit. For the given use case, you can send data over the Direct Connect connection to an AWS PrivateLink interface VPC endpoint for Amazon EFS by using a private VIF. Using task scheduling in AWS DataSync, you can periodically execute a transfer task from your source storage system to the destination.

Incorrect options: Configure an AWS DataSync agent. Transfer data over the AWS Direct Connect connection to an AWS VPC peering endpoint for Amazon EFS — A VPC peering connection is a networking connection between two VPCs. You cannot use VPC peering to transfer data over the Direct Connect connection from the on-premises systems to AWS. So this option is incorrect. Configure an AWS DataSync agent. Transfer data over the AWS Direct Connect connection to an Amazon S3 bucket by using public VIF — Although it is theoretically possible to set up this solution, it is not the most operationally efficient solution, since it involves sending data via AWS DataSync to Amazon S3 and then in turn using an AWS Lambda function to finally send data to Amazon EFS. Configure an AWS DataSync agent. Transfer data over the AWS Direct Connect connection to an Amazon S3 bucket by using a VPC gateway endpoint for Amazon S3 — You can access Amazon S3 from your VPC using gateway VPC endpoints. You cannot use the Amazon S3 gateway endpoint to transfer data over the AWS Direct Connect connection from the on-premises systems to Amazon S3. So this option is incorrect.
```

```quiz
Amazon EC2 Auto Scaling needs to terminate an instance from Availability Zone (AZ) us-east-1a as it has the most number of instances amongst the Availability Zone (AZs) being used currently. There are 4 instances in the Availability Zone (AZ) us-east-1a like so: Instance A has the oldest launch template, Instance B has the oldest launch configuration, Instance C has the newest launch configuration and Instance D is closest to the next billing hour. Which of the following instances would be terminated per the default termination policy?
[ ] Instance A
[ ] Instance D
[c] Instance B
[ ] Instance C

Per the default termination policy, the first priority is given to any allocation strategy for On-Demand vs Spot instances. As no such information has been provided for the given use-case, so this criterion can be ignored. The next priority is to consider any instance with the oldest launch template unless there is an instance that uses a launch configuration. So this rules out Instance A. Next, you need to consider any instance which has the oldest launch configuration. This implies Instance B will be selected for termination and Instance C will also be ruled out as it has the newest launch configuration. Instance D, which is closest to the next billing hour, is not selected as this criterion is last in the order of priority.

Incorrect options: Instance A — Instance A has the oldest launch template but since there is an instance that uses a launch configuration (Instance B), Instance A is not selected per the default termination policy. Instance C — Instance C has the newest launch configuration, so it is not selected. Instance D — Instance D is closest to the next billing hour, which is the last criterion in order of priority and is not applied in this case.
```

```quiz
A big data consulting firm needs to set up a data lake on Amazon S3 for a Health-Care client. The data lake is split in raw and refined zones. For compliance reasons, the source data needs to be kept for a minimum of 5 years. The source data arrives in the raw zone and is then processed via an AWS Glue based extract, transform, and load (ETL) job into the refined zone. The business analysts run ad-hoc queries only on the data in the refined zone using Amazon Athena. The team is concerned about the cost of data storage in both the raw and refined zones as the data is increasing at a rate of 1 terabyte daily in each zone. As a solutions architect, which of the following would you recommend as the MOST cost-optimal solution? (Select two)
[ ] Create an AWS Lambda function based job to delete the raw zone data after 1 day
[c] Setup a lifecycle policy to transition the raw zone data into Amazon S3 Glacier Deep Archive after 1 day of object creation
[ ] Setup a lifecycle policy to transition the refined zone data into Amazon S3 Glacier Deep Archive after 1 day of object creation
[c] Use AWS Glue ETL job to write the transformed data in the refined zone using a compressed file format
[ ] Use AWS Glue ETL job to write the transformed data in the refined zone using CSV format

Correct options: Setup a lifecycle policy to transition the raw zone data into Amazon S3 Glacier Deep Archive after 1 day of object creation — The raw zone consists of the source data, so it cannot be deleted due to compliance reasons. Therefore, you should use a lifecycle policy to transition the raw zone data into Amazon S3 Glacier Deep Archive after 1 day of object creation. Use AWS Glue ETL job to write the transformed data in the refined zone using a compressed file format — You cannot transition the refined zone data into Amazon S3 Glacier Deep Archive because it is used by the business analysts for ad-hoc querying. Therefore, the best optimization is to have the refined zone data stored in a compressed format via the Glue job. The compressed data would reduce the storage cost incurred on the data in the refined zone.

Incorrect options: Create an AWS Lambda function based job to delete the raw zone data after 1 day — As mentioned in the use-case, the source data needs to be kept for a minimum of 5 years for compliance reasons. Therefore the data in the raw zone cannot be deleted after 1 day. Setup a lifecycle policy to transition the refined zone data into Amazon S3 Glacier Deep Archive after 1 day — You cannot transition the refined zone data into Amazon S3 Glacier Deep Archive because it is used by the business analysts for ad-hoc querying. Hence this option is incorrect. Use AWS Glue ETL job to write the transformed data in the refined zone using CSV format — It is cost-optimal to write the data in the refined zone using a compressed format instead of CSV format. The compressed data would reduce the storage cost incurred on the data in the refined zone.
```

```quiz
An IT company wants to optimize the costs incurred on its fleet of 100 Amazon EC2 instances for the next year. Based on historical analyses, the engineering team observed that 70 of these instances handle the compute services of its flagship application and need to be always available. The other 30 instances are used to handle batch jobs that can afford a delay in processing. As a solutions architect, which of the following would you recommend as the MOST cost-optimal solution?
[c] Purchase 70 reserved instances (RIs) and 30 spot instances
[ ] Purchase 70 on-demand instances and 30 reserved instances
[ ] Purchase 70 reserved instances and 30 on-demand instances
[ ] Purchase 70 on-demand instances and 30 spot instances

As 70 instances need to be always available, these can be purchased as reserved instances for a one-year duration. The other 30 instances responsible for the batch job can be purchased as spot instances. Even if some of the spot instances are interrupted, other spot instances can continue with the job.

Incorrect options: Purchase 70 on-demand instances and 30 spot instances / Purchase 70 on-demand instances and 30 reserved instances — Purchasing 70 on-demand instances would be costlier than 70 reserved instances, so these two options are ruled out. Purchase 70 reserved instances and 30 on-demand instances — Purchasing 30 instances as on-demand instances to handle the batch jobs would not be cost-optimal as these instances don't need to be always available. Spot instances are better at handling such batch jobs.
```

```quiz
You would like to use AWS Snowball to move on-premises backups into a long term archival tier on AWS. Which solution provides the MOST cost savings?
[ ] Create an AWS Snowball job and target a Amazon S3 Glacier Vault
[ ] Create a AWS Snowball job and target an Amazon S3 Glacier Deep Archive Vault
[c] Create an AWS Snowball job and target an Amazon S3 bucket. Create a lifecycle policy to transition this data to Amazon S3 Glacier Deep Archive on the same day
[ ] Create an AWS Snowball job and target an Amazon S3 bucket. Create a lifecycle policy to transition this data to Amazon S3 Glacier on the same day

For this scenario, you will want to minimize the time spent in Amazon S3 Standard for all files to avoid unintended Amazon S3 Standard storage charges. AWS recommends using a zero-day lifecycle policy. From a cost perspective, when using a zero-day lifecycle policy, you are only charged Amazon S3 Glacier Deep Archive rates. You can't move data directly from AWS Snowball into Amazon S3 Glacier, you need to go through Amazon S3 first, and then use a lifecycle policy.

Incorrect options: Create an AWS Snowball job and target a Amazon S3 Glacier Vault / Create a AWS Snowball job and target an Amazon S3 Glacier Deep Archive Vault — Both these options are incorrect as you can't move data directly from AWS Snowball into a Amazon S3 Glacier Vault or a Glacier Deep Archive Vault. You need to go through Amazon S3 first and then use a lifecycle policy. Create an AWS Snowball job and target an Amazon S3 bucket. Create a lifecycle policy to transition this data to Amazon S3 Glacier on the same day — As Amazon S3 Glacier Deep Archive provides more cost savings than Amazon S3 Glacier, you should use Amazon S3 Glacier Deep Archive for long term archival for this use-case.
```

```quiz
An application runs big data workloads on Amazon Elastic Compute Cloud (Amazon EC2) instances. The application runs 24x7 all round the year and needs at least 20 instances to maintain a minimum acceptable performance threshold and the application needs 300 instances to handle spikes in the workload. Based on historical workloads processed by the application, it needs 80 instances 80% of the time. As a solutions architect, which of the following would you recommend as the MOST cost-optimal solution so that it can meet the workload demand in a steady state?
[ ] Purchase 80 spot instances. Use Auto Scaling Group to provision the remaining instances as on-demand instances per the workload demand
[c] Purchase 80 reserved instances (RIs). Provision additional on-demand and spot instances per the workload demand (Use Auto Scaling Group with launch template to provision the mix of on-demand and spot instances)
[ ] Purchase 20 on-demand instances. Use Auto Scaling Group to provision the remaining instances as spot instances per the workload demand
[ ] Purchase 80 on-demand instances. Provision additional on-demand and spot instances per the workload demand (Use Auto Scaling Group with launch template to provision the mix of on-demand and spot instances)

As the steady-state workload demand is 80 instances, we can save on costs by purchasing 80 reserved instances. Based on additional workload demand, we can specify a mix of on-demand and spot instances using Application Load Balancer with a launch template to provision the mix of on-demand and spot instances.

Incorrect options: Purchase 20 on-demand instances. Use Auto Scaling Group to provision the remaining instances as spot instances — Provisioning 20 on-demand instances implies that there would be a shortfall of 60 instances 80% of the time. Provisioning all of these 60 instances as spot instances is highly risky as there is no guarantee regarding the availability of the spot instances, which means we may not even meet the steady-state requirement for the workload. Purchase 80 on-demand instances. Provision additional on-demand and spot instances — Provisioning 80 on-demand instances would end up costlier than the option where we provision 80 reserved instances. So this option is ruled out. Purchase 80 spot instances. Use Auto Scaling Group to provision the remaining instances as on-demand instances — The option to purchase 80 spot instances is incorrect, as there is no guarantee regarding the availability of the spot instances, which means we may not even meet the steady-state workload.
```

```quiz
An application is currently hosted on four Amazon EC2 instances (behind Application Load Balancer) deployed in a single Availability Zone (AZ). To maintain an acceptable level of end-user experience, the application needs at least 4 instances to be always available. As a solutions architect, which of the following would you recommend so that the application achieves high availability with MINIMUM cost?
[ ] Deploy the instances in two Availability Zones (AZs). Launch four instances in each Availability Zone (AZ)
[ ] Deploy the instances in one Availability Zones. Launch two instances in the Availability Zone (AZ)
[c] Deploy the instances in three Availability Zones (AZs). Launch two instances in each Availability Zone (AZ)
[ ] Deploy the instances in two Availability Zones (AZs). Launch two instances in each Availability Zone (AZ)

The correct option is to deploy the instances in three Availability Zones (AZs) and launch two instances in each Availability Zone (AZ). Even if one of the AZs goes out of service, still we shall have 4 instances available and the application can maintain an acceptable level of end-user experience. Therefore, we can achieve high availability with just 6 instances in this case.

Incorrect options: Deploy the instances in two Availability Zones (AZs). Launch two instances in each Availability Zone (AZ) — When we launch two instances in two AZs, we run the risk of falling below the minimum acceptable threshold of 4 instances if one of the AZs fails. So this option is ruled out. Deploy the instances in two Availability Zones (AZs). Launch four instances in each Availability Zone (AZ) — When we launch four instances in two AZs, we have to bear costs for 8 instances which is NOT cost-optimal. So this option is ruled out. Deploy the instances in one Availability Zones. Launch two instances in the Availability Zone (AZ) — We can't have just two instances in a single AZ as that is below the minimum acceptable threshold of 4 instances.
```

```quiz
The engineering manager for a content management application wants to set up Amazon RDS read replicas to provide enhanced performance and read scalability. The manager wants to understand the data transfer charges while setting up Amazon RDS read replicas. Which of the following would you identify as correct regarding the data transfer charges for Amazon RDS read replicas?
[ ] There are data transfer charges for replicating data within the same Availability Zone (AZ)
[ ] There are no data transfer charges for replicating data across AWS Regions
[ ] There are data transfer charges for replicating data within the same AWS Region
[c] There are data transfer charges for replicating data across AWS Regions

Amazon RDS Read Replicas provide enhanced performance and durability for Amazon RDS database (DB) instances. A read replica is billed as a standard DB Instance and at the same rates. You are not charged for the data transfer incurred in replicating data between your source DB instance and read replica within the same AWS Region.

Incorrect options: There are data transfer charges for replicating data within the same Availability Zone (AZ) / There are data transfer charges for replicating data within the same AWS Region / There are no data transfer charges for replicating data across AWS Regions — These three options contradict the explanation provided above, so these options are incorrect.
```

```quiz
A mobile app allows users to submit photos, which are stored in an Amazon S3 bucket. Currently, a batch of Amazon EC2 Spot Instances is launched nightly to process all the day's uploads. Each photo requires approximately 3 minutes and 512 MB of memory to process. To improve responsiveness and minimize costs, the company wants to shift to near real-time image processing that begins as soon as an image is uploaded. Which solution will provide the MOST cost-effective and scalable architecture to meet these new requirements?
[c] Configure Amazon S3 to send event notifications to an Amazon SQS queue each time a photo is uploaded. Set up an AWS Lambda function to poll the queue and process images asynchronously
[ ] Set up Amazon S3 to push events to an Amazon SQS queue. Launch a single EC2 Reserved Instance that continuously polls the queue and processes each image upon receipt
[ ] Configure S3 to trigger an AWS App Runner service directly. Deploy a containerized image-processing application to App Runner to automatically process each upload
[ ] Enable S3 event notifications to invoke an Amazon EventBridge rule. Configure an AWS Step Functions workflow to initiate an Fargate task in Amazon ECS to process the image

This is the most cost-effective solution with a serverless approach for near real-time processing. S3 event notifications can be configured to send metadata about each uploaded object to Amazon SQS, which acts as a durable buffer. AWS Lambda functions are triggered by new messages in the queue and provide a pay-per-use model. Since each image requires only 512 MB and approximately 3 minutes of processing, it easily fits within Lambda's runtime and memory limits. This solution eliminates the need for managing EC2 instances, greatly reducing operational overhead.

Incorrect options: Set up Amazon S3 to push events to an Amazon SQS queue. Launch a single EC2 Reserved Instance that continuously polls the queue — While this approach does support real-time processing, it relies on a long-running EC2 instance, which introduces ongoing compute costs even during idle periods. Compared to Lambda's on-demand scaling and granular billing, this solution incurs higher costs and more administrative overhead. Enable S3 event notifications to invoke an Amazon EventBridge rule. Configure an AWS Step Functions workflow to initiate an Fargate task in Amazon ECS — This solution is more complex and expensive than needed. Step Functions and Fargate tasks introduce multiple managed components, which adds to operational complexity and cost. This design may be better suited for multi-step processing workflows or heavier compute tasks. Configure S3 to trigger an AWS App Runner service directly — AWS App Runner is a good fit for container-based web services, but it is not designed for direct, event-driven invocation from Amazon S3. App Runner is less cost-efficient for short-lived background tasks, as it keeps container instances warm for performance, leading to unnecessary compute charges for infrequent workloads.
```

```quiz
A Hollywood studio is planning a series of promotional events leading up to the launch of the trailer of its next sci-fi thriller. The executives at the studio want to create a static website with lots of animations in line with the theme of the movie. The studio has hired you as a solutions architect to build a scalable serverless solution. Which of the following represents the MOST cost-optimal and high-performance solution?
[ ] Host the website on AWS Lambda. Create an Amazon CloudFront distribution with Lambda as the origin
[ ] Host the website on an Amazon EC2 instance. Create a Amazon CloudFront distribution with the Amazon EC2 instance as the custom origin
[ ] Host the website on an instance in the studio's on-premises data center. Create an Amazon CloudFront distribution with this instance as the custom origin
[c] Build the website as a static website hosted on Amazon S3. Create an Amazon CloudFront distribution with Amazon S3 as the origin. Use Amazon Route 53 to create an alias record that points to your Amazon CloudFront distribution

You can use Amazon S3 to host a static website. Amazon CloudFront is a fast content delivery network (CDN) service that securely delivers data, videos, applications, and APIs to customers globally with low latency, high transfer speeds. You can use Amazon CloudFront to improve the performance of your website. CloudFront makes your website files available from data centers around the world (called edge locations). When a visitor requests a file from your website, CloudFront automatically redirects the request to a copy of the file at the nearest edge location.

Incorrect options: Host the website on AWS Lambda. Create an Amazon CloudFront distribution with Lambda as the origin — With AWS Lambda, you can run code without provisioning or managing servers. You can't host a website on Lambda. Also, you can't have CloudFront in front of Lambda in this manner. So this option is incorrect. Host the website on an Amazon EC2 instance / Host the website on an instance in the studio's on-premises data center — Hosting the website on an Amazon EC2 instance or a data-center specific instance is ruled out as the studio wants a serverless solution. So both these options are incorrect.
```

```quiz
You have multiple AWS accounts within a single AWS Region managed by AWS Organizations and you would like to ensure all Amazon EC2 instances in all these accounts can communicate privately. Which of the following solutions provides the capability at the CHEAPEST cost?
[ ] Create an AWS Transit Gateway and link all the virtual private cloud (VPCs) in all the accounts together
[ ] Create a VPC peering connection between all virtual private cloud (VPCs)
[c] Create a virtual private cloud (VPC) in an account and share one or more of its subnets with the other accounts using Resource Access Manager
[ ] Create a Private Link between all the Amazon EC2 instances

AWS Resource Access Manager (RAM) is a service that enables you to easily and securely share AWS resources with any AWS account or within your AWS Organization. RAM eliminates the need to create duplicate resources in multiple accounts, reducing the operational overhead of managing those resources in every single account you own. RAM is available to you at no additional charge. The correct solution is to share the subnet(s) within a VPC using RAM. This will allow all Amazon EC2 instances to be deployed in the same VPC (although from different accounts) and easily communicate with one another.

Incorrect options: Create a Private Link between all the Amazon EC2 instances — Private Link is leveraged to create a private connection between an application that is fronted by an NLB in an account, and an Elastic Network Interface (ENI) in another account. Private Link is a distractor in this question. Create a VPC peering connection between all virtual private cloud (VPCs) — VPC peering connections will work, but won't efficiently scale if you add more accounts (you'll have to create many connections). Create an AWS Transit Gateway and link all the virtual private cloud (VPCs) in all the accounts together — A Transit Gateway will work but will be an expensive solution. Here we want to minimize cost.
```
