(function (root) {
	"use strict";

	root.questionBankQuick = {
		CloudComp: {
			quiz3: [
				{
					q: "What is a SOC's purpose?",
					a: [
						"Monitor and analyze threats",
						"Manage software releases",
						"Control employee access",
						"Optimize network performance",
					],
					c: 0,
				},
				{
					q: "What are the three SOC pillars?",
					a: [
						"People, process, technology",
						"Hardware, software, networks",
						"Monitoring, encryption, authentication",
						"Prevention, detection, compliance",
					],
					c: 0,
				},
				{
					q: "What does an L1 analyst do?",
					a: [
						"Monitor alerts and create tickets",
						"Investigate complex threats",
						"Contain and recover incidents",
						"Manage SOC operations",
					],
					c: 0,
				},
				{
					q: "What does an L2 analyst do?",
					a: [
						"Investigate events and recommend containment",
						"Validate alerts and create tickets",
						"Lead advanced threat hunting",
						"Manage budgets and policies",
					],
					c: 0,
				},
				{
					q: "What distinguishes an L3 analyst?",
					a: [
						"Investigate complex threats and hunt",
						"Monitor alerts and assign tickets",
						"Handle routine investigations",
						"Manage shifts and agreements",
					],
					c: 0,
				},
				{
					q: "What does an IR team handle?",
					a: [
						"Contain, remove, and recover threats",
						"Monitor alerts and create tickets",
						"Normalize logs and build dashboards",
						"Gather intelligence and audit compliance",
					],
					c: 0,
				},
				{
					q: "What is an in-house SOC's advantage?",
					a: [
						"Full control and internal knowledge",
						"Lower staffing costs",
						"External 24/7 coverage",
						"Outsourced analysts and infrastructure",
					],
					c: 0,
				},
				{
					q: "What is an MSSP's main benefit?",
					a: [
						"24/7 external security coverage",
						"Own all SOC resources",
						"No SLAs or oversight",
						"Retain all internal knowledge",
					],
					c: 0,
				},
				{
					q: "What defines a hybrid SOC?",
					a: [
						"Internal staff with MSSP support",
						"Fully outsourced operations",
						"Fully internal operations",
						"Uncoordinated separate teams",
					],
					c: 0,
				},
				{
					q: "What defines the Initial SOC stage?",
					a: [
						"Reactive monitoring and limited tools",
						"Standard playbooks and metrics",
						"Data-driven tuning and SLAs",
						"Proactive hunting and automation",
					],
					c: 0,
				},
				{
					q: "What defines the Managed SOC stage?",
					a: [
						"Defined processes and basic SIEM",
						"Reactive monitoring and limited tools",
						"Advanced hunting and automation",
						"Data-driven optimization and tuning",
					],
					c: 0,
				},
				{
					q: "What defines the Defined SOC stage?",
					a: [
						"Standard playbooks, metrics, improvement",
						"Basic SIEM and reactive monitoring",
						"Automated containment and hunting",
						"Quantitative SLA optimization",
					],
					c: 0,
				},
				{
					q: "What defines a Quantitatively Managed SOC?",
					a: [
						"Use data and SLAs to improve",
						"Start monitoring and ticket workflows",
						"Standardize investigations and metrics",
						"Fully automate threat response",
					],
					c: 0,
				},
				{
					q: "What defines the Optimizing SOC stage?",
					a: [
						"Hunting, automation, proactive detection",
						"Reactive monitoring and limited tools",
						"Basic SIEM and ticket workflows",
						"Playbooks and basic metrics",
					],
					c: 0,
				},
				{
					q: "Why are ephemeral workloads challenging?",
					a: [
						"Workloads vanish within seconds",
						"Require permanent physical servers",
						"Cannot generate security telemetry",
						"Encrypt logs before collection",
					],
					c: 0,
				},
				{
					q: "How does identity explosion affect security?",
					a: [
						"More identities expand attack surfaces",
						"Fewer logins hinder identification",
						"Removing machine IDs disrupts automation",
						"Central accounts block audit logs",
					],
					c: 0,
				},
				{
					q: "Why is cloud log volume costly?",
					a: [
						"More telemetry increases storage costs",
						"Cloud services limit log generation",
						"Require physical logging appliances",
						"Historical logs are automatically deleted",
					],
					c: 0,
				},
				{
					q: "Why is multi-cloud visibility difficult?",
					a: [
						"Different log formats and APIs",
						"Providers block network monitoring",
						"Identical telemetry across clouds",
						"Identical infrastructure requirements",
					],
					c: 0,
				},
				{
					q: "What happens when shared responsibility is misunderstood?",
					a: [
						"Control gaps create blind spots",
						"Providers secure every customer setting",
						"Customers maintain data-center hardware",
						"Multi-cloud removes security duties",
					],
					c: 0,
				},
				{
					q: "What does SIEM stand for?",
					a: [
						"Security Information and Event Management",
						"Security Integration and Endpoint Monitoring",
						"System Information and Encryption Management",
						"Security Intelligence and Enterprise Maintenance",
					],
					c: 0,
				},
				{
					q: "What is SIEM's main function?",
					a: [
						"Collect, normalize, and analyze events",
						"Encrypt data and manage access",
						"Deploy software and update apps",
						"Replace incident response analysts",
					],
					c: 0,
				},
				{
					q: "Why does SIEM collect logs?",
					a: [
						"Gather security data from sources",
						"Standardize event formats",
						"Link events to find incidents",
						"Create alerts and dashboards",
					],
					c: 0,
				},
				{
					q: "What happens during SIEM normalization?",
					a: [
						"Map logs to a common format",
						"Link events into incident patterns",
						"Display and prioritize alerts",
						"Collect events from systems",
					],
					c: 0,
				},
				{
					q: "Why does SIEM use correlation?",
					a: [
						"Link events to find incidents",
						"Standardize log formats",
						"Collect system telemetry",
						"Display dashboards and reports",
					],
					c: 0,
				},
				{
					q: "What belongs in SIEM's data source layer?",
					a: [
						"Cloud APIs, endpoints, networks",
						"Rules, models, detection, risk scoring",
						"Agents, connectors, normalization, enrichment",
						"Dashboards, alerts, reports, hunting tools",
					],
					c: 0,
				},
				{
					q: "Why does SIEM enrich data?",
					a: [
						"Add context and threat intelligence",
						"Standardize events for analysis",
						"Delete reviewed historical events",
						"Isolate compromised endpoints",
					],
					c: 0,
				},
				{
					q: "What does UEBA detect?",
					a: [
						"Unusual user and entity behavior",
						"Incorrect cloud log formats",
						"Unencrypted network traffic",
						"Excessive log storage",
					],
					c: 0,
				},
				{
					q: "How does threat intelligence improve SIEM?",
					a: [
						"Add threat indicators and TTPs",
						"Replace rules with machine learning",
						"Stop suspicious cloud logins",
						"Remove the need for logs",
					],
					c: 0,
				},
				{
					q: "Why use SIEM forensic search?",
					a: [
						"Search historical logs quickly",
						"Contain systems before collecting evidence",
						"Turn alerts into compliance reports",
						"Create new user credentials",
					],
					c: 0,
				},
				{
					q: "How does cloud-native SIEM differ?",
					a: [
						"Uses SaaS or serverless backends",
						"Requires physical appliances",
						"Scales through manual changes",
						"Needs connectors for every API",
					],
					c: 0,
				},
				{
					q: "What is consumption-based SIEM pricing's benefit?",
					a: [
						"Pay based on usage",
						"Unlimited ingestion at no cost",
						"No storage or analysis costs",
						"Fixed hardware installation fees",
					],
					c: 0,
				},
				{
					q: "What does impossible-travel detection identify?",
					a: [
						"Distant logins within short periods",
						"Repeated failures across accounts",
						"Unusual admin roles and APIs",
						"Large sensitive data transfers",
					],
					c: 0,
				},
				{
					q: "How can SIEM detect privilege escalation?",
					a: [
						"Correlate role changes and unusual APIs",
						"Track repeated login failures",
						"Detect large transfers and DNS tunneling",
						"Check storage against compliance rules",
					],
					c: 0,
				},
				{
					q: "What indicates cloud data exfiltration?",
					a: [
						"Large transfers or unusual downloads",
						"Repeated login failures",
						"Unexpected role changes",
						"Frequent policy updates",
					],
					c: 0,
				},
				{
					q: "What does brute force detection identify?",
					a: [
						"Repeated login failures across accounts",
						"Distant logins within short periods",
						"Large outbound data transfers",
						"Unusual privileged access",
					],
					c: 0,
				},
				{
					q: "What is Microsoft Sentinel associated with?",
					a: [
						"Azure, Microsoft 365, Entra ID, KQL",
						"Google Cloud, UDM, large-scale search",
						"Open-source tools and endpoint security",
						"OCSF data lakes and OpenSearch",
					],
					c: 0,
				},
				{
					q: "Which language does Splunk use?",
					a: ["SPL", "KQL", "UDM", "OCSF"],
					c: 0,
				},
				{
					q: "Which SIEM offers petabyte-scale Google Cloud search?",
					a: [
						"Google Chronicle",
						"Microsoft Sentinel",
						"Elastic Security",
						"AWS Security Lake + OpenSearch",
					],
					c: 0,
				},
				{
					q: "What does SOAR stand for?",
					a: [
						"Security Orchestration, Automation and Response",
						"SOC, Analysis and Recovery",
						"System Orchestration, Access and Reporting",
						"Security Optimization, Assessment and Remediation",
					],
					c: 0,
				},
				{
					q: "What is SOAR used for?",
					a: [
						"Automate incident response",
						"Collect and store events",
						"Manage endpoints",
						"Secure networks and identities",
					],
					c: 0,
				},
				{
					q: "What does SOAR orchestration do?",
					a: [
						"Connect tools into shared workflows",
						"Correlate events into alerts",
						"Standardize logs for analysis",
						"Detect unusual user behavior",
					],
					c: 0,
				},
				{
					q: "Why does SOAR use automation?",
					a: [
						"Automate enrichment and containment",
						"Standardize logs for analysis",
						"Create manual investigation steps",
						"Store logs and compliance evidence",
					],
					c: 0,
				},
				{
					q: "What does a SOAR playbook engine do?",
					a: [
						"Run automated incident workflows",
						"Collect and normalize events",
						"Display alert dashboards",
						"Store historical evidence",
					],
					c: 0,
				},
				{
					q: "Why does SOAR use integrations?",
					a: [
						"Connect SIEM, EDR, and cloud tools",
						"Standardize logs before analysis",
						"Replace all security tools",
						"Create cloud compliance policies",
					],
					c: 0,
				},
				{
					q: "Which is an automated SOAR action?",
					a: [
						"Isolate hosts or block IPs",
						"Standardize incoming logs",
						"Correlate login events",
						"Research attacker techniques",
					],
					c: 0,
				},
				{
					q: "Why does SOAR require human approval?",
					a: [
						"Approve high-impact actions",
						"Stop manual alert investigations",
						"Approve every routine action",
						"Replace playbooks with manual steps",
					],
					c: 0,
				},
				{
					q: "How do SIEM and SOAR differ?",
					a: [
						"SIEM detects threats and raises alerts",
						"SOAR automates incident response",
						"Manage user identities",
						"Report on compliance",
					],
					c: 0,
				},
				{
					q: "How does a playbook differ from a runbook?",
					a: [
						"Playbook: automated workflow",
						"Runbook: manual procedures",
						"Data lake: historical logs",
						"IAM: identity management",
					],
					c: 0,
				},
				{
					q: "What happens during enrichment?",
					a: [
						"Add context and threat intelligence",
						"Collect and correlate events",
						"Contain compromised resources",
						"Review incidents and improve rules",
					],
					c: 0,
				},
				{
					q: "What happens during the Decide stage?",
					a: [
						"Triage and prioritize alerts",
						"Collect and correlate events",
						"Contain and recover systems",
						"Improve rules and playbooks",
					],
					c: 0,
				},
				{
					q: "What is detection engineering?",
					a: [
						"Create and test detection rules",
						"Remove threats and restore systems",
						"Collect and retain logs",
						"Monitor alerts and manage tickets",
					],
					c: 0,
				},
				{
					q: "Why use threat modeling in detection engineering?",
					a: [
						"Identify relevant attacker techniques",
						"Standardize cloud log formats",
						"Plan historical log storage",
						"Deploy containment playbooks",
					],
					c: 0,
				},
				{
					q: "Why is data source mapping important?",
					a: [
						"Confirm required logs are collected",
						"Contain incidents before investigation",
						"Deploy rules without testing",
						"Standardize cloud access policies",
					],
					c: 0,
				},
				{
					q: "What happens during detection testing?",
					a: [
						"Simulate attacks and measure results",
						"Deploy rules without evaluation",
						"Delete logs after normalization",
						"Transfer security duties to providers",
					],
					c: 0,
				},
				{
					q: "What is hypothesis-driven threat hunting?",
					a: [
						"Start with a threat hypothesis",
						"Search known threat indicators",
						"Classify events with machine learning",
						"Monitor only confirmed incidents",
					],
					c: 0,
				},
				{
					q: "How does intelligence-driven hunting work?",
					a: [
						"Guide searches with threat intelligence",
						"Measure analyst workload and response time",
						"Automate workload containment",
						"Segment identities and cloud access",
					],
					c: 0,
				},
				{
					q: "Why is situational awareness useful?",
					a: [
						"Focus on known compromised accounts",
						"Replace log analysis with notifications",
						"Find only known malware signatures",
						"Measure automated response activity",
					],
					c: 0,
				},
				{
					q: "What belongs in IR preparation?",
					a: [
						"Prepare tools, access, and playbooks",
						"Remove threats and restore services",
						"Triage alerts and assess impact",
						"Isolate resources and block traffic",
					],
					c: 0,
				},
				{
					q: "What is incident containment's goal?",
					a: [
						"Isolate resources and revoke credentials",
						"Review gaps and improve procedures",
						"Prepare tools and communication plans",
						"Remove threats and restore services",
					],
					c: 0,
				},
				{
					q: "What happens during eradication and recovery?",
					a: [
						"Remove threats and restore clean systems",
						"Triage alerts and assess scope",
						"Isolate resources and block traffic",
						"Review lessons and update procedures",
					],
					c: 0,
				},
				{
					q: "What does MTTD measure?",
					a: [
						"Time from threat to detection",
						"Time from detection to containment",
						"Daily alert count",
						"Automated response percentage",
					],
					c: 0,
				},
				{
					q: "What does MTTR measure?",
					a: [
						"Time from detection to containment",
						"Time from threat to detection",
						"Share of genuine alerts",
						"Number of techniques detected",
					],
					c: 0,
				},
				{
					q: "What can high daily alert volume indicate?",
					a: [
						"Too many low-quality alerts",
						"Fewer detection events",
						"Fully automated incident response",
						"Complete detection coverage",
					],
					c: 0,
				},
				{
					q: "What does true positive rate measure?",
					a: [
						"Share of alerts that are real",
						"Share of automated responses",
						"Average detection time",
						"Share of ATT&CK techniques detected",
					],
					c: 0,
				},
				{
					q: "What does detection coverage measure?",
					a: [
						"Share of relevant ATT&CK techniques detected",
						"Share of automated responses",
						"Share of genuine alerts",
						"Share of compliant workloads",
					],
					c: 0,
				},
				{
					q: "What is alert fatigue?",
					a: [
						"Low-quality alerts hide real threats",
						"Too few detection events",
						"Manual reviews slow investigations",
						"Too many tools hinder log collection",
					],
					c: 0,
				},
				{
					q: "What is tool sprawl?",
					a: [
						"Too many overlapping tools",
						"Excessive telemetry storage",
						"Too few security analysts",
						"Rapid cloud changes",
					],
					c: 0,
				},
				{
					q: "Why are false positives harmful?",
					a: [
						"Poor rules waste time and trust",
						"Bad log formats block authentication",
						"Automation blocks forensic evidence",
						"Unusual behavior disables SIEM correlation",
					],
					c: 0,
				},
				{
					q: "What is Detection-as-Code's purpose?",
					a: [
						"Version and test detection rules",
						"Replace rules with manual procedures",
						"Collect every cloud log",
						"Move analytics to physical appliances",
					],
					c: 0,
				},
				{
					q: "Which cloud logs should SOCs prioritize?",
					a: [
						"Identity, control plane, data access",
						"Performance, storage, software updates",
						"Productivity, workstation, network use",
						"Hardware, uptime, database maintenance",
					],
					c: 0,
				},
				{
					q: "How does SOAR improve repetitive tasks?",
					a: [
						"Automate routine SOC tasks",
						"Replace monitoring with manual audits",
						"Store and normalize logs",
						"Block high-impact action approvals",
					],
					c: 0,
				},
				{
					q: "Why close the cloud SOC feedback loop?",
					a: [
						"Improve rules and playbooks",
						"Send records to providers",
						"Delete alerts without review",
						"Separate response from detection",
					],
					c: 0,
				},
				{
					q: "How should SOCs handle compromised IAM keys?",
					a: [
						"SIEM detects; SOAR disables key",
						"SOAR gathers logs; SIEM disables key",
						"SIEM updates policy; SOAR normalizes logs",
						"Identify owner and wait",
					],
					c: 0,
				},
				{
					q: "How should SOAR handle exposed storage buckets?",
					a: [
						"Verify alert and open ticket",
						"Collect and normalize storage logs",
						"Disable all identities and storage",
						"Investigate manually using a hypothesis",
					],
					c: 0,
				},
				{
					q: "How should SOCs handle cryptomining containers?",
					a: [
						"Correlate unusual CPU and network activity",
						"Normalize logs and create reports",
						"Disable all identities and credentials",
						"Collect logs and update policies",
					],
					c: 0,
				},
				{
					q: "How should SOCs detect OAuth abuse?",
					a: [
						"Link consent grants to unusual mailbox access",
						"Monitor CPU and container activity",
						"Track password failures and disable accounts",
						"Review storage permissions and normalize logs",
					],
					c: 0,
				},
				{
					q: "What does Zero Trust require?",
					a: [
						"Verify identity, device, and context",
						"Trust users after network login",
						"Require physical security appliances",
						"Trust users until incidents occur",
					],
					c: 0,
				},
				{
					q: "What does Assume Breach emphasize?",
					a: [
						"Assume attackers may already be inside",
						"Prevent every intrusion first",
						"Trust internal traffic",
						"Stop all workloads after suspicious logins",
					],
					c: 0,
				},
				{
					q: "How does SIEM and SOAR support least privilege?",
					a: [
						"Monitor privileges and revoke excess access",
						"Grant additional permissions",
						"Encrypt privileged accounts",
						"Manage network segmentation",
					],
					c: 0,
				},
				{
					q: "Why are micro-segmentation signals useful?",
					a: [
						"Add network and identity signals",
						"Replace identity monitoring with encryption",
						"Block cloud communication monitoring",
						"Turn traffic into compliance evidence",
					],
					c: 0,
				},
				{
					q: "How does generative AI improve SOCs?",
					a: [
						"Assist investigations and suggest playbooks",
						"Replace analysts and IR decisions",
						"Eliminate logs and monitoring",
						"Guarantee genuine alerts",
					],
					c: 0,
				},
				{
					q: "What does XDR convergence accomplish?",
					a: [
						"Unify endpoint, network, identity, and cloud data",
						"Separate endpoint, network, and identity tools",
						"Use separate stores for each tool",
						"Combine deployment and performance monitoring",
					],
					c: 0,
				},
				{
					q: "What is a security data lake's benefit?",
					a: [
						"Open formats enable flexible analytics",
						"Use proprietary storage formats",
						"Automatically delete historical logs",
						"Manually convert logs without integrations",
					],
					c: 0,
				},
				{
					q: "What does autonomous response involve?",
					a: [
						"Automate containment with safeguards",
						"Remove approval for every action",
						"Replace automation with manual steps",
						"Limit automation to low-priority events",
					],
					c: 0,
				},
				{
					q: "What does a cloud-native SOC prioritize?",
					a: [
						"Multi-cloud, identity, serverless security",
						"Physical appliances and isolated networks",
						"Manual logs and fixed infrastructure",
						"Endpoint-only monitoring",
					],
					c: 0,
				},
				{
					q: "How do SOC, SIEM, and SOAR work together?",
					a: [
						"SOC: people and process; SIEM: detection",
						"SOC: log storage; SIEM: containment",
						"SOC: cloud systems; SIEM: authentication",
						"SOC: automated detection; SIEM: scheduling",
					],
					c: 0,
				},
			],
			quiz4: [
				{
					q: "What is the main focus of this lecture?",
					a: [
						"Cloud networking",
						"Cloud databases and managed services",
						"Operating systems",
						"Cloud storage",
					],
					c: 1,
				},
				{
					q: "What is a benefit of managed cloud databases?",
					a: [
						"They eliminate all costs",
						"They require no applications",
						"They replace every database administrator",
						"They automate backups and maintenance",
					],
					c: 3,
				},
				{
					q: "Which database category supports flexible schemas?",
					a: [
						"Relational databases",
						"NoSQL databases",
						"Distributed file systems",
						"Traditional SQL databases",
					],
					c: 1,
				},
				{
					q: "What does atomicity guarantee in ACID?",
					a: [
						"Transactions execute quickly",
						"Data is permanently stored",
						"Transactions fully complete or roll back",
						"Only one user can access data",
					],
					c: 2,
				},
				{
					q: "What does vertical scaling involve?",
					a: [
						"Adding database servers",
						"Distributing data across regions",
						"Adding replicas",
						"Upgrading an existing server",
					],
					c: 3,
				},
				{
					q: "Which database type is commonly used for complex joins?",
					a: [
						"Key-value databases",
						"Relational databases",
						"Document databases",
						"Graph databases",
					],
					c: 1,
				},
				{
					q: "Which database type is commonly used for real-time leaderboards?",
					a: [
						"Relational databases",
						"Graph databases",
						"Key-value stores",
						"File systems",
					],
					c: 2,
				},
				{
					q: "What does NewSQL combine?",
					a: [
						"File storage and caching",
						"Documents and graph queries",
						"Local servers and backups",
						"SQL transactions and horizontal scalability",
					],
					c: 3,
				},
				{
					q: "What does partition tolerance mean in the CAP theorem?",
					a: [
						"The system operates during network partitions",
						"It prevents duplicate records",
						"It always returns newest data",
						"It increases storage automatically",
					],
					c: 0,
				},
				{
					q: "Which AWS service provides managed MySQL and PostgreSQL?",
					a: [
						"Amazon Neptune",
						"Amazon RDS",
						"Amazon DynamoDB",
						"Amazon Timestream",
					],
					c: 1,
				},
				{
					q: "Which AWS service provides a managed graph database?",
					a: [
						"Amazon RDS",
						"Amazon Aurora",
						"Amazon Neptune",
						"Amazon Keyspaces",
					],
					c: 2,
				},
				{
					q: "Which Azure service supports globally distributed multi-model databases?",
					a: [
						"Azure SQL Database",
						"Azure Cache for Redis",
						"Azure Synapse",
						"Azure Cosmos DB",
					],
					c: 3,
				},
				{
					q: "Which Google Cloud service provides a globally distributed relational database?",
					a: ["Cloud Spanner", "Cloud SQL", "Firestore", "Memorystore"],
					c: 0,
				},
				{
					q: "What is sharding used for?",
					a: [
						"Encrypting connections",
						"Creating backups",
						"Splitting data across nodes",
						"Reducing database users",
					],
					c: 2,
				},
				{
					q: "Which consistency model guarantees the latest committed write?",
					a: [
						"Eventual consistency",
						"Session consistency",
						"Bounded staleness",
						"Strong consistency",
					],
					c: 3,
				},
				{
					q: "What is the purpose of a Multi-AZ deployment?",
					a: [
						"Providing automatic failover",
						"Reducing storage costs",
						"Improving query complexity",
						"Replacing backups",
					],
					c: 0,
				},
				{
					q: "What should influence the choice of a cloud database?",
					a: [
						"Server brand",
						"Data model and access patterns",
						"Language popularity",
						"Available region count",
					],
					c: 1,
				},
				{
					q: "What does ACID stand for?",
					a: [
						"Atomicity, Consistency, Isolation, Durability",
						"Access, Control, Integration, Distribution",
						"Availability, Consistency, Indexing, Deployment",
						"Atomicity, Connectivity, Isolation, Data",
					],
					c: 0,
				},
				{
					q: "What does SQL stand for?",
					a: [
						"Structured Query Language",
						"Standard Question Logic",
						"System Query Listing",
						"Sequential Query Language",
					],
					c: 0,
				},
				{
					q: "What does NoSQL generally mean?",
					a: [
						"Network Operating System Query Language",
						"Not Only SQL",
						"Non-Organized Storage Query Logic",
						"New Object Storage Language",
					],
					c: 1,
				},
			],
			finalExam: {
				Week7_Thursday: [
					// Slide 1 - Cloud Databases: Security, Operations & Advanced Patterns
					{
						q: "What does cloud DB operation require?",
						a: [
							"Security, access, monitoring, costs, recovery",
							"Manual server maintenance",
							"Apps manage cloud infrastructure",
							"No scaling without extra hardware",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 2 - Learning Objectives
					{
						q: "Which metrics define DB recovery?",
						a: [
							"RTO and RPO",
							"Input/Output Operations Per Second (IOPS) and database query latency",
							"CPU utilization and available database storage capacity",
							"Identity and Access Management (IAM) and Role-Based Access Control (RBAC)",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Shared Responsibility for Databases
					{
						q: "Who manages DB permissions?",
						a: [
							"Customer",
							"Cloud provider",
							"Cloud provider",
							"Hardware manufacturer",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Although a cloud provider may maintain automated backup infrastructure, the customer must configure retention requirements and test restoration procedures", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Encryption at Rest & in Transit
					{
						q: "What protects data in transit?",
						a: [
							"TLS",
							"TDE",
							"Storage tiering",
							"Role-Based Access Control (RBAC)",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Identity & Access Control
					{
						q: "Which principle governs its DB permissions?",
						a: [
							"Least Privilege",
							"Full Administrative Access",
							"Shared Credentials",
							"Public Authentication",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["DDL changes structure; DML changes records", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Network Security for Databases
					{
						q: "Best DB network setup?",
						a: [
							"Private app-to-DB network; block public access",
							"Public customer access to DB",
							"Expose DB on public subnet",
							"Allow all external DB connections",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A Bastion Host or AWS Systems Manager Session Manager can provide controlled administrative access to private DB resources", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Backup Strategies
					{
						q: "Which backup enables point-in-time recovery?",
						a: [
							"Point-in-Time Recovery (PITR)",
							"Storage Tiering",
							"Connection Pooling",
							"Read Scaling",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A BACPAC file packages a DB's schema and data into a single file, while a DB dump commonly contains exported SQL statements or data", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Disaster Recovery Patterns
					{
						q: "Best recovery pattern?",
						a: [
							"Multi-Region Active",
							"Backup and Restore",
							"Pilot Light",
							"Warm Standby",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Monitoring & Observability
					{
						q: "Which metric should be investigated?",
						a: [
							"Replication lag",
							"Storage throughput",
							"CPU utilization",
							"Connection count",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An alerting strategy should distinguish between different incident severities and route alerts to the appropriate technical staff", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Performance Tuning Essentials
					{
						q: "How can email searches be optimized?",
						a: [
							"Index the email column",
							"Remove frequently used indexes so the database has fewer structures to maintain",
							"Increase the number of application passwords so more users can access the database",
							"Move all customer records into object storage to avoid using relational database tables",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Connection pooling reduces the overhead of repeatedly opening and closing DB connections by maintaining reusable connections", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Cost Optimization Levers
					{
						q: "Which pricing approach could reduce its cloud expenditure?",
						a: [
							"Reserved Instances or Savings Plans",
							"On-Demand Capacity",
							"Cross-Region Replication",
							"Manual Snapshots",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Serverless Database Patterns
					{
						q: "Which service option is particularly suited to this workload?",
						a: [
							"DynamoDB On-Demand",
							"permanently oversized relational instance",
							"manual snapshot schedule",
							"fixed storage archive",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Multi-Region & Global Databases
					{
						q: "Which DB service uses a primary region and secondary regions, where the primary normally handles writes and secondary regions can support reads and disaster recovery?",
						a: [
							"Amazon Aurora Global Database",
							"Amazon DynamoDB Global Tables",
							"Google Cloud Spanner",
							"Azure Cosmos DB Serverless",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Multi-region DB architectures can introduce additional costs through replicated storage and cross-region data transfers", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Advanced Migration Techniques
					{
						q: "Which technique supports this?",
						a: [
							"Continuous Replication using Change Data Capture (CDC) to transfer new and modified records",
							"Storage Tiering to move older records into lower-cost archival storage",
							"Connection Pooling to maintain reusable connections between applications and databases",
							"Role-Based Access Control to assign permissions to users based on their responsibilities",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["During a blue-green cutover, the new environment is prepared and tested while the existing production environment continues serving users before traffic is redirected", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Compliance & Data Governance
					{
						q: "Which governance consideration applies?",
						a: [
							"Data residency",
							"Connection pooling",
							"Query optimization",
							"Read scaling",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Access reviews help Orgs identify users or applications that no longer require permissions to production databases", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Common Failure Modes & Mitigations
					{
						q: "Which mitigation best matches best practice?",
						a: [
							"Configure storage auto-growth, monitor free space, and clean up unnecessary data where appropriate",
							"Increase database connection pooling and remove all storage monitoring alerts",
							"Disable database backups and move all application requests to read replicas",
							"Rotate database credentials and increase the number of administrative accounts",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["where possible", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Operational Runbooks to Maintain
					{
						q: "Which operational runbook should be followed?",
						a: [
							"Point-in-Time Restore",
							"Credential Rotation",
							"Scaling Up or Down",
							"Maintenance Windows",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["who to contact, which metrics to examine, how to investigate the problem, and how to verify recovery", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Database Security Checklist
					{
						q: "Which combination of controls best matches the DB security checklist?",
						a: [
							"Encryption at rest, enforced TLS, private network access, least-privilege permissions, audit logging, and tested backups",
							"Public database access, shared administrator accounts, unencrypted connections, and manually maintained credentials",
							"Automatic scaling, storage tiering, read replicas, query caching, and reserved pricing commitments",
							"Blue-green deployment, schema conversion, continuous replication, and application feature flags",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Recommended Observability Stack
					{
						q: "Which observability capability is most appropriate?",
						a: [
							"Distributed tracing",
							"Storage tiering",
							"Database snapshots",
							"Role-Based Access Control",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Central logging and SIEM systems can help correlate DB authentication events with unusual activity from other app components", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Common Anti-Patterns to Avoid
					{
						q: "Which anti-pattern does this represent?",
						a: [
							"Using shared administrator accounts instead of assigning appropriate individual permissions",
							"Using separate database roles for application and administrative responsibilities",
							"Using private endpoints to restrict database access to approved networks",
							"Using automated backups with documented restoration procedures",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Over-relying on vertical scaling can be problematic because increasing the size of a DB instance does not necessarily address every performance issue", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Emerging Trends
					{
						q: "Which emerging DB technology is particularly relevant to Retrieval-Augmented Generation (RAG) applications?",
						a: [
							"Vector databases",
							"Relational snapshots",
							"Connection proxies",
							"Storage archives",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["FinOps for data focuses on managing and optimizing cloud expenditure associated with data and DB services", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Illustrative Architecture Patterns
					{
						q: "Which architecture best matches the lecture's example?",
						a: [
							"time-series database for incoming measurements, object storage for raw data, and an analytics warehouse for reporting",
							"relational database for all measurements, a payment gateway for raw data, and a cache for long-term reporting",
							"document database for all measurements, a database proxy for archival storage, and a snapshot for analytics",
							"global relational database for all measurements, a web server for archival storage, and a queue for reporting",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The financial-system example uses a relational DB, Multi-AZ deployment, cross-region disaster recovery, and strict encryption", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Summary
					{
						q: "Which statement best summarizes the lecture's approach to secure and reliable cloud DB operation?",
						a: [
							"It requires appropriate security controls, tested recovery plans, continuous monitoring, optimization, and operational discipline",
							"It primarily requires choosing the largest available database instance and allowing the provider to manage everything",
							"It depends on eliminating backups and relying exclusively on multi-region replication for recovery",
							"It requires using serverless databases for every workload and avoiding traditional database architectures",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Serverless and multi-region architectures provide flexibility, but they can also introduce additional costs, consistency concerns, latency, and operational complexity", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Next Steps & Resources
					{
						q: "Which combination of actions is recommended as a practical starting point for operating a cloud DB securely?",
						a: [
							"Enable encryption, restrict public access, configure automated backups, and establish monitoring dashboards",
							"Disable encryption, allow unrestricted access, remove backups, and avoid collecting database metrics",
							"Replace all database roles with shared accounts and postpone monitoring until an incident occurs",
							"Use only manual snapshots, public endpoints, and fixed database capacity for every workload",
						],
						c: 0,
					},
				],
				Week8_Tuesday: [
					// Slide 1 - DevOps & CI/CD Foundations in the Cloud
					{
						q: "Goal of connecting software development and operations in a cloud?",
						a: [
							"To make software delivery more automated, repeatable, scalable, and observable",
							"To allow development teams to work independently from operations teams",
							"To replace application testing with cloud-based deployment services",
							"To reduce the need for version control and infrastructure management",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["DevOps treats building and operating software as connected activities rather than completely separate processes", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - What is DevOps?
					{
						q: "What does shared ownership mean in a DevOps environment?",
						a: [
							"Only operations staff are responsible for application reliability",
							"Development teams are responsible for features",
							"Everyone involved contributes to reliability and user outcomes",
							"Business teams make technical decisions without involving developers",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["DevOps encourages collaboration between development, operations, security, and business teams", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Core DevOps Principles
					{
						q: "What does the DevOps principle of 'shift left' involve?",
						a: [
							"Moving security, testing, and quality checks earlier in the development lifecycle",
							"Moving application deployment to the final stage of development",
							"Reducing the number of automated tests before production",
							"Separating security responsibilities from development activities",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Infrastructure as Code involves defining infrastructure through version-controlled files or templates", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Why DevOps Thrives in the Cloud
					{
						q: "How do elastic cloud resources support DevOps workflows?",
						a: [
							"They require teams to maintain permanent build machines for every project",
							"They allow build agents and test environments to be created when needed",
							"They prevent pipelines from deploying applications across multiple regions",
							"They eliminate the need to monitor infrastructure usage and costs",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The cloud's pay-as-you-go model can align costs with actual pipeline usage and compute time", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Continuous Integration, Continuous Delivery, and Continuous Deployment
					{
						q: "What is the main difference between continuous delivery and continuous deployment?",
						a: [
							"Continuous delivery requires manual testing",
							"Continuous delivery keeps software releasable",
							"Continuous delivery only builds software",
							"Continuous delivery deploys every change to production",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Continuous deployment releases qualifying changes to production without requiring a human approval gate", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - CI/CD Pipeline Stages
					{
						q: "Which sequence correctly represents the five main stages of a CI/CD pipeline?",
						a: [
							"Build",
							"Source, Test, Build, Deploy, Artifact",
							"Source, Build, Test, Artifact, Deploy",
							"Test",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The artifact stage stores the packaged output that can be promoted to later environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Source Control & Pipeline Triggers
					{
						q: "Which is an example of an event-driven pipeline trigger?",
						a: [
							"developer manually editing a local configuration file",
							"scheduled event or a pull request being created",
							"application displaying a message to an end user",
							"cloud server remaining active without receiving changes",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Protected branches can require code reviews, successful status checks, and signed commits before accepting changes", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Build Stage Deep Dive
					{
						q: "Purpose of dependency lock files during the build stage?",
						a: [
							"To prevent developers from adding new application features",
							"To ensure builds use consistent dependency versions across environments",
							"To automatically deploy completed builds to production",
							"To remove external libraries before application compilation",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Ephemeral build agents are temporary cloud-hosted runners that can be created when needed and removed after a job", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Automated Testing in the Pipeline
					{
						q: "Which automated test examines interactions between app components and external systems?",
						a: [
							"Unit testing",
							"Performance testing",
							"Integration testing",
							"End-to-end testing",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Static app Security Testing (SAST) examines source code for potential security weaknesses without requiring the app to run", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Artifact Management
					{
						q: "Why should artifacts remain immutable as they move through different environments?",
						a: [
							"To ensure the same versioned package that passed testing is used during deployment",
							"To allow each environment to modify the package independently",
							"To prevent teams from retrieving previously released application versions",
							"To automatically update dependencies whenever an artifact is deployed",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["NuGet, npm, PyPI, and Maven are examples of package registries or package management ecosystems", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Deployment Strategies
					{
						q: "Which deployment strategy sends a small percentage of traffic to a new app version before increasing its exposure?",
						a: ["Rolling update", "Recreate", "Blue-green", "Canary"],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["which can cause downtime", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Cloud-Native CI/CD Platforms
					{
						q: "Which group contains only platform-agnostic CI/CD tools listed in the lecture?",
						a: [
							"CodePipeline, CodeBuild, and CodeDeploy",
							"Cloud Build, Cloud Deploy, and Artifact Registry",
							"GitHub Actions, GitLab CI, Jenkins, and CircleCI",
							"Azure DevOps, Azure Pipelines, and Container Apps",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["AWS CodePipeline, CodeBuild, and CodeDeploy are examples of services associated with AWS CI/CD", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Infrastructure as Code (IaC)
					{
						q: "What does idempotent apply mean when managing infrastructure?",
						a: [
							"Every deployment creates a completely new set of resources",
							"Repeatedly applying the same configuration converges on the same desired state",
							"Infrastructure changes can only be performed manually",
							"Applying infrastructure code permanently prevents future configuration changes",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Drift detection identifies differences between the infrastructure defined in code and the infrastructure that actually exists", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Containers in the CI/CD Pipeline
					{
						q: "What is a benefit of using multi-stage container builds?",
						a: [
							"They allow different application versions to share one running container",
							"They keep the final image smaller by excluding unnecessary build tools",
							"They eliminate the need to test container images before deployment",
							"They require every environment to use a different container image",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Using the same container image in development, testing, staging, and production helps reduce environment differences", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Deploying to Kubernetes
					{
						q: "What is the primary role of GitOps controllers such as Argo CD and Flux?",
						a: [
							"To compile application source code into executable binaries",
							"To scan application dependencies for known security vulnerabilities",
							"To reconcile the running cluster state with configuration stored in Git",
							"To replace Kubernetes manifests with manually configured resources",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Kubernetes resource requests and limits help prevent one workload from consuming excessive resources and affecting others", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Environment Promotion Path
					{
						q: "Purpose of the staging environment in the promotion path?",
						a: [
							"To provide a production-like environment for final release validation",
							"To allow developers to make rapid changes without automated testing",
							"To replace integration testing with manual code reviews",
							"To serve as the permanent location for application source code",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The production environment should use a controlled release process with monitoring and rollback readiness", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Secrets in CI/CD Pipelines
					{
						q: "Why are short-lived credentials preferred over long-lived static keys in CI/CD pipelines?",
						a: [
							"They allow pipeline roles to avoid using permissions entirely",
							"They reduce the period during which a stolen credential can be misused",
							"They remove the need for secret managers and access auditing",
							"They allow credentials to be stored directly in source repositories",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Least privilege means that each pipeline role should receive only the permissions required for its particular stage", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Observability & Feedback Loops
					{
						q: "What does lead time for changes measure as a DORA metric?",
						a: [
							"percentage of deployments that cause incidents",
							"number of times a pipeline successfully runs each day",
							"time between a code commit and its production deployment",
							"average time required to restore a failed cloud server",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Change failure rate measures the percentage of deployments that result in incidents or other failures", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Common Pipeline Patterns
					{
						q: "Purpose of matrix builds in a CI/CD pipeline?",
						a: [
							"To test software across multiple operating systems, languages, or runtime versions",
							"To deploy the same application to several production regions simultaneously",
							"To combine multiple repositories into a single source-control branch",
							"To separate infrastructure configuration from application source code",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Monorepo pipelines can use path-based triggers to run only the relevant builds and tests when specific parts of a repository change", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Security Foundations for Pipelines
					{
						q: "Purpose of signing commits and container images in a secure pipeline?",
						a: [
							"To reduce the size of application packages before deployment",
							"To verify the integrity and origin of source changes and resulting packages",
							"To automatically remove credentials from all pipeline environments",
							"To ensure that every deployment uses a different artifact version",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["what happened during builds and deployments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - CI/CD Best Practices
					{
						q: "What does the recommendation to 'fail loudly and early' mean for a CI/CD pipeline?",
						a: [
							"Allowing failed tests to continue so later stages can finish",
							"Stopping the pipeline when a required quality gate fails",
							"Disabling automated checks when a deployment deadline approaches",
							"Waiting until production to identify application quality problems",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Treating the pipeline as a product means assigning ownership to it, testing it, monitoring it, and improving it over time", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Common Challenges & Pitfalls
					{
						q: "What is secret sprawl in a software delivery environment?",
						a: [
							"use of temporary credentials instead of permanent access keys",
							"process of automatically rotating credentials after deployment",
							"Credentials becoming scattered across repositories, files, tools, and systems",
							"practice of restricting secret access to authorized pipeline stages",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Environment drift occurs when manual changes or inconsistent configurations cause environments such as staging and production to diverge", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Key Takeaways
					{
						q: "Which statement best summarizes the relationship between DevOps and automation?",
						a: [
							"DevOps is primarily a collection of tools that replaces team collaboration",
							"DevOps combines organizational culture and automation to improve software delivery",
							"DevOps focuses on deployment speed while leaving reliability to operations teams",
							"DevOps eliminates the need for security and observability once a pipeline exists",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Infrastructure as Code and containers help make environments more reproducible and reduce differences between development, testing, and production", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Summary & Next Steps
					{
						q: "Which assessment of this statement is correct?",
						a: ["The CI/CD pipeline model follows the stages of source, build, test, artifact, and deploy", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				Week9_Tuesday: [
					// Slide 1 - Multi-Cloud Architecture Fundamentals
					{
						q: "What does multi-cloud architecture involve?",
						a: [
							"Using multiple private data centres managed by one organization",
							"Using two or more public cloud providers as part of an IT environment",
							"Combining several applications within a single cloud provider",
							"Moving all organizational workloads from public clouds to on-premises systems",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Adopting multiple cloud providers requires coordination of app design, identity, networking, data placement, and costs", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 2 - Learning Objectives
					{
						q: "Which assessment of this statement is correct?",
						a: ["The decision framework includes assessing business drivers, mapping workloads, selecting patterns, defining boundaries, and validating the design", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - What Is Multi-Cloud?
					{
						q: "Which characteristic best distinguishes a multi-cloud?",
						a: [
							"It deliberately uses multiple public cloud providers for applications and services",
							"It combines a private data centre with a single public cloud provider",
							"It requires every application component to operate across all providers",
							"It uses only provider-independent infrastructure and management services",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Multi-Cloud vs. Hybrid Cloud vs. Poly-Cloud
					{
						q: "What is the primary distinction between hybrid cloud and multi-cloud?",
						a: [
							"Hybrid cloud uses several public providers",
							"Hybrid cloud selects specialized services",
							"Hybrid cloud combines public cloud with private or on-premises infrastructure",
							"Hybrid cloud requires separate providers for compute, analytics, and databases",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Poly-cloud emphasizes selecting different cloud providers for their specialized services and capabilities", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Drivers for Multi-Cloud Adoption
					{
						q: "Why might Org adopt a second cloud provider after a merger or acquisition?",
						a: [
							"To ensure that both organizations use identical management consoles",
							"To avoid migrating or immediately consolidating inherited cloud environments",
							"To eliminate the need for shared security and governance policies",
							"To guarantee that all applications become portable between providers",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cost optimization through multi-cloud should consider networking, data transfers, training, licensing, and operational effort in addition to compute prices", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Business Benefits
					{
						q: "What must Org have for multi-cloud to provide meaningful resilience during a provider outage?",
						a: [
							"Separate billing accounts and independent cloud management consoles",
							"Applications deployed on different providers without shared dependencies",
							"Replicated data, tested recovery procedures, sufficient capacity, and working connectivity",
							"Identical infrastructure configurations without automated failover procedures",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Using multiple cloud providers can improve negotiation power by giving Org alternatives when discussing prices and contract terms", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Technical Benefits
					{
						q: "How can technology diversity benefit a multi-cloud?",
						a: [
							"It guarantees that all cloud providers will experience identical failures",
							"It reduces reliance on one technology ecosystem and can reduce correlated failure modes",
							"It ensures that every application uses the same provider-specific database",
							"It eliminates the need for staff to understand different cloud platforms",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Containers, Infrastructure as Code, and well-defined APIs can support migration flexibility, but they do not guarantee complete portability", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Challenges of Multi-Cloud
					{
						q: "What does identity sprawl refer to in a multi-cloud?",
						a: [
							"duplication of application data across multiple geographic regions",
							"use of several network connections between cloud providers",
							"separate management of users, roles, service accounts, and credentials across providers",
							"process of distributing application traffic between multiple cloud environments",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Using multiple providers can increase the security surface because there are more accounts, interfaces, configurations, and network paths to protect", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Core Architectural Patterns
					{
						q: "Which architectural pattern provides additional cloud capacity when demand exceeds the primary environment's available capacity?",
						a: [
							"Active-passive",
							"Distributed data",
							"Service abstraction",
							"Cloud bursting",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An active-passive architecture normally uses one cloud for production traffic and maintains another as a standby recovery environment", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Active-Active Architecture
					{
						q: "What is a major trade-off associated with synchronous data consistency in an active-active architecture?",
						a: [
							"It can improve consistency but introduce latency because changes may need confirmation across systems",
							"It eliminates the need for network communication between cloud environments",
							"It allows replicas to remain permanently inconsistent without affecting applications",
							"It reduces the need to coordinate application deployments across providers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An active-active architecture can use a global load balancer to distribute requests across multiple cloud environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Active-Passive and Disaster Recovery Patterns
					{
						q: "Which disaster recovery approach keeps only essential core services running in the recovery environment until additional resources are needed?",
						a: [
							"Hot standby",
							"Warm standby",
							"Pilot light",
							"Backup and restore",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A hot standby is generally more expensive than a pilot-light design because more resources are kept provisioned and ready for failover", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Cloud Bursting Pattern
					{
						q: "Which situation is particularly suitable for cloud bursting?",
						a: [
							"system that requires all data to remain permanently within one isolated environment",
							"retailer that needs temporary additional computing capacity during a seasonal sales peak",
							"application that cannot operate outside its primary cloud under any circumstances",
							"workload that must maintain identical resource consumption throughout the year",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cold-start latency can occur when additional resources in a secondary cloud take time to start and become ready during peak demand", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Data Gravity and Placement
					{
						q: "What does the concept of data gravity suggest when designing a multi-cloud architecture?",
						a: [
							"Large datasets should always be copied to every available cloud provider",
							"Applications should be distributed evenly regardless of where their data is stored",
							"Compute resources may be more efficiently moved closer to large datasets",
							"Data should be placed according to compute pricing rather than network requirements",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Egress costs can become a significant part of total cost of ownership when large amounts of data are transferred between cloud providers", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Network Architecture Considerations
					{
						q: "Purpose of a transit gateway in a multi-cloud network architecture?",
						a: [
							"To provide a centralized routing hub that simplifies connections between networks",
							"To encrypt application data before it is stored in cloud databases",
							"To automatically synchronize user identities between cloud providers",
							"To replace global DNS services with direct application connections",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Zero-trust networking assumes that users, devices, and services should be authenticated and authorized rather than trusted automatically because of their network location", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Identity Across Clouds
					{
						q: "What is the primary purpose of identity federation in a multi-cloud?",
						a: [
							"To create separate permanent credentials for every cloud provider",
							"To allow users to authenticate through a central identity provider and access approved resources",
							"To remove role-based access control from individual cloud environments",
							"To synchronize application databases between different providers",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Workload identity federation can allow applications and automated services to access resources in another cloud without storing permanent credentials in their code", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Connectivity Options
					{
						q: "What is a characteristic of site-to-site VPN connectivity compared with dedicated interconnect services?",
						a: [
							"It uses private fiber links with guaranteed predictable network performance",
							"It requires colocation facilities and telecommunications partners in every deployment",
							"It creates encrypted tunnels over the public internet, often with variable latency",
							"It provides application-level identity and traffic management independently of networking",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Service meshes and sidecars operate at the app layer and can provide service-to-service security, identity, and traffic management", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Service Abstraction Layers
					{
						q: "Which service abstraction layer provides a common entry point for clients while hiding some differences between backend cloud services?",
						a: [
							"Infrastructure as Code",
							"API gateways",
							"Container orchestration",
							"Platform engineering",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Kubernetes and containers can improve workload portability, but provider-specific storage, networking, identity, and managed services may still limit portability", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Common Multi-Cloud Use Cases
					{
						q: "Which example best represents a multi-cloud data analytics use case?",
						a: [
							"Keeping all application processing and data storage within one provider",
							"Moving every operational database into a private data centre",
							"Using a second provider exclusively to manage employee authentication",
							"Storing operational data in one cloud and processing it with specialized analytics services in another",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Regulatory partitioning can involve separating workloads into cloud environments that meet different regulatory requirements", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Industry Examples
					{
						q: "Why might a healthcare org use a sovereign or regional cloud for patient information?",
						a: [
							"To ensure that sensitive information meets applicable jurisdictional privacy and security requirements",
							"To avoid using specialized analytics or artificial intelligence services",
							"To eliminate the need to govern copies, backups, and derived information",
							"To make patient information available without access restrictions across providers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Media and streaming Orgs may use multiple CDNs, cloud platforms, and encoding services to improve content distribution and processing", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Decision Framework
					{
						q: "what should Org evaluate?",
						a: [
							"Only the purchase price and licensing model of each cloud provider",
							"Business criticality, data sensitivity, latency requirements, dependencies, and recovery needs",
							"number of cloud accounts required to distribute administrative responsibilities",
							"Which provider has the largest collection of services available to developers",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The validation stage involves piloting the design and measuring factors such as total cost of ownership, performance, security, and recovery capability", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Anti-Patterns to Avoid
					{
						q: "What is the lowest-common-denominator anti-pattern?",
						a: [
							"Selecting the most specialized service available from each cloud provider",
							"Allowing teams to create cloud accounts without centralized approval",
							"Restricting architecture to features available across every provider, potentially sacrificing useful capabilities",
							"Using separate monitoring systems without coordinating operational processes",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Ignoring egress costs can cause a multi-cloud architecture to become significantly more expensive than expected, even when compute prices appear low", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Governance Considerations
					{
						q: "What is the role of a Cloud Center of Excellence (CCoE)?",
						a: [
							"To centralize all application development within one cloud provider",
							"To define cloud standards, approved patterns, guidance, and organizational guardrails",
							"To replace provider-specific identity and network management services",
							"To approve individual application code changes without reviewing infrastructure",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Showback makes cloud costs visible to responsible teams without necessarily transferring the financial charge to them", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Cost Management Basics
					{
						q: "Purpose of right-sizing cloud resources?",
						a: [
							"Selecting compute and storage capacity that better matches actual workload requirements",
							"Increasing resource capacity to handle the highest possible demand at all times",
							"Moving all workloads to the provider with the lowest advertised compute price",
							"Replacing cost dashboards with manual reviews of individual cloud invoices",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Spot or preemptible instances are suitable for workloads such as certain batch-processing tasks that can tolerate interruptions", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Best Practices Overview
					{
						q: "Why should Org unify identity across its cloud providers?",
						a: [
							"To ensure every user receives identical administrative permissions",
							"To eliminate the need for authentication when accessing internal resources",
							"To provide consistent authentication, authorization, role design, and access controls",
							"To prevent applications from using provider-specific services and APIs",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Centralized observability combines metrics, logs, and traces to help teams understand system health and investigate problems across cloud environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Summary and Next Steps
					{
						q: "Which assessment of this statement is correct?",
						a: ["Identity, networking, observability, governance, and cost management are important shared concerns in multi-cloud environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				Week9_Thursday: [
					// Slide 1 - Multi-Cloud Architecture Implementation & Operations
					{
						q: "What is the main focus of multi-cloud implementation and operations?",
						a: [
							"Using multiple providers while coordinating portability, security, governance, and operations",
							"Moving all organizational workloads into one standardized cloud environment",
							"Replacing cloud-native services with manually managed infrastructure",
							"Separating application development from infrastructure and security management",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Successful multi-cloud operations require more than simply deploying workloads to multiple cloud providers", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - Designing for Portability
					{
						q: "Why should app state be kept outside the compute layer when designing portable workloads?",
						a: [
							"To ensure application instances can be replaced without losing persistent data",
							"To prevent applications from using databases or external storage services",
							"To make every application instance responsible for its own permanent data",
							"To ensure application state is stored within provider-specific container images",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Externalizing configuration through environment variables, config maps, and secret managers can help applications run across different environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Designing for Portability
					{
						q: "Purpose of using the same container image across Cloud A, Cloud B, and a private cloud?",
						a: [
							"To ensure each environment uses identical infrastructure and networking services",
							"To allow application logic to be deployed consistently while environment-specific configuration is supplied separately",
							"To eliminate the need for external databases and object storage",
							"To require every provider to use the same proprietary container platform",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A portable app separates business logic from provider-specific infrastructure and keeps persistent state outside replaceable compute resources", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Containers & Kubernetes Federation
					{
						q: "What is a major advantage of using a multi-cluster federation approach instead of one Kubernetes cluster spanning multiple clouds?",
						a: [
							"It removes the need for workload placement and service discovery",
							"It guarantees that every cluster shares the same physical network",
							"It provides stronger isolation and independent scaling across clusters",
							"It eliminates coordination requirements between cloud environments",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A single Kubernetes cluster spanning multiple clouds can introduce networking and latency complexity because nodes communicate across provider boundaries", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Infrastructure as Code Across Clouds
					{
						q: "Which tool uses a Kubernetes-native control plane to provision and manage infrastructure across different providers?",
						a: ["Crossplane", "CloudFormation", "OpenTelemetry", "Prometheus"],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A shared IaC module strategy can provide common abstractions while still allowing provider-specific extensions when necessary", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - CI/CD for Multi-Cloud
					{
						q: "Purpose of environment promotion in a unified multi-cloud CI/CD pipeline?",
						a: [
							"To rebuild application artifacts separately for every deployment environment",
							"To allow developers to bypass testing when deploying to secondary providers",
							"To maintain a consistent progression from development through testing and production",
							"To prevent the same approved artifact from being used across multiple environments",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["GitOps stores declarative desired state in version control and synchronizes that state with the corresponding cloud environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Data Management Strategies
					{
						q: "What is a major concern when using asynchronous data replication across cloud providers?",
						a: [
							"Replicas must always update simultaneously before any write can complete",
							"Replicas may temporarily contain different data, requiring conflict resolution",
							"Data cannot be transferred between databases that use different regions",
							"Applications must stop processing requests whenever a replication event occurs",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Partitioning data by region or sovereignty can help Orgs satisfy data placement requirements and reduce unnecessary cross-cloud operations", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Consistency Models
					{
						q: "Which consistency model ensures that a user can immediately see their own updates, even if other replicas have not fully converged?",
						a: [
							"Strong consistency",
							"Eventual consistency",
							"Causal consistency",
							"Read-your-writes consistency",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Strong consistency generally provides immediate agreement between readers but can introduce additional latency and cost in distributed environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Observability Across Clouds
					{
						q: "What does distributed tracing provide in a multi-cloud?",
						a: [
							"way to follow requests as they move through services across different clouds",
							"method of automatically replicating application databases between providers",
							"centralized system for provisioning cloud accounts and infrastructure",
							"way to replace application logs with aggregated billing information",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Consistent labels, trace IDs, and service maps help correlate monitoring information across different cloud environments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Security Architecture
					{
						q: "Purpose of combining CSPM and CWPP solutions in a multi-cloud security architecture?",
						a: [
							"To manage application releases and distribute container images",
							"To monitor cloud configuration posture and protect running workloads",
							"To synchronize databases and resolve conflicts between replicas",
							"To allocate cloud spending and generate cost forecasts",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A centralized key management strategy can coordinate encryption governance while still using provider-specific key stores", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Zero Trust in Multi-Cloud
					{
						q: "What does the principle of 'deny by default' mean in a zero-trust architecture?",
						a: [
							"All services within the same cloud network are automatically trusted",
							"Only external users must authenticate before accessing applications",
							"Communication is blocked unless it has been explicitly authorized",
							"Network access is granted permanently after a user successfully signs in",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Zero trust relies on continuous verification, least-privilege access, and identity-based decisions rather than automatically trusting network location", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Policy as Code
					{
						q: "Purpose of tools such as Checkov, tfsec, and Terrascan?",
						a: [
							"To identify infrastructure configuration and security violations before deployment",
							"To synchronize application databases between different cloud providers",
							"To automatically distribute user requests across multiple cloud regions",
							"To collect distributed traces from running application containers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Open Policy Agent and Gatekeeper can evaluate policies during Kubernetes admission and runtime operations", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Landing Zones & Control Planes
					{
						q: "What is a landing zone in a multi-cloud architecture?",
						a: [
							"temporary environment used exclusively for application performance testing",
							"pre-configured cloud foundation containing security, identity, networking, and governance controls",
							"centralized database that stores copies of all cloud provider configurations",
							"deployment environment that allows teams to bypass organizational policies",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An account factory can automate the creation of new cloud accounts or projects using approved templates and configurations", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Service Mesh in Multi-Cloud
					{
						q: "Which feature allows a service mesh to authenticate both communicating services and encrypt their traffic?",
						a: [
							"DNS-based routing",
							"Connection pooling",
							"Mutual TLS (mTLS)",
							"Database replication",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Service meshes can provide traffic shaping, retries, observability, and policy enforcement, but they also introduce operational complexity and resource overhead", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - API Gateways & Traffic Management
					{
						q: "How can an API gateway support a consistent developer experience in a multi-cloud architecture?",
						a: [
							"By requiring clients to connect directly to provider-specific backend services",
							"By providing a common external interface while routing requests to different cloud backends",
							"By storing all application data within the gateway instead of backend services",
							"By preventing different cloud environments from using separate application services",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Weighted routing can gradually direct a percentage of requests toward a new deployment or cloud", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Disaster Recovery & Business Continuity
					{
						q: "What does Recovery Point Objective (RPO) measure?",
						a: [
							"Maximum data-loss window",
							"maximum time required to restore an application after disruption",
							"amount of computing capacity reserved in a secondary cloud",
							"time required to detect a failure and begin a failover process",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Performance Optimization
					{
						q: "Why is data locality important in a multi-cloud architecture?",
						a: [
							"It ensures every application uses the same database provider",
							"It reduces the need for persistent connections between application services",
							"It keeps compute resources close to the data they frequently access",
							"It allows all data transfers to avoid encryption and network monitoring",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Connection pooling reduces repeated connection setup overhead by reusing established connections", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Vendor Lock-in Mitigation
					{
						q: "Which practice helps reduce vendor lock-in by making app interfaces and operational practices more consistent?",
						a: [
							"Increasing reliance on proprietary provider-specific SDKs",
							"Using open standards such as Kubernetes, OpenTelemetry, SQL, and S3-compatible APIs",
							"Avoiding abstraction layers and standardized application interfaces",
							"Keeping all migration procedures undocumented until a provider change is required",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - FinOps for Multi-Cloud
					{
						q: "Which activity belongs to the 'Inform' stage of the FinOps model?",
						a: [
							"Rightsizing compute resources and eliminating unused infrastructure",
							"Assigning budget ownership and allocating costs to departments",
							"Creating unified cost visibility, shared tagging, and anomaly alerts",
							"Migrating workloads to different providers to reduce network latency",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Chargeback allocates cloud costs to responsible teams or business units, while showback reports their spending without necessarily transferring the charge", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Compliance & Regulatory
					{
						q: "What does data residency refer to when managing multi-cloud workloads?",
						a: [
							"geographic location where data is stored or processed",
							"amount of time data remains available in a database",
							"number of cloud providers that maintain a copy of the data",
							"process of encrypting data before transferring it between providers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Organizational Models
					{
						q: "What is a major advantage of a federated organizational model for multi-cloud management?",
						a: [
							"It allows every team to select tools and policies without shared standards",
							"It centralizes every deployment decision within a single approval team",
							"It combines shared platform capabilities and guardrails with application-team autonomy",
							"It removes the need for centralized identity, security, and observability services",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A decentralized model can provide teams with flexibility and speed, but may create inconsistent controls, duplicated effort, and difficult cost management", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Tooling Landscape
					{
						q: "Which group contains tools primarily associated with multi-cloud observability?",
						a: [
							"Terraform, Pulumi, Crossplane, and CloudFormation",
							"Kubernetes, Anthos, Azure Arc, and Rancher",
							"Wiz, Prisma Cloud, Lacework, and Orca",
							"OpenTelemetry, Datadog, Dynatrace, New Relic, and Grafana",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The tooling landscape presents examples of products within different categories rather than prescribing one mandatory tool for every org", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Multi-Cloud Maturity Model
					{
						q: "Which maturity level involves policy-as-code, automated disaster recovery, an embedded FinOps culture, and portable platforms?",
						a: ["Aware", "Managed", "Optimized", "Ad-hoc"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["At the Adaptive maturity level, workload placement decisions are continuously informed by cost, risk, performance, and business requirements", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Implementation Roadmap & Summary
					{
						q: "Which sequence correctly represents the five stages of the multi-cloud implementation roadmap?",
						a: [
							"Foundation, Assess, Migrate, Platform, Optimize",
							"Assess & Strategize, Foundation, Platform, Migrate & Modernize, Optimize & Govern",
							"Assess, Platform, Foundation, Optimize, Migrate",
							"Migrate, Foundation, Assess, Govern, Platform",
						],
						c: 1,
					},
				],
				Week10_Tuesday: [
					// Slide 1 - Cloud Data Engineering Foundations
					{
						q: "What is the primary purpose of cloud data engineering?",
						a: [
							"Designing user interfaces for cloud applications",
							"Building reliable systems to move, transform, and deliver data",
							"Managing virtual machines and network hardware",
							"Developing statistical models for business predictions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - What Is Cloud Data Engineering?
					{
						q: "Which sequence represents the four fundamental stages of a cloud data pipeline?",
						a: [
							"Store, ingest, serve, transform",
							"Ingest, store, transform, serve",
							"Transform, serve, ingest, store",
							"Serve, transform, store, ingest",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Data latency measures the time between data being generated and becoming available to the systems that need it", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Data Engineering vs. Related Disciplines
					{
						q: "Which responsibility is most closely associated with a data engineer?",
						a: [
							"Developing predictive models and statistical experiments",
							"Creating business reports and visualizations",
							"Maintaining reliable data pipelines and infrastructure",
							"Defining business metrics and semantic models",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Analytics engineers commonly work with semantic models, dbt transformations, and consistent business metrics", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - The Modern Data Stack
					{
						q: "Which modern data stack layer coordinates task execution and manages dependencies between pipeline activities?",
						a: ["Ingestion", "Storage", "Orchestration", "Serving and BI"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Apache Airflow, Dagster, and Prefect are examples of tools used for pipeline orchestration", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Data Lake, Data Warehouse, and Lakehouse
					{
						q: "What distinguishes a data lake from a traditional data warehouse?",
						a: [
							"lake primarily stores raw data using schema-on-read",
							"lake only supports structured SQL tables",
							"lake enforces all schemas before storing data",
							"lake is designed exclusively for business intelligence",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A lakehouse combines characteristics of data lakes and warehouses, including ACID capabilities on object storage", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Batch vs. Streaming Processing
					{
						q: "What is a key characteristic of Kappa architecture?",
						a: [
							"It maintains separate batch and speed processing layers",
							"It processes only scheduled historical datasets",
							"It uses a stream-first pipeline for processing and reprocessing data",
							"It eliminates the need for event ingestion",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Micro-batch processing groups incoming events into small time windows and processes them frequently", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - ETL vs. ELT
					{
						q: "What is the primary difference between ETL and ELT?",
						a: [
							"ETL uses streaming",
							"ETL transforms before loading",
							"ETL stores raw data",
							"ETL requires cloud warehouses",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["ELT can use the computing capabilities of a cloud data warehouse to perform transformations after loading raw data", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Cloud Object Storage for Data
					{
						q: "Why can partitioning a dataset by date improve query performance?",
						a: [
							"It converts all records into a relational schema",
							"It eliminates the need for data transformations",
							"It allows queries to scan only relevant subsets of data",
							"It automatically removes duplicate records",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Parquet and ORC are column-oriented formats that can improve efficiency for analytical queries reading selected columns", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Data Ingestion Patterns
					{
						q: "What is the main advantage of incremental ingestion compared with repeatedly performing a full load?",
						a: [
							"It transfers only new or changed data",
							"It eliminates the need to identify data sources",
							"It automatically transforms all incoming records",
							"It requires every source to publish real-time events",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Change Data Capture can identify inserted, updated, and deleted records in a source DB", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Transformation Layer
					{
						q: "Purpose of a quality gate in a data transformation pipeline?",
						a: [
							"To determine which cloud provider hosts the pipeline",
							"To prevent data failing defined requirements from being published",
							"To automatically increase available storage capacity",
							"To replace orchestration with manual execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Apache Spark supports large-scale transformations by distributing processing across multiple machines", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Pipeline Orchestration
					{
						q: "What does a directed acyclic graph (DAG) represent in Apache Airflow?",
						a: [
							"physical layout of a cloud storage system",
							"relationships and dependencies between pipeline tasks",
							"structure of a relational database schema",
							"network connections between cloud providers",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Backfills allow historical periods or missing data to be processed after a pipeline interruption or change", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Data Modeling Fundamentals
					{
						q: "Which data modelling approach uses a central fact table surrounded by dimension tables?",
						a: [
							"Snowflake schema",
							"Data Vault",
							"Star schema",
							"Medallion architecture",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In medallion architecture, Bronze represents raw data, Silver represents cleaned data, and Gold represents business-ready data", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Data Quality Dimensions
					{
						q: "Which data quality dimension is violated?",
						a: ["Accuracy", "Timeliness", "Completeness", "Uniqueness"],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A dataset can be complete but still inaccurate if all required fields are present but contain incorrect values", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Schema Management and Evolution
					{
						q: "Purpose of a schema registry?",
						a: [
							"To store complete copies of all database records",
							"To centrally manage schema definitions and data contracts",
							"To schedule transformations across multiple pipelines",
							"To encrypt data before it enters cloud storage",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Schema-on-read interprets the structure of data when it is queried rather than enforcing it when the data is loaded", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Major Cloud Data Platforms
					{
						q: "Which AWS service is primarily associated with analytical data warehousing?",
						a: ["Amazon Redshift", "Amazon Kinesis", "Amazon S3", "AWS Glue"],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Google Cloud Pub/Sub is identified as an event ingestion service in the platform comparison", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Metadata, Catalog, and Discovery
					{
						q: "What is the primary purpose of data lineage?",
						a: [
							"To determine how much storage a dataset requires",
							"To track data from its sources through transformations to consumers",
							"To define permissions for individual database users",
							"To automatically remove outdated records from storage",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A business glossary establishes shared definitions for business terms and metrics across Org", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Security Foundations for Data Platforms
					{
						q: "What does the principle of least privilege require?",
						a: [
							"Giving all users identical access permissions",
							"Allowing services to access every available dataset",
							"Providing only the permissions necessary for assigned responsibilities",
							"Removing authentication requirements for internal systems",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Encryption at rest protects stored information, while TLS helps protect information transmitted between systems", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Cost Drivers in Cloud Data Platforms
					{
						q: "Which practice can help reduce storage costs for data that is rarely accessed?",
						a: [
							"Moving older information to colder storage tiers",
							"Keeping all information in frequently accessed storage",
							"Increasing the number of active compute clusters",
							"Replicating every dataset across additional regions",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cross-region replication and data leaving a cloud can introduce additional data transfer costs", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Observability for Data Pipelines
					{
						q: "What does data freshness monitoring measure?",
						a: [
							"number of columns in a dataset",
							"time since a critical table was last successfully updated",
							"total storage capacity available to a pipeline",
							"number of users accessing a data catalog",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Schema drift alerts help detect unexpected changes to dataset columns or data types that could affect downstream systems", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Common Anti-Patterns
					{
						q: "What is pipeline sprawl?",
						a: [
							"Using a single pipeline for several related transformations",
							"Accumulating many uncoordinated jobs without shared standards",
							"Organizing datasets into clearly defined ownership groups",
							"Replacing manual jobs with automated orchestration",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Over-engineering occurs when teams introduce unnecessary architectural complexity for workloads that could use simpler solutions", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Foundational Best Practices
					{
						q: "What does idempotency mean when designing data pipelines?",
						a: [
							"pipeline can only be executed once successfully",
							"pipeline produces different results on every execution",
							"Re-running a job does not create incorrect or duplicated results",
							"pipeline automatically removes all historical data",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Treating data as a product includes providing clear ownership, SLAs, documentation, and versioning", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Technology Snapshot
					{
						q: "Which combination correctly matches technologies with their primary data platform responsibilities?",
						a: [
							"Airflow for storage, Spark for ingestion, and S3 for orchestration",
							"Kafka for ingestion, dbt for transformation, and Airflow for orchestration",
							"Snowflake for ingestion, Parquet for orchestration, and Spark for cataloguing",
							"Fivetran for serving, BigQuery for ingestion, and Dagster for storage",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["BigQuery, Snowflake, Redshift, and Synapse are identified as warehouse technologies in the technology snapshot", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Key Takeaways
					{
						q: "What is the main relationship between batch and streaming processing?",
						a: [
							"Streaming completely replaces batch in modern platforms",
							"Batch is only useful for processing unstructured data",
							"They are complementary approaches suited to different requirements",
							"Both require identical processing schedules and latency",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Summary and Next Steps
					{
						q: "Which combination represents the operational foundations emphasized at the end of the lecture?",
						a: [
							"Quality, schema management, metadata, security, cost, and observability",
							"Interface design, application testing, networking, and processor scheduling",
							"Hardware maintenance, compiler optimization, memory allocation, and caching",
							"User authentication",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A successful cloud data platform must deliver trusted data reliably and economically to the people and systems that depend on it", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				Week11_Thursday: [
					// Slide 1 - Cloud AI/ML Services
					{
						q: "What is a primary benefit of using cloud-based AI/ML services?",
						a: [
							"Organizations can access AI capabilities without maintaining expensive hardware",
							"Organizations no longer need to prepare or manage training data",
							"Organizations can eliminate the need for machine learning expertise",
							"Organizations can avoid monitoring deployed models",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud AI/ML services allow Orgs to use advanced machine learning capabilities without purchasing and maintaining their own dedicated GPU infrastructure", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - What is Cloud AI/ML?
					{
						q: "Which resource can cloud AI/ML platforms provide on demand for machine learning workloads?",
						a: [
							"GPUs and TPUs with scalable computing resources",
							"Physical servers that organizations must permanently own",
							"Dedicated storage devices that cannot be resized",
							"Local processors that cannot access cloud resources",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud AI/ML platforms can support the full machine learning process, from data preparation through deployment and monitoring", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Why Cloud for AI/ML?
					{
						q: "How does elastic computing benefit Orgs running AI workloads?",
						a: [
							"It allows computing resources to scale according to demand",
							"It permanently reserves the same computing capacity",
							"It prevents organizations from using specialized hardware",
							"It requires organizations to purchase additional servers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud AI platforms can accelerate experimentation through managed notebooks, AutoML services, and pre-built models", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - The Cloud AI/ML Lifecycle
					{
						q: "Which stage of the AI/ML lifecycle evaluates model accuracy, fairness, and explainability?",
						a: ["Data", "Train", "Evaluate", "Deploy"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The monitoring stage can track model drift, performance, security issues, and operational costs after deployment", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Major Cloud AI Platforms
					{
						q: "Which Google Cloud service provides a unified machine learning platform?",
						a: [
							"Amazon SageMaker",
							"Azure Machine Learning",
							"Google Vertex AI",
							"Amazon Bedrock",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["AWS Bedrock provides access to foundation models for generative AI applications", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Generative AI in the Cloud
					{
						q: "What is the primary purpose of Retrieval-Augmented Generation (RAG)?",
						a: [
							"Combining language models with retrieval systems to provide relevant information",
							"Replacing language models with traditional relational databases",
							"Training foundation models entirely without external data",
							"Preventing language models from accessing organizational information",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["LoRA is a parameter-efficient fine-tuning technique that can help customize foundation models", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - MLOps Capabilities in Cloud
					{
						q: "Purpose of a model registry in an MLOps environment?",
						a: [
							"To centrally store and manage approved model versions",
							"To collect raw data from external applications",
							"To automatically generate training datasets",
							"To provide network access to deployed endpoints",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Experiment tracking records parameters, metrics, and artifacts so teams can compare and reproduce training experiments", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Data Preparation & Feature Stores
					{
						q: "Purpose of feature engineering?",
						a: [
							"Transforming raw data into meaningful variables for machine learning",
							"Encrypting deployed models before making them available",
							"Replacing training datasets with pre-built foundation models",
							"Reducing the number of users accessing a cloud platform",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Feature stores help maintain consistency between features used during model training and those used in production", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Responsible AI & Governance
					{
						q: "Which responsible AI principle focuses on documenting model behavior through model cards and explanations?",
						a: ["Fairness", "Transparency", "Accountability", "Privacy"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Differential privacy and federated learning are approaches that can support privacy protection in AI systems", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Security Considerations for AI Workloads
					{
						q: "Which security measure helps prevent unauthorized access to training datasets and AI resources?",
						a: [
							"Applying least-privilege identity and access permissions",
							"Allowing all users to share administrator credentials",
							"Exposing machine learning endpoints to public networks",
							"Disabling access controls during model training",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Model inversion and data poisoning are examples of threats that Orgs should consider when securing AI workloads", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Cost Management & Optimization
					{
						q: "Which technique can reduce inference costs when low-latency responses are not required?",
						a: [
							"Using batch processing",
							"Increasing model precision",
							"Keeping every endpoint permanently active",
							"Running every prediction on dedicated hardware",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Spending alerts, resource tagging, chargeback processes, and idle resource detection are cost governance practices", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Cloud AI Architecture Patterns
					{
						q: "Which architecture pattern combines cloud-based model training with local inference on edge devices?",
						a: [
							"Batch training pipeline",
							"Online inference",
							"Hybrid edge architecture",
							"Human-in-the-loop architecture",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A RAG app combines embeddings, a vector DB, and a language model to generate context-aware responses", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Real-World Use Cases
					{
						q: "Which AI app is commonly associated with the manufacturing industry?",
						a: [
							"Personalized product recommendations",
							"Predictive maintenance and quality inspection",
							"Medical image analysis and drug discovery",
							"Automatic captioning and content moderation",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Financial institutions can use machine learning for fraud detection, credit risk assessment, and document processing", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Common Challenges
					{
						q: "What does model drift refer to in a machine learning system?",
						a: [
							"gradual decrease in model performance as real-world conditions change",
							"increase in available computing resources during training",
							"process that automatically improves model accuracy",
							"reduction in the amount of data stored in a feature store",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud AI projects can face challenges involving insufficient labeled data, skills shortages, unpredictable costs, and evolving regulations", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Cloud AI Best Practices
					{
						q: "Why should Orgs treat machine learning models as software assets?",
						a: [
							"To manage them through version control, testing, and CI/CD processes",
							"To avoid tracking model changes after deployment",
							"To prevent models from being evaluated before release",
							"To eliminate the need for monitoring and documentation",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud AI best practices recommend applying least privilege, monitoring model drift, and integrating responsible AI throughout the model lifecycle", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Summary & Next Steps
					{
						q: "Which combination correctly represents major cloud AI platform offerings?",
						a: [
							"AWS SageMaker and Bedrock, Azure ML and OpenAI, Google Vertex AI and Gemini",
							"AWS Vertex AI and Gemini, Azure SageMaker and Bedrock, Google ML and OpenAI",
							"AWS OpenAI and Vertex AI, Azure Bedrock and Gemini, Google SageMaker and ML",
							"AWS Gemini and Azure Bedrock, Azure Vertex AI, Google OpenAI and SageMaker",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Building scalable cloud AI solutions requires attention to security, governance, responsible AI, and cost management", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				Week12_Tuesday: [
					// Slide 1 - Cloud Governance & FinOps
					{
						q: "Purpose of combining cloud governance and FinOps?",
						a: [
							"To balance cloud agility with security, compliance, and financial accountability",
							"To eliminate the need for cloud infrastructure management",
							"To ensure all cloud resources are controlled by finance departments",
							"To replace cloud providers with privately managed infrastructure",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud governance and FinOps help Orgs ensure that cloud adoption delivers business value while maintaining appropriate controls", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 2 - Learning Objectives
					{
						q: "Which practice helps Orgs automatically enforce cloud governance requirements?",
						a: [
							"Policy-as-code",
							"Manual resource provisioning",
							"Unrestricted account creation",
							"Unstructured cost reporting",
						],
						c: 0,
					},

					// Slide 3 - What is Cloud Governance?
					{
						q: "Which statement best describes cloud governance?",
						a: [
							"framework of policies, processes, and controls that guide cloud usage",
							"service that automatically selects the cheapest cloud provider",
							"financial system used exclusively to calculate monthly invoices",
							"security tool designed only to protect physical data centers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Why Cloud Governance Matters
					{
						q: "Which governance benefit helps prevent departments from creating unmanaged cloud resources?",
						a: [
							"Cost control",
							"Operational clarity",
							"Business alignment",
							"Architecture standardization",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud governance improves operational clarity by establishing ownership, responsibilities, and escalation procedures", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Governance Pillars
					{
						q: "Which governance pillar establishes approved designs, landing zones, and technology standards?",
						a: ["Compliance", "Architecture", "Operations", "Security"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The five major governance pillars are cost, security, compliance, operations, and architecture", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Shared Responsibility & Governance
					{
						q: "Which responsibility generally belongs to the cloud customer rather than the cloud provider?",
						a: [
							"Maintaining physical data center infrastructure",
							"Managing hypervisor availability",
							"Classifying organizational data",
							"Operating the provider's network fabric",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The governance layer establishes policies, monitors enforcement, handles exceptions, and supports continuous improvement", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Cloud Operating Models
					{
						q: "Which cloud operating model combines a central platform team with decentralized domain teams?",
						a: ["Centralized", "Federated", "Decentralized", "Independent"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A decentralized operating model maximizes team flexibility but can increase configuration drift and governance risks", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Policies & Standards
					{
						q: "Which policy category governs data classification, retention, residency, and sharing?",
						a: [
							"Security policies",
							"Change policies",
							"Architecture standards",
							"Data policies",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Naming and tagging standards help Orgs consistently identify cloud resources and track their costs", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Landing Zones & Guardrails
					{
						q: "What is the primary purpose of a cloud landing zone?",
						a: [
							"Providing a preconfigured and secure foundation for cloud deployments",
							"Automatically reducing the price of cloud services",
							"Replacing identity management with network restrictions",
							"Allowing teams to create environments without shared standards",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An account factory automates the provisioning of new cloud accounts or subscriptions using established organizational standards", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Compliance Frameworks
					{
						q: "Which compliance framework specifically addresses the protection of payment card information?",
						a: ["ISO 27001", "PCI DSS", "SOC 2", "GDPR"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["GDPR and PIPEDA are privacy regulations that govern aspects of collecting, storing, and processing personal information", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Continuous Compliance
					{
						q: "What does a shift-left approach to compliance involve?",
						a: [
							"Validating controls earlier during design and development",
							"Performing compliance checks only after deployment",
							"Moving security responsibilities entirely to auditors",
							"Replacing automated evidence collection with annual reviews",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Continuous compliance aims to maintain audit readiness through ongoing evidence collection rather than relying only on periodic audits", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Cloud Risk Management
					{
						q: "what is the next stage in the risk management process?",
						a: ["Report", "Monitor", "Treat", "Identify"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Risk treatment strategies can include mitigating, transferring, accepting, or avoiding a risk", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Change Management
					{
						q: "Which change is pre-approved and generally considered low risk?",
						a: [
							"Emergency change",
							"Normal change",
							"Standard change",
							"Unplanned change",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Infrastructure as Code can make pull requests and deployment pipelines part of Org's official change audit trail", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - What is FinOps?
					{
						q: "What is the primary goal of FinOps?",
						a: [
							"Maximizing business value from cloud spending",
							"Reducing every cloud expense regardless of its purpose",
							"Transferring all cloud decisions to finance departments",
							"Eliminating the use of variable cloud pricing",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["FinOps is an ongoing cultural and operational practice rather than a one-time cost reduction project", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - FinOps Principles
					{
						q: "What does the FinOps principle of ownership at the edge mean?",
						a: [
							"Cloud providers are responsible for every organizational expense",
							"Teams consuming cloud resources are accountable for their spending",
							"Only finance departments can make resource optimization decisions",
							"Central FinOps teams directly manage every cloud workload",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["FinOps decisions should focus on business value delivered rather than always selecting the lowest-priced service", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - FinOps Lifecycle
					{
						q: "which FinOps lifecycle phase do Orgs perform rightsizing and remove unnecessary resources?",
						a: ["Inform", "Optimize", "Operate", "Report"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The Inform phase includes spending visibility, allocation, forecasting, benchmarking, and anomaly detection", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Cost Visibility & Allocation
					{
						q: "How can Orgs allocate cloud spending to individual departments or applications?",
						a: [
							"Using tags, labels, and organizational hierarchies",
							"Using encryption keys and network routing tables",
							"Using deployment regions and availability zones alone",
							"Using service-level agreements and support contracts",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Shared expenses such as networking, platform infrastructure, and support services may require fair allocation methods", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Budgets & Alerts
					{
						q: "Purpose of a forecast alert in cloud cost management?",
						a: [
							"Notifying teams when projected spending may exceed a budget",
							"Reporting only expenses that have already been paid",
							"Automatically preventing all new resource deployments",
							"Identifying security vulnerabilities in cloud configurations",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Anomaly detection identifies unusual spending patterns by comparing current costs against historical baselines", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Unit Economics
					{
						q: "Which metric is an example of cloud unit economics?",
						a: [
							"Total number of cloud accounts",
							"Cost per transaction",
							"Number of deployed availability zones",
							"Total number of employee devices",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Unit economics connects technical spending to measurable business outcomes such as cost per user or cost per order", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Multi-Cloud FinOps Challenges
					{
						q: "Why is data normalization important when managing costs across multiple cloud providers?",
						a: [
							"It converts different billing exports into a common structure",
							"It forces providers to use identical pricing models",
							"It automatically removes all resource costs from invoices",
							"It replaces provider-specific reservation strategies",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Different pricing models, discount structures, and commitment strategies can make multi-cloud cost comparisons difficult", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Integrating Governance & FinOps
					{
						q: "What is one benefit of integrating governance and FinOps into shared organizational processes?",
						a: [
							"Combining financial, security, and compliance information for better decisions",
							"Separating cost management from technical resource decisions",
							"Removing the need for organizational policies and standards",
							"Allowing teams to bypass budget and security requirements",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud Centers of Excellence and FinOps forums can provide shared spaces for technical, security, and financial stakeholders to collaborate", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Governance & FinOps Maturity
					{
						q: "Which maturity level introduces policy-as-code, unit economics, and continuous optimization?",
						a: ["Defined", "Managed", "Optimized", "Ad-hoc"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["At the Adaptive maturity level, Orgs can make real-time cloud placement and spending decisions aligned with business value", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Implementation Roadmap
					{
						q: "What is an appropriate early step when implementing cloud governance and FinOps?",
						a: [
							"Establishing a CCoE mandate, operating model, and stakeholder map",
							"Automating every policy before defining organizational standards",
							"Introducing commitment purchases before reviewing cloud spending",
							"Removing existing tagging requirements across cloud environments",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The implementation roadmap introduces cost visibility and budgets before progressing toward more advanced automation and continuous compliance", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Summary & Key Takeaways
					{
						q: "Which practice helps improve governance consistency compared with relying primarily on manual reviews?",
						a: [
							"Policy-as-code and automated continuous controls",
							"Periodic manual inspections without automated enforcement",
							"Independent resource creation without shared standards",
							"One-time cost reviews without ongoing monitoring",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Governance and FinOps maturity improves through continuous measurement, optimization, and refinement of organizational practices", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				MultiPart: [
					// Week 7 — Cloud Databases

					{
						q: "Which metrics define DB recovery?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What does Recovery Time Objective (RTO) measure?",
									options: [
										"Maximum recovery time",
										"maximum amount of data that can be permanently stored in a database",
										"Time between backups",
										"Maximum recovery request capacity",
									],
									correctIndex: 0,
									explanation:
										"RTO defines the acceptable amount of time required to restore a service after a disruption.",
								},
								{
									type: "multiple-choice",
									prompt: "What does Recovery Point Objective (RPO) measure?",
									options: [
										"maximum acceptable time required to restore database infrastructure",
										"Maximum data-loss window",
										"minimum amount of storage required for database backups",
										"time needed to transfer a database between cloud providers",
									],
									correctIndex: 1,
									explanation:
										"RPO defines how much data loss an organization can tolerate, expressed as a period of time.",
								},
								{
									type: "multiple-choice",
									prompt: "What does this mean?",
									options: [
										"database must be restored within fifteen minutes, with two hours of data loss permitted",
										"database must be restored within two hours, with no more than fifteen minutes of data loss",
										"database must be backed up every two hours and restored every fifteen minutes",
										"database must remain available for two hours before backups can be performed",
									],
									correctIndex: 1,
									explanation:
										"RTO is the recovery time limit, while RPO is the acceptable data-loss window.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which change would generally require a more demanding disaster-recovery arrangement?",
									options: [
										"Increasing the acceptable recovery time and allowing more data loss",
										"Reducing the acceptable recovery time and allowing less data loss",
										"Increasing the number of database users without changing recovery requirements",
										"Reducing database monitoring while maintaining the same backup schedule",
									],
									correctIndex: 1,
									explanation:
										"Lower RTO and RPO targets require faster recovery and more frequent or continuous data protection.",
								},
							],
						},
					},

					{
						q: "What does cloud DB operation require?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Which combination best describes the ongoing responsibilities of operating a cloud DB?",
									options: [
										"Securing information, managing access, monitoring performance, controlling costs, and preparing for failures",
										"Maintaining physical servers, replacing hardware, and manually managing every provider service",
										"Developing application interfaces, designing websites, and managing customer-facing features",
										"Purchasing database hardware, installing operating systems, and maintaining physical data centres",
									],
									correctIndex: 0,
									explanation:
										"Cloud database operations include security, access management, monitoring, cost management, and recovery planning.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Who is generally responsible for configuring DB user permissions in a managed cloud DB?",
									options: [
										"Customer",
										"Cloud provider",
										"Hardware manufacturer",
										"internet service provider",
									],
									correctIndex: 0,
									explanation:
										"The customer remains responsible for configuring permissions and managing access to its data.",
								},
								{
									type: "multiple-choice",
									prompt: "Why is DB monitoring important?",
									options: [
										"It identifies performance problems, resource constraints, and unusual activity",
										"It automatically eliminates the need for backups and recovery procedures",
										"It prevents all database failures by increasing available storage",
										"It transfers responsibility for database security to the cloud provider",
									],
									correctIndex: 0,
									explanation:
										"Monitoring helps administrators identify performance issues, resource usage, and potential problems.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Why should Orgs prepare recovery procedures before a DB failure occurs?",
									options: [
										"To ensure administrators can restore services and verify that recovery was successful",
										"To guarantee that database outages will never affect application availability",
										"To remove the need for database backups and replication",
										"To ensure the cloud provider automatically restores every application component",
									],
									correctIndex: 0,
									explanation:
										"Prepared and tested recovery procedures help organizations respond to failures and restore operations.",
								},
							],
						},
					},

					{
						q: "Purpose of a DB backup strategy?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"What does Point-in-Time Recovery (PITR) allow administrators to do?",
									options: [
										"Restore a database to a selected moment within its configured retention period",
										"Automatically replicate every database change to all available cloud regions",
										"Increase database storage capacity without changing existing records",
										"Restore only the database structure while permanently discarding its records",
									],
									correctIndex: 0,
									explanation:
										"PITR allows a database to be restored to a selected point in time within its retention period.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which capability would help recover the information from before the deletion?",
									options: [
										"Point-in-Time Recovery",
										"Connection Pooling",
										"Storage Tiering",
										"Read Scaling",
									],
									correctIndex: 0,
									explanation:
										"PITR can restore the database to a moment before the accidental deletion.",
								},
								{
									type: "multiple-choice",
									prompt:
										"What is the main difference between DB backups and replication?",
									options: [
										"Backups preserve recoverable copies",
										"Backups distribute live queries",
										"Backups prevent all accidental changes",
										"Backups improve query performance",
									],
									correctIndex: 0,
									explanation:
										"Backups provide recoverable copies of data. Replication keeps another database or replica updated with changes.",
								},
								{
									type: "multiple-choice",
									prompt: "Why should Org test its DB restoration procedures?",
									options: [
										"To confirm that backups can be restored and that the recovered database works correctly",
										"To ensure the database never needs another backup after its first restoration",
										"To eliminate the need to configure backup retention requirements",
										"To guarantee that all replicated databases contain identical information at every moment",
									],
									correctIndex: 0,
									explanation:
										"Testing verifies that backup files and restoration procedures actually work when recovery is required.",
								},
							],
						},
					},

					// Week 9 — Multi-Cloud Architecture

					{
						q: "What is the main focus of multi-cloud implementation and operations?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What does multi-cloud architecture involve?",
									options: [
										"Using two or more public cloud providers as part of an organization's IT environment",
										"Combining multiple applications within a single public cloud provider",
										"Moving all organizational workloads from public clouds to private data centres",
										"Using several physical servers managed within one organization's local network",
									],
									correctIndex: 0,
									explanation:
										"Multi-cloud involves using multiple public cloud providers within an IT environment.",
								},
								{
									type: "multiple-choice",
									prompt:
										"What is one reason Orgs try to make applications portable across cloud providers?",
									options: [
										"To reduce dependence on provider-specific services and make workloads easier to move",
										"To ensure every application must run simultaneously on every available provider",
										"To eliminate the need for separate cloud accounts and security configurations",
										"To guarantee that all cloud providers offer identical services and pricing",
									],
									correctIndex: 0,
									explanation:
										"Portability can reduce vendor lock-in and provide more flexibility when choosing where workloads run.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Why should app state be kept separate from the compute layer when designing portable applications?",
									options: [
										"It makes it easier to replace or move application instances without losing their stored state",
										"It ensures that application instances never need to communicate with databases",
										"It automatically synchronizes every application between different cloud providers",
										"It prevents applications from using external storage or managed cloud services",
									],
									correctIndex: 0,
									explanation:
										"Separating state from compute allows application instances to be replaced or moved without relying on local instance storage.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which challenge becomes more important when operating across multiple cloud providers?",
									options: [
										"Coordinating identity, networking, security, data placement, and operational costs",
										"Eliminating all differences between provider services without additional configuration",
										"Using a single provider-specific management service for every cloud environment",
										"Removing the need for monitoring because each provider manages its own infrastructure",
									],
									correctIndex: 0,
									explanation:
										"Multi-cloud environments require coordination across providers for security, identity, networking, data, and costs.",
								},
							],
						},
					},

					{
						q: "Purpose of environment promotion in a unified multi-cloud CI/CD pipeline?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"What is the typical progression of environments in a deployment pipeline?",
									options: [
										"Development, testing, staging, and production",
										"Production, development, storage, and testing",
										"Testing, production, development, and deployment",
										"Staging, production",
									],
									correctIndex: 0,
									explanation:
										"Applications normally progress through development, testing, staging, and production.",
								},
								{
									type: "multiple-choice",
									prompt: "What does environment promotion mean?",
									options: [
										"Moving an approved application artifact through progressively more controlled environments",
										"Rebuilding the application independently for every environment and cloud provider",
										"Allowing developers to deploy directly to production without completing testing",
										"Replacing the application artifact whenever it moves into another environment",
									],
									correctIndex: 0,
									explanation:
										"Environment promotion moves an approved artifact through the deployment stages.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Why should the same approved artifact be used across environments?",
									options: [
										"It reduces differences between tested software and the software eventually deployed",
										"It allows each environment to contain different application source code",
										"It eliminates the need for testing when deploying to production",
										"It ensures that environment-specific configuration is stored inside the artifact",
									],
									correctIndex: 0,
									explanation:
										"Using the same artifact reduces inconsistencies between development, testing, and production deployments.",
								},
								{
									type: "multiple-choice",
									prompt:
										"What is the role of GitOps in a deployment pipeline?",
									options: [
										"It stores declarative desired state in version control and synchronizes it with cloud environments",
										"It automatically rewrites application source code whenever a deployment fails",
										"It replaces version control with manually configured cloud resources",
										"It prevents infrastructure changes from being tracked or reviewed",
									],
									correctIndex: 0,
									explanation:
										"GitOps uses version-controlled desired state and synchronizes that configuration with running environments.",
								},
							],
						},
					},

					{
						q: 'What does the principle of "deny by default" mean in a zero-trust architecture?',
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What does deny by default mean?",
									options: [
										"Communication is blocked unless it has been explicitly authorized",
										"All services within the same cloud network are automatically trusted",
										"Network access is permanently granted after a user signs in once",
										"Only users connecting from outside the organization must be authenticated",
									],
									correctIndex: 0,
									explanation:
										"Deny by default means access is blocked unless an explicit authorization rule permits it.",
								},
								{
									type: "multiple-choice",
									prompt:
										"What does continuous verification mean in zero-trust security?",
									options: [
										"Access decisions continue to be evaluated rather than trusting a connection permanently",
										"Users only need to authenticate the first time they access an application",
										"Systems automatically trust requests originating from internal networks",
										"Applications receive permanent access after passing an initial security check",
									],
									correctIndex: 0,
									explanation:
										"Zero trust continuously verifies identities and access conditions instead of assuming ongoing trust.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which statement best describes least-privilege access?",
									options: [
										"Users and services receive only the permissions necessary to perform their responsibilities",
										"Every authenticated user receives administrator permissions within their cloud environment",
										"Users receive identical permissions so that access management remains consistent",
										"Applications are allowed to access every network resource after authentication",
									],
									correctIndex: 0,
									explanation:
										"Least privilege limits permissions to only what is required for a particular task.",
								},
								{
									type: "multiple-choice",
									prompt: "How should a zero-trust system respond?",
									options: [
										"Deny the request because the employee does not have explicit permission",
										"Allow access because the employee has already signed into the company network",
										"Allow temporary administrator access because the database is internally hosted",
										"Grant access automatically if the employee has accessed another database before",
									],
									correctIndex: 0,
									explanation:
										"Access should only be granted when the request meets the required identity and authorization policies.",
								},
							],
						},
					},

					// Week 10 — Cloud Data Engineering

					{
						q: "Which sequence represents the four fundamental stages of a cloud data pipeline?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Which sequence correctly identifies the four fundamental stages?",
									options: [
										"Store, ingest, serve, transform",
										"Ingest, store, transform, serve",
										"Transform, serve, ingest, store",
										"Serve, transform, store, ingest",
									],
									correctIndex: 1,
									explanation:
										"The four stages are ingestion, storage, transformation, and serving.",
								},
								{
									type: "multiple-choice",
									prompt: "What happens during the ingestion stage?",
									options: [
										"Data is collected and brought into the pipeline from its sources",
										"Data is presented to users through reports and analytical applications",
										"Data is cleaned and converted into formats required by downstream systems",
										"Data is permanently removed after its processing requirements are completed",
									],
									correctIndex: 0,
									explanation:
										"Ingestion brings data from source systems into the pipeline.",
								},
								{
									type: "multiple-choice",
									prompt: "Purpose of the transformation stage?",
									options: [
										"To clean, organize, and convert data into useful formats",
										"To collect information from external systems for the first time",
										"To provide dashboards and reports directly to end users",
										"To manage cloud provider accounts and infrastructure permissions",
									],
									correctIndex: 0,
									explanation:
										"Transformation prepares data by cleaning and converting it into useful structures.",
								},
								{
									type: "multiple-choice",
									prompt: "What happens during the serving stage?",
									options: [
										"Processed data is made available to applications, analytics, and business intelligence tools",
										"Raw data is collected from databases and external information sources",
										"Data is temporarily stored before being transferred into the pipeline",
										"Source records are identified and captured through change tracking",
									],
									correctIndex: 0,
									explanation:
										"Serving makes processed data available to the systems and users that need it.",
								},
							],
						},
					},

					{
						q: "What is the primary difference between ETL and ELT?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What does ETL stand for?",
									options: [
										"Extract, Transform, Load",
										"Evaluate, Transfer, Link",
										"Extract, Transfer, Launch",
										"Execute, Transform, Log",
									],
									correctIndex: 0,
									explanation: "ETL stands for Extract, Transform, Load.",
								},
								{
									type: "multiple-choice",
									prompt: "What is the order of operations in an ETL process?",
									options: [
										"Data is extracted, transformed, and then loaded into its destination",
										"Data is loaded, extracted, and then transformed within its destination",
										"Data is transformed, loaded, and then extracted from its source",
										"Data is loaded, transformed, and then extracted from its destination",
									],
									correctIndex: 0,
									explanation:
										"ETL performs transformations before loading the processed data into its destination.",
								},
								{
									type: "multiple-choice",
									prompt: "What does ELT change compared with ETL?",
									options: [
										"It loads extracted data before performing transformations",
										"It transforms all data before extracting it from its source",
										"It eliminates the need to extract data from source systems",
										"It requires data to be transformed outside the cloud environment",
									],
									correctIndex: 0,
									explanation:
										"ELT loads the extracted data first and performs transformations afterward.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Why is ELT particularly useful with cloud data warehouses?",
									options: [
										"It can use the warehouse's computing capabilities to transform data after loading",
										"It eliminates the need for storage by transforming data during ingestion",
										"It prevents raw data from being retained in the destination system",
										"It requires all transformations to run on the original source database",
									],
									correctIndex: 0,
									explanation:
										"ELT can take advantage of cloud warehouse computing resources to perform transformations after loading.",
								},
							],
						},
					},

					{
						q: "What distinguishes a data lake from a traditional data warehouse?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What is a key characteristic of a data lake?",
									options: [
										"It primarily stores raw data and commonly uses schema-on-read",
										"It only supports structured SQL tables with predefined schemas",
										"It requires every record to be transformed before being stored",
										"It is designed exclusively for producing business intelligence reports",
									],
									correctIndex: 0,
									explanation:
										"Data lakes can store raw data in different formats and commonly use schema-on-read.",
								},
								{
									type: "multiple-choice",
									prompt: "What does schema-on-read mean?",
									options: [
										"structure of the data is interpreted when it is accessed or read",
										"Every record must follow a predefined structure before it can be stored",
										"Data is automatically converted into relational tables during ingestion",
										"database removes the need to define structures for analytical queries",
									],
									correctIndex: 0,
									explanation:
										"Schema-on-read applies or interprets a structure when the stored data is accessed.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which statement best describes a traditional data warehouse?",
									options: [
										"It organizes prepared data into structured formats for reporting and analysis",
										"It stores only unprocessed files without defining their structure",
										"It is designed primarily for storing application backups and media files",
										"It prevents users from performing analytical queries against stored information",
									],
									correctIndex: 0,
									explanation:
										"Traditional data warehouses organize structured, prepared data for analytical workloads.",
								},
								{
									type: "multiple-choice",
									prompt: "What does a lakehouse combine?",
									options: [
										"Characteristics of data lakes and data warehouses, including ACID capabilities on object storage",
										"Traditional relational databases and physical data centre networking",
										"Real-time event processing and application deployment automation",
										"Cloud object storage and identity management without analytical capabilities",
									],
									correctIndex: 0,
									explanation:
										"A lakehouse combines aspects of lakes and warehouses, including support for ACID capabilities on object storage.",
								},
							],
						},
					},

					{
						q: "What is a key characteristic of Kappa architecture?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"What is the main characteristic of Kappa architecture?",
									options: [
										"It uses a stream-first pipeline for processing and reprocessing data",
										"It maintains separate batch and speed processing layers",
										"It processes only scheduled historical datasets",
										"It eliminates the need for event ingestion",
									],
									correctIndex: 0,
									explanation:
										"Kappa architecture uses a stream-first approach for processing and reprocessing data.",
								},
								{
									type: "multiple-choice",
									prompt:
										"How does Kappa architecture differ from Lambda architecture?",
									options: [
										"Kappa uses a streaming-based approach",
										"Kappa uses only batch processing",
										"Kappa eliminates data processing",
										"Kappa requires separate databases for every event",
									],
									correctIndex: 0,
									explanation:
										"Kappa uses a stream-first pipeline, whereas Lambda uses separate batch and speed processing layers.",
								},
								{
									type: "multiple-choice",
									prompt: "What is micro-batch processing?",
									options: [
										"Grouping incoming events into small time windows and processing them frequently",
										"Processing all historical information once at the end of each year",
										"Processing each event individually without grouping or scheduling",
										"Storing incoming events without performing any processing operations",
									],
									correctIndex: 0,
									explanation:
										"Micro-batch processing groups events into small windows and processes those groups frequently.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which workload would be a suitable example of stream-first processing?",
									options: [
										"Continuously processing incoming events from an application as they arrive",
										"Generating a report from a fixed historical dataset once every year",
										"Manually exporting database records whenever an administrator requests them",
										"Creating a monthly archive of application logs without processing new events",
									],
									correctIndex: 0,
									explanation:
										"Stream-first processing is suited to workloads that continuously process incoming events.",
								},
							],
						},
					},

					// Week 11 — Cloud AI and Machine Learning

					{
						q: "What is the primary purpose of Retrieval-Augmented Generation (RAG)?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What does Retrieval-Augmented Generation combine?",
									options: [
										"Language models with retrieval systems to provide relevant information",
										"Relational databases with traditional applications to replace language models",
										"Foundation model training with hardware virtualization to remove external data",
										"Machine learning algorithms with network security to prevent information retrieval",
									],
									correctIndex: 0,
									explanation:
										"RAG combines retrieval systems with language models so relevant information can be used when generating responses.",
								},
								{
									type: "multiple-choice",
									prompt: "Purpose of embeddings in a RAG system?",
									options: [
										"Representing information as numerical vectors that capture semantic meaning",
										"Encrypting documents so language models cannot access their contents",
										"Compressing application code before deploying it to a cloud environment",
										"Replacing the language model with a traditional relational database",
									],
									correctIndex: 0,
									explanation:
										"Embeddings represent information as vectors, allowing semantically similar content to be identified.",
								},
								{
									type: "multiple-choice",
									prompt: "What is the role of a vector DB in RAG?",
									options: [
										"Storing and searching vector embeddings to retrieve relevant information",
										"Training foundation models using only their original training datasets",
										"Managing application permissions and controlling access to cloud infrastructure",
										"Converting natural language responses into executable application code",
									],
									correctIndex: 0,
									explanation:
										"A vector database stores embeddings and supports similarity searches to retrieve relevant information.",
								},
								{
									type: "multiple-choice",
									prompt:
										"How does retrieved information help a language model generate a response?",
									options: [
										"Relevant retrieved content is provided as context for the model's response",
										"Retrieved documents automatically replace the language model's existing parameters",
										"vector database directly generates the final natural language response",
										"Retrieved information permanently retrains the foundation model after every request",
									],
									correctIndex: 0,
									explanation:
										"Retrieved information provides additional context that the language model can use when generating its response.",
								},
							],
						},
					},

					{
						q: "Purpose of a model registry in an MLOps environment?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "What is the primary purpose of a model registry?",
									options: [
										"Centrally storing and managing approved machine learning model versions",
										"Collecting raw data from external applications before model training",
										"Automatically generating training datasets from application logs",
										"Providing network connectivity to cloud-hosted application endpoints",
									],
									correctIndex: 0,
									explanation:
										"A model registry centrally stores and manages approved model versions.",
								},
								{
									type: "multiple-choice",
									prompt: "Why is model versioning important?",
									options: [
										"It allows teams to track model changes and identify which version is being used",
										"It ensures that every model deployment permanently replaces previous versions",
										"It eliminates the need to evaluate models before they are deployed",
										"It automatically improves model accuracy whenever a new version is created",
									],
									correctIndex: 0,
									explanation:
										"Versioning helps teams track changes and identify the models used in different environments.",
								},
								{
									type: "multiple-choice",
									prompt: "What does experiment tracking record?",
									options: [
										"Parameters, metrics, and artifacts so teams can compare and reproduce experiments",
										"Only the number of users accessing a deployed model endpoint",
										"Cloud network routes and firewall rules used during model deployment",
										"Database credentials and storage permissions for application services",
									],
									correctIndex: 0,
									explanation:
										"Experiment tracking records parameters, metrics, and artifacts to support comparison and reproducibility.",
								},
								{
									type: "multiple-choice",
									prompt:
										"How does a model registry support the model deployment lifecycle?",
									options: [
										"It helps teams manage approved versions as models move toward deployment",
										"It automatically collects all incoming data and replaces the training process",
										"It removes the need to monitor models after they become available",
										"It prevents teams from comparing different model versions or experiments",
									],
									correctIndex: 0,
									explanation:
										"A registry helps manage model versions and supports the process of approving and deploying models.",
								},
							],
						},
					},

					// Week 12 — Cloud Governance and FinOps

					{
						q: "Purpose of combining cloud governance and FinOps?",
						a: ["Continue to the first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Purpose of cloud governance?",
									options: [
										"Establishing policies, controls, and responsibilities for managing cloud resources",
										"Reducing all cloud spending regardless of the business value provided",
										"Allowing individual teams to deploy resources without organizational restrictions",
										"Replacing cloud monitoring with manual reviews of monthly invoices",
									],
									correctIndex: 0,
									explanation:
										"Cloud governance establishes the policies and controls used to manage cloud environments.",
								},
								{
									type: "multiple-choice",
									prompt: "What is the primary goal of FinOps?",
									options: [
										"Maximizing business value from cloud spending",
										"Eliminating every cloud expense regardless of its purpose",
										"Transferring all cloud decisions to finance departments",
										"Replacing variable cloud pricing with fixed hardware purchases",
									],
									correctIndex: 0,
									explanation:
										"FinOps focuses on maximizing the business value organizations receive from their cloud spending.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Which sequence represents the three FinOps lifecycle phases?",
									options: [
										"Inform, Optimize, Operate",
										"Identify, Monitor, Report",
										"Plan, Deploy, Maintain",
										"Purchase, Configure, Replace",
									],
									correctIndex: 0,
									explanation:
										"The three FinOps lifecycle phases are Inform, Optimize, and Operate.",
								},
								{
									type: "multiple-choice",
									prompt:
										"which FinOps phase do Orgs improve resource efficiency through rightsizing and removing unnecessary resources?",
									options: ["Inform", "Optimize", "Operate", "Report"],
									correctIndex: 1,
									explanation:
										"The Optimize phase focuses on improving resource efficiency, including rightsizing and removing unnecessary resources.",
								},
								{
									type: "multiple-choice",
									prompt: "Which activity is associated with the Inform phase?",
									options: [
										"Providing spending visibility, allocation, forecasting, benchmarking, and anomaly detection",
										"Removing unnecessary resources and changing instance sizes to reduce expenditure",
										"Deploying application updates and maintaining production infrastructure",
										"Replacing cloud resources with physical servers to eliminate variable costs",
									],
									correctIndex: 0,
									explanation:
										"Inform provides visibility into spending through allocation, forecasting, benchmarking, and anomaly detection.",
								},
							],
						},
					},
				],
			},
		},
		CompArch: {
			quiz4: [
				{
					q: "What is this lecture about?",
					a: ["Networking", "RISC", "Databases", "Operating systems"],
					c: 1,
				},
				{
					q: "What is a lecture objective?",
					a: ["Graphics", "Networking", "Register allocation", "Databases"],
					c: 2,
				},
				{
					q: "What did IBM System/360 introduce?",
					a: ["Computer families", "Microprocessors", "Cache", "RISC"],
					c: 0,
				},
				{
					q: "What does pipelining allow?",
					a: ["More storage", "Faster disks", "Compression", "Parallel stages"],
					c: 3,
				},
				{
					q: "What describes RISC?",
					a: [
						"Direct memory access",
						"Simple instructions",
						"Complex formats",
						"Microcode",
					],
					c: 1,
				},
				{
					q: "Which is a RISC architecture?",
					a: ["x86", "CISC-64", "RISC-V", "MS-DOS"],
					c: 2,
				},
				{
					q: "Why is RISC useful?",
					a: [
						"No compiler needed",
						"One-cycle instructions",
						"No cache needed",
						"Simpler pipelines",
					],
					c: 3,
				},
				{
					q: "Which instructions access data memory in RISC?",
					a: ["Load and store", "Arithmetic", "Branch", "All instructions"],
					c: 0,
				},
				{
					q: "Why was CISC developed?",
					a: [
						"Remove high-level languages",
						"Fewer addressing modes",
						"Support complex languages",
						"Remove hardware execution",
					],
					c: 2,
				},
				{
					q: "What do execution characteristics determine?",
					a: [
						"Case size",
						"Operations and sequencing",
						"Programming languages",
						"Disk capacity",
					],
					c: 1,
				},
				{
					q: "Which operation moves data?",
					a: ["Conditionals", "Returns", "Loops", "Assignments"],
					c: 3,
				},
				{
					q: "What affects procedure call time?",
					a: [
						"Parameters and nesting",
						"File count",
						"Cache size",
						"Variable names",
					],
					c: 0,
				},
				{
					q: "What is a local variable?",
					a: [
						"Shared variable",
						"Hardware variable",
						"Function variable",
						"Numeric variable",
					],
					c: 2,
				},
				{
					q: "What does a scalar variable hold?",
					a: [
						"Text only",
						"One value",
						"Multiple functions",
						"Different types",
					],
					c: 1,
				},
				{
					q: "What is temporal locality?",
					a: [
						"Nearby addresses",
						"Startup access",
						"Consecutive storage",
						"Repeated access",
					],
					c: 3,
				},
				{
					q: "What is spatial locality?",
					a: [
						"Nearby array elements",
						"Repeated variables",
						"Repeated functions",
						"Register access",
					],
					c: 0,
				},
				{
					q: "How does cache use temporal locality?",
					a: [
						"Permanent storage",
						"More RAM",
						"Keeps recent data",
						"Replaces registers",
					],
					c: 2,
				},
				{
					q: "Which nested procedure returns first?",
					a: ["A", "C", "B", "All together"],
					c: 1,
				},
				{
					q: "What should optimization focus on?",
					a: [
						"Every instruction",
						"Fewer registers",
						"No pipelines",
						"Frequent bottlenecks",
					],
					c: 3,
				},
				{
					q: "Why does RISC use many registers?",
					a: [
						"Fewer memory accesses",
						"Larger programs",
						"No decoding",
						"Store instructions",
					],
					c: 0,
				},
				{
					q: "Why store local variables in registers?",
					a: [
						"Share variables",
						"Remove procedures",
						"Reduce memory access",
						"Increase disk space",
					],
					c: 2,
				},
				{
					q: "What happens during procedure calls?",
					a: [
						"Registers clear",
						"Values may need saving",
						"ISA changes",
						"Variables enter cache",
					],
					c: 1,
				},
				{
					q: "Why use register windows?",
					a: [
						"More RAM",
						"Store instructions",
						"Remove variables",
						"Support procedure calls",
					],
					c: 3,
				},
				{
					q: "What are the three register window areas?",
					a: [
						"Parameter, local, temporary",
						"Cache, memory, instruction",
						"Input, output, control",
						"Global, branch, address",
					],
					c: 0,
				},
				{
					q: "Why overlap register windows?",
					a: [
						"Share processors",
						"Increase cache",
						"Pass parameters directly",
						"Store variables in RAM",
					],
					c: 2,
				},
				{
					q: "Which registers overlap?",
					a: [
						"Local and local",
						"Temporary and parameter",
						"Global and local",
						"Parameter and parameter",
					],
					c: 1,
				},
				{
					q: "What does CWP identify?",
					a: [
						"Oldest procedure",
						"Register count",
						"Next instruction",
						"Active window",
					],
					c: 3,
				},
				{
					q: "What happens when windows are full?",
					a: [
						"A window is saved to memory",
						"CPU stops",
						"Calls are cancelled",
						"Windows expand",
					],
					c: 0,
				},
				{
					q: "What does SWP track?",
					a: ["Current instruction", "CPU cores", "Saved window", "Cache size"],
					c: 2,
				},
				{
					q: "How do registers differ from cache?",
					a: [
						"Blocks vs. variables",
						"Compiler allocation vs. replacement",
						"Registers are slower",
						"Local variables vs. instructions",
					],
					c: 1,
				},
				{
					q: "What are symbolic registers?",
					a: [
						"Physical memory",
						"Completed instructions",
						"Clock controls",
						"Virtual register names",
					],
					c: 3,
				},
				{
					q: "What if physical registers run out?",
					a: [
						"Use memory",
						"Create more registers",
						"Remove instructions",
						"Switch to CISC",
					],
					c: 0,
				},
				{
					q: "Why is CISC harder to optimize?",
					a: [
						"Cannot run programs",
						"Needs multiple CPUs",
						"Complex instructions",
						"No memory addressing",
					],
					c: 2,
				},
				{
					q: "Why might CISC be slower?",
					a: [
						"No arithmetic",
						"Control overhead",
						"Disk access",
						"No registers",
					],
					c: 1,
				},
				{
					q: "Which describes RISC?",
					a: [
						"Complex addressing",
						"Variable formats",
						"Microcode-heavy",
						"Simple formats",
					],
					c: 3,
				},
				{
					q: "How do modern x86 CPUs handle complex instructions?",
					a: [
						"Decode into simpler operations",
						"Convert to RISC-V",
						"Execute from RAM",
						"Remove complex instructions",
					],
					c: 0,
				},
				{
					q: "What are the two basic RISC execution phases?",
					a: [
						"Decode and memory",
						"Memory and write-back",
						"Fetch and execute",
						"Execute and storage",
					],
					c: 2,
				},
				{
					q: "Which pipeline stage decodes instructions?",
					a: ["IF", "ID", "EX", "WB"],
					c: 1,
				},
				{
					q: "What does pipelining allow?",
					a: [
						"No dependencies",
						"Fewer instructions",
						"One-cycle completion",
						"Simultaneous stages",
					],
					c: 3,
				},
				{
					q: "What is a delayed branch?",
					a: [
						"Branch takes effect after next instruction",
						"Removed before decoding",
						"Executes twice",
						"Waits for memory",
					],
					c: 0,
				},
				{
					q: "What is a delayed load?",
					a: [
						"Blocks registers",
						"Memory without instructions",
						"Allows time for loaded data",
						"Always takes multiple cycles",
					],
					c: 2,
				},
				{
					q: "What is loop unrolling?",
					a: [
						"Removing loops",
						"Repeating loop operations",
						"Moving variables to RAM",
						"Using multiple CPUs",
					],
					c: 1,
				},
				{
					q: "What does loop unrolling improve?",
					a: [
						"Removes conditions",
						"Eliminates memory access",
						"Uses fewer registers",
						"Reduces loop overhead",
					],
					c: 3,
				},
				{
					q: "What does NOOP do?",
					a: [
						"Does nothing",
						"Cancels procedures",
						"Accesses memory",
						"Repeats operations",
					],
					c: 0,
				},
				{
					q: "How can a branch delay slot be optimized?",
					a: [
						"Skip fetching",
						"Add more branches",
						"Place a useful instruction",
						"Stop execution",
					],
					c: 2,
				},
				{
					q: "How do modern RISC and CISC processors relate?",
					a: [
						"RISC replaced CISC",
						"Combine both approaches",
						"CISC cannot pipeline",
						"Identical performance",
					],
					c: 1,
				},
				{
					q: "What does RISC stand for?",
					a: [
						"Reduced Instruction Set Computer",
						"Rapid Integrated System Controller",
						"Register Instruction Storage Component",
						"Reduced Internal Software Configuration",
					],
					c: 0,
				},
				{
					q: "Which topic is covered in the lecture?",
					a: [
						"Network routing",
						"Database indexing",
						"Graph coloring for register allocation",
						"Virtual machine setup",
					],
					c: 2,
				},
				{
					q: "Why separate architecture from implementation?",
					a: [
						"To eliminate software",
						"To share architecture across different implementations",
						"To make all hardware identical",
						"To remove processor instructions",
					],
					c: 1,
				},
				{
					q: "What did Intel introduce in 1971?",
					a: [
						"First cache memory",
						"First pipelined processor",
						"IBM System/360",
						"Intel 4004 microprocessor",
					],
					c: 3,
				},
				{
					q: "Why use regular RISC instruction formats?",
					a: [
						"Simpler instruction decoding",
						"Instructions bypass the CPU",
						"Registers are unnecessary",
						"All operations access memory",
					],
					c: 0,
				},
				{
					q: "Where are ARM processors commonly used?",
					a: [
						"Desktop computers only",
						"Research equipment only",
						"Phones, tablets, laptops, and servers",
						"Older embedded systems only",
					],
					c: 2,
				},
				{
					q: "What does open-standard RISC-V mean?",
					a: [
						"One company must manufacture it",
						"Its specifications are publicly available",
						"It is only for academics",
						"Its instruction set cannot be extended",
					],
					c: 1,
				},
				{
					q: "What does LW R1, 0(R2) do?",
					a: [
						"Adds R1 and R2",
						"Stores R1 in memory",
						"Copies R2 into R1",
						"Loads memory data into R1",
					],
					c: 3,
				},
				{
					q: "What is the semantic gap?",
					a: [
						"The difference between high-level operations and hardware instructions",
						"The difference between cache and RAM",
						"The difference between clock speeds",
						"The difference between local and global variables",
					],
					c: 0,
				},
				{
					q: "What does execution sequencing affect?",
					a: [
						"Physical memory size",
						"Available programming languages",
						"Processor control and pipeline design",
						"Hard drive capacity",
					],
					c: 2,
				},
				{
					q: "What does an IF statement control?",
					a: [
						"Register data movement",
						"Program execution order",
						"Variable memory allocation",
						"Secondary storage transfers",
					],
					c: 1,
				},
				{
					q: "Why can procedure calls be expensive?",
					a: [
						"They require a new processor",
						"They permanently increase program size",
						"They disable the cache",
						"They handle parameters and execution state",
					],
					c: 3,
				},
				{
					q: "What happens to a local variable after its function ends?",
					a: [
						"Its lifetime ends",
						"It becomes global",
						"It stays in a register",
						"It copies to other functions",
					],
					c: 0,
				},
				{
					q: "Which is a scalar variable?",
					a: [
						"int numbers[10]",
						"float temperatures[5]",
						"char grade = 'A'",
						"int scores[20]",
					],
					c: 2,
				},
				{
					q: "Repeatedly accessing the same address demonstrates what?",
					a: [
						"Spatial locality",
						"Temporal locality",
						"Sequential execution",
						"Instruction parallelism",
					],
					c: 1,
				},
				{
					q: "Why are nearby array elements likely to be accessed?",
					a: [
						"They are always in registers",
						"The CPU repeats array operations",
						"Arrays prevent random access",
						"They are stored consecutively",
					],
					c: 3,
				},
				{
					q: "Accessing addresses 2000 and 2001 demonstrates what?",
					a: [
						"Spatial locality",
						"Temporal locality",
						"Register allocation",
						"Procedure nesting",
					],
					c: 0,
				},
				{
					q: "What does the call stack track?",
					a: [
						"All permanent variables",
						"Processor cache blocks",
						"Active procedures and return order",
						"Instructions accessing memory",
					],
					c: 2,
				},
				{
					q: "Why can pipelines become inefficient?",
					a: [
						"They use too many registers",
						"Branches can waste prefetched instructions",
						"They prevent instruction decoding",
						"They require secondary storage",
					],
					c: 1,
				},
				{
					q: "How can software improve register usage?",
					a: [
						"Give each variable a processor",
						"Increase register file size",
						"Move everything into cache",
						"Use compiler register allocation",
					],
					c: 3,
				},
				{
					q: "Why use registers for frequent operands?",
					a: [
						"They provide fast, nearby storage",
						"They exceed main memory capacity",
						"They permanently store data",
						"They need no addressing",
					],
					c: 0,
				},
				{
					q: "What may need restoring after a procedure returns?",
					a: [
						"The instruction set",
						"All cache blocks",
						"The caller's variables and results",
						"The entire program",
					],
					c: 2,
				},
				{
					q: "How do register windows handle procedure calls?",
					a: [
						"Copy registers to storage",
						"Switch to another register set",
						"Replace registers with cache",
						"Permanently add registers",
					],
					c: 1,
				},
				{
					q: "What do temporary registers do in a register window?",
					a: [
						"Store global variables",
						"Hold the current instruction",
						"Store all main memory data",
						"Exchange parameters and results",
					],
					c: 3,
				},
				{
					q: "What do register windows help reduce?",
					a: [
						"Saving and restoring registers through memory",
						"Instruction decoding",
						"Instruction cache access",
						"Arithmetic operations",
					],
					c: 0,
				},
				{
					q: "How are parameters shared between adjacent procedures?",
					a: [
						"Through instruction cache",
						"Through global memory",
						"Through overlapping registers",
						"Through secondary storage",
					],
					c: 2,
				},
				{
					q: "What does the Current Window Pointer do?",
					a: [
						"Finds the oldest procedure",
						"Maps register references to physical registers",
						"Counts memory instructions",
						"Tracks clock cycles",
					],
					c: 1,
				},
				{
					q: "What causes a register window overflow?",
					a: [
						"Too many arithmetic instructions",
						"Too many cache blocks",
						"Too few instruction types",
						"A new call would overwrite a needed window",
					],
					c: 3,
				},
				{
					q: "How is a saved register window reused?",
					a: [
						"It is restored from memory",
						"A new processor is assigned",
						"Remaining instructions are skipped",
						"It is permanently discarded",
					],
					c: 0,
				},
				{
					q: "How are global variables handled by the compiler?",
					a: [
						"Stored in temporary registers",
						"Placed in instruction cache",
						"Allocated to memory",
						"Stored only on the call stack",
					],
					c: 2,
				},
				{
					q: "What does a cache generally store?",
					a: [
						"Only instructions",
						"Recently accessed memory blocks",
						"Only local variables",
						"Only procedure parameters",
					],
					c: 1,
				},
				{
					q: "What if symbolic registers exceed physical registers?",
					a: [
						"The CPU creates more registers",
						"The architecture changes",
						"All symbolic registers disappear",
						"Some variables go into memory",
					],
					c: 3,
				},
				{
					q: "Why might CISC not always produce smaller programs?",
					a: [
						"Short instructions do not always use fewer bits",
						"CISC lacks arithmetic instructions",
						"CISC instructions exceed program size",
						"CISC cannot encode instructions",
					],
					c: 0,
				},
				{
					q: "What is a drawback of a large microprogram control store?",
					a: [
						"It prevents register use",
						"It removes instruction decoding",
						"It can add control complexity and overhead",
						"It prevents simple instructions",
					],
					c: 2,
				},
				{
					q: "Which describes RISC instruction formats?",
					a: [
						"Many variable-length formats",
						"Fixed, simple formats",
						"Memory-only instructions",
						"Microcode for every operation",
					],
					c: 1,
				},
				{
					q: "How do ARM and x86 differ?",
					a: [
						"They use identical instruction sets",
						"ARM is CISC; x86 is RISC",
						"Both are mobile-only",
						"ARM is RISC; x86 is CISC",
					],
					c: 3,
				},
				{
					q: "What happens during a load instruction's memory stage?",
					a: [
						"Data moves between memory and a register",
						"Machine code is generated",
						"A branch destination is calculated",
						"The instruction is stored permanently",
					],
					c: 0,
				},
				{
					q: "Which pipeline stage performs arithmetic or logic?",
					a: ["IF", "ID", "EX", "MEM"],
					c: 2,
				},
				{
					q: "What can make pipelining difficult?",
					a: [
						"Instructions cannot run in parallel",
						"Dependencies and branches cause hazards",
						"Instructions must run one at a time",
						"Registers cannot be used",
					],
					c: 1,
				},
				{
					q: "Why rearrange instructions during delayed load optimization?",
					a: [
						"To increase memory operations",
						"To remove instruction fetch",
						"To force CPU delays",
						"To do useful work while data loads",
					],
					c: 3,
				},
				{
					q: "How can loop unrolling improve locality?",
					a: [
						"Reuse values across loop operations",
						"Prevent array access",
						"Remove all loop variables",
						"Move arrays to secondary storage",
					],
					c: 0,
				},
				{
					q: "Why place a NOOP after a delayed branch?",
					a: [
						"To calculate the destination",
						"To load an instruction into a register",
						"To fill an unused delay slot",
						"To repeat the branch",
					],
					c: 2,
				},
				{
					q: "What affects overall processor performance?",
					a: [
						"RISC always beats CISC",
						"Architecture, implementation, compiler, and workload",
						"Pipelines are no longer needed",
						"Compiler optimization has little effect",
					],
					c: 1,
				},
			],
			finalExam: {
				OperatingSystemSupport: [
					// Slide 1 - Operating System Support
					{
						q: "Which assessment of this statement is correct?",
						a: ["The OS manages resources and runs programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 2 - Learning Objectives
					{
						q: "Which memory concept?",
						a: [
							"Database indexing",
							"Network routing",
							"Paging and page tables",
							"Compiler optimization",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Lecture covers process states, PCBs, and context switches.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - Objectives and Functions
					{
						q: "What are the OS's two goals?",
						a: [
							"Security and portability",
							"Convenience and efficiency",
							"Speed and compatibility",
							"Reliability and scalability",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Convenience makes computers easier to use.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Layers and Views of a Computer System
					{
						q: "Which layer sits above computer hardware?",
						a: [
							"Application programs",
							"Utilities",
							"OS",
							"End-user interface",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Applications sit between utilities and users.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Operating System Services
					{
						q: "Which is an OS service?",
						a: [
							"Designing application interfaces",
							"Creating programming languages",
							"Controlled access to files",
							"Manufacturing hardware components",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["OS provides error detection and response.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - System Calls and User/Kernel Mode
					{
						q: "How do applications request OS services?",
						a: [
							"Through system calls",
							"Through direct memory replacement",
							"Through compiler instructions",
							"Through hardware installation",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["User/kernel modes protect the OS.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - O/S as a Resource Manager
					{
						q: "What is the kernel?",
						a: [
							"storage device for user files",
							"Core OS functions",
							"program that replaces CPU",
							"section reserved exclusively for applications",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The OS allocates CPU time to programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Types of Operating System
					{
						q: "Which OS type is associated with multitasking?",
						a: [
							"Single-program system",
							"Batch-only system",
							"Multiprogramming system",
							"Hardware-only system",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["OS types include Interactive and batch systems.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Early Systems (History)
					{
						q: "What was a scheduling problem in early computer systems?",
						a: [
							"Manual CPU sign-ups",
							"OS assigned every job CPU",
							"Programs were automatically scheduled by monitor",
							"Users could execute unlimited jobs simultaneously",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Early computer systems in the late 1940s to mid-1950s operated without an OS.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Simple Batch Systems (History)
					{
						q: "Role of the batch monitor?",
						a: [
							"Compile every program while it was running",
							"Control sequence of jobs in batch",
							"Allow users to directly control hardware",
							"Allocate processors to every job",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["After a job finishes, control returns to the monitor so it can read the next job.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Memory Layout for Resident Monitor
					{
						q: "Why was a timer a hardware feature for a resident monitor?",
						a: [
							"To increase memory",
							"To prevent job from monopolizing system",
							"To automatically compile user programs",
							"To eliminate need for interrupts",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Privileged instructions, such as I/O operations, were intended to be executed only by the monitor.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Multi-programmed Batch Systems
					{
						q: "Why was CPU utilization poor in a single-program system?",
						a: [
							"CPU waited while slow I/O operations completed",
							"OS used every memory location",
							"Multiple programs competed for same CPU",
							"CPU could not execute arithmetic instructions",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["CPU spends over 96% of its time waiting for I/O devices.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Multi-Programming with Two Programs
					{
						q: "What happens when one program in a multiprogramming system must wait for I/O?",
						a: [
							"OS shuts down CPU",
							"CPU switches to another program",
							"waiting program is permanently removed",
							"CPU remains idle until I/O finishes",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Multiprogramming with two programs requires enough memory to hold the OS and both user programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Multi-Programming with Three Programs
					{
						q: "What concept does 3-program multiprogramming show?",
						a: [
							"Virtualization",
							"Multitasking",
							"Disk partitioning",
							"Memory compaction",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Multiprogramming allows the CPU to switch between programs rather than waiting for one program to finish all its operations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Utilization
					{
						q: "What is a benefit of multiprogramming by the utilization diagrams?",
						a: [
							"Reducing need for RAM",
							"Eliminating all I/O operations",
							"Improving resource utilization by overlapping activity",
							"Allowing only one process to occupy memory",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Multiprogramming can improve CPU utilization by allowing another job to execute while one job waits for I/O.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Time Sharing Systems
					{
						q: "What distinguishes a time-sharing system?",
						a: [
							"Each user receives dedicated physical CPU",
							"CPU's time is shared among multiple users",
							"Only batch jobs are allowed to execute",
							"Users must wait for all other programs to finish",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In a time-sharing system, the OS interleaves user programs in short bursts or quanta of computation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Scheduling
					{
						q: "Which scheduling type decides which available process will execute on the CPU next?",
						a: [
							"Long-term scheduling",
							"Medium-term scheduling",
							"Short-term scheduling",
							"I/O scheduling",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["I/O scheduling determines which pending I/O request will be handled by an available I/O device.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Long Term Scheduling
					{
						q: "What does the long-term scheduler control?",
						a: [
							"degree of multiprogramming",
							"order of CPU instructions",
							"allocation of cache blocks",
							"order of memory addresses",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Once a job is submitted, it becomes a process for the short-term scheduler or a swapped-out job for the medium-term scheduler.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Medium Term Scheduling
					{
						q: "What OS function is associated with medium-term scheduling?",
						a: [
							"Instruction decoding",
							"Swapping processes in and out",
							"Selecting next CPU instruction",
							"Managing application file formats",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Medium-term scheduling can involve memory management when virtual memory is not available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Short Term Scheduler
					{
						q: "Why does the short-term scheduler execute more frequently than the long-term scheduler?",
						a: [
							"It makes fine-grained decisions about which process runs next",
							"It determines which programs users are allowed to install",
							"It controls when new jobs enter system",
							"It manages swapping function",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The short-term scheduler is the dispatcher.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Five State Process Model
					{
						q: "In the five-state process model, which state describes a process waiting for a resource such as I/O?",
						a: ["New", "Ready", "Running", "Waiting"],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A process in the ready state is waiting for access to the CPU rather than waiting for an I/O resource.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Process Control Block
					{
						q: "Which process control block field stores the address of the next instruction to execute?",
						a: [
							"Priority",
							"Program counter",
							"Memory pointers",
							"Accounting information",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The process control block can contain I/O status information and accounting information.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Scheduling Example
					{
						q: "Which assessment of this statement is correct?",
						a: ["When process B is selected, its saved context data are restored so execution can continue where it left off.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Key Elements of O/S for multiprogramming
					{
						q: "What does the short-term queue contain?",
						a: [
							"All jobs stored on disk",
							"Processes waiting for I/O devices",
							"Processes in ready state",
							"Completed processes awaiting deletion",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Slide: round-robin scheduling and priority levels as possible ways to select processes from the short-term queue.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Process Scheduling
					{
						q: "Where is a process request placed before it becomes a ready process?",
						a: [
							"I/O queue",
							"long-term queue",
							"short-term queue",
							"halted queue",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["CPU alternates between OS instructions and user processes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 26 - Operating Systems on Multicore Processors
					{
						q: "What is one responsibility of an OS on a multicore CPU?",
						a: [
							"Scheduling runnable threads across multiple CPU cores",
							"Assigning every process its own RAM chip",
							"Preventing all threads from executing simultaneously",
							"Removing synchronization between shared resources",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The OS must manage the trade-off between parallel execution and shared-resource contention.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 27 - Memory Management
					{
						q: "How is memory divided in a uniprogramming system?",
						a: [
							"Into section for OS and section for one executing program",
							"Into equal sections for multiple active processes",
							"Entirely between OS and disk cache",
							"Into sections for every CPU core",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In a multiprogramming system, the user portion of memory is subdivided and shared among active processes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 28 - Swapping
					{
						q: "What problem does swapping help address?",
						a: [
							"CPU's inability to execute multiple instructions",
							"CPU idle time caused by slow I/O operations",
							"lack of privileged instructions",
							"inability to store files on disk",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Increasing memory is presented as a possible solution, although it is expensive and can lead to larger programs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 29 - What is Swapping?
					{
						q: "Where are processes in the long-term queue stored in the swapping model?",
						a: [
							"In CPU registers",
							"In CPU cache",
							"On disk",
							"In I/O controller",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["If all processes in memory are blocked, the system may swap out a blocked process and bring in a ready one.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 30 - Partitioning
					{
						q: "In fixed-sized partitioning, how is a process assigned to a partition?",
						a: [
							"It is placed in largest partition",
							"It is fitted into smallest partition that can hold it",
							"It is divided equally across every partition",
							"It is always assigned first partition",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["3 MB in a 4 MB partition wastes 1 MB.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 31 - Fixed Partitioning
					{
						q: "What is a characteristic of fixed partitioning ?",
						a: [
							"Memory is divided into predefined sections",
							"Each process receives exactly its requested memory size",
							"Partitions are continuously resized during execution",
							"Processes are stored only in disk-based queues",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 32 - Variable Sized Partitions (1)
					{
						q: "How much memory is initially allocated to a process under variable-sized partitioning?",
						a: [
							"fixed amount determined at system startup",
							"Exactly amount required by process",
							"remaining user memory area",
							"amount equal to largest partition",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Variable-sized partitioning can leave a small unused space at the end of memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 33 - Variable Sized Partitions (2)
					{
						q: "What is compaction intended to accomplish?",
						a: [
							"Move processes to disk permanently",
							"Combine scattered free spaces into one larger free block",
							"Divide large processes into smaller instructions",
							"Increase number of fixed-size partitions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Joining adjacent free spaces is one solution to the fragmentation caused by variable-sized partitions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 34 - Effect of Dynamic Partitioning
					{
						q: "What memory-management problem can develop as variable-sized partitions are repeatedly allocated and released?",
						a: [
							"Fragmentation",
							"Instruction pipelining",
							"Register overflow",
							"Cache coherence",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Dynamic partitioning can result in scattered free spaces between allocated memory regions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 35 - Relocation
					{
						q: "How does the CPU convert a logical address into a physical address in the relocation method described?",
						a: [
							"By multiplying logical address by process size",
							"By adding process's base address to logical address",
							"By subtracting memory size from logical address",
							"By replacing logical address with page number",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 36 - Logical and Physical Addresses…
					{
						q: "Which component translates logical addresses into physical addresses?",
						a: [
							"I/O controller",
							"process scheduler",
							"Memory Management Unit",
							"instruction decoder",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A physical address identifies the actual location of data in the computer's memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 37 - Paging
					{
						q: "What are the equal-sized chunks of physical memory called in paging?",
						a: ["Pages", "Page frames", "Segments", "Partitions"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 38 - Allocation of Free Frames
					{
						q: "What does the OS maintain to support the allocation of page frames?",
						a: [
							"list of free frames",
							"list of unused CPU registers",
							"queue of completed instructions",
							"table of I/O commands",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Paging allows a process's pages to be placed in non-contiguous physical page frames.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 39 - Logical and Physical Addresses - Paging
					{
						q: "Which assessment of this statement is correct?",
						a: ["The page table identifies the physical frame location associated with each page of a process.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 40 - Virtual Memory
					{
						q: "What is demand paging?",
						a: [
							"Loading every page of process before execution",
							"Bringing pages into memory as they are required",
							"Dividing RAM into variable-sized partitions",
							"Keeping all processes permanently on disk",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Page fault: required page is absent from RAM.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 41 - Thrashing
					{
						q: "What is thrashing?",
						a: [
							"CPU spends most of its time swapping pages instead of executing instructions",
							"OS permanently disables virtual memory",
							"CPU executes every process without interruption",
							"memory manager stops replacing pages",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Reducing the number of running processes is listed as one possible solution to thrashing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 42 - Bonus
					{
						q: "Why can virtual memory allow a process larger than available physical memory to run?",
						a: [
							"process is copied into CPU registers",
							"Only pages currently required need to be in RAM",
							"OS automatically increases physical RAM",
							"All process instructions are executed directly from disk",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Virtual memory provides the user with the perception of a larger memory space than the available physical memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 43 - Translation Lookaside Buffer
					{
						q: "What problem does the Translation Lookaside Buffer help reduce?",
						a: [
							"Repeated page-table memory accesses during address translation",
							"amount of disk space required for program files",
							"number of processes waiting for I/O",
							"need to store instructions in RAM",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["TLB caches recent page-table entries.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 44 - TLB Operation
					{
						q: "What does the CPU check first when using the TLB for address translation?",
						a: [
							"Whether required page-table entry is in TLB",
							"Whether process has completed execution",
							"Whether disk block is empty",
							"Whether CPU cache contains process",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["TLB speeds translation by caching page-table entries.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 45 - TLB and Cache Operation
					{
						q: "After a physical address has been generated, what does the memory system consult to check whether the required block is present?",
						a: [
							"long-term queue",
							"process control block",
							"RAM cache",
							"I/O scheduling queue",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["If the required page-table entry is not present in the TLB, it must be accessed from the page table.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 46 - Segmentation
					{
						q: "How does segmentation differ from paging in terms of programmer visibility?",
						a: [
							"Segmentation is visible to programmer, while paging usually is not",
							"Paging is visible to programmer, while segmentation usually is not",
							"Both are always visible to programmer",
							"Neither is ever visible to programmer",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Segmentation allocates different segments to a program and its data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 47 - Advantages of Segmentation
					{
						q: "Which is an advantage of segmentation?",
						a: [
							"It prevents programs from sharing memory",
							"It simplifies handling of growing data structures",
							"It requires every program to occupy contiguous RAM",
							"It eliminates need for memory protection",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Segmentation can support sharing and protection, and some systems combine it with paging.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 48 - Operating Systems, Virtual Machines and Containers
					{
						q: "What role does a hypervisor play in a virtualized environment?",
						a: [
							"It allows multiple virtual machines to share hardware",
							"It replaces OS kernel in every container",
							"It assigns every application physical computer",
							"It prevents multiple operating systems from using one machine",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Containers isolate applications while sharing the host OS kernel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 49 - Summary
					{
						q: "What mechanism caches recently used virtual-to-physical address translations?",
						a: [
							"process control block",
							"TLB",
							"long-term scheduler",
							"I/O controller",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Thrashing occurs when paging activity overwhelms useful processing work.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				instructionPipelining: [
					// Slide 2 - Learning Objectives
					{
						q: "Which assessment of this statement is correct?",
						a: ["pipelining improves potential CPU throughput by overlapping instruction execution.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - CPU Functions
					{
						q: "Which is NOT a basic CPU function?",
						a: [
							"Fetching instructions from memory",
							"Interpreting instructions and their operations into readable code",
							"Translating high-level source code into machine code",
							"Processing data and writing results",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The CPU is responsible for fetching instructions, interpreting them, processing data, and writing results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Instruction Cycle State Diagram
					{
						q: "Which operation follows instruction operation decoding?",
						a: [
							"Checking whether interrupt request is pending",
							"Calculating effective address of operand",
							"Writing instruction result to its destination",
							"Fetching next instruction from program counter",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Instruction decoding occurs before the CPU calculates operand addresses.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Pipelining
					{
						q: "What is pipelining?",
						a: [
							"Completing each instruction before fetching another",
							"Executing multiple instructions using same stage",
							"Overlapping different stages of multiple instructions",
							"Dividing instructions into smaller machine operations",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["pipelining allows different instruction operations to overlap.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Classic Five-Stage Instruction Pipeline
					{
						q: "Which assessment of this statement is correct?",
						a: ["The ID stage performs instruction decoding and register reading.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Two Stage Instruction Pipeline
					{
						q: "What is instruction prefetch?",
						a: [
							"Executing instruction before its operands are",
							"Fetching and buffering another instruction during execution",
							"Decoding several instructions before selecting one",
							"Writing instruction results while accessing memory",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Timing Diagram for Instruction Pipeline Operation
					{
						q: "What is the responsibility of the CO stage?",
						a: [
							"Determining instruction opcode and operand specifiers",
							"Calculating effective addresses of source operands",
							"Retrieving operand values from memory locations",
							"Performing operation and storing its result",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The FO stage retrieves operands from memory, but operands already stored in registers do not need to be fetched.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Effect of a Conditional Branch
					{
						q: "Which assessment of this statement is correct?",
						a: ["When a branch is taken, instructions that are no longer useful may need to be flushed from the pipeline.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Six Stage Instruction Pipeline
					{
						q: "Which stage determines whether an unconditional branch should update the program counter?",
						a: [
							"Calculate Operands",
							"Fetch Instruction",
							"Branch decision",
							"Write Operands",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A six-stage pipeline includes stages for calculating operands, fetching operands, and writing operands.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Alternative Pipeline Depiction
					{
						q: "In the branch example, which instructions are flushed when I3 branches to I15?",
						a: [
							"I1 through I3",
							"I4 through I7",
							"I8 through I11",
							"I12 through I15",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the alternative pipeline diagram, time progresses vertically down the figure.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Speedup Factors with Instruction Pipelining
					{
						q: "What is the theoretical maximum speedup of an ideal pipeline with k stages?",
						a: [
							"speedup approaching number of pipeline stages",
							"speedup approaching half number of stages",
							"speedup approaching number of instructions executed",
							"speedup approaching twice number of stages",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Calculating Pipeline Performance
					{
						q: "Formula for CPU execution time?",
						a: [
							"Instruction count × cycle time ÷ CPI",
							"Instruction count ÷ CPI × cycle time",
							"Instruction count × CPI × cycle time",
							"Instruction count × CPI ÷ cycle time",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["CPU execution time can be calculated using instruction count, CPI, and cycle time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Calculating Pipeline Performance
					{
						q: "What is the performance benefit of pipelining?",
						a: [
							"Reducing number of stages each instruction must pass through",
							"Increasing Instructions completed per time",
							"Reducing cycles required by every instruction",
							"Eliminating dependencies between instructions during execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Sequential Versus Pipelined Execution
					{
						q: "How many cycles are required to execute five instructions sequentially using five stages per instruction?",
						a: [
							"9 cycles, including pipeline filling and draining periods",
							"15 cycles, accounting for three stages per instruction",
							"20 cycles, excluding final write-back operations",
							"25 cycles, completing all five stages for each instruction",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In sequential execution, each instruction completes all five stages before the next instruction begins.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Pipelined Execution
					{
						q: "Formula for the ideal execution time of a pipeline with k stages and n instructions?",
						a: [
							"k × n cycles",
							"k + n - 1 cycles",
							"k + n cycles",
							"k × n - 1 cycles",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An ideal pipeline executing five instructions across five stages requires nine cycles.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Compare the Results
					{
						q: "What is the approximate speedup when sequential execution takes 25 cycles and pipelined execution takes 9 cycles?",
						a: [
							"~ 2.27 times faster",
							"~ 2.50 times faster",
							"~ 2.78 times faster",
							"~ 3.00 times faster",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the five-instruction example, pipelining takes approximately 36% of the sequential execution time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - What Happens When Stalls Occur?
					{
						q: "If a pipeline originally requires 9 cycles and experiences 2 additional stall cycles, how long does execution take?",
						a: ["7 cycles", "9 cycles", "11 cycles", "18 cycles"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the five-instruction example, two additional stall cycles reduce the speedup from approximately 2.78 to 2.27.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Key Takeaway
					{
						q: "Difference between latency and throughput?",
						a: [
							"Latency measures completion rate, while throughput measures completion time",
							"Latency measures completion time, while throughput measures completion rate",
							"Latency measures pipeline depth, while throughput measures clock frequency",
							"Latency measures instruction count, while throughput measures execution stages",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Pipelining improves throughput rather than necessarily reducing individual instruction latency.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Pipeline Hazards
					{
						q: "Which is NOT one of the three types of pipeline hazards?",
						a: [
							"Structural hazard",
							"Data hazard",
							"Control hazard",
							"Arithmetic hazard",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Pipeline bubble = temporary stall.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Resource (Structural) Hazards
					{
						q: "What causes a resource hazard?",
						a: [
							"Two instructions require same hardware resource simultaneously",
							"Two instructions require same register at different times",
							"branch instruction changes expected execution sequence",
							"instruction requires data that has not yet been calculated",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Resource hazards arise from hardware limitations rather than dependencies between instruction results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Resource Hazards
					{
						q: "Which solution can help prevent an instruction fetch and data load from competing for one memory port?",
						a: [
							"Using instruction and data caches",
							"Using registers for instruction buffering",
							"Using branch prediction to anticipate memory accesses",
							"Using forwarding to transfer results between instructions",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Providing multiple execution units or additional memory ports can help reduce resource hazards.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Data Hazards
					{
						q: "In the ADD EAX, EBX followed by SUB ECX, EAX example, what causes the data hazard?",
						a: [
							"Both instructions attempt to modify same destination register",
							"SUB requires updated EAX value before ADD writes it back",
							"ADD requires memory value that SUB has not retrieved",
							"Both instructions compete for same execution unit",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A data hazard can occur when a succeeding instruction needs an operand value that a preceding instruction has not yet updated.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Data Hazard Diagram
					{
						q: "In the ADD EAX, EBX followed by SUB ECX, EAX example, how many cycles must the pipeline stall?",
						a: ["Zero cycles", "One cycle", "Two cycles", "Three cycles"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the diagram, the dependent SUB instruction must wait because the ADD result is not immediately available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - How Processors Handle Data Hazards
					{
						q: "What is forwarding, also called bypassing?",
						a: [
							"Sending result directly to dependent instruction before register write-back",
							"Delaying instruction until its required register value becomes",
							"Rearranging independent instructions to prevent operand dependencies",
							"Discarding instructions that use values from incorrect branch",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Compiler scheduling can reduce stalls by placing independent instructions between dependent instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 26 - Example A: Forwarding Avoids a Stall
					{
						q: "In the ADD R1, R2, R3 followed by SUB R4, R1, R5 example, which data hazard occurs?",
						a: [
							"Write After Read (WAR)",
							"Write After Write (WAW)",
							"Read After Write (RAW)",
							"Structural hazard",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Forwarding allows the SUB instruction to receive the ADD result without waiting for normal register write-back.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 27 - Example B: Load-Use Dependency
					{
						q: "Why can the ADD instruction following LW R1, 0(R2) require a stall?",
						a: [
							"load instruction cannot calculate its address until write-back",
							"loaded value becomes after dependent EX stage needs it",
							"ADD instruction must finish before load can access memory",
							"register file cannot provide values to consecutive instructions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the load-use example, ID* represents an additional cycle where the ADD instruction is held in decode.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 28 - Why Is a Stall Necessary?
					{
						q: "At which stage does the LW instruction retrieve the required data from memory?",
						a: [
							"Instruction Fetch (IF)",
							"Instruction Decode (ID)",
							"Execute (EX)",
							"Memory Access (MEM)",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["With the usual five-stage pipeline assumptions, an immediate load-use dependency requires one stall even when forwarding is available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 29 - Comparison
					{
						q: "Which technique delays execution until the required input becomes available?",
						a: [
							"Forwarding, by transferring results between pipeline stages",
							"Stalling, by temporarily preventing instruction from advancing",
							"Compiler scheduling, by changing order of independent instructions",
							"Branch prediction, by anticipating outcome of conditional branches",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 30 - Types of Data Hazard
					{
						q: "Which data hazard occurs when a succeeding instruction writes to a location before a preceding instruction has read it?",
						a: [
							"Read After Write (RAW), also called true dependency",
							"Write After Read (WAR), also called antidependency",
							"Write After Write (WAW), also called output dependency",
							"Structural hazard, caused by competing hardware resources",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A WAW hazard occurs when two instructions write to the same location in the reverse order intended by the original sequence.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 31 - Resource Hazard Diagram
					{
						q: "In the resource hazard diagram, what happens when I1 accesses a source operand in memory and causes a resource conflict?",
						a: [
							"I2 is flushed",
							"I3 experiences idle cycle before beginning its next stage",
							"I4 skips its decode stage to compensate for conflict",
							"I1 repeats its fetch stage before continuing execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A resource conflict can cause an instruction to wait before entering its next pipeline stage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 32 - Control Hazard
					{
						q: "Another name for a control hazard?",
						a: [
							"Structural hazard",
							"Branch hazard",
							"Data dependency",
							"Execution hazard",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Control hazards can force instruction flushes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 33 - Branch Prediction
					{
						q: "What is the goal of branch prediction?",
						a: [
							"Preventing conditional branches from changing instruction order",
							"Keeping pipeline active by predicting branch outcomes",
							"Allowing branch instructions to bypass decode stage",
							"Eliminating need to calculate branch destination addresses",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Dynamic prediction uses past branch outcomes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 34 - Modern Dynamic Branch Prediction
					{
						q: "How many states does a two-bit saturating-counter branch predictor use?",
						a: [
							"Two states, representing taken and not taken",
							"Three states, representing weak and strong predictions",
							"Four states, representing strong and weak predictions for both outcomes",
							"Eight states, representing every possible branch history",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 35 - From Pipelining to Superscalar Execution
					{
						q: "What is the difference between pipelining and superscalar execution?",
						a: [
							"Pipelining overlaps instruction stages, while superscalar issues multiple instructions per cycle",
							"Pipelining issues multiple instructions per cycle, while superscalar overlaps stages",
							"Pipelining uses multiple execution units, while superscalar uses single execution unit",
							"Pipelining executes instructions sequentially, while superscalar eliminates dependencies",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Superscalar processors can issue multiple instructions during a single cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 36 - Summary
					{
						q: "Which combination of techniques can modern processors use to exploit instruction-level parallelism?",
						a: [
							"Instruction buffering, sequential execution, and register allocation",
							"Dynamic branch prediction, speculative execution, and superscalar execution",
							"Forwarding, pipeline flushing, and instruction serialization",
							"Memory interleaving, operand fetching, and sequential scheduling",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Actual pipeline performance can be limited by dependencies, resource conflicts, and incorrect branch predictions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				RISC: [
					// Slide 2 - Learning Objectives
					{
						q: "Which is one of the learning objectives of this lecture?",
						a: [
							"Understanding how graphics cards render images",
							"Learning how network protocols communicate",
							"Explaining compiler register allocation",
							"Designing database storage structures",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["One of the learning objectives is to explain how compiler optimization can improve register usage.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 3 - Major Advances in Computers (1)
					{
						q: "What was an important contribution of the IBM System/360?",
						a: [
							"Introducing computer family concept",
							"Creating first microprocessor",
							"Introducing modern cache memory",
							"Developing first RISC architecture",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The IBM System/360 helped establish the idea of separating architecture from implementation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Major Advances in Computers (2)
					{
						q: "Which CPU development was introduced by Intel in 1971?",
						a: [
							"first cache memory",
							"first pipelined CPU",
							"IBM System/360",
							"Intel 4004 microprocessor",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Pipelining introduced parallelism into the instruction fetch and execute process.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - The Next Step: RISC
					{
						q: "Which characteristic is associated with RISC processors?",
						a: [
							"Instructions that frequently access memory directly",
							"Simple instructions and register-to-register operations",
							"large number of specialized instruction formats",
							"Complex operations handled entirely by microcode",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["RISC emphasizes simplicity and regularity, but does not guarantee that every instruction takes exactly one cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - RISC in Modern Processors
					{
						q: "Which instruction-set architecture is an example of a modern RISC design?",
						a: ["x86", "CISC-64", "RISC-V", "MS-DOS"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Why RISC Remains Important
					{
						q: "Why do RISC principles remain important in modern processors?",
						a: [
							"They eliminate need for compiler optimization",
							"They guarantee that every instruction takes one cycle",
							"They remove need for CPU caches",
							"They can simplify instruction decoding and pipeline design",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["RISC-V is an open-standard instruction-set architecture whose specifications are publicly available for implementation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Load/Store Architecture: A Simple Example
					{
						q: "In a RISC load/store architecture, which instructions access data memory?",
						a: [
							"Load and store instructions",
							"Arithmetic and logical instructions",
							"Branch and comparison instructions",
							"All instructions access memory directly",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In a load/store architecture, arithmetic and logical operations operate on values held in registers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Driving Force for CISC
					{
						q: "What was one of the reasons for the development of CISC architectures?",
						a: [
							"To eliminate use of high-level programming languages",
							"To reduce number of addressing modes",
							"To better support increasingly complex high-level languages",
							"To remove need for hardware-based instruction execution",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The semantic gap describes differences between high-level language operations and the instructions supported by hardware.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Execution Characteristics
					{
						q: "What do execution characteristics help determine in CPU design?",
						a: [
							"physical size of computer case",
							"CPU operations, operand storage, and execution sequencing",
							"programming language used to write OS",
							"amount of data stored on secondary storage",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Execution sequencing influences the organization of CPU control and instruction pipelines.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Operations
					{
						q: "Which type of high-level language operation is associated with moving data?",
						a: [
							"Conditional statements",
							"Procedure returns",
							"Loop control",
							"Assignment statements",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Conditional statements such as IF and LOOP are associated with controlling program execution sequence.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Procedure Calls
					{
						q: "What factors can affect the time required for procedure calls?",
						a: [
							"number of parameters and level of nesting",
							"number of files stored on computer",
							"size of CPU's instruction cache alone",
							"programming language's variable naming conventions",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The cost of procedure calls can be affected by how many parameters are passed and how deeply calls are nested.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - What Are Local Variables?
					{
						q: "What is a local variable?",
						a: [
							"variable that is shared by every program",
							"variable permanently stored in CPU hardware",
							"variable declared and used within function or code block",
							"variable that can only contain numerical values",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Local variables normally cease to exist when the function or block in which they are declared finishes executing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - What Are Scalar Local Variables?
					{
						q: "What makes a scalar local variable different from an array?",
						a: [
							"scalar variable can only store text",
							"scalar variable holds one value",
							"array can only be declared outside functions",
							"array always stores values of different types",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - What Is Locality of Reference?
					{
						q: "What does temporal locality describe?",
						a: [
							"Accessing nearby memory addresses in sequence",
							"Accessing memory only when program starts",
							"Storing variables in consecutive memory locations",
							"Reusing recently accessed memory locations",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Repeatedly accessing the same variable inside a loop is an example of temporal locality.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Spatial Locality
					{
						q: "Which situation is an example of spatial locality?",
						a: [
							"Accessing consecutive elements of array",
							"Repeatedly accessing same variable in loop",
							"Calling same function several times",
							"Reading instruction from register",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Spatial locality describes the tendency to access nearby memory locations within a short period of time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Locality and Cache Memory
					{
						q: "How does cache memory benefit from temporal locality?",
						a: [
							"By storing every variable permanently",
							"By increasing size of RAM",
							"By keeping recently accessed data for reuse",
							"By eliminating need for CPU registers",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cache memory can take advantage of spatial locality by loading nearby memory locations together in a cache block.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Nested Procedure Calls
					{
						q: "In nested procedure calls where A calls B and B calls C, which procedure returns first?",
						a: [
							"Procedure",
							"Procedure C",
							"Procedure B",
							"All three return simultaneously",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In nested procedure calls, the most recently called procedure normally returns before the procedures that called it.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Implications
					{
						q: "What is an important consideration when optimizing CPU performance?",
						a: [
							"Optimizing every instruction equally",
							"Reducing number of registers",
							"Avoiding use of instruction pipelines",
							"Focusing on frequently used and time-consuming features",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["RISC design implications include using more registers, carefully designing pipelines, and simplifying the instruction set.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - Summary
					{
						q: "What are the three elements that characterize RISC architectures?",
						a: [
							"Large register usage, careful pipeline design, and simplified instructions",
							"Complex instruction formats, fewer registers, and microprogrammed control",
							"Large memory capacity, variable instruction formats, and complex addressing",
							"Frequent memory access, sequential execution, and fewer general-purpose registers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Reducing memory references through greater register usage is one of the principles associated with RISC.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Large Register File
					{
						q: "What is one of the reasons RISC architectures use a large number of registers?",
						a: [
							"To reduce number of memory references",
							"To increase size of executable files",
							"To eliminate need for instruction decoding",
							"To store every program instruction permanently",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A software-based approach to register optimization involves having the compiler allocate registers to frequently used variables.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Registers for Local Variables
					{
						q: "What is a benefit of storing local scalar variables in registers?",
						a: [
							"It allows variables to be shared across all programs",
							"It removes need for procedure calls",
							"It reduces number of memory accesses",
							"It increases secondary storage",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["When a procedure call occurs, variables belonging to the calling procedure may need to be restored when execution returns.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Register Windows
					{
						q: "Purpose of register windows?",
						a: [
							"To increase size of RAM",
							"To store instructions before they are decoded",
							"To eliminate use of local variables",
							"To provide different register sets for procedure calls",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Register windows allow procedure calls to switch to a different set of registers rather than always saving and restoring every register through memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Register Windows Continued
					{
						q: "Which three areas make up a register window?",
						a: [
							"Parameter, local, and temporary registers",
							"Cache, memory, and instruction registers",
							"Input, output, and control registers",
							"Global, branch, and address registers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Temporary registers from one register window overlap with parameter registers in the next window.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Overlapping Register Windows
					{
						q: "What is the purpose of overlapping register windows?",
						a: [
							"To allow multiple processors to share one instruction",
							"To increase amount of cache memory",
							"To pass parameters between procedures without moving data",
							"To permanently store local variables in RAM",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Overlapping register windows allow adjacent procedures to exchange parameters without physically copying the values between registers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 26 - Overlapping Register Windows
					{
						q: "In overlapping register windows, which registers are physically shared between adjacent procedure levels?",
						a: [
							"Local registers at both levels",
							"Temporary registers at one level and parameter registers at next",
							"Global registers and local registers",
							"Parameter registers at both levels",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 27 - Circular Buffer Diagram
					{
						q: "What does the Current Window Pointer (CWP) identify?",
						a: [
							"oldest procedure stored in memory",
							"number of CPU registers",
							"next instruction to be executed",
							"register window of currently active procedure",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["When a circular register window buffer becomes full, an interrupt can occur so that an older window is saved to memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 28 - Operation of Circular Buffer (Summary)
					{
						q: "What happens when all register windows in a circular buffer are in use?",
						a: [
							"interrupt occurs and older window is saved to memory",
							"CPU permanently stops executing instructions",
							"All active procedure calls are immediately cancelled",
							"register windows are automatically expanded",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The Saved Window Pointer (SWP) identifies the window most recently saved in memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 29 - Global Variables
					{
						q: "How are global variables handled in the compiler-based approach described in the lecture?",
						a: [
							"They are always stored in temporary registers",
							"They are placed inside instruction cache",
							"They are allocated to memory by compiler",
							"They are stored only in procedure call stacks",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The lecture identifies using a dedicated set of registers for global variables as another possible approach.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 30 - Registers vs Cache
					{
						q: "What is a key difference between a large register file and cache memory?",
						a: [
							"Registers store memory blocks, while cache stores variables",
							"Registers use compiler assignment, while cache uses replacement algorithm",
							"Registers are slower than cache in every CPU",
							"Cache only stores local variables, while registers store instructions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cache memory stores blocks of memory, while registers hold individual values.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 31 - Compiler-Based Register Optimization
					{
						q: "In compiler-based register optimization, what are symbolic registers used for?",
						a: [
							"Replacing CPU's RAM",
							"Storing completed program instructions",
							"Determining CPU's clock speed",
							"Representing variables before mapping them to real registers",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Symbolic registers that have overlapping lifetimes cannot safely share the same physical register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 32 - Why CISC? (1)
					{
						q: "Why is the claim that CISC makes compiler writing easier disputed?",
						a: [
							"CISC processors cannot execute high-level language programs",
							"CISC instructions always require multiple processors",
							"Complex instructions can be harder to exploit and optimize",
							"CISC architectures do not support memory addressing",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 33 - Why CISC? (2)
					{
						q: "Why might CISC instructions not necessarily produce faster programs?",
						a: [
							"They cannot perform arithmetic operations",
							"Complex control and microprogrammed execution can add overhead",
							"They require every instruction to access secondary storage",
							"They eliminate use of CPU registers",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A more complex control unit and larger microprogram control store can introduce execution overhead.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 34 - RISC Characteristics
					{
						q: "Which is a typical characteristic of RISC architectures?",
						a: [
							"Many complex addressing modes",
							"Variable instruction formats",
							"Heavy reliance on microprogrammed control",
							"Fixed instruction formats and simple addressing modes",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["RISC architectures use relatively simple instruction formats and hardwired control rather than microprogrammed control.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 35 - RISC vs CISC: Modern Reality
					{
						q: "Which statement best summarizes the relationship between RISC and CISC in modern processors?",
						a: [
							"RISC has completely replaced CISC in modern computers",
							"Modern processors combine techniques from both design traditions",
							"CISC processors cannot use pipelining",
							"Both architectures guarantee identical performance",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 36 - RISC Pipelining
					{
						q: "Which two phases are used to describe the execution of a register-to-register RISC instruction?",
						a: [
							"Decode and memory access",
							"Memory and write-back",
							"Instruction fetch and execute",
							"Execute and secondary storage",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Load and store instructions require an additional memory phase to transfer data between registers and memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 37 - A Modern Five-Stage Instruction Pipeline
					{
						q: "Which stage of a five-stage pipeline is responsible for interpreting an instruction?",
						a: [
							"IF (Instruction Fetch)",
							"ID (Instruction Decode)",
							"EX (Execute)",
							"WB (Write-Back)",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The five-stage pipeline consists of instruction fetch, instruction decode, execute, memory access, and write-back.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 38 - Effects of Pipelining
					{
						q: "What is the benefit of pipelining?",
						a: [
							"It eliminates all instruction dependencies",
							"It reduces number of instructions in program",
							"It guarantees that every instruction finishes in one cycle",
							"It allows multiple instructions to progress through different stages simultaneously",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Pipelining improves potential instruction throughput by allowing multiple instructions to occupy different stages simultaneously.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 39 - Optimization of Pipelining
					{
						q: "What is loop unrolling?",
						a: [
							"Removing every loop from program",
							"Repeating loop body multiple times to reduce loop overhead",
							"Moving all loop variables into RAM",
							"Executing each loop iteration on CPU",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Delayed loads can allow instructions to be rearranged so useful work occurs while a loaded value becomes available.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 40 - Loop Unrolling Twice Example
					{
						q: "What is one benefit of unrolling a loop twice?",
						a: [
							"It removes need for conditional statements",
							"It guarantees that memory accesses are eliminated",
							"It reduces number of registers",
							"It reduces loop overhead and increases instruction parallelism",
						],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Unrolling a loop twice can reduce the number of loop tests and branches by performing two iterations before branching.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 41 - Normal and Delayed Branch
					{
						q: "What is a delayed branch?",
						a: [
							"branch that takes effect after following instruction executes",
							"branch that is removed before instruction decoding",
							"branch that always executes twice",
							"branch that waits for RAM to become empty",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In delayed branch execution, the instruction immediately following the branch is called the delay slot.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 42 - Use of Delayed Branch
					{
						q: "What is one way an optimized delayed branch can improve execution?",
						a: [
							"By removing need for instruction fetching",
							"By increasing number of branch instructions",
							"By placing useful instruction in branch delay slot",
							"By preventing CPU from executing subsequent instructions",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An optimized delayed branch can use an otherwise idle delay slot to execute a useful instruction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 43 - Summary
					{
						q: "Which assessment of this statement is correct?",
						a: ["Modern CPU performance depends on more than simply whether an architecture is classified as RISC or CISC.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				ParallelProcessing: [
					// Slide 3 - Flynn's Taxonomy
					{
						q: "Which four architectures are included in Flynn's taxonomy?",
						a: [
							"SISD, SIMD, MISD, and MIMD",
							"SMP, NUMA, RISC, and CISC",
							"CPU, GPU, ALU, and CU",
							"L1, L2, L3, and RAM",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Flynn's taxonomy classifies CPU organizations using instruction and data streams.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Single Instruction Stream
					{
						q: "What describes a single instruction stream?",
						a: [
							"Multiple independent instruction sequences execute simultaneously",
							"One sequence of instructions is executed by CPU",
							"Several processors execute different programs simultaneously",
							"Multiple data streams are controlled by instructions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A traditional single-core CPU is an example of a single instruction stream.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Multiple Instruction Stream
					{
						q: "What allows a multiple instruction stream architecture to perform parallel processing?",
						a: [
							"Each processing unit executes its own instruction sequence",
							"All processing units execute same instruction sequence",
							"Each CPU waits for one shared instruction to finish",
							"All processors operate on one shared data sequence",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In a multiple instruction stream architecture, different cores can execute different tasks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - Single vs. Multiple Instruction Streams
					{
						q: "Which system is an example of multiple instruction streams?",
						a: [
							"traditional single-core CPU",
							"CPU executing one instruction sequence",
							"multicore or multiprocessor system",
							"CPU using one processing unit",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Single vs. Multiple Data Streams
					{
						q: "What is the difference between a single and multiple data stream?",
						a: [
							"number of instruction sequences being executed",
							"number of data sequences being processed",
							"number of memory addresses",
							"number of operating systems being used",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A multiple data stream architecture can process several data sequences simultaneously.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Single vs. Multiple Data Stream Differences
					{
						q: "Which characteristic is associated with multiple data streams?",
						a: [
							"Processing one data sequence at time",
							"Using only one processing unit",
							"Processing several independent data sequences",
							"Executing instructions in fixed sequential order",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - SISD
					{
						q: "Which description best matches SISD?",
						a: [
							"Multiple processors execute different instructions on different data",
							"One CPU executes one instruction stream on single data stream",
							"One instruction controls several processors working on different data",
							"Multiple processors execute different instructions on one data stream",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["SISD is associated with a uniprocessor organization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - SIMD
					{
						q: "How does SIMD coordinate its processing elements?",
						a: [
							"Each element executes unrelated instruction sequence",
							"One machine instruction controls simultaneous execution",
							"Each CPU waits for instruction stream",
							"One CPU handles all data sequentially",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["SIMD processing elements execute instructions on different sets of data on a lockstep basis.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - MISD
					{
						q: "What happens in a MISD architecture?",
						a: [
							"One instruction is applied to several data streams",
							"Different instruction sequences operate on sequence of data",
							"Several processors execute identical instructions on identical data",
							"One CPU executes multiple instruction streams sequentially",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["MISD involves a sequence of data being transmitted to multiple processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - MIMD
					{
						q: "Which characteristic defines MIMD?",
						a: [
							"single instruction operates on multiple data streams",
							"Multiple processors execute different instructions on different data",
							"One CPU executes single instruction on one data stream",
							"Multiple processors execute one shared instruction sequence",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["SMP systems, clusters, and NUMA systems are examples associated with MIMD.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Taxonomy of Parallel Processor Architectures
					{
						q: "In the CPU organization diagram, which architectures branch into shared-memory and distributed-memory systems?",
						a: ["SISD", "SIMD", "MISD", "MIMD"],
						c: 3,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The taxonomy diagram shows vector and array processors as types of SIMD organization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Parallel Organizations: SISD
					{
						q: "In the SISD organization diagram, what does CU represent?",
						a: [
							"Cache unit",
							"Control unit",
							"Communication unit",
							"Computing utility",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the SISD diagram, the processing unit receives an instruction stream from the control unit.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Parallel Organizations: SIMD
					{
						q: "In the SIMD organization diagram, what is connected to the individual processing elements?",
						a: [
							"control unit for every element",
							"Associated local memory for each element",
							"One shared instruction stream for every memory unit",
							"OS for every element",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The SIMD diagram shows one control unit distributing an instruction stream to multiple processing elements.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Vector Processor
					{
						q: "Purpose of a vector CPU?",
						a: [
							"Execute different instructions on unrelated data",
							"Perform same operation on multiple data elements",
							"Manage communication between computers",
							"Execute one operation on single number at time",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A vector CPU can add corresponding elements of two vectors using one vector instruction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Scalar Processor
					{
						q: "How would a scalar CPU add four pairs of numbers?",
						a: [
							"Using one vector addition instruction",
							"Using four scalar addition instructions",
							"Using one instruction across four processing elements",
							"Using multiple processors with instruction streams",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The instruction VADD A, B represents a vector addition operation.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Vector Processor vs. Scalar Processor
					{
						q: "Which statement correctly compares scalar and vector processors?",
						a: [
							"Scalar instructions process groups while vector instructions process values",
							"Scalar processors use multiple data streams while vector processors use one value",
							"Scalar instructions process one element while vector instructions process multiple elements",
							"Scalar processors are designed for simulations while vector processors are general-purpose only",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Vector processors can be more efficient than scalar processors for suitable repetitive data-parallel tasks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - SIMD, Vector Processing, and GPU Parallelism Today
					{
						q: "Why are GPUs effective for graphics rendering and AI workloads?",
						a: [
							"They prioritize low-latency execution using limited processing units",
							"They combine many SIMD-like units with massive hardware threading",
							"They execute all instructions sequentially through one processing unit",
							"They eliminate need for memory and instruction streams",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Modern CPUs can also contain SIMD or vector extensions such as AVX and SSE.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - MIMD Shared Memory
					{
						q: "What is a defining feature of MIMD shared-memory organization?",
						a: [
							"Each CPU has access to common shared memory",
							"Each CPU can only access its own local memory",
							"All processors execute same instruction stream",
							"Each CPU communicates only through network",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In MIMD shared-memory organization, processors can use different instruction streams while accessing shared memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - MIMD Distributed Memory
					{
						q: "How do processors communicate in a MIMD distributed-memory organization?",
						a: [
							"Through one centralized shared memory",
							"Through their local memories and interconnection network",
							"Through single shared instruction control unit",
							"Through common cache used by every CPU",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In distributed-memory MIMD, each processing unit is associated with its own local memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - MIMD Overview
					{
						q: "How are MIMD systems further classified?",
						a: [
							"By number of instructions stored in memory",
							"By method of communication between processors",
							"By size of their instruction sets",
							"By number of data types supported",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["MIMD processors are general-purpose processors capable of processing the instructions necessary for their tasks.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Modern Multicore Processors and Chiplets
					{
						q: "What is a typical characteristic of a multicore CPU?",
						a: [
							"It contains one core that executes every instruction stream",
							"It contains two or more independent processing cores",
							"It contains multiple processors that must share one instruction stream",
							"It contains computers connected through network",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Modern CPUs may combine private L1 caches with a larger L3 cache shared among multiple cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Modern Multicore Processor Organization Diagram
					{
						q: "In the multicore diagram, what connects the individual cores to the cache hierarchy?",
						a: [
							"coherence interconnect",
							"distributed network",
							"independent control unit for each core",
							"shared external OS",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The diagram shows each core with separate instruction and data caches.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - High-Speed Interconnects and Chiplets
					{
						q: "What is a chiplet?",
						a: [
							"small silicon die designed to work with other dies in one package",
							"computer connected to cluster network",
							"cache line shared between multiple CPU cores",
							"software component used to schedule CPU threads",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["High-speed die-to-die links allow chiplets within the same package to communicate.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 26 - Tightly Coupled: SMP
					{
						q: "What is a key characteristic of a symmetric multiprocessor (SMP)?",
						a: [
							"Processors use memories and communicate over network",
							"Processors share memory pool and access it through shared bus",
							"Processors execute one instruction stream using data memories",
							"Processors operate independently without shared resources",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In an SMP system, memory access time to a given memory area is approximately the same for each CPU.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 27 - Tightly Coupled: NUMA
					{
						q: "What makes memory access nonuniform in a NUMA system?",
						a: [
							"Processors cannot access memory belonging to other processors",
							"Memory access time differs depending on region being accessed",
							"Every CPU uses completely address space",
							"All processors access every memory region at identical speeds",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["CC-NUMA maintains cache coherence among the caches of the various processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 28 - CC-NUMA Organization
					{
						q: "What connects the different CPU and memory groups in the CC-NUMA diagram?",
						a: [
							"single shared instruction stream",
							"interconnection network",
							"centralized processing unit",
							"distributed OS kernel",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The CC-NUMA diagram shows CPU groups with local caches and memory connected through an interconnection network.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 29 - Loosely Coupled: Clusters
					{
						q: "What is a cluster?",
						a: [
							"collection of independent uniprocessors or SMPs connected together",
							"group of CPU cores sharing one local cache",
							"single CPU containing multiple instruction pipelines",
							"collection of processing elements controlled by one instruction stream",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Clusters communicate through fixed paths or network connections.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 30 - Symmetric Multiprocessors
					{
						q: "Which characteristic makes an SMP system symmetric?",
						a: [
							"Each CPU has different set of supported functions",
							"All processors can perform same functions",
							"Only one CPU can access shared I/O",
							"Each CPU has different memory access time",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An SMP system is controlled by an integrated OS that coordinates CPU interaction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 31 - SMP Advantages
					{
						q: "Which SMP advantage allows performance to be improved by adding processors?",
						a: [
							"Availability",
							"Incremental growth",
							"Instruction independence",
							"Memory isolation",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["SMP availability can improve because the failure of one CPU does not necessarily halt the entire system.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 32 - Block Diagram of Tightly Coupled Multiprocessor
					{
						q: "How can processors in a tightly coupled multiprocessor communicate?",
						a: [
							"Only through external networks",
							"Through shared memory or direct signal exchanges",
							"Only by sending instructions to centralized CPU",
							"Through independent local memories without shared resources",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A tightly coupled multiprocessor may allow simultaneous access to separate blocks of memory.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 33 - Symmetric Multiprocessor Organization
					{
						q: "What are the three types of lines found in the time-shared bus described in the slide?",
						a: [
							"Instruction, cache, and memory lines",
							"Control, address, and data lines",
							"Input, output, and processing lines",
							"Clock, interrupt, and register lines",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The time-shared bus is described as a simple mechanism for constructing a multiprocessor system.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 34 - Operating System Issues
					{
						q: "What is the purpose of synchronization in a multiprocessor OS?",
						a: [
							"To increase clock frequency of every CPU",
							"To enforce mutual exclusion and event ordering",
							"To assign each CPU OS",
							"To eliminate need for memory management",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The OS must coordinate memory management when multiple processors share pages or segments.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 35 - Cache Coherence and MESI Protocol
					{
						q: "What problem can occur when multiple caches contain copies of the same data?",
						a: [
							"Processors may see inconsistent versions of data",
							"Processors are forced to execute identical instructions",
							"RAM becomes inaccessible to every CPU",
							"Cache capacity automatically increases beyond its limit",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 36 - Software Solutions
					{
						q: "Where is overhead transferred when software handles cache-coherence problems?",
						a: [
							"To compile time",
							"To CPU clock time",
							"To RAM capacity",
							"To hardware interconnect",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Software solutions can make conservative decisions that result in inefficient cache utilization.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 37 - Hardware Solution
					{
						q: "When do hardware cache-coherence protocols dynamically recognize potential problems?",
						a: [
							"During program compilation",
							"At runtime",
							"During OS installation",
							"Before CPU begins execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Hardware cache-coherence protocols can provide more efficient cache use and remain transparent to the programmer.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 38 - Directory Protocols
					{
						q: "What information does a directory protocol maintain?",
						a: [
							"instruction sequences currently executing on each CPU",
							"locations of cache-line copies across local caches",
							"number of threads assigned to each processing unit",
							"memory addresses used by OS scheduler",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Directory protocols can suffer from a central bottleneck and communication overhead.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 39 - Snoopy Protocols
					{
						q: "How do cache controllers maintain coherence in a snoopy protocol?",
						a: [
							"They monitor broadcast notifications and react to shared-line updates",
							"They send all cache requests to centralized directory only",
							"They prevent processors from accessing shared memory simultaneously",
							"They periodically erase every local cache and reload RAM",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Snoopy protocols are well suited to bus-based multiprocessor systems because a shared bus supports broadcasting.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 40 - Write Invalidate
					{
						q: "What happens when a CPU needs to write to a cache line using write invalidate?",
						a: [
							"All other copies of that cache line are invalidated",
							"updated word is immediately sent to every CPU",
							"All processors receive exclusive access to cache line",
							"cache line is removed from RAM",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Write invalidate supports multiple readers but allows only one writer at a time for a cache line.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 41 - Write Update
					{
						q: "What happens when a CPU writes to a cache line using write update?",
						a: [
							"All other copies of cache line are invalidated",
							"updated word is distributed to other processors",
							"writing CPU permanently locks shared memory",
							"cache line is removed from all CPU caches",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Some systems use an adaptive mixture of write invalidate and write update.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 42 - MESI State Transition Diagram
					{
						q: "What does the Exclusive state mean in the MESI protocol?",
						a: [
							"cache line is invalid and contains no usable data",
							"line matches RAM and is absent from other caches",
							"line is modified and RAM contains latest value",
							"line is shared and may exist in several CPU caches",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the Shared state, a cache line may also be present in another cache.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 43 - False Sharing and Cache-Line Contention
					{
						q: "What causes false sharing?",
						a: [
							"Different threads modify different variables within same cache line",
							"Different processors execute same instruction on data",
							"Multiple threads modify exact same variable in shared memory",
							"CPU stores different instruction sequences in one cache",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["False sharing can cause unnecessary cache-line invalidations and transfers between CPU cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 44 - Practical Example Involving Two Threads
					{
						q: "Why can two independent counters cause false sharing?",
						a: [
							"They are stored in memory regions with different cache policies",
							"They occupy same cache line and are modified by different cores",
							"They are accessed by one CPU using same instruction stream",
							"They are stored in caches without any shared memory",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the example, Core 2 may need to obtain ownership of the cache line when it modifies counter B.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 45 - False Sharing: Performance and Reduction
					{
						q: "Which approach can help reduce false sharing?",
						a: [
							"Place frequently modified variables on cache lines",
							"Store all frequently modified variables in one shared cache line",
							"Increase number of threads modifying same variables",
							"Force all threads to use same local counter",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 46 - Increasing Performance
					{
						q: "How is the MIPS rate calculated in the slide?",
						a: [
							"Clock frequency multiplied by average instructions per cycle",
							"Clock frequency divided by average instructions per cycle",
							"Instruction count multiplied by total execution time",
							"Instruction count divided by memory access frequency",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Increasing clock frequency and the number of instructions completed per cycle can improve CPU performance.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 47 - Amdahl's Law
					{
						q: "What limits the maximum theoretical speedup described by Amdahl's Law?",
						a: [
							"portion of program that must execute sequentially",
							"total number of instructions stored in RAM",
							"number of cache lines to each CPU",
							"maximum clock frequency of processors",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["If 25% of a program is serial, its maximum theoretical speedup is 4, regardless of the number of cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 48 - Parallel Speedup and Amdahl's Law
					{
						q: "What does parallel speedup measure?",
						a: [
							"increase in memory capacity after adding processors",
							"How much faster program executes compared with its original execution",
							"number of instructions removed from sequential program",
							"percentage of processors that remain idle during execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Amdahl's Law illustrates that the serial portion of a program limits its potential parallel speedup.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 49 - Amdahl's Law Example
					{
						q: "A program takes 100 seconds on one core, with 10 seconds serial and 90 seconds parallel. What is its execution time on four cores, assuming no overhead?",
						a: ["22.5 seconds", "25 seconds", "32.5 seconds", "40 seconds"],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the four-core example, the parallel portion takes 22.5 seconds to execute.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 50 - How the Serial Fraction Limits Speedup
					{
						q: "What happens to the serial portion of a program as more cores are added?",
						a: [
							"It becomes shorter at same rate as parallel portion",
							"It remains fixed while parallel portion becomes shorter",
							"It is automatically divided evenly between all processors",
							"It disappears once enough processors are",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Eventually, the unchanged serial portion can dominate the total execution time.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 51 - Amdahl's Law: Calculated Speedup
					{
						q: "For a program with a 10% serial fraction, what is the theoretical speedup using 8 cores?",
						a: ["3.08×", "4.71×", "6.40×", "7.80×"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 52 - Multithreading and Chip Multiprocessors
					{
						q: "What happens to an instruction stream in multithreading?",
						a: [
							"It is divided into smaller streams called threads",
							"It is converted into single shared data stream",
							"It is stored permanently in CPU cache",
							"It is combined with other programs into one process",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Multithreading involves dividing instruction streams into smaller threads that can execute in parallel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 53 - Definitions of Threads and Processes
					{
						q: "What is a thread?",
						a: [
							"independent program with its own complete resource ownership",
							"dispatchable unit of work within process",
							"memory region shared by all running programs",
							"OS responsible for scheduling processes",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A thread switch within the same process is less costly than a process switch.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 54 - Implicit and Explicit Multithreading
					{
						q: "What distinguishes implicit multithreading from explicit multithreading?",
						a: [
							"Implicit threads are extracted from single sequential program",
							"Implicit threads must always be created by OS",
							"Explicit threads are extracted automatically from sequential code",
							"Explicit multithreading can only execute one thread at time",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Implicit threads can be defined statically by a compiler or dynamically by hardware.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 55 - Approaches to Explicit Multithreading
					{
						q: "Which multithreading approach switches between thread contexts at each cycle?",
						a: [
							"Blocked multithreading",
							"Interleaved multithreading",
							"Simultaneous multithreading",
							"Chip multiprocessing",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Blocked multithreading can switch threads when an event such as a cache miss causes a delay.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 56 - Parallel, Simultaneous Execution of Multiple Threads
					{
						q: "What is a key feature of simultaneous multithreading (SMT)?",
						a: [
							"Multiple instructions from different threads can be issued in one cycle",
							"Each CPU is restricted to one instruction per cycle",
							"Each thread must execute on physical computer",
							"Only one thread can use CPU's execution units at time",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In chip multiprocessing, multiple processors are placed on a single chip and can handle separate threads.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 57 - Clusters
					{
						q: "What is a node in a cluster?",
						a: [
							"computer that is part of cluster",
							"CPU core inside single CPU package",
							"shared cache used by several processors",
							"software thread assigned to CPU",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A cluster is a group of interconnected computers that work together as a unified resource.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 58 - Cluster Configuration
					{
						q: "Purpose of connecting multiple computers in a cluster configuration?",
						a: [
							"To make independent computers work together as unified resource",
							"To make every computer share one physical CPU and cache",
							"To replace each computer's local memory with one CPU register",
							"To ensure that every computer executes same instruction stream",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A cluster configuration consists of multiple interconnected computers rather than just multiple cores on one CPU.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 59 - Cluster Benefits
					{
						q: "Which is identified as a benefit of clusters?",
						a: [
							"Uniform memory access across all processors",
							"Superior price/performance",
							"Elimination of all communication overhead",
							"Guaranteed proportional speedup for every application",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["High availability and incremental scalability are listed as cluster benefits.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 60 - Operating Systems Design Issues
					{
						q: "What is failover in a cluster?",
						a: [
							"Restoring applications to their original system after repairs",
							"Switching applications and data from failed system to alternative",
							"Dividing program into threads across multiple CPU cores",
							"Removing computer from cluster to reduce communication overhead",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Failback involves restoring applications and data to the original system after the problem is fixed.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 61 - Parallelizing
					{
						q: "What is parametric computing used for?",
						a: [
							"Executing algorithm repeatedly on different sets of data",
							"Executing one instruction stream across multiple cache levels",
							"Assigning every process to same CPU in cluster",
							"Converting sequential instructions into hardware control signals",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["An application written from scratch for parallel execution may use message passing to move data between nodes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 62 - Cluster Computer Architecture
					{
						q: "What is a defining feature of cluster computer architecture?",
						a: [
							"Independent computers communicate through interconnection network",
							"All processors access one uniform shared memory through bus",
							"One control unit distributes instructions to every processing element",
							"Multiple cores share one cache and one local memory controller",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cluster computer architecture uses multiple connected computers to provide computing resources.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 63 - Cluster vs. SMP
					{
						q: "Which advantage is associated with clustering compared with SMP?",
						a: [
							"Simpler management and control",
							"Lower physical space requirements",
							"Superior incremental and absolute scalability",
							"Lower power consumption in every configuration",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["SMP systems are easier to manage and control than clusters.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 64 - Nonuniform Memory Access (NUMA)
					{
						q: "What is the difference between UMA and NUMA?",
						a: [
							"UMA uses memories while NUMA uses one shared memory",
							"UMA has uniform access times while NUMA has different access times",
							"UMA uses network communication while NUMA uses message passing",
							"UMA supports multiple instruction streams while NUMA supports only one",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In NUMA, all processors can access all parts of memory, but access times depend on the memory region.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 65 - Modern Uses of Clusters and NUMA Architectures
					{
						q: "Which statement correctly distinguishes NUMA from a cluster?",
						a: [
							"NUMA uses independent computers while clusters share one global address space",
							"NUMA uses shared memory with different access times while clusters connect computers",
							"NUMA requires message passing while clusters use only shared-memory access",
							"NUMA has no cache coherence while clusters always use hardware coherence",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Cloud data centres can use clusters to distribute workloads across interconnected servers.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 66 - Comparison of NUMA and Cluster Architecture
					{
						q: "How do independent computers in a cluster communicate?",
						a: [
							"Through shared global address space with uniform access times",
							"Through network using message passing or distributed services",
							"Through one common CPU cache and memory controller",
							"Through shared bus that connects all CPU registers",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["NUMA processors share a global address space, but local and remote memory accesses have different costs.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 67 - Motivation for NUMA
					{
						q: "What practical limitation of SMP is identified in the slide?",
						a: [
							"lack of support for multiple instruction streams",
							"Bus traffic limits number of processors to ~ 16 to 64",
							"inability to use shared memory across CPU cores",
							"requirement that every CPU have OS",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["NUMA aims to retain a shared-memory system while allowing larger-scale multiprocessing.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 68 - Summary
					{
						q: "Which factor can limit the performance gains from adding more processors?",
						a: [
							"Serial work, synchronization, memory access, and communication overhead",
							"number of different instruction formats supported by CPU",
							"size of OS installation and file system",
							"number of applications installed on computer",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Effective parallel processing depends on more than simply having multiple CPU cores.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				SuperscalarProcessors: [
					// Slide 3 - What is Superscalar?
					{
						q: "What is the defining characteristic of superscalar processing?",
						a: [
							"Executing multiple independent instructions during same cycle",
							"Dividing every instruction into pipeline stages",
							"Increasing clock frequency for every instruction",
							"Executing instructions through single shared functional unit",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Superscalar processing can be applied to both RISC and CISC architectures.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 4 - Why Superscalar?
					{
						q: "What is the performance goal of superscalar processing?",
						a: [
							"Reducing number of instructions in program",
							"Completing more useful instruction work per cycle",
							"Increasing clock frequency without changing hardware",
							"Reducing number of registers used by instructions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Data dependencies, branches, and resource conflicts can limit superscalar performance.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 5 - Superscalar Example
					{
						q: "In the example, why can I1, I2, and I3 be issued together?",
						a: [
							"They all write to same architectural register",
							"They use independent registers and do not depend on each other's results",
							"They must execute in specific order to preserve their results",
							"They all require same execution unit at same time",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 6 - General Superscalar Organization
					{
						q: "Which assessment of this statement is correct?",
						a: ["A general superscalar organization uses multiple execution paths to process independent instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 7 - Modern Superscalar CPU Architecture
					{
						q: "What is the purpose of the reorder buffer in a modern superscalar CPU?",
						a: [
							"To store instructions before they are decoded",
							"To ensure completed instructions retire in program order",
							"To assign architectural registers to memory addresses",
							"To predict destination of conditional branches",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Register renaming, instruction scheduling, and multiple execution units are components of modern superscalar processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 8 - Architectural Registers
					{
						q: "What are architectural registers?",
						a: [
							"Internal storage locations hidden from programmer",
							"Registers defined by instruction set architecture and visible to programmers",
							"Temporary memory locations used only during instruction decoding",
							"registers created by CPU during execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Registers such as RAX and RBX are examples of architectural registers in x86-64.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 9 - Physical Registers
					{
						q: "What is the purpose of the Register Alias Table (RAT)?",
						a: [
							"It tracks which physical register currently holds each architectural register's latest value",
							"It records order in which instructions are fetched from memory",
							"It determines which execution unit handles each instruction type",
							"It stores completed instructions until they are written to memory",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 10 - Eliminating WAW Hazards
					{
						q: "What can happen when an older instruction finishes after a newer instruction that writes to the same register?",
						a: [
							"newer instruction automatically repeats its execution",
							"older instruction may overwrite newer instruction's result",
							"Both instructions are prevented from accessing physical registers",
							"CPU permanently removes destination register",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A WAW hazard occurs when two instructions write to the same architectural register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 11 - Register Renaming and WAW Hazards
					{
						q: "Which assessment of this statement is correct?",
						a: ["In the example, R1 is ultimately associated with P11 because it contains the newer instruction's result.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 12 - Eliminating WAR Hazards
					{
						q: "What is the problem caused by a WAR hazard?",
						a: [
							"older instruction may overwrite value produced by newer instruction",
							"newer instruction may overwrite register before older instruction reads its original value",
							"Two instructions may attempt to read same physical register",
							"older instruction may execute before its required operands are",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A WAR hazard can occur when a later write happens before an earlier instruction has read a register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 13 - Register Renaming and WAR Hazards
					{
						q: "How does register renaming prevent the WAR problem in the example?",
						a: [
							"It forces I2 to wait until every earlier instruction has completed",
							"It preserves original value in one physical register and writes new value into another",
							"It copies original register value directly into RAM",
							"It prevents CPU from updating architectural register mapping",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Register renaming allows I1 to keep reading the original value of R2 even after I2 executes.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 14 - Working of Modern Superscalar CPU Architecture
					{
						q: "Which sequence best describes the general instruction processing stages in a modern superscalar CPU?",
						a: [
							"Fetch, decode, rename, schedule, execute, and retire",
							"Decode, retire, fetch, execute, rename, and schedule",
							"Rename, execute, fetch, retire, decode, and schedule",
							"Schedule, fetch, execute, decode, retire, and rename",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A modern superscalar CPU can execute instructions out of order while maintaining program-order retirement.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 15 - Example of Independent Instructions
					{
						q: "In the example, why must I3 wait for I1?",
						a: [
							"Both instructions use same execution unit",
							"I3 requires value of R1 produced by I1",
							"I3 writes to same destination register as I2",
							"I1 depends on result produced by I3",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["I1 and I2 can execute in parallel because neither depends on the other's result.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 16 - Explanation of Modern Superscalar Processor
					{
						q: "Why does a modern superscalar CPU need a reorder buffer?",
						a: [
							"Because instructions may finish in different order than they appear in program",
							"Because instructions must always execute in same order they are fetched",
							"Because physical registers cannot store results from multiple instructions",
							"Because branch prediction prevents instructions from being retired",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Register renaming removes false dependencies, while scheduling identifies instructions that are ready to execute.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 17 - Superpipelined
					{
						q: "What is a characteristic of superpipelining?",
						a: [
							"Executing multiple independent instructions using execution units",
							"Dividing pipeline stages into smaller portions that can operate within cycle",
							"Removing pipeline stages to reduce instruction processing time",
							"Using multiple processors to execute programs simultaneously",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A superpipelined CPU may perform two pipeline stages during one external cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 18 - Superscalar vs. Superpipeline
					{
						q: "What is the difference between superscalar and superpipelined processors?",
						a: [
							"Superscalar executes multiple instruction paths in parallel, while superpipelining subdivides pipeline stages",
							"Superscalar increases memory capacity, while superpipelining increases register capacity",
							"Superscalar executes one instruction per cycle, while superpipelining executes multiple programs",
							"Superscalar uses shorter pipeline, while superpipelining eliminates instruction decoding",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Superpipelining improves instruction processing by dividing pipeline stages into smaller parts.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 19 - Limitations of Instruction-Level Parallelism
					{
						q: "Which is identified as a fundamental limitation to instruction-level parallelism?",
						a: [
							"Memory capacity",
							"True data dependency",
							"Instruction set size",
							"Register file organization",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Procedural dependencies and resource conflicts can prevent instructions from executing in parallel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 20 - True Data Dependency
					{
						q: "Why must MOVE r3,r1 wait for ADD r1,r2 to finish?",
						a: [
							"MOVE instruction needs value produced in r1 by ADD instruction",
							"ADD and MOVE instructions require same destination register",
							"MOVE instruction must execute before ADD instruction",
							"Both instructions require memory access operations",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A true data dependency occurs when an instruction needs a value produced by an earlier instruction.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 21 - Procedural Dependency
					{
						q: "What creates a procedural or control dependency?",
						a: [
							"Two instructions writing to same destination register",
							"instruction depending on outcome of control-flow instruction",
							"Two instructions requiring same arithmetic execution unit",
							"instruction reading value that another instruction has not produced",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Branch prediction and speculative execution can reduce the performance impact of control dependencies.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 22 - Procedural Dependency Example
					{
						q: "In the conditional example, why can the CPU execute instructions speculatively?",
						a: [
							"It can predict which branch path is likely to be taken before condition is resolved",
							"It can determine that both branches must always execute to completion",
							"It can remove conditional statement from instruction stream",
							"It can guarantee that branch condition will never change",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The calculation of R7 is independent of the branch condition in the example.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 23 - Resource Conflict
					{
						q: "What is a resource conflict?",
						a: [
							"instruction requiring result that has not yet been calculated",
							"Two or more instructions needing same hardware resource simultaneously",
							"Two instructions accessing different physical registers at same time",
							"instruction requiring branch prediction before execution",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Adding another arithmetic unit can help reduce conflicts between arithmetic instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 24 - Effect of Dependencies
					{
						q: "What happens when an instruction has a true data dependency on an earlier instruction?",
						a: [
							"It must wait until required input value becomes",
							"It automatically executes using previous value in register",
							"It is removed from instruction stream permanently",
							"It can execute only after every instruction in program finishes",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Variable-length instructions can create a fetching dependency because the next instruction's location may not be known until decoding begins.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 25 - Design Issues
					{
						q: "What determines the degree of instruction-level parallelism in a program?",
						a: [
							"number of physical registers and execution units alone",
							"frequency of true data and procedural dependencies",
							"CPU's cache capacity and memory address size",
							"number of instructions supported by OS",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Machine parallelism is determined partly by the number of instructions the hardware can fetch and execute simultaneously.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 26 - Relationship Between ILP and MLP
					{
						q: "What is required to execute four independent instructions simultaneously?",
						a: [
							"Four independent instructions and sufficient hardware execution resources",
							"Four execution units regardless of instruction dependencies",
							"Four instruction streams and single shared execution unit",
							"Four physical registers and no instruction scheduling",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 27 - Comparison Between ILP and MLP
					{
						q: "What is the focus of instruction-level parallelism (ILP)?",
						a: [
							"Providing enough hardware resources for simultaneous execution",
							"Identifying independent instructions that can execute concurrently",
							"Increasing number of physical registers to CPU",
							"Reducing number of instructions fetched from memory",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Machine-level parallelism focuses on the hardware capability to execute instructions concurrently.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 28 - Restaurant Kitchen Analogy
					{
						q: "In the restaurant analogy, what does the number of chefs and cooking stations represent?",
						a: [
							"Instruction-level parallelism",
							"Machine-level parallelism",
							"True data dependency",
							"Instruction issue width",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Having several independent orders does not guarantee simultaneous preparation if there are insufficient chefs or cooking stations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 29 - Instruction Issue Policy
					{
						q: "Which three instruction orderings are important when considering instruction issue policy?",
						a: [
							"Fetching, execution, and register or memory updates",
							"Decoding, branch prediction, and memory allocation",
							"Renaming, scheduling, and cache replacement",
							"Loading, storing, and instruction retirement",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 30 - In-Order Issue, In-Order Completion
					{
						q: "What happens when an instruction cannot proceed under in-order issue and in-order completion?",
						a: [
							"Later instructions may execute ahead of it if their operands are ready",
							"instruction stream may stall until blocking condition is resolved",
							"CPU automatically removes instruction from program",
							"CPU permanently changes order of instructions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In-order issue and in-order completion require instructions to be issued and completed in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 31 - In-Order Issue, In-Order Completion Diagram
					{
						q: "In the six-instruction example, how many instructions can be fetched and decoded at a time?",
						a: [
							"One instruction",
							"Two instructions",
							"Three instructions",
							"Four instructions",
						],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The example takes eight cycles from decoding the first instruction to writing the final results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 32 - In-Order Issue, Out-of-Order Completion
					{
						q: "What problem can occur when instructions complete out of order and write to the same register?",
						a: [
							"later instruction may overwrite result that earlier instruction still needs",
							"earlier instruction may always overwrite instruction cache",
							"CPU may lose ability to fetch multiple instructions",
							"functional unit may become permanently unavailable",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Out-of-order completion can introduce output dependencies when multiple instructions write to the same register.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 33 - In-Order Issue, Out-of-Order Completion Diagram
					{
						q: "What is the advantage of allowing out-of-order completion in this example?",
						a: [
							"It allows some instructions to finish earlier and can save execution cycles",
							"It eliminates need for instruction decoding and scheduling",
							"It ensures all instructions use same functional unit",
							"It prevents instructions from accessing shared registers",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Out-of-order completion allows instructions to finish at different times while instruction issuing remains in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 34 - Out-of-Order Issue, Out-of-Order Completion
					{
						q: "What is the purpose of the instruction window?",
						a: [
							"To hold decoded instructions until their required execution resources become",
							"To store completed instructions until they are permanently removed",
							"To maintain architectural register values used by program",
							"To predict outcome of conditional branches before fetching",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The CPU can continue fetching and decoding instructions while the instruction window has available space.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 35 - Out-of-Order Issue, Out-of-Order Completion Diagram
					{
						q: "Why can instruction I6 be issued before I5 in the example?",
						a: [
							"I6 is independent and does not need result that I5 is waiting for",
							"I6 was fetched before I5 and must always execute first",
							"I5 requires different instruction set than I6",
							"I6 uses same functional unit but has longer execution time",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The instruction window allows the CPU to find ready instructions even when earlier instructions are stalled.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 36 - Worked Example of Out-of-Order Execution
					{
						q: "In the worked example, which instructions can execute while I1 waits for memory?",
						a: ["Only I4", "I2 and I3", "I1 and I4", "I3 and I4"],
						c: 1,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["I4 must wait for I1 because it requires the value loaded into R1.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 37 - Step-by-Step Out-of-Order Execution
					{
						q: "Even if I2 and I3 finish before I1, in what order can the CPU retire the instructions?",
						a: [
							"I2, I3, I1, and I4",
							"I3, I2, I4, and I1",
							"I1, I2, I3, and I4",
							"I4, I1, I2, and I3",
						],
						c: 2,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 38 - Comparing In-Order and Out-of-Order Execution
					{
						q: "What is a disadvantage of simple in-order execution when an instruction waits for memory?",
						a: [
							"Independent later instructions may be stalled unnecessarily",
							"CPU must use more physical registers than normal",
							"CPU cannot execute instructions that access memory",
							"CPU must retire instructions in reverse program order",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Out-of-order execution requires more complex hardware than simple in-order execution.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 39 - Explanation of Out-of-Order Execution
					{
						q: "What does the scheduling logic do when an instruction is delayed by a cache miss?",
						a: [
							"Searches for other instructions whose operands are ready",
							"Stops every execution unit until memory operation finishes",
							"Removes all later instructions from reorder buffer",
							"Changes architectural register values to avoid delay",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The reorder buffer helps preserve precise architectural state by retiring instructions in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 40 - Anti-Dependency (WAR)
					{
						q: "In the example, why must I2 read R3 before I3 overwrites it?",
						a: [
							"I2 needs value of R3 produced by I1",
							"I3 needs value of R5 produced by I2",
							"I1 needs new value of R3 produced by I3",
							"I2 and I3 must write to memory locations",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Register renaming can remove the false WAR dependency between I2 and I3 without removing the true dependency between I1 and I2.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 41 - Distinction Between Dependencies
					{
						q: "Which dependency cannot be eliminated through register renaming?",
						a: [
							"RAW — Read After Write",
							"WAR — Write After Read",
							"WAW — Write After Write",
							"Both WAR and WAW",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["WAR and WAW dependencies are false dependencies that can often be removed through register renaming.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 42 - Reorder Buffer
					{
						q: "Purpose of a reorder buffer?",
						a: [
							"Temporarily storing instruction results until they can be committed in program order",
							"Storing branch predictions until next program execution",
							"Holding instructions before they are fetched from instruction cache",
							"Assigning architectural registers to their original memory locations",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The reorder buffer allows results to be committed to the register file in program order.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 43 - Modern Branch Prediction and Misprediction Penalties
					{
						q: "What is the reason modern processors use branch prediction?",
						a: [
							"To avoid waiting for every branch outcome before continuing instruction execution",
							"To eliminate need for conditional instructions in programs",
							"To ensure every instruction is completed in single cycle",
							"To prevent instructions from being fetched before decoding",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Branch mispredictions can reduce the performance of superscalar processors.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 44 - Modern Branch Prediction and Misprediction Penalties
					{
						q: "What happens after a branch misprediction?",
						a: [
							"CPU discards affected speculative work and redirects fetching to correct path",
							"CPU permanently removes branch instruction from program",
							"CPU commits incorrect results before executing correct path",
							"CPU restarts computer to restore its instruction stream",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 45 - Why Branch Prediction Is Needed
					{
						q: "Why can a conditional branch interrupt the smooth flow of a CPU pipeline?",
						a: [
							"CPU may not immediately know which instruction should execute next",
							"CPU must always clear its physical registers before branch",
							"branch instruction prevents CPU from accessing RAM",
							"CPU must change its clock frequency to evaluate condition",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Branch prediction allows a CPU to continue working instead of waiting for every branch condition to be resolved.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 46 - How Modern Branch Prediction Works
					{
						q: "What information can a modern branch predictor use to predict future branch outcomes?",
						a: [
							"Recent branch behaviour and program execution history",
							"total amount of RAM installed",
							"number of architectural registers in instruction set",
							"order in which files were loaded by OS",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A branch predictor can learn that a loop's branch is taken during repeated iterations.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 47 - What Happens When a Prediction Is Wrong?
					{
						q: "What is the branch misprediction penalty?",
						a: [
							"wasted time caused by discarding incorrect speculative work and restarting on correct path",
							"time required to rename architectural registers before execution",
							"number of cycles required to fetch every instruction from RAM",
							"time needed to execute both possible paths of conditional branch",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The branch misprediction penalty depends on the CPU's design and how far speculative execution has progressed.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 48 - A Simple Numerical Example
					{
						q: "What is the purpose of a numerical branch prediction example?",
						a: [
							"To illustrate how branch prediction penalties can affect CPU performance",
							"To demonstrate how physical registers are allocated during instruction decoding",
							"To calculate number of execution units required by program",
							"To compare memory capacity of different CPU architectures",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A numerical branch prediction example can be used to demonstrate the cost of incorrect predictions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 49 - Speculative Execution and In-Order Retirement
					{
						q: "What happens to speculative results when a branch prediction is incorrect?",
						a: [
							"They are discarded if they depend on incorrect predicted path",
							"They are committed before CPU evaluates actual branch",
							"They are permanently stored in architectural register file",
							"They are reused as results of correct branch path",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Speculative execution allows instructions to execute before a branch outcome is confirmed, while in-order retirement preserves program correctness.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 50 - Speculative Execution Example
					{
						q: "In the conditional example, why might the CPU execute one branch before knowing whether x > 0?",
						a: [
							"It predicts which path is likely and begins executing that path",
							"It executes both branches and permanently commits both results",
							"It removes condition and assumes first branch is always correct",
							"It waits until every instruction in program has completed",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Speculative execution can allow useful work to begin while a branch condition is still being evaluated.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 51 - If the Prediction Is Correct
					{
						q: "What happens when a branch prediction is correct?",
						a: [
							"CPU can continue and eventually commit speculative results",
							"CPU must discard all instructions from predicted path",
							"CPU must restart instruction fetching from beginning",
							"CPU must wait for every execution unit to become idle",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["When the prediction is correct, the CPU has already made progress along the correct execution path.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 52 - If the Prediction Is Incorrect
					{
						q: "What must the CPU do after executing instructions along an incorrect predicted path?",
						a: [
							"Discard affected speculative work and resume from correct path",
							"Commit speculative results and continue with predicted path",
							"Rename every architectural register and restart OS",
							"Continue executing incorrect path until program finishes",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Results from an incorrect speculative path must not become part of the official architectural state.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 53 - Why Can Instructions Execute Out of Order?
					{
						q: "Why can I2 and I3 execute while I1 waits for a cache miss?",
						a: [
							"They are independent of I1 and already have their required operands",
							"They both require value that I1 is loading into R1",
							"They were fetched from different program than I1",
							"They must complete before I1 is allowed to access memory",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Out-of-order execution allows independent instructions to make progress while another instruction waits for data.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 54 - In-Order Retirement
					{
						q: "What happens when I2 and I3 finish before I1 in a CPU using a reorder buffer?",
						a: [
							"Their results wait until they can be retired in program order",
							"Their results are immediately committed ahead of I1",
							"Their results are discarded",
							"Their results are moved into instruction cache",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["In-order retirement helps preserve precise exceptions and a consistent architectural state.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 55 - Speculative Execution and In-Order Retirement Diagram
					{
						q: "What is the principle by the speculative execution and retirement diagram?",
						a: [
							"Instructions may execute speculatively, but only correct results become official program state",
							"Instructions must always execute and retire in exactly same cycle",
							"Speculative instructions are always committed before branch instructions",
							"CPU must complete every instruction before beginning another",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A CPU can execute instructions from a predicted path while delaying their official commitment.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 56 - Machine Parallelism in Modern CPUs
					{
						q: "What does a wider issue width allow a CPU to do?",
						a: [
							"Issue more instructions per cycle when suitable instructions and resources are",
							"Execute every instruction in program regardless of dependencies",
							"Eliminate need for instruction scheduling and register renaming",
							"Guarantee that every execution unit remains active during each cycle",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A larger instruction window can reveal more independent work, but it also increases hardware complexity and resource requirements.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 57 - Machine Parallelism Flow
					{
						q: "What is the purpose of the machine parallelism flow?",
						a: [
							"To illustrate how hardware resources and scheduling support parallel instruction execution",
							"To show how programs are divided into OS processes",
							"To explain how memory addresses are converted into physical addresses",
							"To demonstrate how instructions are stored in register file",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Machine parallelism depends on both available hardware resources and the ability to identify ready instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 58 - Explanation of Machine Parallelism
					{
						q: "Why does a larger instruction window not guarantee better CPU performance?",
						a: [
							"program may still have dependencies or other limitations that prevent parallel execution",
							"CPU must reduce its clock frequency whenever window grows",
							"larger window prevents CPU from using multiple execution units",
							"instruction window automatically increases number of branch mispredictions",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A four-issue CPU may issue fewer than four instructions per cycle because of dependencies or unavailable resources.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 59 - Speedups of Machine Organizations Without Procedural Dependencies
					{
						q: "Purpose of comparing speedups across different machine organizations?",
						a: [
							"To examine how parallel execution capability can improve instruction throughput",
							"To determine how much RAM is required by each instruction set",
							"To compare number of architectural registers in different processors",
							"To calculate number of branch instructions in typical program",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The speedup possible from additional machine parallelism depends on the instructions available to execute independently.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 60 - Why More Issue Width Does Not Always Mean More Performance
					{
						q: "What does issue width represent?",
						a: [
							"maximum number of instructions CPU can issue during one cycle",
							"number of instructions that must finish before next cycle",
							"number of physical registers for instruction renaming",
							"number of pipeline stages used to execute single instruction",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 61 - Independent Instructions Example
					{
						q: "Why can a 4-wide CPU issue all four instructions in Example A during one cycle?",
						a: [
							"instructions are independent and suitable execution resources are",
							"instructions all depend on same result from first instruction",
							"CPU executes each instruction in cycle",
							"instructions use same destination register and must be combined",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A 2-wide CPU requires at least two issue cycles to issue four independent instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 62 - Dependent Instructions Example
					{
						q: "Why can a 4-wide CPU not execute all four additions simultaneously in Example B?",
						a: [
							"Each instruction depends on result produced by preceding instruction",
							"CPU has fewer architectural registers than instruction sequence requires",
							"All four instructions require access to same memory address",
							"CPU cannot execute addition instructions in parallel",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Increasing issue width cannot eliminate true data dependencies between instructions.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 63 - Branch Mispredictions
					{
						q: "How can branch mispredictions affect a CPU with a wide issue width?",
						a: [
							"They can leave more potential issue slots unused while CPU recovers",
							"They automatically increase number of instructions retired per cycle",
							"They allow instructions from both branch paths to be committed",
							"They remove need for instruction scheduling after branch",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Incorrect branch predictions can force the CPU to discard speculative work and restart instruction fetching.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 64 - Execution-Unit Limitations
					{
						q: "Why might a 4-wide CPU be unable to execute four instructions in the same cycle?",
						a: [
							"It may not have enough suitable execution units for required operations",
							"It must always execute instructions in groups of two",
							"It cannot use multiple execution units with shared instruction cache",
							"It must complete all memory operations before executing arithmetic",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 65 - Memory Delays
					{
						q: "How can a cache miss affect instruction execution?",
						a: [
							"It can delay instructions that require unavailable memory data",
							"It automatically increases CPU's issue width",
							"It removes dependencies between instructions using same register",
							"It allows memory instructions to bypass all execution units",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["The statement is false as written.", "The statement is true as written.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 66 - Simple Comparison of Issue Widths
					{
						q: "What is the advantage of a wider issue CPU compared with a narrower issue CPU?",
						a: [
							"It offers greater potential throughput when enough independent instructions and resources are",
							"It eliminates delays caused by dependent instructions and memory accesses",
							"It guarantees that branch mispredictions require fewer recovery cycles",
							"It removes need for suitable execution units for each instruction",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A wider issue CPU provides more opportunities for parallel execution, not guaranteed proportional speedup.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 67 - Superscalar Execution
					{
						q: "What is the central idea demonstrated by superscalar execution?",
						a: [
							"Multiple independent instructions can be processed in parallel during same cycle",
							"Every instruction must pass through same execution unit sequentially",
							"Instructions are divided into smaller programs that run on computers",
							"CPU executes only one instruction until its results are committed",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Superscalar execution attempts to increase the amount of useful work completed per cycle.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 68 - Superscalar Implementation
					{
						q: "Which mechanism is required to maintain correct program state when multiple instructions execute in parallel?",
						a: [
							"mechanism for committing results in correct order",
							"mechanism for preventing instructions from using physical registers",
							"mechanism for forcing every execution unit to finish simultaneously",
							"mechanism for removing all conditional branches from program",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["A superscalar implementation requires mechanisms for detecting dependencies and initiating multiple instructions in parallel.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},

					// Slide 69 - Summary
					{
						q: "Which statement best summarizes the performance limitations of modern superscalar processors?",
						a: [
							"Dependencies, branch mispredictions, resource conflicts, memory delays, and limited parallelism",
							"Instruction decoding, register naming, and clock frequency are only significant limitations",
							"Physical register count and instruction cache size completely determine performance",
							"Increasing issue width removes most limitations once enough execution units are installed",
						],
						c: 0,
					},
					{
						q: "Which assessment of this statement is correct?",
						a: ["Modern superscalar processors use techniques such as register renaming, speculative execution, and in-order retirement to improve performance while preserving correct results.", "The statement is false.", "The statement is only partly true.", "The statement cannot be determined from the given information."],
						c: 0,
					},
				],
				MultiPart: [
					{
						q: "pipelining improves CPU performance by allowing different stages of multiple instructions to overlap.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What is the purpose of pipelining?",
									options: [
										"Reduce execution time of every instruction",
										"Increase instruction throughput through overlapping execution",
										"Reduce number of operations required per instruction",
										"Allow instructions to bypass CPU's control unit",
									],
									correctIndex: 1,
									explanation:
										"Pipelining increases instruction throughput by allowing multiple instructions to occupy different execution stages simultaneously.",
								},
								{
									type: "written",
									prompt:
										"Part 2 — Explain the difference between instruction throughput and instruction latency.",
									answer:
										"Throughput is the number of instructions completed within a given amount of time, while latency is the time required for one instruction to complete.",
									keywords: [
										"throughput",
										"instructions completed",
										"latency",
										"time for one instruction",
									],
								},
								{
									type: "written",
									prompt:
										"Part 3 — Why does pipelining not necessarily reduce the time required for one individual instruction to complete?",
									answer:
										"An individual instruction still has to pass through all of the pipeline stages. Pipelining overlaps the execution of different instructions rather than eliminating the stages an individual instruction must complete.",
									keywords: [
										"all stages",
										"overlapping",
										"multiple instructions",
										"does not eliminate stages",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — What is the theoretical maximum speedup of an ideal pipeline with k stages?",
									options: [
										"speedup approaching number of pipeline stages",
										"speedup approaching half number of stages",
										"speedup approaching number of instructions executed",
										"speedup approaching twice number of stages",
									],
									correctIndex: 0,
									explanation:
										"An ideal pipeline can theoretically approach a speedup equal to its number of stages, although real-world limitations reduce this.",
								},
							],
						},
					},
					{
						q: "A classic five-stage pipeline divides instruction execution into separate stages that can process different instructions simultaneously.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Part 1 — Which sequence correctly identifies the five stages of a classic pipeline?",
									options: [
										"Fetch, Decode, Execute, Memory, Write Back",
										"Fetch, Calculate, Store, Decode, Complete",
										"Decode, Fetch, Memory, Execute, Write Back",
										"Fetch, Execute, Decode, Write Back, Memory",
									],
									correctIndex: 0,
									explanation:
										"The five stages are Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Write Back (WB).",
								},
								{
									type: "written",
									prompt:
										"Part 2 — Briefly explain the purpose of each of the five pipeline stages.",
									answer:
										"IF retrieves the instruction from memory. ID decodes the instruction and reads the required registers. EX performs the operation or calculates an address. MEM accesses data memory for load and store instructions. WB writes the result into the destination register.",
									keywords: [
										"IF",
										"fetch",
										"ID",
										"decode",
										"registers",
										"EX",
										"execute",
										"MEM",
										"memory",
										"WB",
										"write back",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — Which pipeline stage accesses data memory for load and store instructions?",
									options: [
										"Instruction Fetch (IF)",
										"Instruction Decode (ID)",
										"Execute (EX)",
										"Memory Access (MEM)",
									],
									correctIndex: 3,
									explanation:
										"The MEM stage performs the data memory access required by load and store instructions.",
								},
								{
									type: "written",
									prompt:
										"Part 4 — Explain how multiple instructions can be processed simultaneously in a five-stage pipeline.",
									answer:
										"Different instructions occupy different pipeline stages during the same clock cycle. For example, one instruction may be executing while another is being decoded and another is being fetched.",
									keywords: [
										"different instructions",
										"different stages",
										"same clock cycle",
										"overlap",
										"simultaneously",
									],
								},
							],
						},
					},
					{
						q: "Conditional branches can interrupt the normal flow of a pipeline when the CPU follows an incorrect execution path.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Part 1 — What happens when a conditional branch is taken after incorrect instructions have entered the pipeline?",
									options: [
										"CPU completes incorrect instructions before branching",
										"CPU clears instructions that are no longer useful",
										"CPU restarts branch instruction from its first stage",
										"CPU delays branch until all instructions finish",
									],
									correctIndex: 1,
									explanation:
										"Instructions from the incorrect execution path must be flushed so that the processor can continue from the correct branch destination.",
								},
								{
									type: "written",
									prompt:
										"Part 2 — Explain why instructions must be flushed after a branch misprediction.",
									answer:
										"The processor may have fetched and started executing instructions from the wrong branch path. These instructions must be discarded because they should not affect the program's final results.",
									keywords: [
										"wrong path",
										"incorrect instructions",
										"discarded",
										"branch destination",
										"correct execution",
									],
								},
								{
									type: "written",
									prompt:
										"Part 3 — How can flushing instructions affect CPU performance?",
									answer:
										"Flushing wastes work that the processor has already performed. The pipeline must recover and fetch instructions from the correct path, causing delays and reducing instruction throughput.",
									keywords: [
										"wasted work",
										"pipeline recovery",
										"delay",
										"throughput",
										"stall",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — What is the reason modern processors use branch prediction?",
									options: [
										"To avoid waiting for every branch outcome before continuing execution",
										"To eliminate need for conditional instructions in programs",
										"To ensure every instruction completes in single cycle",
										"To prevent instructions from being fetched before decoding",
									],
									correctIndex: 0,
									explanation:
										"Branch prediction allows the processor to predict the likely branch outcome and continue fetching and executing instructions without waiting for the branch to be resolved.",
								},
								{
									type: "written",
									prompt:
										"Part 5 — Explain how branch prediction and speculative execution work together.",
									answer:
										"Branch prediction estimates which path a conditional branch will take. Speculative execution allows the processor to begin executing instructions along that predicted path before the branch outcome is confirmed. If the prediction is incorrect, the speculative work is discarded.",
									keywords: [
										"predict",
										"branch outcome",
										"speculative execution",
										"predicted path",
										"discarded if incorrect",
									],
								},
							],
						},
					},
					{
						q: "Register renaming allows modern processors to eliminate false register dependencies and support out-of-order execution.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What is a WAW (Write After Write) hazard?",
									options: [
										"instruction reads register before earlier instruction writes to it",
										"Two instructions attempt to write to same architectural register",
										"instruction writes to register before another instruction reads it",
										"Two instructions attempt to access same memory location",
									],
									correctIndex: 1,
									explanation:
										"A WAW hazard occurs when two instructions write to the same architectural register, potentially causing an incorrect result if they complete out of order.",
								},
								{
									type: "written",
									prompt:
										"Part 2 — Explain why two instructions writing to the same architectural register can cause a problem when instructions complete out of order.",
									answer:
										"If a newer instruction finishes before an older instruction, the older instruction may finish later and overwrite the newer result. This can leave the register containing an incorrect value.",
									keywords: [
										"out of order",
										"older instruction",
										"newer instruction",
										"overwrite",
										"incorrect value",
									],
								},
								{
									type: "written",
									prompt:
										"Part 3 — Explain how register renaming eliminates a false WAW dependency.",
									answer:
										"Register renaming assigns different physical registers to instructions that write to the same architectural register. This prevents their results from overwriting each other during execution.",
									keywords: [
										"different physical registers",
										"architectural register",
										"separate results",
										"false dependency",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — What is the purpose of the Register Alias Table (RAT)?",
									options: [
										"It tracks which physical register currently holds each architectural register's latest value",
										"It records order in which instructions are fetched from memory",
										"It determines which execution unit handles each instruction type",
										"It stores completed instructions until they are written to memory",
									],
									correctIndex: 0,
									explanation:
										"The RAT maps architectural registers to the physical registers currently holding their latest values.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — Which dependency cannot be eliminated through register renaming?",
									options: [
										"RAW — Read After Write",
										"WAR — Write After Read",
										"WAW — Write After Write",
										"Both WAR and WAW",
									],
									correctIndex: 0,
									explanation:
										"RAW is a true data dependency because an instruction genuinely needs a value produced by an earlier instruction. Register renaming cannot remove that requirement.",
								},
							],
						},
					},
					{
						q: "Superscalar processors improve instruction-level parallelism by allowing multiple independent instructions to be issued and processed during the same cycle.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Part 1 — What is the central idea behind superscalar execution?",
									options: [
										"Multiple independent instructions can be processed in parallel during same cycle",
										"Every instruction must pass through same execution unit sequentially",
										"Instructions are divided into smaller programs that run on computers",
										"CPU executes only one instruction until its results are committed",
									],
									correctIndex: 0,
									explanation:
										"Superscalar processors can issue multiple instructions in one clock cycle and use multiple execution units to process independent operations.",
								},
								{
									type: "written",
									prompt:
										"Part 2 — Why must instructions be independent for a CPU to execute them simultaneously?",
									answer:
										"Instructions with dependencies may require results from earlier instructions before they can execute. Independent instructions do not rely on each other's results and can therefore execute in parallel.",
									keywords: [
										"dependencies",
										"earlier results",
										"independent",
										"parallel execution",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — Which instruction pair contains a true data dependency?",
									options: [
										"ADD R1, R2, R3 followed by MOVE R4, R5",
										"ADD R1, R2, R3 followed by MOVE R3, R1",
										"ADD R1, R2, R3 followed by ADD R6, R7, R8",
										"MOVE R4, R5 followed by MOVE R6, R7",
									],
									correctIndex: 1,
									explanation:
										"The MOVE instruction needs the value produced in R1 by the preceding ADD instruction.",
								},
								{
									type: "written",
									prompt:
										"Part 4 — Why might a 4-wide CPU be unable to execute four instructions during the same cycle?",
									answer:
										"The processor may not have enough suitable execution units, or the instructions may have dependencies that prevent simultaneous execution. Resource conflicts and unavailable operands can also limit the number issued.",
									keywords: [
										"execution units",
										"dependencies",
										"resource conflicts",
										"operands",
										"issue width",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — What is the purpose of the reorder buffer in a modern superscalar CPU?",
									options: [
										"To store instructions before they are decoded",
										"To ensure completed instructions retire in program order",
										"To assign architectural registers to memory addresses",
										"To predict destination of conditional branches",
									],
									correctIndex: 1,
									explanation:
										"The reorder buffer allows instructions to execute out of order while ensuring their results are committed in the original program order.",
								},
							],
						},
					},
					{
						q: "Virtual memory uses paging and address translation to allow processes to use memory independently of the physical locations where their data is stored.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Part 1 — What information makes up a logical address when using paging?",
									options: [
										"frame number and process identifier",
										"page number and relative address within page",
										"base address and segment size",
										"cache tag and memory controller number",
									],
									correctIndex: 1,
									explanation:
										"A logical address contains a page number and an offset identifying a location within that page.",
								},
								{
									type: "written",
									prompt:
										"Part 2 — Explain how a page table translates a logical address into a physical address.",
									answer:
										"The page table uses the logical address's page number to find the corresponding physical frame number. The original offset is then combined with that frame number to form the physical address.",
									keywords: [
										"page number",
										"page table",
										"frame number",
										"offset",
										"physical address",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — What happens when a required page is not currently in memory?",
									options: [
										"CPU permanently terminates process",
										"OS generates page fault",
										"page is automatically converted into physical frame",
										"CPU skips instruction requiring page",
									],
									correctIndex: 1,
									explanation:
										"A page fault occurs when a process references a page that is not currently in main memory.",
								},
								{
									type: "written",
									prompt: "Part 4 — What happens after a page fault occurs?",
									answer:
										"The operating system handles the page fault by locating the required page on secondary storage and bringing it into a physical memory frame. The process can then continue once the page is available.",
									keywords: [
										"operating system",
										"page fault",
										"secondary storage",
										"physical frame",
										"load page",
										"resume",
									],
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — What problem does the Translation Lookaside Buffer (TLB) help reduce?",
									options: [
										"Repeated page-table memory accesses during address translation",
										"amount of disk space required for program files",
										"number of processes waiting for I/O",
										"need to store instructions in RAM",
									],
									correctIndex: 0,
									explanation:
										"The TLB caches recently used page-table entries to make virtual-to-physical address translation faster.",
								},
								{
									type: "written",
									prompt:
										"Part 6 — Explain the difference between a TLB hit and a TLB miss.",
									answer:
										"A TLB hit occurs when the required page-table entry is found in the TLB, allowing translation to proceed quickly. A TLB miss occurs when the entry is not found, so the processor must access the page table to obtain the translation.",
									keywords: [
										"TLB hit",
										"entry found",
										"TLB miss",
										"entry not found",
										"page table",
										"translation",
									],
								},
							],
						},
					},

					{
						q: "A computer's CPU contains several components and registers that work together to execute instructions.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What does CPU stand for?",
									options: [
										"Central Processing Unit",
										"Computer Processing Utility",
										"Central Program Unit",
										"Computer Performance Unit",
									],
									correctIndex: 0,
									explanation:
										"CPU stands for Central Processing Unit. It executes instructions and performs the main processing tasks of a computer.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What does ALU stand for?",
									options: [
										"Arithmetic Logic Unit",
										"Automated Loading Unit",
										"Advanced Logical Utility",
										"Arithmetic Linking Utility",
									],
									correctIndex: 0,
									explanation:
										"The Arithmetic Logic Unit performs arithmetic calculations and logical operations.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — What is the responsibility of the Control Unit (CU)?",
									options: [
										"Coordinate and control CPU operations",
										"Permanently store program instructions",
										"Perform all arithmetic calculations",
										"Provide long-term data storage",
									],
									correctIndex: 0,
									explanation:
										"The Control Unit directs and coordinates the activities required to execute instructions.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — What does the Program Counter (PC) contain?",
									options: [
										"address of next instruction",
										"result of latest calculation",
										"instruction currently being decoded",
										"address of current data value",
									],
									correctIndex: 0,
									explanation:
										"The Program Counter holds the address of the next instruction to be fetched.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — What is the purpose of the Instruction Register (IR)?",
									options: [
										"Hold instruction currently being executed",
										"Store address of next instruction",
										"Hold data being transferred to memory",
										"Store results of arithmetic operations",
									],
									correctIndex: 0,
									explanation:
										"The Instruction Register holds the instruction that the CPU is currently processing.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 6 — Which pair correctly describes the MAR and MBR?",
									options: [
										"MAR holds memory address; MBR holds transferred data",
										"MAR holds instruction; MBR holds next address",
										"MAR performs calculations; MBR controls instruction execution",
										"MAR stores program counters; MBR stores operation codes",
									],
									correctIndex: 0,
									explanation:
										"The Memory Address Register (MAR) holds the address being accessed, while the Memory Buffer Register (MBR) holds data being transferred to or from memory.",
								},
							],
						},
					},
					{
						q: "A five-stage pipeline divides instruction execution into smaller stages that can overlap.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt:
										"Part 1 — What does IF stand for in a five-stage pipeline?",
									options: [
										"Instruction Fetch",
										"Instruction Format",
										"Internal Function",
										"Instruction Forward",
									],
									correctIndex: 0,
									explanation:
										"IF stands for Instruction Fetch, where the CPU retrieves an instruction from memory.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What does ID stand for?",
									options: [
										"Instruction Decode",
										"Instruction Dispatch",
										"Internal Data",
										"Input Division",
									],
									correctIndex: 0,
									explanation:
										"ID stands for Instruction Decode, where the instruction is interpreted and its required operands are identified.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 3 — What does EX stand for?",
									options: ["Execute", "Extract", "Exchange", "Examine"],
									correctIndex: 0,
									explanation:
										"EX is the Execute stage, where operations such as arithmetic calculations or address calculations are performed.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 4 — What does MEM stand for?",
									options: [
										"Memory Access",
										"Memory Execution",
										"Main Execution",
										"Memory Exchange",
									],
									correctIndex: 0,
									explanation:
										"MEM is the Memory Access stage, which handles memory operations such as loads and stores.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 5 — What does WB stand for?",
									options: [
										"Write Back",
										"Work Buffer",
										"Word Branch",
										"Write Buffer",
									],
									correctIndex: 0,
									explanation:
										"WB is the Write Back stage, where the result is written into a destination register.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 6 — Which stage normally accesses data memory for a load or store instruction?",
									options: [
										"Instruction Fetch",
										"Instruction Decode",
										"Execute",
										"Memory Access",
									],
									correctIndex: 3,
									explanation:
										"The MEM stage accesses data memory when an instruction performs a load or store.",
								},
							],
						},
					},
					{
						q: "Flynn's Taxonomy classifies computer architectures according to the number of instruction streams and data streams they process.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What does SISD stand for?",
									options: [
										"Single Instruction, Single Data",
										"Single Instruction, Shared Data",
										"Sequential Instruction, Single Data",
										"Shared Instruction, Shared Data",
									],
									correctIndex: 0,
									explanation:
										"SISD stands for Single Instruction, Single Data. It describes a traditional sequential computer processing one instruction stream and one data stream.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What does SIMD stand for?",
									options: [
										"Single Instruction, Multiple Data",
										"Single Instruction, Managed Data",
										"Sequential Instruction, Multiple Data",
										"Shared Instruction, Multiple Data",
									],
									correctIndex: 0,
									explanation:
										"SIMD stands for Single Instruction, Multiple Data. The same instruction is applied to multiple data elements.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 3 — What does MISD stand for?",
									options: [
										"Multiple Instruction, Single Data",
										"Multiple Instruction, Shared Data",
										"Managed Instruction, Single Data",
										"Multiple Input, Single Data",
									],
									correctIndex: 0,
									explanation:
										"MISD stands for Multiple Instruction, Single Data. Multiple instruction streams operate on the same data stream.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 4 — What does MIMD stand for?",
									options: [
										"Multiple Instruction, Multiple Data",
										"Multiple Instruction, Managed Data",
										"Multiple Input, Multiple Data",
										"Managed Instruction, Multiple Data",
									],
									correctIndex: 0,
									explanation:
										"MIMD stands for Multiple Instruction, Multiple Data. Different processors can execute different instructions on different data.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — Which architecture applies the same instruction to many data elements simultaneously?",
									options: ["SISD", "SIMD", "MISD", "MIMD"],
									correctIndex: 1,
									explanation:
										"SIMD applies one instruction across multiple data elements, making it useful for vector and data-parallel operations.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 6 — Which architecture allows multiple processors to execute different instruction streams on different data?",
									options: ["SISD", "SIMD", "MISD", "MIMD"],
									correctIndex: 3,
									explanation:
										"MIMD supports independent instruction streams and data streams across multiple processors.",
								},
							],
						},
					},
					{
						q: "RISC and CISC are two approaches to designing a CPU's instruction set architecture.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What does RISC stand for?",
									options: [
										"Reduced Instruction Set Computer",
										"Rapid Instruction System Controller",
										"Reduced Internal Storage Computer",
										"Register Instruction Set Control",
									],
									correctIndex: 0,
									explanation:
										"RISC stands for Reduced Instruction Set Computer. It emphasizes a relatively simple instruction set.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What does CISC stand for?",
									options: [
										"Complex Instruction Set Computer",
										"Central Instruction System Controller",
										"Complex Internal Storage Computer",
										"Combined Instruction Set Control",
									],
									correctIndex: 0,
									explanation:
										"CISC stands for Complex Instruction Set Computer. It supports a larger and more complex set of instructions.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — Which characteristic is associated with RISC?",
									options: [
										"simpler instruction set",
										"larger set of complex instructions",
										"Instructions with many addressing modes",
										"Instructions that always access memory",
									],
									correctIndex: 0,
									explanation:
										"RISC architectures generally use simpler instructions that are designed for efficient execution.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — Which characteristic is associated with CISC?",
									options: [
										"larger set of complex instructions",
										"Only simple register operations",
										"requirement for fixed-length instructions",
										"restriction to one addressing mode",
									],
									correctIndex: 0,
									explanation:
										"CISC architectures provide more complex instructions, sometimes allowing a single instruction to perform several operations.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — Which approach is associated with a load/store architecture?",
									options: ["RISC", "CISC", "MISD", "SISD"],
									correctIndex: 0,
									explanation:
										"RISC commonly uses a load/store approach, where memory is accessed through explicit load and store instructions while arithmetic operations work mainly on registers.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 6 — Which statement best describes the difference between RISC and CISC?",
									options: [
										"RISC emphasizes simpler instructions; CISC supports more complex instructions",
										"RISC uses multiple processors; CISC uses only one CPU",
										"RISC processes multiple data streams; CISC processes one data stream",
										"RISC requires virtual memory; CISC requires RAM",
									],
									correctIndex: 0,
									explanation:
										"The main distinction is their instruction-set design: RISC favors simpler instructions, while CISC includes more complex instructions.",
								},
							],
						},
					},
					{
						q: "Virtual memory uses memory-management mechanisms to provide processes with an organized address space and manage access to physical memory.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What does MMU stand for?",
									options: [
										"Memory Management Unit",
										"RAM Utility",
										"Memory Mapping User",
										"Multiple Memory Unit",
									],
									correctIndex: 0,
									explanation:
										"The Memory Management Unit handles memory-related operations such as translating virtual addresses into physical addresses.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What does TLB stand for?",
									options: [
										"Translation Lookaside Buffer",
										"Temporary Location Buffer",
										"Translated Logical Block",
										"Transfer Lookup Base",
									],
									correctIndex: 0,
									explanation:
										"The Translation Lookaside Buffer is a cache that stores recently used virtual-to-physical address translations.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 3 — What is a page in virtual memory?",
									options: [
										"fixed-size block of virtual memory",
										"variable-size section of CPU register",
										"physical CPU execution unit",
										"temporary copy of instruction",
									],
									correctIndex: 0,
									explanation:
										"Virtual memory is divided into fixed-size blocks called pages.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 4 — What is a page frame?",
									options: [
										"fixed-size block of RAM",
										"section of virtual address",
										"record containing CPU instructions",
										"temporary storage location in register",
									],
									correctIndex: 0,
									explanation:
										"Physical memory is divided into fixed-size blocks called page frames. A virtual page can be placed into a page frame.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 5 — What is a page table used for?",
									options: [
										"Map virtual pages to physical page frames",
										"Store instructions waiting to execute",
										"Record order of CPU pipeline stages",
										"Determine which processes receive CPU time",
									],
									correctIndex: 0,
									explanation:
										"The page table stores the mappings used to translate virtual page numbers into physical page-frame locations.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 6 — What is a page fault?",
									options: [
										"access to page that is not currently in RAM",
										"error caused by full CPU instruction register",
										"failure to locate next instruction in pipeline",
										"attempt to access register that does not exist",
									],
									correctIndex: 0,
									explanation:
										"A page fault occurs when a process accesses a virtual page that is not currently resident in physical memory.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 7 — What is demand paging?",
									options: [
										"Loading pages into memory when they are needed",
										"Loading every page before process begins",
										"Keeping all virtual pages permanently in cache",
										"Moving instructions directly into CPU registers",
									],
									correctIndex: 0,
									explanation:
										"Demand paging loads a page into physical memory when it is first needed rather than loading every page in advance.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 8 — What does thrashing describe?",
									options: [
										"Excessive paging that reduces useful processing",
										"Repeated execution of same CPU instruction",
										"CPU switching between pipeline stages",
										"cache storing too many recently used values",
									],
									correctIndex: 0,
									explanation:
										"Thrashing occurs when the system spends excessive time moving pages between memory and storage instead of performing useful work.",
								},
							],
						},
					},
					{
						q: "Parallel computer architectures use different CPU and memory organizations to perform operations on data.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — Which statement describes SIMD processing?",
									options: [
										"One instruction operates on multiple data elements",
										"Multiple instructions operate on one data element",
										"Each CPU executes one instruction sequentially",
										"Processors execute unrelated programs without coordination",
									],
									correctIndex: 0,
									explanation:
										"SIMD performs the same operation on multiple data elements using a single instruction stream.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — Which statement describes MIMD processing?",
									options: [
										"Multiple processors execute different instructions on different data",
										"One CPU executes one instruction on multiple data",
										"Multiple processors execute same instruction on one data item",
										"One CPU executes multiple instructions in fixed sequence",
									],
									correctIndex: 0,
									explanation:
										"MIMD allows multiple processors to execute different instruction streams on different data.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — Which type of workload is particularly suitable for SIMD?",
									options: [
										"Applying same operation to many data elements",
										"Executing unrelated tasks with different instructions",
										"Running operating systems on different machines",
										"Processing instructions that depend on unpredictable results",
									],
									correctIndex: 0,
									explanation:
										"SIMD is useful when the same operation must be repeated across many data elements, such as vector or image-processing operations.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — Which architecture is associated with multicore processors executing independent tasks?",
									options: ["SISD", "SIMD", "MISD", "MIMD"],
									correctIndex: 3,
									explanation:
										"MIMD supports multiple processors or cores executing different instructions on different data.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — What is the key difference between SIMD and MIMD?",
									options: [
										"SIMD uses one instruction stream; MIMD uses multiple instruction streams",
										"SIMD uses multiple processors; MIMD uses only one CPU",
										"SIMD uses RAM; MIMD uses virtual memory",
										"SIMD executes sequentially; MIMD cannot execute in parallel",
									],
									correctIndex: 0,
									explanation:
										"SIMD applies one instruction stream to multiple data elements, whereas MIMD allows different instruction streams to execute independently.",
								},
							],
						},
					},
					{
						q: "Cache memory improves performance by keeping frequently or recently accessed data closer to the CPU.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What is temporal locality?",
									options: [
										"Recently accessed data is likely to be accessed again soon",
										"Nearby memory locations are likely to be accessed together",
										"Data is permanently stored in fastest memory",
										"Instructions are always executed in their original order",
									],
									correctIndex: 0,
									explanation:
										"Temporal locality means that recently accessed data or instructions are likely to be accessed again in the near future.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What is spatial locality?",
									options: [
										"Nearby memory locations are likely to be accessed soon",
										"Recently accessed data is likely to be accessed again",
										"Data is copied to registers after every instruction",
										"Memory locations are accessed in random order",
									],
									correctIndex: 0,
									explanation:
										"Spatial locality means that accessing one memory location makes it likely that nearby locations will be accessed soon.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 3 — A program repeatedly accesses the same variable inside a loop. Which principle does this demonstrate?",
									options: [
										"Temporal locality",
										"Spatial locality",
										"Virtual addressing",
										"Instruction pipelining",
									],
									correctIndex: 0,
									explanation:
										"Repeatedly accessing the same variable demonstrates temporal locality because the same data is used again shortly after its previous access.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 4 — A program reads consecutive elements of an array. Which principle does this demonstrate?",
									options: [
										"Temporal locality",
										"Spatial locality",
										"Branch prediction",
										"Out-of-order execution",
									],
									correctIndex: 1,
									explanation:
										"Reading consecutive array elements demonstrates spatial locality because nearby memory locations are accessed.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 5 — Which ordering correctly describes a typical cache hierarchy from fastest to slowest?",
									options: [
										"L1, L2, L3, RAM",
										"RAM, L3, L2, L1",
										"L3, RAM, L1, L2",
										"L2, L1, RAM, L3",
									],
									correctIndex: 0,
									explanation:
										"L1 is generally the smallest and fastest cache, followed by L2 and L3. Main memory is larger but slower.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 6 — What happens during a cache hit?",
									options: [
										"requested data is found in cache",
										"requested data must be retrieved from storage",
										"cache is cleared before next instruction",
										"CPU pauses until memory is rewritten",
									],
									correctIndex: 0,
									explanation:
										"A cache hit occurs when the requested data is already stored in the cache, allowing it to be accessed without retrieving it from a slower memory level.",
								},
							],
						},
					},
					{
						q: "Multiprocessor systems can use different memory organizations and CPU arrangements, including UMA, NUMA, SMP, and clusters.",
						a: ["Continue to first part"],
						c: 0,
						interaction: {
							type: "multi-part",
							parts: [
								{
									type: "multiple-choice",
									prompt: "Part 1 — What does UMA stand for?",
									options: [
										"Uniform Memory Access",
										"Unified Machine Architecture",
										"Universal Memory Allocation",
										"Uniform Machine Access",
									],
									correctIndex: 0,
									explanation:
										"UMA stands for Uniform Memory Access. Memory access time is generally the same for each processor.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 2 — What does NUMA stand for?",
									options: [
										"Non-Uniform Memory Access",
										"Networked Unified Memory Architecture",
										"Non-Universal Machine Access",
										"Numerical Memory Allocation",
									],
									correctIndex: 0,
									explanation:
										"NUMA stands for Non-Uniform Memory Access. Memory access time depends on where the memory is located relative to the processor.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 3 — What is the characteristic of UMA?",
									options: [
										"All processors have ~ equal memory access time",
										"Each CPU can only access its own private memory",
										"Memory access time depends on CPU's location",
										"Processors must communicate through networks",
									],
									correctIndex: 0,
									explanation:
										"In UMA systems, processors share a common memory space with approximately uniform access times.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 4 — What is the characteristic of NUMA?",
									options: [
										"Memory access time varies depending on memory location",
										"Every CPU has identical access time to all memory",
										"Processors cannot share data with one another",
										"All memory must be accessed through external storage",
									],
									correctIndex: 0,
									explanation:
										"In NUMA systems, a processor can access its local memory faster than memory attached to another processor.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 5 — What does SMP stand for?",
									options: [
										"Symmetric Multiprocessing",
										"Shared Memory Processing",
										"Sequential Machine Programming",
										"Systematic Multiprocessor Performance",
									],
									correctIndex: 0,
									explanation:
										"SMP stands for Symmetric Multiprocessing. It describes a system with multiple comparable processors sharing resources under one operating system.",
								},
								{
									type: "multiple-choice",
									prompt: "Part 6 — What is a computer cluster?",
									options: [
										"Interconnected computers",
										"single CPU containing several execution stages",
										"memory unit shared by registers inside one CPU",
										"collection of instructions stored in cache",
									],
									correctIndex: 0,
									explanation:
										"A cluster connects multiple computers so they can work together as a coordinated system.",
								},
								{
									type: "multiple-choice",
									prompt:
										"Part 7 — Which statement best distinguishes a cluster from a typical shared-memory multiprocessor?",
									options: [
										"cluster consists of interconnected computers rather than processors sharing one RAM",
										"cluster must use one CPU while multiprocessor uses several",
										"cluster cannot execute tasks in parallel while multiprocessor can",
										"cluster stores instructions in cache while multiprocessor uses registers",
									],
									correctIndex: 0,
									explanation:
										"A cluster combines separate computers connected through a network, while a shared-memory multiprocessor has multiple processors accessing shared system memory.",
								},
							],
						},
					},
				],
			},
		},
	};

	root.questionCodesQuick = {
		CompArch: "COMP-2453",
		CloudComp: "COMP-4312",
		SocIndi: "SOCI-2755",
		DataSci: "COMP-4112",
		SoftEngi: "COMP-3415",
		CompGFX: "COMP-4471",
	};

	root.quizThemesQuick = {
		Default: {
			pageBg: "#6f7d86",
			visualBg: "#348ac0",
			courseText: "#0e426c",
			questionText: "#0e426c",
			panelBg: "#6f7d86",
			panelBorder: "#91a4bf",
			buttonBg: "#b9bec0",
			buttonAccent: "#7a1731",
			success: "#39c85a",
			danger: "#d94b4b",
		},
		CompArch: {
			pageBg: "#7f1818",
			visualBg: "#7f1818",
			courseText: "#440a0a",
			questionText: "#fff6f6",
			hudText: "#ffffff",
			panelBg: "#c37714",
			panelBorder: "#d38517",
			buttonBg: "#ecd506",
			buttonAccent: "#7a6617",
			success: "#39c85a",
			danger: "#d94b4b",
		},
		CloudComp: {
			pageBg: "#6f7d86",
			visualBg: "#348ac0",
			courseText: "#0e426c",
			questionText: "#0e426c",
			panelBg: "#6f7d86",
			panelBorder: "#91a4bf",
			buttonBg: "#b9bec0",
			buttonAccent: "#7a1731",
			success: "#39c85a",
			danger: "#d94b4b",
		},
		SocIndi: {
			pageBg: "#6b4d6e",
			visualBg: "#b85ac4",
			courseText: "#321a3b",
			questionText: "#fdf3ff",
			panelBg: "#d9a8d9",
			panelBorder: "#c38ad3",
			buttonBg: "#f4d5ea",
			buttonAccent: "#7a1f60",
			success: "#39c85a",
			danger: "#d94b4b",
		},
		DataSci: {
			pageBg: "#4b2e16",
			visualBg: "#6b431d",
			courseText: "#3a210e",
			questionText: "#fff4bf",
			hudText: "#ffffff",
			panelBg: "#a96f24",
			panelBorder: "#d39a32",
			buttonBg: "#f0d34f",
			buttonAccent: "#6b431d",
			success: "#39c85a",
			danger: "#d94b4b",
		},
		CompGFX: {
			pageBg: "#6f8074",
			visualBg: "#348a58",
			courseText: "#174d2a",
			questionText: "#174d2a",
			panelBg: "#6f8074",
			panelBorder: "#91bf9b",
			buttonBg: "#bec8c0",
			buttonAccent: "#286b3b",
			success: "#39c85a",
			danger: "#d94b4b",
		},
		SoftEngi: {
			pageBg: "#212121",
			visualBg: "#2F2F2F",
			courseText: "#ECECEC",
			questionText: "#ECECEC",
			panelBg: "#303030",
			panelBorder: "#454545",
			buttonBg: "#424242",
			buttonAccent: "#10A37F",
			success: "#199bc3",
			danger: "#EF4444",
		},
	};
})(window);
