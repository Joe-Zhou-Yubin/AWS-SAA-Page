# Domain 1 - Secure Architectures Quiz

Related study map: [[Domain 1 - Secure Architectures/00 - Domain 1 Exam Map]]

## IAM

```quiz
An EC2 instance needs to read objects from a private S3 bucket without storing long-term credentials. What should you use?
[ ] IAM user access keys stored in user data
[ ] S3 bucket ACL granting public read
[c] IAM role attached to the instance profile
[ ] Root account access keys in Secrets Manager

IAM roles provide temporary credentials through the instance metadata service and are the standard choice for AWS workloads. Access keys in user data or root credentials create long-term secret exposure. A public ACL solves access by weakening security, which violates least privilege.
```

## AWS Organizations

```quiz
A security team must prevent all member accounts from disabling CloudTrail, even if local administrators have full IAM access. What is the best control?
[ ] IAM permission boundary on every admin role
[c] Service control policy at the OU level
[ ] CloudTrail event selector
[ ] AWS Config managed rule only

An SCP sets an organization-level guardrail and can deny actions even when an account admin has broad IAM permissions. Permission boundaries work only on identities where they are attached. Config can detect drift, but by itself it does not prevent the action.
```

## Cognito

```quiz
A mobile app needs user sign-up, sign-in, and optional social login before calling backend APIs. Which service best fits?
[ ] IAM Identity Center
[ ] AWS Organizations
[c] Amazon Cognito user pools
[ ] AWS Directory Service Simple AD

Cognito user pools are built for application users and can integrate with social or enterprise identity providers. IAM Identity Center is for workforce access to AWS accounts and business apps. Organizations and Simple AD do not provide app-native user registration flows.
```

## KMS

```quiz
An S3 administrator can list and manage encrypted objects but must not be able to read their plaintext contents. Which encryption choice best supports separation of duties?
[ ] SSE-S3 with default S3 managed keys
[c] SSE-KMS with a customer managed key policy
[ ] Client disables bucket versioning
[ ] S3 static website hosting with HTTPS

SSE-KMS lets access to the object and access to the key be controlled separately. A full S3 admin still needs KMS decrypt permission to read plaintext. SSE-S3 is simpler but gives less key-level separation. Versioning and hosting do not solve key access control.
```

## CloudHSM

```quiz
A regulated workload requires dedicated single-tenant HSMs and direct control over key material. Which service is the strongest match?
[ ] AWS KMS AWS managed keys
[ ] AWS Secrets Manager
[c] AWS CloudHSM
[ ] AWS Certificate Manager

CloudHSM provides dedicated hardware security modules under customer control. KMS is the default managed encryption service, but the hardware is shared and AWS manages more of the control plane. Secrets Manager stores secrets; ACM manages certificates.
```

## Secrets Manager

```quiz
An application uses an RDS database password that must rotate automatically without custom credential storage. What should you choose?
[ ] Systems Manager Session Manager
[c] AWS Secrets Manager
[ ] AWS Config remediation
[ ] Amazon Macie

Secrets Manager is designed for secret storage and rotation, including built-in rotation patterns for supported RDS engines. Session Manager handles shell access, Config remediates resource drift, and Macie classifies sensitive S3 data.
```

## Certificate Manager

```quiz
A CloudFront distribution needs a custom HTTPS certificate for viewers. Where must the ACM certificate be created or imported?
[ ] In the same Region as the S3 bucket
[c] In us-east-1
[ ] In every edge location
[ ] In the account root only

CloudFront is a global service, but viewer certificates for CloudFront must be in ACM in us-east-1. The origin Region does not determine the viewer certificate location. Edge locations are managed by AWS and do not hold separate customer ACM certificates.
```

## VPC Security

```quiz
A private subnet instance must access S3 without going through a NAT gateway or the public internet. What is the most cost-effective private path?
[ ] Internet gateway route
[ ] Interface endpoint for EC2
[c] S3 gateway endpoint
[ ] VPC peering to the S3 service VPC

S3 gateway endpoints are free route-table targets for private access to S3 from a VPC. An internet gateway would make the subnet public path dependent. Interface endpoints are not the usual lowest-cost S3 answer, and VPC peering is not how you connect to S3.
```

## WAF And Shield

```quiz
An internet-facing ALB is receiving SQL injection and path-based exploit attempts. Which service should be placed in front of it?
[ ] AWS Shield Standard only
[c] AWS WAF
[ ] Network ACL only
[ ] Amazon Inspector

AWS WAF evaluates Layer 7 HTTP(S) requests and can block SQL injection, XSS, IP sets, and rate-based patterns. Shield protects against DDoS, but it is not an application-layer rule engine. NACLs operate at subnet/network level, and Inspector scans workloads for vulnerabilities.
```

## CloudTrail

```quiz
A team needs to know which principal changed an IAM role policy last week. Which service provides the primary evidence?
[ ] AWS Config only
[c] AWS CloudTrail
[ ] Amazon GuardDuty
[ ] Amazon CloudWatch metrics

CloudTrail records API activity such as IAM policy changes and the calling identity. Config can show configuration history, but CloudTrail is the primary "who called what API" record. GuardDuty detects threats, and metrics do not capture API caller identity.
```

## GuardDuty

```quiz
An account shows suspicious API calls from unusual locations and possible compromised credentials. Which service is designed to detect this behavior?
[ ] Amazon Inspector
[ ] AWS Config
[c] Amazon GuardDuty
[ ] AWS Certificate Manager

GuardDuty analyzes CloudTrail, VPC Flow Logs, DNS logs, and other sources for threat findings such as credential compromise. Inspector scans for software vulnerabilities. Config tracks resource compliance. ACM manages TLS certificates.
```

## Inspector

```quiz
A security team wants continuous vulnerability scanning for EC2 instances, container images in ECR, and Lambda functions. Which service should they use?
[c] Amazon Inspector
[ ] Amazon Macie
[ ] AWS Shield Advanced
[ ] Amazon Cognito

Amazon Inspector performs automated vulnerability management for supported workloads including EC2, ECR, and Lambda. Macie focuses on sensitive data discovery in S3. Shield handles DDoS protection, and Cognito handles application identity.
```

## Macie

```quiz
A company must discover whether S3 buckets contain personally identifiable information. Which service is purpose-built for this?
[ ] AWS Security Hub
[ ] Amazon GuardDuty
[c] Amazon Macie
[ ] AWS Firewall Manager

Macie uses managed data identifiers and discovery jobs to find sensitive data in S3. Security Hub aggregates findings, GuardDuty detects threats, and Firewall Manager centrally manages firewall policies.
```

## Security Hub

```quiz
A security operations team wants one place to aggregate findings from GuardDuty, Inspector, Macie, and compliance standards. What should they use?
[ ] AWS Config aggregator only
[c] AWS Security Hub
[ ] AWS Organizations consolidated billing
[ ] Amazon EventBridge schema registry

Security Hub centralizes and normalizes security findings across AWS services and standards. Config aggregation is useful for resource configuration compliance, but it is not the main finding aggregation hub. Organizations billing and EventBridge schemas solve different problems.
```

## AWS Config

```quiz
A compliance team needs to detect when S3 bucket versioning is disabled and optionally trigger remediation. Which service best fits?
[ ] CloudTrail Lake
[c] AWS Config
[ ] Amazon Route 53
[ ] AWS CloudHSM

AWS Config records resource configuration history and evaluates rules such as whether S3 versioning is enabled. CloudTrail records API calls, but Config is better for resource compliance state and remediation. Route 53 and CloudHSM are unrelated to configuration compliance.
```

## Additional Scenario Set

```quiz
A developer has administrator access in one account but must not create roles with permissions beyond an approved maximum. What should be attached to the roles they create?
[ ] Service control policy
[ ] Resource-based policy
[c] Permissions boundary
[ ] Session tag only

A permissions boundary sets the maximum permissions an identity can receive, which is ideal for delegated role/user creation. SCPs guard accounts or OUs, not individual role creation scope inside the account. Resource policies grant access to resources, and session tags support ABAC but do not cap permissions by themselves.
```

```quiz
A company wants to identify S3 buckets and IAM roles that are shared with external accounts. Which service is designed for this analysis?
[ ] Amazon GuardDuty
[c] IAM Access Analyzer
[ ] Amazon Inspector
[ ] AWS Shield Advanced

IAM Access Analyzer uses policy analysis to identify resources that allow external access. GuardDuty detects suspicious activity, Inspector scans vulnerabilities, and Shield Advanced protects against DDoS events.
```

```quiz
A central team must apply WAF rules consistently across many accounts and ALBs. Which service should manage this centrally?
[ ] AWS Config only
[c] AWS Firewall Manager
[ ] Amazon Macie
[ ] AWS CloudHSM

Firewall Manager centrally manages WAF, Shield Advanced, security group, and network firewall policies across AWS Organizations. Config can evaluate compliance but is not the central WAF policy deployment service. Macie and CloudHSM solve different security problems.
```

```quiz
A VPC needs managed network-layer filtering for traffic between subnets and outbound domains, beyond security groups and NACLs. Which service best fits?
[ ] AWS WAF
[c] AWS Network Firewall
[ ] AWS Certificate Manager
[ ] Amazon Cognito

AWS Network Firewall provides managed stateful network inspection and filtering for VPC traffic. WAF protects HTTP(S) at Layer 7. ACM manages certificates, and Cognito handles application identities.
```

```quiz
An S3 bucket should only allow reads from workloads using a specific VPC endpoint. Where is this restriction commonly enforced?
[ ] EC2 user data
[c] S3 bucket policy
[ ] CloudFront invalidation
[ ] Route 53 resolver rule

An S3 bucket policy can use conditions such as source VPC endpoint to restrict access. User data is not an access control boundary. CloudFront invalidation clears cached paths, and Route 53 Resolver rules handle DNS forwarding.
```

```quiz
A security team wants object-level S3 API activity such as GetObject and PutObject recorded for a sensitive bucket. What must be enabled?
[ ] CloudTrail management events only
[c] CloudTrail data events
[ ] VPC Flow Logs only
[ ] AWS Config global recording only

S3 object-level activity requires CloudTrail data events. Management events capture control-plane calls by default, but not every object read/write. Flow Logs show network metadata, and Config records resource configuration state.
```

```quiz
An investigation needs to understand relationships around a GuardDuty finding, such as related users, IPs, and resources. Which service helps with that investigation?
[ ] AWS Artifact
[ ] AWS Budgets
[c] Amazon Detective
[ ] AWS Systems Manager Patch Manager

Amazon Detective helps investigate security findings by building behavior graphs and relationships from log data. Artifact provides compliance documents, Budgets tracks spend, and Patch Manager handles patch operations.
```

```quiz
An auditor asks for AWS compliance reports such as SOC and ISO documents. Which service provides them?
[ ] AWS Config
[c] AWS Artifact
[ ] Amazon Inspector
[ ] AWS Firewall Manager

AWS Artifact provides access to AWS compliance reports and agreements. Config evaluates resource compliance, Inspector scans vulnerabilities, and Firewall Manager manages security policies.
```

```quiz
A company wants private certificates for internal services and control of an internal certificate authority. Which service fits best?
[ ] Public ACM certificate only
[c] AWS Private CA
[ ] Amazon GuardDuty
[ ] IAM Access Analyzer

AWS Private CA lets you operate a managed private certificate authority for internal certificates. Public ACM certificates are for public trusted TLS on supported services. GuardDuty and Access Analyzer are detective/security analysis tools.
```

```quiz
A web app allows users to upload files to S3 directly for a short time without public bucket access. Which mechanism is usually best?
[c] S3 pre-signed URL
[ ] S3 public-read ACL
[ ] IAM user per customer
[ ] CloudTrail Lake query

Pre-signed URLs grant time-limited access to a private S3 object or operation. Public ACLs weaken security, IAM users per customer are operationally poor, and CloudTrail Lake is for audit analysis.
```

---

#aws #saa-c03 #quiz #domain1
