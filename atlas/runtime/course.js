import QuestionCanvas from "../QuestionCanvas";
import AtlasShell from "../../app/AtlasShell";
import * as C from "react";
import xv from "../LocalPreferences";
import VoiceChoices from "../VoiceChoices";
import DiffusionStage, { DiffusionDisplay } from "../DiffusionStage";
import Companies, { Workbook } from "../Companies";
import CompanyFlowStage from "../CompanyFlowStage";
import { migratePreviewProgress } from "../migrate-preview";
import * as a from "react/jsx-runtime";
import { playRecordedScene } from "../recorded-audio";
const _ = (load) => load();
const Rm = {
    "image-generation": {
      id: "image-generation",
      title: "How AI Generates Images",
      summary: "Follow a red paper boat from a text prompt through latent diffusion, then change the seed and compare two compositions.",
      minutes: 4,
      level: "beginner",
      stepCount: 7,
    },
    "agent-loop": {
      id: "agent-loop",
      title: "The Agent Loop",
      summary:
        "An agent is a model in a loop: decide, call a tool, look at the result, decide again.",
      minutes: 10,
      level: "beginner",
      stepCount: 9,
    },
    "aiops-anomaly": {
      id: "aiops-anomaly",
      title: "Dynamic Baselining & Anomaly Detection",
      summary:
        "Learn what “normal” looks like for every hour and weekday, then flag the unusual: before a fixed rule fires, and without crying wolf on busy nights.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-correlation": {
      id: "aiops-correlation",
      title: "Noise Reduction & Event Correlation",
      summary:
        "How AIOps drops repeated alerts and groups related ones from many tools into a single actionable incident, ending alert fatigue.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-feedback": {
      id: "aiops-feedback",
      title: "Continuous Feedback Loop",
      summary:
        "Every incident, fixed by a runbook or by a person, is fed back to the models so they group, detect and diagnose better next time.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-ingestion": {
      id: "aiops-ingestion",
      title: "Data Ingestion & Aggregation",
      summary:
        "How an AIOps platform gathers metrics, logs, traces, topology and change data from every system into one data lake, live and historical.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-normalization": {
      id: "aiops-normalization",
      title: "Normalization & Enrichment",
      summary:
        "How raw data in dozens of formats is cleaned into one standard structure, then labelled with business context such as app, owner and customer tier.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-overview": {
      id: "aiops-overview",
      title: "What is AIOps?",
      summary:
        "AI for IT operations: software that watches all your systems, spots trouble early, finds the cause and helps fix it.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-prediction": {
      id: "aiops-prediction",
      title: "Predictive Insights & Capacity Forecasting",
      summary:
        "Look forward, not just back: use trends to see a full disk, an expiring certificate or next year’s traffic coming, and act before users notice.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-rca": {
      id: "aiops-rca",
      title: "Automated Root Cause Analysis",
      summary:
        "Instead of a bridge call full of guesses, AIOps walks the chain of anomalies backward along the dependency map and points to the change that started it.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "aiops-remediation": {
      id: "aiops-remediation",
      title: "Automated Remediation (Self-Healing)",
      summary:
        "Once the cause is confirmed, AIOps runs the fix for you: safe fixes run on their own, risky ones wait for one click from an engineer.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-ai-search": {
      id: "az-ai-search",
      title: "Azure AI Search",
      summary:
        "A managed search engine that indexes your data for fast keyword, vector and hybrid search in apps and AI agents.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-aks": {
      id: "az-aks",
      title: "Azure Kubernetes Service (AKS)",
      summary:
        "Managed Kubernetes for running many containerised services, when teams need full control of orchestration.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "az-app-gateway": {
      id: "az-app-gateway",
      title: "Azure Application Gateway",
      summary:
        "A regional layer-7 load balancer for web apps: TLS termination, URL and host routing, and a Web Application Firewall.",
      minutes: 10,
      level: "intermediate",
      stepCount: 7,
    },
    "az-app-service": {
      id: "az-app-service",
      title: "Azure App Service",
      summary:
        "Managed platform for hosting web apps, APIs and mobile backends without running any servers yourself.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-blob": {
      id: "az-blob",
      title: "Azure Blob Storage",
      summary:
        "Object storage for unstructured data like images, backups, and media, priced by the gigabyte and built to grow without limits.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-container-apps": {
      id: "az-container-apps",
      title: "Azure Container Apps",
      summary:
        "Serverless container hosting for microservices, APIs and background workers that scale to zero, without running Kubernetes.",
      minutes: 10,
      level: "intermediate",
      stepCount: 7,
    },
    "az-cosmos": {
      id: "az-cosmos",
      title: "Azure Cosmos DB",
      summary:
        "A globally distributed NoSQL database for JSON data that must be fast and available everywhere.",
      minutes: 10,
      level: "intermediate",
      stepCount: 7,
    },
    "az-data-factory": {
      id: "az-data-factory",
      title: "Azure Data Factory",
      summary:
        "A serverless service for building and scheduling data pipelines that copy and transform data between systems (ETL/ELT).",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-data-lake": {
      id: "az-data-lake",
      title: "Azure Data Lake Storage",
      summary:
        "Scalable data lake storage for big data and analytics: Blob Storage with real folders and per-folder permissions.",
      minutes: 10,
      level: "intermediate",
      stepCount: 7,
    },
    "az-databricks-fabric": {
      id: "az-databricks-fabric",
      title: "Azure Databricks & Microsoft Fabric",
      summary:
        "Two analytics platforms for turning raw data into insight: Databricks for Spark data engineering and ML, Fabric for an all-in-one SaaS data estate.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "az-defender-sentinel": {
      id: "az-defender-sentinel",
      title: "Defender for Cloud & Sentinel",
      summary:
        "Find risky settings and threats in your Azure resources, then collect every security signal in one SIEM to detect, investigate and respond.",
      minutes: 10,
      level: "intermediate",
      stepCount: 7,
    },
    "az-disks": {
      id: "az-disks",
      title: "Managed Disks",
      summary:
        "Block storage volumes attached to virtual machines, in performance tiers from cheap HDD to sub-millisecond Ultra Disk.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-entra": {
      id: "az-entra",
      title: "Microsoft Entra ID",
      summary:
        "Microsoft’s cloud identity service: one sign-in for every user and app, with MFA, Conditional Access and role-based access to Azure.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-event-hubs": {
      id: "az-event-hubs",
      title: "Azure Event Hubs",
      summary:
        "A fully managed streaming service that ingests millions of events per second, such as clicks, till sales and telemetry, for real-time processing.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-files": {
      id: "az-files",
      title: "Azure Files",
      summary:
        "Managed cloud file shares accessible via SMB or NFS, for when people or apps expect a shared drive.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-firewall-hybrid": {
      id: "az-firewall-hybrid",
      title: "Firewall, VPN Gateway & ExpressRoute",
      summary:
        "Filter traffic centrally with Azure Firewall and connect offices privately with VPN Gateway or ExpressRoute.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "az-foundry": {
      id: "az-foundry",
      title: "Microsoft Foundry",
      summary:
        "Azure’s platform for building, deploying and managing AI models and agents (formerly Azure AI Foundry).",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-front-door": {
      id: "az-front-door",
      title: "Azure Front Door",
      summary:
        "A global entry point for web apps: edge locations near users, caching, a WAF at the edge and automatic failover between regions.",
      minutes: 10,
      level: "intermediate",
      stepCount: 7,
    },
    "az-functions": {
      id: "az-functions",
      title: "Azure Functions",
      summary:
        "Serverless, event-driven code: small functions that run when something happens and scale from zero.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-key-vault": {
      id: "az-key-vault",
      title: "Azure Key Vault",
      summary:
        "A managed vault for secrets, encryption keys and certificates, so they never sit in code or config files.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-load-balancer": {
      id: "az-load-balancer",
      title: "Azure Load Balancer",
      summary:
        "A layer-4 (TCP/UDP) load balancer that spreads connections across healthy VMs, for public or internal traffic.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-monitor-policy-backup": {
      id: "az-monitor-policy-backup",
      title: "Monitor, Policy & Backup",
      summary:
        "Three management services: Azure Monitor shows what is happening, Azure Policy enforces the rules, and Azure Backup gets your data back.",
      minutes: 11,
      level: "beginner",
      stepCount: 7,
    },
    "az-postgres-mysql": {
      id: "az-postgres-mysql",
      title: "Azure Database for PostgreSQL & MySQL",
      summary:
        "Managed open-source PostgreSQL and MySQL servers for apps built on those engines.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-redis": {
      id: "az-redis",
      title: "Azure Cache for Redis & Managed Redis",
      summary:
        "An in-memory data store for caching, sessions and counters when every millisecond counts.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-sql": {
      id: "az-sql",
      title: "Azure SQL Database",
      summary:
        "A fully managed SQL Server database engine when you want relational data without running servers.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "az-vm": {
      id: "az-vm",
      title: "Virtual Machines",
      summary:
        "On-demand Windows or Linux servers when you need full control of the operating system.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "az-vnet": {
      id: "az-vnet",
      title: "Virtual Network (VNet)",
      summary:
        "Your own isolated, private network space in Azure, where VMs and private endpoints talk without touching the internet.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "azure-ai-search": {
      id: "azure-ai-search",
      title: "Azure AI Search for RAG",
      summary:
        "Index your documents, search them with keywords and vectors, and ground every answer.",
      minutes: 12,
      level: "intermediate",
      stepCount: 9,
    },
    "azure-compute": {
      id: "azure-compute",
      title: "Azure Compute for AI Apps",
      summary:
        "App Service, Functions, Container Apps, AKS and Static Web Apps — what runs where, and why.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "azure-data": {
      id: "azure-data",
      title: "Azure Data for AI Apps",
      summary:
        "Cosmos DB, Blob Storage, AI Search, SQL / PostgreSQL vectors and Redis — each with a job.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "azure-messaging": {
      id: "azure-messaging",
      title: "Azure Messaging & Events",
      summary:
        "Service Bus, Event Grid, Event Hubs and Storage queues — decoupling slow agents from fast users.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "azure-observability": {
      id: "azure-observability",
      title: "Observability for AI Agents",
      summary:
        "OpenTelemetry traces, Application Insights, Log Analytics, Foundry evaluations, alerts and cost.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "azure-openai": {
      id: "azure-openai",
      title: "Azure OpenAI in Microsoft Foundry",
      summary:
        "Deployments, keyless auth, content filters, quotas and the gateway in front of it all.",
      minutes: 12,
      level: "intermediate",
      stepCount: 8,
    },
    "azure-security": {
      id: "azure-security",
      title: "Identity, Gateways & Network Security",
      summary:
        "Entra ID, managed identity, Key Vault, APIM as AI gateway, Front Door, private networking and Content Safety.",
      minutes: 13,
      level: "intermediate",
      stepCount: 9,
    },
    "context-window": {
      id: "context-window",
      title: "The Context Window",
      summary:
        "The model remembers nothing between calls. Everything it knows about you must fit in one window.",
      minutes: 9,
      level: "beginner",
      stepCount: 8,
    },
    "ds-arrays": {
      id: "ds-arrays",
      title: "Arrays, Matrices & Dynamic Arrays",
      summary:
        "Cells side by side in memory give O(1) access by index; learn what inserts, growth, matrices and the CPU cache cost.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-backtracking": {
      id: "ds-backtracking",
      title: "Backtracking",
      summary:
        "Build a solution one choice at a time, undo the last choice when it leads nowhere, and prune branches early: the tool for bundles, permutations and puzzles.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-balanced-trees": {
      id: "ds-balanced-trees",
      title: "Self-Balancing Trees: AVL, Red-Black & B-Trees",
      summary:
        "Rotations and colour or fan-out rules keep a search tree’s height logarithmic, which is why maps and database indexes stay fast for any insert order.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "ds-big-o": {
      id: "ds-big-o",
      title: "Big-O, Ω and Θ: Measuring Growth",
      summary:
        "Count how the work of an algorithm grows with its input, so you can tell before shipping whether it survives a million orders.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-binary-search": {
      id: "ds-binary-search",
      title: "Binary Search & Searching the Answer Space",
      summary:
        "Find a value in sorted data by halving the range each step: about 20 steps for a million items instead of a million.",
      minutes: 11,
      level: "beginner",
      stepCount: 8,
    },
    "ds-binary-trees": {
      id: "ds-binary-trees",
      title: "Binary Trees & Traversals",
      summary:
        "Model a hierarchy as nodes with up to two children, then visit every node once in preorder, inorder, postorder or level order.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-bits": {
      id: "ds-bits",
      title: "Bit Tricks: Operators, Masks & Powers of Two",
      summary:
        "Pack many yes/no flags into one integer and test, set, clear and count them with single CPU instructions.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-bst": {
      id: "ds-bst",
      title: "Binary Search Trees",
      summary:
        "Keep smaller keys on the left and bigger keys on the right, so search, insert, delete and range queries follow one root-to-leaf path.",
      minutes: 13,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-divide-conquer": {
      id: "ds-divide-conquer",
      title: "Divide & Conquer",
      summary:
        "Split a problem into smaller copies, solve them recursively and combine the answers: the idea behind merge sort and fast median finding.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-dp-classics": {
      id: "ds-dp-classics",
      title: "Classic DP: Knapsack, LCS & LIS",
      summary:
        "Three table-filling problems behind van packing, text comparison and trend detection, with the space and speed tricks interviews ask about.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-dp-foundations": {
      id: "ds-dp-foundations",
      title: "DP Foundations: Memoization vs Tabulation",
      summary:
        "Solve each subproblem once and reuse the answer: counting 50-stop delivery routes drops from 40 billion calls to 50 additions.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-dp-patterns": {
      id: "ds-dp-patterns",
      title: "DP Patterns: Grid, Interval, Tree & Bitmask",
      summary:
        "Four shapes of DP state that cover most hard problems, shown on one warehouse robot: grid cells, ranges, tree nodes and visited sets.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "ds-fast-slow": {
      id: "ds-fast-slow",
      title: "Fast & Slow Pointers",
      summary:
        "Move one pointer one step and another two steps to find a loop, its start, the middle or the k-th from the end in one pass and O(1) memory.",
      minutes: 11,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-graph-advanced": {
      id: "ds-graph-advanced",
      title: "Advanced Graphs: SCCs, Bridges & Euler Paths",
      summary:
        "Find the roads and depots whose loss splits the network, group one-way routes into strongly connected components, and know when a route can use every road exactly once.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "ds-graph-basics": {
      id: "ds-graph-basics",
      title: "Graphs: Representations, BFS & DFS",
      summary:
        "Model things and their connections as a graph, store it as an adjacency list, and walk it level by level (BFS) or deep first (DFS).",
      minutes: 13,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-greedy": {
      id: "ds-greedy",
      title: "Greedy Algorithms",
      summary:
        "Make the locally best choice at every step and never undo it: optimal for delivery slots, fractional loads and Huffman codes, but only when you can prove it.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-hash-patterns": {
      id: "ds-hash-patterns",
      title: "Hash Maps & Sets in Practice",
      summary:
        "Count, deduplicate, group and find matching pairs in one pass by remembering what you have already seen in a hash map or set.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-hash-tables": {
      id: "ds-hash-tables",
      title: "Hash Tables: Hashing, Collisions & Load Factor",
      summary:
        "Turn a key into a bucket number so a lookup jumps straight to its data: O(1) on average instead of scanning every entry.",
      minutes: 13,
      level: "beginner",
      stepCount: 10,
    },
    "ds-heaps": {
      id: "ds-heaps",
      title: "Heaps & Priority Queues",
      summary:
        "A heap keeps the smallest (or largest) item on top of a tree stored in a plain array, so push and pop cost O(log n) instead of a full re-sort.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-linked-lists": {
      id: "ds-linked-lists",
      title: "Linked Lists: Singly, Doubly & Circular",
      summary:
        "Chain nodes with pointers so inserting or removing at a known spot costs O(1): the structure behind Contoso’s recently viewed list.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-number-toolkit": {
      id: "ds-number-toolkit",
      title: "Number Toolkit: Primes, GCD, Modular Math & Counting",
      summary:
        "The handful of number tricks that interview and production code keep needing: fast primes, GCD and LCM, arithmetic modulo m, and counting combinations.",
      minutes: 13,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-pattern-matching": {
      id: "ds-pattern-matching",
      title: "Pattern Matching: KMP, Rabin-Karp & Z",
      summary:
        "Find a phrase inside a long text without rescanning: KMP and Z run in O(n + m), Rabin-Karp compares rolling hashes.",
      minutes: 13,
      level: "advanced",
      stepCount: 10,
    },
    "ds-prefix-sums": {
      id: "ds-prefix-sums",
      title: "Prefix Sums, Difference Arrays & Kadane",
      summary:
        "Precompute running totals once to answer any range sum in O(1), apply range updates in O(1), and find the best streak in one pass.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-queues": {
      id: "ds-queues",
      title: "Queues, Ring Buffers & Deques",
      summary:
        "First in, first out: process orders in arrival order with O(1) enqueue and dequeue, wrap a fixed array into a ring, and use deques for rate limits, sliding windows and BFS.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-range-trees": {
      id: "ds-range-trees",
      title: "Range Queries: Segment Trees & Fenwick Trees",
      summary:
        "Segment trees and Fenwick trees answer range sums in O(log n) while values keep changing, where prefix sums would need an O(n) rebuild per update.",
      minutes: 13,
      level: "advanced",
      stepCount: 10,
    },
    "ds-recursion": {
      id: "ds-recursion",
      title: "Recursion, Call Stacks & Recurrences",
      summary:
        "Solve a problem by solving smaller copies of itself, follow the call stack it builds, and compute its cost with recurrences and the Master Theorem.",
      minutes: 13,
      level: "beginner",
      stepCount: 10,
    },
    "ds-shortest-paths": {
      id: "ds-shortest-paths",
      title: "Shortest Paths: Dijkstra, Bellman-Ford, Floyd",
      summary:
        "Find the cheapest route in a weighted graph: Dijkstra with a min-heap for non-negative weights, Bellman-Ford when weights can be negative, Floyd-Warshall for every pair.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "ds-sorting-comparison": {
      id: "ds-sorting-comparison",
      title: "Comparison Sorts: From Bubble to Quick",
      summary:
        "Sort by comparing pairs: why simple sorts cost O(n²), how merge sort and quicksort reach O(n log n), and what Python’s sort really does.",
      minutes: 13,
      level: "beginner",
      stepCount: 10,
    },
    "ds-sorting-linear": {
      id: "ds-sorting-linear",
      title: "Linear-Time Sorts: Counting, Radix & Bucket",
      summary:
        "Sort small integer keys without comparing them: counting, radix and bucket sort run in linear time when the key range is small or the data is uniform.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-stacks": {
      id: "ds-stacks",
      title: "Stacks: LIFO, Expressions & Monotonic Stacks",
      summary:
        "Last in, first out: push and pop in O(1) to power undo, bracket checks, expression evaluation and next-smaller lookups.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-strings": {
      id: "ds-strings",
      title: "Strings, Encodings & Palindromes",
      summary:
        "Strings are arrays of characters with an encoding on top: learn the byte costs, why += can be quadratic, and the two-pointer tricks.",
      minutes: 12,
      level: "beginner",
      stepCount: 10,
    },
    "ds-topo-sort": {
      id: "ds-topo-sort",
      title: "Topological Sort & DAGs",
      summary:
        "Put tasks in an order where every dependency comes first, in O(V + E), and detect the cycles that make such an order impossible.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-tries": {
      id: "ds-tries",
      title: "Tries: Autocomplete & Prefix Search",
      summary:
        "A trie stores words one character per node, so finding every product that starts with a prefix costs time proportional to the prefix, not to the catalogue.",
      minutes: 11,
      level: "intermediate",
      stepCount: 9,
    },
    "ds-two-pointers": {
      id: "ds-two-pointers",
      title: "Two Pointers & Sliding Windows",
      summary:
        "Replace two nested loops with two indexes that only move forward: pair sums, in-place clean-ups and best windows in one O(n) pass.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "ds-union-find-mst": {
      id: "ds-union-find-mst",
      title: "Union-Find & Minimum Spanning Trees",
      summary:
        "Track which items are already connected with a near-constant-time union-find, then build the cheapest network that links every site with Kruskal or Prim.",
      minutes: 13,
      level: "advanced",
      stepCount: 10,
    },
    "dv-ai-devops": {
      id: "dv-ai-devops",
      title: "AI-Assisted DevOps",
      summary:
        "AI can explain failed pipelines, review code, spot bad deploys and link incidents to changes, as long as humans approve what it suggests.",
      minutes: 10,
      level: "advanced",
      stepCount: 7,
    },
    "dv-ansible": {
      id: "dv-ansible",
      title: "Ansible & Configuration Management",
      summary:
        "Configure the software on many servers from one playbook over SSH, safely repeatable, and know when to use images instead.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-artifacts": {
      id: "dv-artifacts",
      title: "Artifacts, Registries & Environments",
      summary:
        "Build once, version the result, store it in a registry and promote the same artifact from dev to staging to production.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-bluegreen-canary": {
      id: "dv-bluegreen-canary",
      title: "Blue-Green vs Canary Deployments",
      summary:
        "Two ways to release with no downtime: switch all traffic between two environments at once, or move it to the new version a few percent at a time.",
      minutes: 12,
      level: "intermediate",
      stepCount: 10,
    },
    "dv-ci-pipeline": {
      id: "dv-ci-pipeline",
      title: "Continuous Integration Pipelines",
      summary:
        "An automated pipeline that builds, tests and packages every change, so problems are found in minutes instead of release week.",
      minutes: 12,
      level: "beginner",
      stepCount: 7,
    },
    "dv-cloud-iam": {
      id: "dv-cloud-iam",
      title: "Cloud IAM, Least Privilege & Serverless",
      summary:
        "Who and what may do which action on which cloud resource: roles, policies, how a request is judged, keyless CI access, and execution roles for functions.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-cloud-network": {
      id: "dv-cloud-network",
      title: "Cloud Networking: VPCs, Subnets & Load Balancers",
      summary:
        "How a cloud network is laid out (VPC/VNet, public and private subnets, routes, NAT, load balancers) so the shop is reachable but the data is not.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-deploy-strategies": {
      id: "dv-deploy-strategies",
      title: "Deployment Strategies",
      summary:
        "Recreate, rolling, blue-green and canary: how a new version replaces the old one, and how to roll back automatically.",
      minutes: 12,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-docker": {
      id: "dv-docker",
      title: "Docker & Container Images",
      summary:
        "Package an app and everything it needs into one small, portable image that runs the same on a laptop and in production.",
      minutes: 11,
      level: "beginner",
      stepCount: 7,
    },
    "dv-git-branching": {
      id: "dv-git-branching",
      title: "Branching Strategies: GitFlow vs Trunk-Based",
      summary:
        "How a team organises branches in Git. The choice decides how often you can release and how painful merging is.",
      minutes: 11,
      level: "beginner",
      stepCount: 7,
    },
    "dv-gitops": {
      id: "dv-gitops",
      title: "GitOps with Argo CD & Flux",
      summary:
        "Git holds the desired state and an operator inside the cluster pulls it, detects drift and reconciles, so deploys and rollbacks are Git commits.",
      minutes: 12,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-iac-state": {
      id: "dv-iac-state",
      title: "State, Drift & Backends",
      summary:
        "The state file is Terraform’s memory of what it built; keep it remote, locked and secret, and use plan to catch drift.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-k8s-traffic": {
      id: "dv-k8s-traffic",
      title: "Kubernetes Networking & Helm",
      summary:
        "Follow a shopper’s request from DNS to a Pod through load balancer, Ingress and Service, and package the config with Helm.",
      minutes: 12,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-kubernetes": {
      id: "dv-kubernetes",
      title: "Kubernetes Fundamentals",
      summary:
        "Declare how many copies of a container you want, and let the cluster keep them running, spread out and healthy.",
      minutes: 12,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-observability": {
      id: "dv-observability",
      title: "Observability: Metrics, Logs & Traces",
      summary:
        "Metrics, logs and traces with Prometheus, Grafana and OpenTelemetry let you ask why a system is slow, not only whether it is up.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-platform-idp": {
      id: "dv-platform-idp",
      title: "Platform Engineering & Internal Developer Platforms",
      summary:
        "A platform team builds golden paths and self-service so developers ship safely without opening tickets or learning every tool.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-pull-requests": {
      id: "dv-pull-requests",
      title: "Pull Requests & Code Review",
      summary:
        "How a change is proposed, checked and approved before it reaches main, and how to resolve merge conflicts calmly.",
      minutes: 11,
      level: "beginner",
      stepCount: 7,
    },
    "dv-repo-security": {
      id: "dv-repo-security",
      title: "Repository Security & Branch Protection",
      summary:
        "Rulesets, signed commits, secret scanning and least-privilege tokens: how to make the Git repository a trustworthy source of truth.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-secrets": {
      id: "dv-secrets",
      title: "Secrets Management: Vault, Rotation & Injection",
      summary:
        "Keep passwords, tokens and keys out of code: store them in a secrets manager, issue short-lived credentials and inject them at run time.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-security-gates": {
      id: "dv-security-gates",
      title: "Security Gates & Shift-Left Testing",
      summary:
        "Automated security checks (secrets, SAST, SCA, IaC, image and DAST) placed in the pipeline so a vulnerable build is blocked before it deploys.",
      minutes: 11,
      level: "intermediate",
      stepCount: 7,
    },
    "dv-slo-chaos": {
      id: "dv-slo-chaos",
      title: "SLOs, Error Budgets, Incidents & Chaos",
      summary:
        "Set a reliability target, spend its error budget on change, respond to incidents calmly and practise failure on purpose with chaos experiments.",
      minutes: 12,
      level: "advanced",
      stepCount: 7,
    },
    "dv-supply-chain": {
      id: "dv-supply-chain",
      title: "Supply Chain Security: SBOM, Signing & Provenance",
      summary:
        "Know what is inside every image (SBOM), prove who built it (signing, provenance, SLSA) and let the cluster run only what passes verification.",
      minutes: 12,
      level: "advanced",
      stepCount: 7,
    },
    "dv-terraform": {
      id: "dv-terraform",
      title: "Terraform: Infrastructure as Code",
      summary:
        "Describe your cloud in code, preview the change, apply it, and let a tool keep reality matching the file.",
      minutes: 11,
      level: "beginner",
      stepCount: 7,
    },
    "embeddings-rag": {
      id: "embeddings-rag",
      title: "Embeddings & RAG",
      summary:
        "Turn meaning into vectors, find the right paragraphs, and ground the model’s answer in them.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "enterprise-agent": {
      id: "enterprise-agent",
      title: "A Production Agent on Azure",
      summary:
        "One user question, followed hop by hop through every Azure service in a real architecture.",
      minutes: 16,
      level: "advanced",
      stepCount: 10,
    },
    "foundry-agent-service": {
      id: "foundry-agent-service",
      title: "Foundry Agent Service",
      summary:
        "A managed runtime that runs the agent loop for you: threads, runs, tools and tracing.",
      minutes: 12,
      level: "intermediate",
      stepCount: 9,
    },
    "guardrails-hitl": {
      id: "guardrails-hitl",
      title: "Guardrails & Human-in-the-Loop",
      summary:
        "Once an agent can act, every input is an attack surface. Defend it in layers.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "llm-basics": {
      id: "llm-basics",
      title: "How an LLM Works",
      summary:
        "Text in, tokens through a transformer, one predicted token at a time back out.",
      minutes: 9,
      level: "beginner",
      stepCount: 8,
    },
    "mcp-architecture": {
      id: "mcp-architecture",
      title: "MCP Architecture",
      summary:
        "One open protocol so any AI app can plug into any tool or data source.",
      minutes: 10,
      level: "beginner",
      stepCount: 8,
    },
    "mcp-lifecycle": {
      id: "mcp-lifecycle",
      title: "MCP Session Lifecycle",
      summary:
        "Handshake, capability negotiation, discovery, calls, notifications and shutdown.",
      minutes: 10,
      level: "intermediate",
      stepCount: 8,
    },
    "mcp-primitives": {
      id: "mcp-primitives",
      title: "Tools, Resources & Prompts",
      summary:
        "The three server primitives, the client features, and the security model around them.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "memory-pipeline": {
      id: "memory-pipeline",
      title: "The Memory Pipeline",
      summary:
        "Extract, embed, consolidate, retrieve, summarise, forget and protect memories.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "memory-types": {
      id: "memory-types",
      title: "Types of Agent Memory",
      summary:
        "Stateless models, short-term threads, scratchpads, and episodic, semantic and procedural long-term memory.",
      minutes: 10,
      level: "beginner",
      stepCount: 9,
    },
    "mlops-cicd-ct": {
      id: "mlops-cicd-ct",
      title: "CI/CD/CT for Machine Learning",
      summary:
        "Three automated pillars ship a model safely: CI tests code, data and model; CD releases it step by step; CT retrains it without a human commit.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-drift": {
      id: "mlops-drift",
      title: "Drift Detection & Monitoring",
      summary:
        "Models go stale as IT changes. Data drift and concept drift explained, and how monitoring triggers retraining and a canary release.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-experiments": {
      id: "mlops-experiments",
      title: "Experiment Tracking & Reproducibility",
      summary:
        "Arjun tries dozens of settings before one model detects IT anomalies well. Experiment tracking logs every run automatically, so the best one can be explained and re-run.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-in-aiops": {
      id: "mlops-in-aiops",
      title: "MLOps inside AIOps",
      summary:
        "How every MLOps piece powers the AIOps stack: grouping alerts, adaptive baselines, safe updates, feedback learning and protecting the model API.",
      minutes: 10,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-overview": {
      id: "mlops-overview",
      title: "What is MLOps?",
      summary:
        "DevOps for machine learning: version, test, ship and watch the models behind AIOps, so they can be rebuilt, trusted and rolled back.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-registry": {
      id: "mlops-registry",
      title: "Model Registry & Governance",
      summary:
        "A central catalog of validated models with version tags and lifecycle stages, so a model can be approved, released, audited and rolled back in one step.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-serving": {
      id: "mlops-serving",
      title: "Model Serving & Inference",
      summary:
        "How a trained model delivers predictions: real-time endpoints that answer in milliseconds, and batch jobs that crunch history overnight.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "mlops-versioning": {
      id: "mlops-versioning",
      title: "Data & Feature Versioning",
      summary:
        "In ML, data changes the model as much as code does. Snapshot the training data, and compute features once in a feature store so training and live AIOps read the same numbers.",
      minutes: 9,
      level: "beginner",
      stepCount: 7,
    },
    "multi-agent": {
      id: "multi-agent",
      title: "Multi-Agent Systems",
      summary:
        "Split one overloaded agent into focused specialists coordinated by an orchestrator.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "react-planning": {
      id: "react-planning",
      title: "ReAct & Planning",
      summary:
        "Think, act, observe — then learn when to write a plan before acting at all.",
      minutes: 10,
      level: "intermediate",
      stepCount: 9,
    },
    "reflection-routing": {
      id: "reflection-routing",
      title: "Reflection, Routing & Fan-out",
      summary:
        "Make agents better with self-critique, cheaper with routing, and faster with parallel workers.",
      minutes: 11,
      level: "intermediate",
      stepCount: 8,
    },
    "sd-api-design": {
      id: "sd-api-design",
      title: "API Styles: REST, gRPC, GraphQL & Real-Time",
      summary:
        "How clients and services talk: REST resources, gRPC between services, GraphQL for flexible reads, and polling, SSE or WebSockets when data must arrive without asking.",
      minutes: 15,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-availability": {
      id: "sd-availability",
      title: "Availability, Redundancy & CAP",
      summary:
        "Count the nines, find single points of failure, add redundancy (active-passive or active-active), and learn what the CAP theorem and PACELC say about a network that can split.",
      minutes: 15,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-batch-stream": {
      id: "sd-batch-stream",
      title: "Batch vs Stream Processing",
      summary:
        "Crunch data in big scheduled jobs when hours are fine, and in continuous streams when you need answers in seconds.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-cache-pitfalls": {
      id: "sd-cache-pitfalls",
      title: "Cache Invalidation & Pitfalls",
      summary:
        "Keep cached data correct and the database safe: invalidation, stale reads, stampedes, hot keys, penetration and distributed caches.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-caching": {
      id: "sd-caching",
      title: "Caching Strategies",
      summary:
        "Keep hot data in fast memory so most requests never reach the database, and choose how the cache is filled, written and emptied.",
      minutes: 13,
      level: "beginner",
      stepCount: 10,
    },
    "sd-case-chat": {
      id: "sd-case-chat",
      title: "Design a Real-Time Chat",
      summary:
        "Build Contoso Chat: persistent WebSocket connections, a connection registry, ordered messages, group fan-out, receipts, presence and offline push.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-case-feed": {
      id: "sd-case-feed",
      title: "Design a News Feed",
      summary:
        "Build the Contoso Feed of deals from followed brands: fan-out on write vs on read, a hybrid for celebrities, a feed cache, ranking, cursor pagination and media on a CDN.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-case-payments": {
      id: "sd-case-payments",
      title: "Design a Payment System",
      summary:
        "Build Contoso Pay: idempotency keys, a double-entry ledger, payment states, retries and webhooks with an external provider, reconciliation and a small PCI scope.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-case-rides": {
      id: "sd-case-rides",
      title: "Design Courier Matching",
      summary:
        "Build Contoso Deliver: a high-rate location feed, a geospatial index, a matching service, a trip state machine, surge handling and no double-booked couriers.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-case-shortener": {
      id: "sd-case-shortener",
      title: "Design a URL Shortener",
      summary:
        "Build ctso.link from requirements to a scaled design: key generation, 301 vs 302 redirects, a cache for hot links and analytics through a queue.",
      minutes: 15,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-case-video": {
      id: "sd-case-video",
      title: "Design Video Streaming",
      summary:
        "Build Contoso TV: presigned uploads, a transcoding pipeline into several bitrates, adaptive streaming over a CDN, and view counting at scale.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-consensus": {
      id: "sd-consensus",
      title: "Consensus & Leader Election",
      summary:
        "How a group of machines agrees on one leader and one order of changes even when some crash or get cut off: Raft elections, log replication, quorums, fencing tokens and etcd.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-consistency": {
      id: "sd-consistency",
      title: "Consistency Models",
      summary:
        "When several copies of data exist, what is a reader allowed to see? From linearizable (always the latest) down to eventual (it will catch up), and what each costs in latency.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "sd-disaster-recovery": {
      id: "sd-disaster-recovery",
      title: "Multi-Region & Disaster Recovery",
      summary:
        "How to survive the loss of a whole region: RPO and RTO, backups versus replication, the four DR strategies, and how to fail over and back.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "sd-dns-cdn": {
      id: "sd-dns-cdn",
      title: "DNS & CDNs",
      summary:
        "How a name like contoso.shop becomes an address, and how a network of edge caches puts content close to every shopper.",
      minutes: 14,
      level: "beginner",
      stepCount: 10,
    },
    "sd-fault-tolerance": {
      id: "sd-fault-tolerance",
      title: "Timeouts, Retries & Circuit Breakers",
      summary:
        "How to stop one slow or failing dependency from taking the whole system down: timeouts, safe retries, circuit breakers, bulkheads and graceful degradation.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-gateways": {
      id: "sd-gateways",
      title: "Reverse Proxies, API Gateways & Service Mesh",
      summary:
        "The layers between a client and your services: proxies that hide servers, gateways that enforce policy at the edge, and sidecars that secure traffic between services.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-indexing": {
      id: "sd-indexing",
      title: "Indexes: B-Trees vs LSM Trees",
      summary:
        "An index turns a full scan into a few page reads but makes every write do more work. B-trees favour reads; LSM trees favour writes.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-latency": {
      id: "sd-latency",
      title: "Latency, Throughput & Percentiles",
      summary:
        "Measure how fast a system feels: latency vs throughput vs bandwidth, why p99 matters more than the average, how fan-out multiplies tail latency, and what Little's law and queueing say about busy servers.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-load-balancing": {
      id: "sd-load-balancing",
      title: "Load Balancers",
      summary:
        "How a load balancer spreads requests over many servers, avoids the broken ones, and why it must not become a single point of failure itself.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-object-storage": {
      id: "sd-object-storage",
      title: "Object Storage & Media",
      summary:
        "Where photos and videos live at scale: buckets and keys, durability, presigned uploads, lifecycle tiers and a CDN in front.",
      minutes: 13,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-queues": {
      id: "sd-queues",
      title: "Message Queues",
      summary:
        "Put a queue between the part that takes an order and the parts that do the slow work, so spikes are absorbed and failures stay small.",
      minutes: 13,
      level: "beginner",
      stepCount: 10,
    },
    "sd-rate-limiting": {
      id: "sd-rate-limiting",
      title: "Rate Limiting",
      summary:
        "How to cap the requests each client can make so one noisy caller cannot take the whole API down, and the algorithms that do it.",
      minutes: 13,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-replication": {
      id: "sd-replication",
      title: "Replication & Quorums",
      summary:
        "Copy data to several machines for availability and read scale. Learn leader-follower, lag, failover, multi-leader, leaderless writes and W + R > N.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-requirements": {
      id: "sd-requirements",
      title: "Requirements & Back-of-the-Envelope Estimates",
      summary:
        "Before drawing any boxes, ask what the system must do and how big it must be, then estimate traffic, storage and bandwidth on the back of an envelope.",
      minutes: 14,
      level: "beginner",
      stepCount: 10,
    },
    "sd-scaling": {
      id: "sd-scaling",
      title: "Scaling Up vs Scaling Out",
      summary:
        "When one machine is not enough you can buy a bigger one or add more of them. Learn the limits of each, why stateless servers matter, and how auto-scaling follows the load.",
      minutes: 14,
      level: "beginner",
      stepCount: 10,
    },
    "sd-search": {
      id: "sd-search",
      title: "Search Systems",
      summary:
        "How shop search works: an inverted index, tokenising and stemming, ranking with BM25, shards and replicas, staying in sync with the database, and typeahead.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-security": {
      id: "sd-security",
      title: "Security Across the System",
      summary:
        "Authentication and authorization, sessions vs JWTs, OAuth 2.0 and OpenID Connect, RBAC, TLS and encryption at rest, secrets, least privilege and abuse protection.",
      minutes: 15,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-sharding": {
      id: "sd-sharding",
      title: "Sharding & Consistent Hashing",
      summary:
        "Split a dataset across many machines when one cannot hold or write it all: range vs hash sharding, hot keys, and a consistent-hashing ring with virtual nodes.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "sd-sql-nosql": {
      id: "sd-sql-nosql",
      title: "SQL vs NoSQL",
      summary:
        "Relational databases give you tables, joins and ACID transactions; NoSQL families trade some of that for scale and flexibility. Pick by access pattern, and mix them.",
      minutes: 13,
      level: "beginner",
      stepCount: 9,
    },
    "sd-streams": {
      id: "sd-streams",
      title: "Pub/Sub & Event Streams",
      summary:
        "Publish each fact once and let any number of services read it, in order, at their own pace, with history you can replay.",
      minutes: 14,
      level: "intermediate",
      stepCount: 10,
    },
    "sd-time-ids": {
      id: "sd-time-ids",
      title: "Clocks, Ordering & Unique IDs",
      summary:
        "Why machine clocks cannot order events, how Lamport and vector clocks do it instead, why last-write-wins loses data, and how to make unique IDs with UUIDs, sequences and Snowflake.",
      minutes: 14,
      level: "advanced",
      stepCount: 10,
    },
    "sd-transactions": {
      id: "sd-transactions",
      title: "Distributed Transactions",
      summary:
        "Why one ACID transaction cannot span services, how two-phase commit works and blocks, and how sagas, the outbox pattern and idempotent consumers keep a checkout correct.",
      minutes: 15,
      level: "advanced",
      stepCount: 10,
    },
    "tool-calling": {
      id: "tool-calling",
      title: "Tool Calling",
      summary:
        "Describe tools as JSON schemas; the model replies with a call; your code runs it and sends back the result.",
      minutes: 9,
      level: "intermediate",
      stepCount: 8,
    },
  },
  $e = [
    {
      id: "llm",
      num: "01",
      title: "LLM Foundations",
      color: "green",
      blurb: "Tokens, prediction, context windows, embeddings and retrieval.",
      lessons: ["llm-basics", "context-window", "embeddings-rag", "image-generation"],
    },
    {
      id: "agents",
      num: "02",
      title: "AI Agents",
      color: "violet",
      blurb: "From a chat model to a system that plans, calls tools and acts.",
      lessons: ["agent-loop", "tool-calling", "multi-agent"],
    },
    {
      id: "mcp",
      num: "03",
      title: "Model Context Protocol",
      color: "orange",
      blurb:
        "How hosts, clients and servers plug tools and data into any model.",
      lessons: ["mcp-architecture", "mcp-lifecycle", "mcp-primitives"],
    },
    {
      id: "memory",
      num: "04",
      title: "Agent Memory",
      color: "teal",
      blurb: "Short-term, long-term, episodic and semantic memory for agents.",
      lessons: ["memory-types", "memory-pipeline"],
    },
    {
      id: "agentic",
      num: "05",
      title: "Agentic Patterns",
      color: "pink",
      blurb:
        "ReAct, planning, reflection, routing, guardrails and human-in-the-loop.",
      lessons: ["react-planning", "reflection-routing", "guardrails-hitl"],
    },
    {
      id: "azure-ai",
      num: "06",
      title: "Azure AI Services",
      color: "blue",
      blurb:
        "Azure OpenAI, AI Foundry, AI Search, Agent Service and Content Safety.",
      lessons: ["azure-openai", "azure-ai-search", "foundry-agent-service"],
    },
    {
      id: "azure-platform",
      num: "07",
      title: "Azure Platform",
      color: "sand",
      blurb:
        "Compute, data, messaging, identity, networking and observability.",
      lessons: [
        "azure-compute",
        "azure-data",
        "azure-messaging",
        "azure-security",
        "azure-observability",
      ],
    },
    {
      id: "capstone",
      num: "08",
      title: "Putting It Together",
      color: "rust",
      blurb:
        "A production AI agent on Azure, end to end — every hop explained.",
      lessons: ["enterprise-agent"],
    },
    {
      id: "az-compute",
      track: "azure",
      num: "01",
      rail: "A1",
      title: "Compute & Containers",
      color: "blue",
      blurb:
        "Where code runs: virtual machines, managed web hosting, Kubernetes, serverless functions and serverless containers.",
      lessons: [
        "az-vm",
        "az-app-service",
        "az-aks",
        "az-functions",
        "az-container-apps",
      ],
    },
    {
      id: "az-storage",
      track: "azure",
      num: "02",
      rail: "A2",
      title: "Storage",
      color: "sand",
      blurb:
        "Objects, file shares, VM disks and the data lake: where bytes live and how they are reached.",
      lessons: ["az-blob", "az-files", "az-disks", "az-data-lake"],
    },
    {
      id: "az-databases",
      track: "azure",
      num: "03",
      rail: "A3",
      title: "Databases",
      color: "teal",
      blurb:
        "Managed relational, globally distributed NoSQL, open-source engines and in-memory caching.",
      lessons: ["az-sql", "az-cosmos", "az-postgres-mysql", "az-redis"],
    },
    {
      id: "az-networking",
      track: "azure",
      num: "04",
      rail: "A4",
      title: "Networking",
      color: "violet",
      blurb:
        "Private networks, load balancing at layer 4 and 7, global edge routing, firewalls and hybrid links.",
      lessons: [
        "az-vnet",
        "az-load-balancer",
        "az-app-gateway",
        "az-front-door",
        "az-firewall-hybrid",
      ],
    },
    {
      id: "az-ai-data",
      track: "azure",
      num: "05",
      rail: "A5",
      title: "AI, Data & Analytics",
      color: "green",
      blurb:
        "Build AI apps and agents, search your content, move and transform data, analyse it and stream events.",
      lessons: [
        "az-foundry",
        "az-ai-search",
        "az-data-factory",
        "az-databricks-fabric",
        "az-event-hubs",
      ],
    },
    {
      id: "az-identity",
      track: "azure",
      num: "06",
      rail: "A6",
      title: "Identity, Security & Management",
      color: "rust",
      blurb:
        "Who can do what, where secrets live, how threats are found, and how everything is watched, governed and backed up.",
      lessons: [
        "az-entra",
        "az-key-vault",
        "az-defender-sentinel",
        "az-monitor-policy-backup",
      ],
    },
    {
      id: "aiops-collect",
      track: "aiops",
      num: "01",
      rail: "Op1",
      title: "Collect & Prepare",
      color: "orange",
      blurb:
        "What AIOps is, how it gathers metrics, logs, traces and change data, and how it cleans and labels them.",
      lessons: ["aiops-overview", "aiops-ingestion", "aiops-normalization"],
    },
    {
      id: "aiops-detect",
      track: "aiops",
      num: "02",
      rail: "Op2",
      title: "Detect & Diagnose",
      color: "pink",
      blurb:
        "Turn an alert storm into one incident, spot trouble before it breaks, and find the root cause automatically.",
      lessons: ["aiops-correlation", "aiops-anomaly", "aiops-rca"],
    },
    {
      id: "aiops-act",
      track: "aiops",
      num: "03",
      rail: "Op3",
      title: "Predict, Heal & Learn",
      color: "green",
      blurb:
        "Forecast failures and capacity, fix problems automatically with a human in the loop, and learn from every incident.",
      lessons: ["aiops-prediction", "aiops-remediation", "aiops-feedback"],
    },
    {
      id: "mlops-build",
      track: "aiops",
      prefix: "MLOps",
      num: "01",
      rail: "Ml1",
      title: "Build & Track Models",
      color: "violet",
      blurb:
        "What MLOps is, and how data, features, experiments and model versions are tracked so every AIOps model can be reproduced and rolled back.",
      lessons: [
        "mlops-overview",
        "mlops-versioning",
        "mlops-experiments",
        "mlops-registry",
      ],
    },
    {
      id: "mlops-ship",
      track: "aiops",
      prefix: "MLOps",
      num: "02",
      rail: "Ml2",
      title: "Ship & Run Models",
      color: "blue",
      blurb:
        "CI/CD plus continuous training, serving models in real time or in batches, catching drift, and how all of it powers the AIOps stack.",
      lessons: [
        "mlops-cicd-ct",
        "mlops-serving",
        "mlops-drift",
        "mlops-in-aiops",
      ],
    },
    {
      id: "dv-vcs",
      track: "devops",
      num: "01",
      rail: "D1",
      title: "Version Control & Collaboration",
      color: "orange",
      blurb:
        "Branching strategies (GitFlow vs trunk-based), pull requests and merge conflicts, and keeping the repository itself secure.",
      lessons: ["dv-git-branching", "dv-pull-requests", "dv-repo-security"],
    },
    {
      id: "dv-cicd",
      track: "devops",
      num: "02",
      rail: "D2",
      title: "CI/CD Pipelines",
      color: "blue",
      blurb:
        "From a commit to production: build automation and tests, artifacts and promotion, and blue-green, canary and rolling releases.",
      lessons: [
        "dv-ci-pipeline",
        "dv-artifacts",
        "dv-deploy-strategies",
        "dv-bluegreen-canary",
      ],
    },
    {
      id: "dv-iac",
      track: "devops",
      num: "03",
      rail: "D3",
      title: "Infrastructure as Code",
      color: "violet",
      blurb:
        "Declarative vs imperative provisioning with Terraform, OpenTofu and CloudFormation, state and drift, and configuration with Ansible.",
      lessons: ["dv-terraform", "dv-iac-state", "dv-ansible"],
    },
    {
      id: "dv-containers",
      track: "devops",
      num: "04",
      rail: "D4",
      title: "Containers & Kubernetes",
      color: "teal",
      blurb:
        "Images, layers, multi-stage builds and registries, Kubernetes architecture, and how a request travels through Ingress and Services to a Pod.",
      lessons: ["dv-docker", "dv-kubernetes", "dv-k8s-traffic"],
    },
    {
      id: "dv-cloud",
      track: "devops",
      num: "05",
      rail: "D5",
      title: "Cloud Architecture & Networking",
      color: "sand",
      blurb:
        "VPCs, public and private subnets, route tables, NAT, load balancers and DNS, then IAM least privilege and serverless.",
      lessons: ["dv-cloud-network", "dv-cloud-iam"],
    },
    {
      id: "dv-secops",
      track: "devops",
      num: "06",
      rail: "D6",
      title: "DevSecOps & Supply Chain",
      color: "rust",
      blurb:
        "Shift-left security gates (SAST, DAST, SCA), image scanning, SBOMs and signing, and secrets management.",
      lessons: ["dv-security-gates", "dv-supply-chain", "dv-secrets"],
    },
    {
      id: "dv-observe",
      track: "devops",
      num: "07",
      rail: "D7",
      title: "Observability & Incidents",
      color: "green",
      blurb:
        "Metrics, logs and traces with Prometheus, Grafana and OpenTelemetry, then SLOs, error budgets, incident response and chaos engineering.",
      lessons: ["dv-observability", "dv-slo-chaos"],
    },
    {
      id: "dv-platform",
      track: "devops",
      num: "08",
      rail: "D8",
      title: "Platform Engineering & GitOps",
      color: "pink",
      blurb:
        "Internal developer platforms and golden paths, pull-based GitOps with Argo CD and Flux, and AI-assisted operations.",
      lessons: ["dv-platform-idp", "dv-gitops", "dv-ai-devops"],
    },
    {
      id: "dsa-cost",
      track: "dsa",
      num: "01",
      rail: "S1",
      title: "Cost & Complexity Thinking",
      color: "violet",
      blurb:
        "How to measure an algorithm before you run it: Big-O, Ω and Θ, recursion and recurrences, the number toolkit (primes, GCD, modular arithmetic, counting) and bit tricks.",
      lessons: ["ds-big-o", "ds-recursion", "ds-number-toolkit", "ds-bits"],
    },
    {
      id: "dsa-seq",
      track: "dsa",
      num: "02",
      rail: "S2",
      title: "Sequences: Arrays & Text",
      color: "blue",
      blurb:
        "Static and dynamic arrays, matrices, prefix sums and difference arrays, Kadane’s maximum subarray, strings and encodings, and fast pattern matching (KMP, Rabin-Karp, Z).",
      lessons: [
        "ds-arrays",
        "ds-prefix-sums",
        "ds-strings",
        "ds-pattern-matching",
      ],
    },
    {
      id: "dsa-linked",
      track: "dsa",
      num: "03",
      rail: "S3",
      title: "Linked Chains, Stacks & Queues",
      color: "teal",
      blurb:
        "Singly, doubly and circular linked lists, fast and slow pointers, LIFO stacks with expression evaluation and monotonic stacks, and queues, ring buffers and deques.",
      lessons: ["ds-linked-lists", "ds-fast-slow", "ds-stacks", "ds-queues"],
    },
    {
      id: "dsa-hash",
      track: "dsa",
      num: "04",
      rail: "S4",
      title: "Hashing & Fast Lookup",
      color: "orange",
      blurb:
        "How hash tables give O(1) lookups: hash functions, collisions, chaining vs open addressing, load factor, and the everyday hash map and hash set patterns.",
      lessons: ["ds-hash-tables", "ds-hash-patterns"],
    },
    {
      id: "dsa-trees",
      track: "dsa",
      num: "05",
      rail: "S5",
      title: "Trees & Search Trees",
      color: "green",
      blurb:
        "Binary tree vocabulary and the four traversals, lowest common ancestor, binary search trees, and the self-balancing trees databases rely on (AVL, red-black, B-trees).",
      lessons: ["ds-binary-trees", "ds-bst", "ds-balanced-trees"],
    },
    {
      id: "dsa-special",
      track: "dsa",
      num: "06",
      rail: "S6",
      title: "Heaps, Tries & Range Queries",
      color: "pink",
      blurb:
        "Priority queues and heaps, the two-heaps median trick, tries for autocomplete and XOR, and segment trees and Fenwick trees for fast range queries.",
      lessons: ["ds-heaps", "ds-tries", "ds-range-trees"],
    },
    {
      id: "dsa-graphs",
      track: "dsa",
      num: "07",
      rail: "S7",
      title: "Graphs & Networks",
      color: "sand",
      blurb:
        "Representing graphs, BFS and DFS, topological order, shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall, 0-1 BFS), union-find and spanning trees, and SCCs, bridges and Euler paths.",
      lessons: [
        "ds-graph-basics",
        "ds-topo-sort",
        "ds-shortest-paths",
        "ds-union-find-mst",
        "ds-graph-advanced",
      ],
    },
    {
      id: "dsa-search",
      track: "dsa",
      num: "08",
      rail: "S8",
      title: "Searching & Ordering",
      color: "rust",
      blurb:
        "Comparison sorts and when each wins, linear-time sorts (counting, radix, bucket), binary search on arrays and on answers, and two pointers and sliding windows.",
      lessons: [
        "ds-sorting-comparison",
        "ds-sorting-linear",
        "ds-binary-search",
        "ds-two-pointers",
      ],
    },
    {
      id: "dsa-paradigms",
      track: "dsa",
      num: "09",
      rail: "S9",
      title: "Problem-Solving Strategies",
      color: "violet",
      blurb:
        "Divide and conquer, backtracking with pruning, and greedy choices: when each strategy works and how to prove it.",
      lessons: ["ds-divide-conquer", "ds-backtracking", "ds-greedy"],
    },
    {
      id: "dsa-dp",
      track: "dsa",
      num: "10",
      rail: "S10",
      title: "Dynamic Programming",
      color: "blue",
      blurb:
        "Memoization vs tabulation, the classic problems (knapsack, LCS, LIS) and the patterns behind harder ones (grid, interval, tree and bitmask DP).",
      lessons: ["ds-dp-foundations", "ds-dp-classics", "ds-dp-patterns"],
    },
    {
      id: "sys-scale",
      track: "sys",
      num: "01",
      rail: "Y1",
      title: "Thinking at Scale",
      color: "teal",
      blurb:
        "How to start any design: requirements and back-of-the-envelope estimates, scaling up vs out, latency and throughput, and availability, redundancy and the CAP theorem.",
      lessons: [
        "sd-requirements",
        "sd-scaling",
        "sd-latency",
        "sd-availability",
      ],
    },
    {
      id: "sys-traffic",
      track: "sys",
      num: "02",
      rail: "Y2",
      title: "Getting Requests In",
      color: "blue",
      blurb:
        "The path of a request: DNS and CDNs, load balancers, reverse proxies and API gateways, and API styles from REST to gRPC, GraphQL and WebSockets.",
      lessons: [
        "sd-dns-cdn",
        "sd-load-balancing",
        "sd-gateways",
        "sd-api-design",
      ],
    },
    {
      id: "sys-data",
      track: "sys",
      num: "03",
      rail: "Y3",
      title: "Storing Data at Scale",
      color: "green",
      blurb:
        "Choosing SQL or NoSQL, indexes (B-trees vs LSM trees), replication and quorums, and sharding with consistent hashing.",
      lessons: ["sd-sql-nosql", "sd-indexing", "sd-replication", "sd-sharding"],
    },
    {
      id: "sys-caching",
      track: "sys",
      num: "04",
      rail: "Y4",
      title: "Caching Everywhere",
      color: "orange",
      blurb:
        "Cache-aside, write-through and write-back, eviction and TTLs, and the hard parts: invalidation, stampedes and distributed caches.",
      lessons: ["sd-caching", "sd-cache-pitfalls"],
    },
    {
      id: "sys-async",
      track: "sys",
      num: "05",
      rail: "Y5",
      title: "Asynchronous & Event-Driven Systems",
      color: "violet",
      blurb:
        "Message queues and delivery guarantees, pub/sub and event streams (partitions, consumer groups, event sourcing, CQRS), and batch vs stream processing.",
      lessons: ["sd-queues", "sd-streams", "sd-batch-stream"],
    },
    {
      id: "sys-resilience",
      track: "sys",
      num: "06",
      rail: "Y6",
      title: "Reliability & Resilience",
      color: "rust",
      blurb:
        "Rate limiting algorithms, timeouts, retries, circuit breakers and backpressure, and multi-region disaster recovery.",
      lessons: [
        "sd-rate-limiting",
        "sd-fault-tolerance",
        "sd-disaster-recovery",
      ],
    },
    {
      id: "sys-distributed",
      track: "sys",
      num: "07",
      rail: "Y7",
      title: "Distributed Systems Core",
      color: "pink",
      blurb:
        "Consistency models, consensus and leader election (Raft), distributed transactions (2PC, sagas, outbox), and clocks and unique IDs.",
      lessons: [
        "sd-consistency",
        "sd-consensus",
        "sd-transactions",
        "sd-time-ids",
      ],
    },
    {
      id: "sys-storage",
      track: "sys",
      num: "08",
      rail: "Y8",
      title: "Storage, Search & Security",
      color: "sand",
      blurb:
        "Object storage and media pipelines, search with inverted indexes, and authentication, authorization and encryption across a system.",
      lessons: ["sd-object-storage", "sd-search", "sd-security"],
    },
    {
      id: "sys-cases",
      track: "sys",
      num: "09",
      rail: "Y9",
      title: "Design Case Studies",
      color: "teal",
      blurb:
        "Complete designs, step by step, with estimates and trade-offs: a URL shortener, real-time chat, a news feed, video streaming, ride matching and a payment system.",
      lessons: [
        "sd-case-shortener",
        "sd-case-chat",
        "sd-case-feed",
        "sd-case-video",
        "sd-case-rides",
        "sd-case-payments",
      ],
    },
  ],
  an = [
    {
      id: "ai",
      title: "AI Agents & LLMs",
      icon: "M12 3 L13.8 10.2 L21 12 L13.8 13.8 L12 21 L10.2 13.8 L3 12 L10.2 10.2 Z",
      blurb:
        "Eight modules, from a single model call to a production-grade agent on Azure.",
    },
    {
      id: "azure",
      label: "Azure",
      title: "Azure Cloud",
      icon: "M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 0 7z",
      blurb:
        "Every core Azure resource type, one resource per lesson. Each is shown through the same real-world business, Contoso Retail, with the same seven scenes: the scenario, what it is, how it works, the example in action, key features, when to use it and a recap.",
    },
    {
      id: "aiops",
      label: "AIOps",
      title: "AIOps & MLOps",
      icon: "M3 12h4l2.5-6 4 12 2.5-6H21",
      blurb:
        "AI for IT operations, for beginners. AIOps follows one Black Friday outage at Contoso Retail through every stage: collect the data, clean it, cut the noise, spot anomalies, find the root cause, predict, fix it and learn. MLOps then shows how the models behind it are versioned, tested, shipped, served and kept accurate.",
    },
    {
      id: "devops",
      label: "DevOps",
      color: "rust",
      title: "DevOps & DevSecOps",
      icon: "M6 3v12 M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 9a9 9 0 0 1-9 9",
      blurb:
        "Everything a DevOps or DevSecOps engineer works with, told through one team: Contoso Retail’s platform team moving contoso.shop from risky monthly releases to safe, secure deployments many times a day. Git, CI/CD, infrastructure as code, containers and Kubernetes, cloud networking and IAM, supply-chain security, observability and SLOs, platform engineering and GitOps.",
    },
    {
      id: "dsa",
      label: "DSA",
      color: "violet",
      title: "Data Structures & Algorithms",
      icon: "M4 6h4v4H4z M10 6h4v4h-4z M16 6h4v4h-4z M12 10v4 M12 14l-5 4 M12 14l5 4 M5 18h4v3H5z M15 18h4v3h-4z",
      blurb:
        "From Big-O to dynamic programming, shown step by step: arrays, strings, linked lists, stacks and queues, hashing, trees, heaps, tries, graphs, sorting and searching, greedy, backtracking and DP. Every structure is animated as the algorithm runs, and tied to a real feature of contoso.shop: search, autocomplete, delivery routes, recommendations.",
    },
    {
      id: "sys",
      label: "System Design",
      color: "teal",
      title: "System Design",
      icon: "M4 4h6v5H4z M14 4h6v5h-6z M9 15h6v5H9z M7 9v3h10V9 M12 12v3",
      blurb:
        "How real systems handle millions of users, from first principles to full designs. Follow contoso.shop as it grows from one server to a global platform: load balancers, caches, databases, queues, sharding, consensus and resilience, each built up block by block, then six complete case studies.",
    },
  ].map((e) => ({
    ...e,
    modules: $e.filter((t) => (t.track || "ai") === e.id),
  })),
  $m = (e) => an.find((t) => t.id === ((e == null ? void 0 : e.track) || "ai")),
  ba = (e) => {
    var t;
    return (
      (e == null ? void 0 : e.prefix) ||
      ((t = an.find((n) => n.id === (e == null ? void 0 : e.track))) == null
        ? void 0
        : t.label) ||
      ""
    );
  },
  zd = (e) => `${ba(e) || "Module"} ${e == null ? void 0 : e.num}`,
  Y = Rm,
  Fm = Object.assign({
    "./lessons/agent-loop.js": () =>
      _(() => import("../lessons/agent-loop.json"), []),
    "./lessons/aiops-anomaly.js": () =>
      _(() => import("../lessons/aiops-anomaly.json"), []),
    "./lessons/aiops-correlation.js": () =>
      _(() => import("../lessons/aiops-correlation.json"), []),
    "./lessons/aiops-feedback.js": () =>
      _(() => import("../lessons/aiops-feedback.json"), []),
    "./lessons/aiops-ingestion.js": () =>
      _(() => import("../lessons/aiops-ingestion.json"), []),
    "./lessons/aiops-normalization.js": () =>
      _(() => import("../lessons/aiops-normalization.json"), []),
    "./lessons/aiops-overview.js": () =>
      _(() => import("../lessons/aiops-overview.json"), []),
    "./lessons/aiops-prediction.js": () =>
      _(() => import("../lessons/aiops-prediction.json"), []),
    "./lessons/aiops-rca.js": () =>
      _(() => import("../lessons/aiops-rca.json"), []),
    "./lessons/aiops-remediation.js": () =>
      _(() => import("../lessons/aiops-remediation.json"), []),
    "./lessons/az-ai-search.js": () =>
      _(() => import("../lessons/az-ai-search.json"), []),
    "./lessons/az-aks.js": () => _(() => import("../lessons/az-aks.json"), []),
    "./lessons/az-app-gateway.js": () =>
      _(() => import("../lessons/az-app-gateway.json"), []),
    "./lessons/az-app-service.js": () =>
      _(() => import("../lessons/az-app-service.json"), []),
    "./lessons/az-blob.js": () =>
      _(() => import("../lessons/az-blob.json"), []),
    "./lessons/az-container-apps.js": () =>
      _(() => import("../lessons/az-container-apps.json"), []),
    "./lessons/az-cosmos.js": () =>
      _(() => import("../lessons/az-cosmos.json"), []),
    "./lessons/az-data-factory.js": () =>
      _(() => import("../lessons/az-data-factory.json"), []),
    "./lessons/az-data-lake.js": () =>
      _(() => import("../lessons/az-data-lake.json"), []),
    "./lessons/az-databricks-fabric.js": () =>
      _(() => import("../lessons/az-databricks-fabric.json"), []),
    "./lessons/az-defender-sentinel.js": () =>
      _(() => import("../lessons/az-defender-sentinel.json"), []),
    "./lessons/az-disks.js": () =>
      _(() => import("../lessons/az-disks.json"), []),
    "./lessons/az-entra.js": () =>
      _(() => import("../lessons/az-entra.json"), []),
    "./lessons/az-event-hubs.js": () =>
      _(() => import("../lessons/az-event-hubs.json"), []),
    "./lessons/az-files.js": () =>
      _(() => import("../lessons/az-files.json"), []),
    "./lessons/az-firewall-hybrid.js": () =>
      _(() => import("../lessons/az-firewall-hybrid.json"), []),
    "./lessons/az-foundry.js": () =>
      _(() => import("../lessons/az-foundry.json"), []),
    "./lessons/az-front-door.js": () =>
      _(() => import("../lessons/az-front-door.json"), []),
    "./lessons/az-functions.js": () =>
      _(() => import("../lessons/az-functions.json"), []),
    "./lessons/az-key-vault.js": () =>
      _(() => import("../lessons/az-key-vault.json"), []),
    "./lessons/az-load-balancer.js": () =>
      _(() => import("../lessons/az-load-balancer.json"), []),
    "./lessons/az-monitor-policy-backup.js": () =>
      _(() => import("../lessons/az-monitor-policy-backup.json"), []),
    "./lessons/az-postgres-mysql.js": () =>
      _(() => import("../lessons/az-postgres-mysql.json"), []),
    "./lessons/az-redis.js": () =>
      _(() => import("../lessons/az-redis.json"), []),
    "./lessons/az-sql.js": () => _(() => import("../lessons/az-sql.json"), []),
    "./lessons/az-vm.js": () => _(() => import("../lessons/az-vm.json"), []),
    "./lessons/az-vnet.js": () =>
      _(() => import("../lessons/az-vnet.json"), []),
    "./lessons/azure-ai-search.js": () =>
      _(() => import("../lessons/azure-ai-search.json"), []),
    "./lessons/azure-compute.js": () =>
      _(() => import("../lessons/azure-compute.json"), []),
    "./lessons/azure-data.js": () =>
      _(() => import("../lessons/azure-data.json"), []),
    "./lessons/azure-messaging.js": () =>
      _(() => import("../lessons/azure-messaging.json"), []),
    "./lessons/azure-observability.js": () =>
      _(() => import("../lessons/azure-observability.json"), []),
    "./lessons/azure-openai.js": () =>
      _(() => import("../lessons/azure-openai.json"), []),
    "./lessons/azure-security.js": () =>
      _(() => import("../lessons/azure-security.json"), []),
    "./lessons/context-window.js": () =>
      _(() => import("../lessons/context-window.json"), []),
    "./lessons/ds-arrays.js": () =>
      _(() => import("../lessons/ds-arrays.json"), []),
    "./lessons/ds-backtracking.js": () =>
      _(() => import("../lessons/ds-backtracking.json"), []),
    "./lessons/ds-balanced-trees.js": () =>
      _(() => import("../lessons/ds-balanced-trees.json"), []),
    "./lessons/ds-big-o.js": () =>
      _(() => import("../lessons/ds-big-o.json"), []),
    "./lessons/ds-binary-search.js": () =>
      _(() => import("../lessons/ds-binary-search.json"), []),
    "./lessons/ds-binary-trees.js": () =>
      _(() => import("../lessons/ds-binary-trees.json"), []),
    "./lessons/ds-bits.js": () =>
      _(() => import("../lessons/ds-bits.json"), []),
    "./lessons/ds-bst.js": () => _(() => import("../lessons/ds-bst.json"), []),
    "./lessons/ds-divide-conquer.js": () =>
      _(() => import("../lessons/ds-divide-conquer.json"), []),
    "./lessons/ds-dp-classics.js": () =>
      _(() => import("../lessons/ds-dp-classics.json"), []),
    "./lessons/ds-dp-foundations.js": () =>
      _(() => import("../lessons/ds-dp-foundations.json"), []),
    "./lessons/ds-dp-patterns.js": () =>
      _(() => import("../lessons/ds-dp-patterns.json"), []),
    "./lessons/ds-fast-slow.js": () =>
      _(() => import("../lessons/ds-fast-slow.json"), []),
    "./lessons/ds-graph-advanced.js": () =>
      _(() => import("../lessons/ds-graph-advanced.json"), []),
    "./lessons/ds-graph-basics.js": () =>
      _(() => import("../lessons/ds-graph-basics.json"), []),
    "./lessons/ds-greedy.js": () =>
      _(() => import("../lessons/ds-greedy.json"), []),
    "./lessons/ds-hash-patterns.js": () =>
      _(() => import("../lessons/ds-hash-patterns.json"), []),
    "./lessons/ds-hash-tables.js": () =>
      _(() => import("../lessons/ds-hash-tables.json"), []),
    "./lessons/ds-heaps.js": () =>
      _(() => import("../lessons/ds-heaps.json"), []),
    "./lessons/ds-linked-lists.js": () =>
      _(() => import("../lessons/ds-linked-lists.json"), []),
    "./lessons/ds-number-toolkit.js": () =>
      _(() => import("../lessons/ds-number-toolkit.json"), []),
    "./lessons/ds-pattern-matching.js": () =>
      _(() => import("../lessons/ds-pattern-matching.json"), []),
    "./lessons/ds-prefix-sums.js": () =>
      _(() => import("../lessons/ds-prefix-sums.json"), []),
    "./lessons/ds-queues.js": () =>
      _(() => import("../lessons/ds-queues.json"), []),
    "./lessons/ds-range-trees.js": () =>
      _(() => import("../lessons/ds-range-trees.json"), []),
    "./lessons/ds-recursion.js": () =>
      _(() => import("../lessons/ds-recursion.json"), []),
    "./lessons/ds-shortest-paths.js": () =>
      _(() => import("../lessons/ds-shortest-paths.json"), []),
    "./lessons/ds-sorting-comparison.js": () =>
      _(() => import("../lessons/ds-sorting-comparison.json"), []),
    "./lessons/ds-sorting-linear.js": () =>
      _(() => import("../lessons/ds-sorting-linear.json"), []),
    "./lessons/ds-stacks.js": () =>
      _(() => import("../lessons/ds-stacks.json"), []),
    "./lessons/ds-strings.js": () =>
      _(() => import("../lessons/ds-strings.json"), []),
    "./lessons/ds-topo-sort.js": () =>
      _(() => import("../lessons/ds-topo-sort.json"), []),
    "./lessons/ds-tries.js": () =>
      _(() => import("../lessons/ds-tries.json"), []),
    "./lessons/ds-two-pointers.js": () =>
      _(() => import("../lessons/ds-two-pointers.json"), []),
    "./lessons/ds-union-find-mst.js": () =>
      _(() => import("../lessons/ds-union-find-mst.json"), []),
    "./lessons/dv-ai-devops.js": () =>
      _(() => import("../lessons/dv-ai-devops.json"), []),
    "./lessons/dv-ansible.js": () =>
      _(() => import("../lessons/dv-ansible.json"), []),
    "./lessons/dv-artifacts.js": () =>
      _(() => import("../lessons/dv-artifacts.json"), []),
    "./lessons/dv-bluegreen-canary.js": () =>
      _(() => import("../lessons/dv-bluegreen-canary.json"), []),
    "./lessons/dv-ci-pipeline.js": () =>
      _(() => import("../lessons/dv-ci-pipeline.json"), []),
    "./lessons/dv-cloud-iam.js": () =>
      _(() => import("../lessons/dv-cloud-iam.json"), []),
    "./lessons/dv-cloud-network.js": () =>
      _(() => import("../lessons/dv-cloud-network.json"), []),
    "./lessons/dv-deploy-strategies.js": () =>
      _(() => import("../lessons/dv-deploy-strategies.json"), []),
    "./lessons/dv-docker.js": () =>
      _(() => import("../lessons/dv-docker.json"), []),
    "./lessons/dv-git-branching.js": () =>
      _(() => import("../lessons/dv-git-branching.json"), []),
    "./lessons/dv-gitops.js": () =>
      _(() => import("../lessons/dv-gitops.json"), []),
    "./lessons/dv-iac-state.js": () =>
      _(() => import("../lessons/dv-iac-state.json"), []),
    "./lessons/dv-k8s-traffic.js": () =>
      _(() => import("../lessons/dv-k8s-traffic.json"), []),
    "./lessons/dv-kubernetes.js": () =>
      _(() => import("../lessons/dv-kubernetes.json"), []),
    "./lessons/dv-observability.js": () =>
      _(() => import("../lessons/dv-observability.json"), []),
    "./lessons/dv-platform-idp.js": () =>
      _(() => import("../lessons/dv-platform-idp.json"), []),
    "./lessons/dv-pull-requests.js": () =>
      _(() => import("../lessons/dv-pull-requests.json"), []),
    "./lessons/dv-repo-security.js": () =>
      _(() => import("../lessons/dv-repo-security.json"), []),
    "./lessons/dv-secrets.js": () =>
      _(() => import("../lessons/dv-secrets.json"), []),
    "./lessons/dv-security-gates.js": () =>
      _(() => import("../lessons/dv-security-gates.json"), []),
    "./lessons/dv-slo-chaos.js": () =>
      _(() => import("../lessons/dv-slo-chaos.json"), []),
    "./lessons/dv-supply-chain.js": () =>
      _(() => import("../lessons/dv-supply-chain.json"), []),
    "./lessons/dv-terraform.js": () =>
      _(() => import("../lessons/dv-terraform.json"), []),
    "./lessons/embeddings-rag.js": () =>
      _(() => import("../lessons/embeddings-rag.json"), []),
    "./lessons/enterprise-agent.js": () =>
      _(() => import("../lessons/enterprise-agent.json"), []),
    "./lessons/foundry-agent-service.js": () =>
      _(() => import("../lessons/foundry-agent-service.json"), []),
    "./lessons/guardrails-hitl.js": () =>
      _(() => import("../lessons/guardrails-hitl.json"), []),
    "./lessons/image-generation.js": () =>
      _(() => import("../lessons/image-generation.json"), []),
    "./lessons/llm-basics.js": () =>
      _(() => import("../lessons/llm-basics.json"), []),
    "./lessons/mcp-architecture.js": () =>
      _(() => import("../lessons/mcp-architecture.json"), []),
    "./lessons/mcp-lifecycle.js": () =>
      _(() => import("../lessons/mcp-lifecycle.json"), []),
    "./lessons/mcp-primitives.js": () =>
      _(() => import("../lessons/mcp-primitives.json"), []),
    "./lessons/memory-pipeline.js": () =>
      _(() => import("../lessons/memory-pipeline.json"), []),
    "./lessons/memory-types.js": () =>
      _(() => import("../lessons/memory-types.json"), []),
    "./lessons/mlops-cicd-ct.js": () =>
      _(() => import("../lessons/mlops-cicd-ct.json"), []),
    "./lessons/mlops-drift.js": () =>
      _(() => import("../lessons/mlops-drift.json"), []),
    "./lessons/mlops-experiments.js": () =>
      _(() => import("../lessons/mlops-experiments.json"), []),
    "./lessons/mlops-in-aiops.js": () =>
      _(() => import("../lessons/mlops-in-aiops.json"), []),
    "./lessons/mlops-overview.js": () =>
      _(() => import("../lessons/mlops-overview.json"), []),
    "./lessons/mlops-registry.js": () =>
      _(() => import("../lessons/mlops-registry.json"), []),
    "./lessons/mlops-serving.js": () =>
      _(() => import("../lessons/mlops-serving.json"), []),
    "./lessons/mlops-versioning.js": () =>
      _(() => import("../lessons/mlops-versioning.json"), []),
    "./lessons/multi-agent.js": () =>
      _(() => import("../lessons/multi-agent.json"), []),
    "./lessons/react-planning.js": () =>
      _(() => import("../lessons/react-planning.json"), []),
    "./lessons/reflection-routing.js": () =>
      _(() => import("../lessons/reflection-routing.json"), []),
    "./lessons/sd-api-design.js": () =>
      _(() => import("../lessons/sd-api-design.json"), []),
    "./lessons/sd-availability.js": () =>
      _(() => import("../lessons/sd-availability.json"), []),
    "./lessons/sd-batch-stream.js": () =>
      _(() => import("../lessons/sd-batch-stream.json"), []),
    "./lessons/sd-cache-pitfalls.js": () =>
      _(() => import("../lessons/sd-cache-pitfalls.json"), []),
    "./lessons/sd-caching.js": () =>
      _(() => import("../lessons/sd-caching.json"), []),
    "./lessons/sd-case-chat.js": () =>
      _(() => import("../lessons/sd-case-chat.json"), []),
    "./lessons/sd-case-feed.js": () =>
      _(() => import("../lessons/sd-case-feed.json"), []),
    "./lessons/sd-case-payments.js": () =>
      _(() => import("../lessons/sd-case-payments.json"), []),
    "./lessons/sd-case-rides.js": () =>
      _(() => import("../lessons/sd-case-rides.json"), []),
    "./lessons/sd-case-shortener.js": () =>
      _(() => import("../lessons/sd-case-shortener.json"), []),
    "./lessons/sd-case-video.js": () =>
      _(() => import("../lessons/sd-case-video.json"), []),
    "./lessons/sd-consensus.js": () =>
      _(() => import("../lessons/sd-consensus.json"), []),
    "./lessons/sd-consistency.js": () =>
      _(() => import("../lessons/sd-consistency.json"), []),
    "./lessons/sd-disaster-recovery.js": () =>
      _(() => import("../lessons/sd-disaster-recovery.json"), []),
    "./lessons/sd-dns-cdn.js": () =>
      _(() => import("../lessons/sd-dns-cdn.json"), []),
    "./lessons/sd-fault-tolerance.js": () =>
      _(() => import("../lessons/sd-fault-tolerance.json"), []),
    "./lessons/sd-gateways.js": () =>
      _(() => import("../lessons/sd-gateways.json"), []),
    "./lessons/sd-indexing.js": () =>
      _(() => import("../lessons/sd-indexing.json"), []),
    "./lessons/sd-latency.js": () =>
      _(() => import("../lessons/sd-latency.json"), []),
    "./lessons/sd-load-balancing.js": () =>
      _(() => import("../lessons/sd-load-balancing.json"), []),
    "./lessons/sd-object-storage.js": () =>
      _(() => import("../lessons/sd-object-storage.json"), []),
    "./lessons/sd-queues.js": () =>
      _(() => import("../lessons/sd-queues.json"), []),
    "./lessons/sd-rate-limiting.js": () =>
      _(() => import("../lessons/sd-rate-limiting.json"), []),
    "./lessons/sd-replication.js": () =>
      _(() => import("../lessons/sd-replication.json"), []),
    "./lessons/sd-requirements.js": () =>
      _(() => import("../lessons/sd-requirements.json"), []),
    "./lessons/sd-scaling.js": () =>
      _(() => import("../lessons/sd-scaling.json"), []),
    "./lessons/sd-search.js": () =>
      _(() => import("../lessons/sd-search.json"), []),
    "./lessons/sd-security.js": () =>
      _(() => import("../lessons/sd-security.json"), []),
    "./lessons/sd-sharding.js": () =>
      _(() => import("../lessons/sd-sharding.json"), []),
    "./lessons/sd-sql-nosql.js": () =>
      _(() => import("../lessons/sd-sql-nosql.json"), []),
    "./lessons/sd-streams.js": () =>
      _(() => import("../lessons/sd-streams.json"), []),
    "./lessons/sd-time-ids.js": () =>
      _(() => import("../lessons/sd-time-ids.json"), []),
    "./lessons/sd-transactions.js": () =>
      _(() => import("../lessons/sd-transactions.json"), []),
    "./lessons/tool-calling.js": () =>
      _(() => import("../lessons/tool-calling.json"), []),
  }),
  Jr = new Map(),
  Qt = new Map();
function Pd(e) {
  if (Qt.has(e)) return Promise.resolve(Qt.get(e));
  const t = Fm[`./lessons/${e}.js`];
  return !Y[e] || !t
    ? Promise.resolve(null)
    : (Jr.has(e) ||
        Jr.set(
          e,
          t()
            .then((n) => (Qt.set(e, n.default), n.default))
            .catch((n) => {
              throw (Jr.delete(e), n);
            }),
        ),
      Jr.get(e));
}
function Vm(e) {
  const [t, n] = C.useState(() => ({
    id: e,
    lesson: Qt.get(e) || null,
    error: null,
  }));
  return (
    C.useEffect(() => {
      let r = !0;
      return e
        ? Qt.has(e)
          ? n({ id: e, lesson: Qt.get(e), error: null })
          : (n({ id: e, lesson: null, error: null }),
            Pd(e).then(
              (s) => r && n({ id: e, lesson: s, error: null }),
              (s) => r && n({ id: e, lesson: null, error: s }),
            ),
            () => {
              r = !1;
            })
        : n({ id: e, lesson: null, error: null });
    }, [e]),
    t.id === e ? t : { id: e, lesson: Qt.get(e) || null, error: null }
  );
}
function Bm(e) {
  return $e.find((t) => t.lessons.includes(e));
}
function Td() {
  return $e.flatMap((e) => e.lessons).filter((e) => Y[e]);
}
const publishedAI = new Map();
export function installPublishedAI(lessons) {
  const foundations = $e.find(module => module.id === "llm");
  for (const lesson of lessons) {
    if (!/^ai-lab-[a-z0-9-]+$/.test(lesson?.id) || Y[lesson.id] || !lesson.steps?.length) continue;
    Y[lesson.id] = { ...lesson, stepCount: lesson.steps.length };
    Qt.set(lesson.id, lesson);
    publishedAI.set(lesson.id, lesson);
    let module = foundations;
    if (lesson.company) {
      module = $e.find(m => m.id === "company-models");
      if (!module) {
        module = {id:"company-models", num:"09", title:"Company models on Azure", blurb:"Business models and student Azure implementations.", color:"blue", lessons:[]};
        $e.push(module);
        an.find(track => track.id === "ai").modules.push(module);
      }
    }
    module.lessons.push(lesson.id);
    if (br) br[lesson.id] = lesson;
  }
  Il = null;
}
const Et = {
    setup: { label: "Setup", tone: "sand" },
    concept: { label: "Concept", tone: "blue" },
    problem: { label: "Problem", tone: "red" },
    solution: { label: "Solution", tone: "green" },
    flow: { label: "Flow", tone: "violet" },
    tradeoff: { label: "Trade-off", tone: "orange" },
    recap: { label: "Recap", tone: "mint" },
  },
  Hm = {
    req: "request",
    resp: "response",
    tool: "tool call",
    data: "data",
    memory: "memory",
    event: "event",
    fail: "failed",
    token: "tokens",
    auth: "identity / token",
    embed: "embedding",
    log: "telemetry",
  };
function Um(e, t) {
  var m;
  const n = e.steps[t] || {},
    r = e.cast || {},
    s = {};
  for (const f of n.show || []) {
    const h = r[f];
    if (!h) {
      console.warn(`[scene] ${e.id} step ${t + 1}: unknown entity "${f}"`);
      continue;
    }
    s[f] = { ...h, ...(((m = n.set) == null ? void 0 : m[f]) || {}), id: f };
  }
  for (const [f, h] of Object.entries(n.add || {}))
    s[f] = { ...(r[f] || {}), ...h, id: f };
  for (const [f, h] of Object.entries(n.set || {}))
    s[f] && (s[f] = { ...s[f], ...h, id: f });
  const i = {},
    l = (f, h, y = {}) => {
      if (!s[f] || !s[h] || f === h) return;
      const c = Id(f, h);
      if (i[c]) {
        i[c] = { ...i[c], ...y, a: i[c].a, b: i[c].b };
        return;
      }
      i[c] = { id: c, a: f, b: h, ...y };
    };
  for (const f of n.links || [])
    if (typeof f == "string") {
      const [h, y] = f.split("-");
      l(h, y);
    } else l(f.from, f.to, f);
  const o = [];
  (n.flows || []).forEach((f, h) => {
    const y = (f.path || []).filter((c) => s[c]);
    if (!(y.length < 2)) {
      for (let c = 0; c < y.length - 1; c++) l(y[c], y[c + 1]);
      o.push({
        ...f,
        path: y,
        key:
          f.key ||
          `${y.join(">")}:${f.kind || "req"}:${f.label || ""}:${f.backLabel || ""}:${h}`,
      });
    }
  });
  const u = (n.notes || []).map((f, h) => ({
      ...f,
      key: f.id || `${f.at || f.xy}:${f.title || h}`,
    })),
    d = (n.zones || []).map((f, h) => ({
      ...f,
      key: f.id || f.label || `z${h}`,
    }));
  return {
    ents: s,
    links: i,
    flows: o,
    notes: u,
    zones: d,
    metrics: n.metrics || null,
  };
}
const Id = (e, t) => (e < t ? `${e}~${t}` : `${t}~${e}`),
  zl = [
    {
      id: "ember",
      name: "Ember",
      note: "Code First brand",
      sw: ["#fbf6f2", "#ffffff", "#ef5a1f", "#231914"],
    },
    {
      id: "ocean",
      name: "Ocean",
      note: "default · cool & calm",
      sw: ["#f4f8fc", "#ffffff", "#2563eb", "#13202f"],
    },
    {
      id: "forest",
      name: "Forest",
      note: "soft greens",
      sw: ["#f5f9f4", "#ffffff", "#1f8a4c", "#16241a"],
    },
    {
      id: "lavender",
      name: "Lavender",
      note: "gentle violet",
      sw: ["#f8f6fd", "#ffffff", "#7646d6", "#1f1930"],
    },
    {
      id: "sunrise",
      name: "Sunrise",
      note: "warm amber",
      sw: ["#fdf9ef", "#fffdf7", "#d98a00", "#2a2112"],
    },
    {
      id: "graphite",
      name: "Graphite",
      note: "neutral mono",
      sw: ["#f6f6f7", "#ffffff", "#27272a", "#18181b"],
    },
    {
      id: "midnight",
      name: "Midnight",
      note: "dark mode",
      sw: ["#0f1116", "#171a22", "#ff7a3d", "#e9edf3"],
      dark: !0,
    },
  ],
  Wm = [
    { id: "jakarta", name: "Plus Jakarta Sans", sample: "Aa" },
    { id: "inter", name: "Inter", sample: "Aa" },
    { id: "grotesk", name: "Space Grotesk", sample: "Aa" },
    { id: "nunito", name: "Nunito", sample: "Aa" },
    { id: "serif", name: "IBM Plex Serif", sample: "Aa" },
    { id: "mono", name: "JetBrains Mono", sample: "Aa" },
  ],
  Km = [
    { id: "flat", name: "Flat cards", note: "clean 2D diagram" },
    { id: "iso", name: "Isometric 3D", note: "blocks on a floor" },
  ],
  Qm = [
    { id: "s", name: "S" },
    { id: "m", name: "M" },
    { id: "l", name: "L" },
  ],
  Dd = 5,
  Go = {
    palette: "ocean",
    font: "jakarta",
    look: "iso",
    size: "m",
    captions: !(
      typeof matchMedia < "u" && matchMedia("(max-width: 1180px)").matches
    ),
    voice: "",
    pv: Dd,
  },
  Od = "cft-atlas:prefs";
function Rd() {
  try {
    const e = JSON.parse(localStorage.getItem(Od)) || {},
      t = e.pv || 0;
    return (
      t < 5 && delete e.palette,
      t < 3 && delete e.look,
      t < 4 && delete e.captions,
      (e.pv = Dd),
      { ...Go, ...e }
    );
  } catch {
    return { ...Go };
  }
}
function $d(e) {
  var r, s;
  const t = document.documentElement;
  ((t.dataset.palette = e.palette),
    (t.dataset.font = e.font),
    (t.dataset.size = e.size),
    (t.dataset.theme =
      (r = zl.find((i) => i.id === e.palette)) != null && r.dark
        ? "dark"
        : "light"));
  const n = document.querySelector('meta[name="theme-color"]');
  n &&
    n.setAttribute(
      "content",
      ((s = zl.find((i) => i.id === e.palette)) == null ? void 0 : s.sw[0]) ||
        "#f4f8fc",
    );
}
function qm() {
  const [e, t] = C.useState(Rd);
  return (
    C.useEffect(() => {
      $d(e);
      try {
        localStorage.setItem(Od, JSON.stringify(e));
      } catch {}
    }, [e]),
    [e, (r) => t((s) => ({ ...s, ...r }))]
  );
}
const ai = () => (typeof window < "u" ? window.speechSynthesis : null),
  Gm = [
    "Microsoft Aria Online",
    "Microsoft Jenny Online",
    "Google US English",
    "Samantha",
    "Microsoft Guy Online",
    "Microsoft Zira",
  ],
  Zm = {
    US: "US",
    GB: "UK",
    AU: "Australia",
    IN: "India",
    IE: "Ireland",
    CA: "Canada",
    NZ: "New Zealand",
    ZA: "South Africa",
    SG: "Singapore",
    PH: "Philippines",
    NG: "Nigeria",
    KE: "Kenya",
    HK: "Hong Kong",
    TZ: "Tanzania",
  },
  Pl = (e) =>
    /natural|online|neural|premium|enhanced/i.test(e.name) ||
    /^Google/.test(e.name);
function Zo() {
  var s, i;
  const e =
      ((i = (s = ai()) == null ? void 0 : s.getVoices) == null
        ? void 0
        : i.call(s)) || [],
    t = e.filter((l) => /^en([-_]|$)/i.test(l.lang)),
    n = t.length ? t : e,
    r = new Set();
  return n
    .filter((l) => !r.has(l.voiceURI) && r.add(l.voiceURI))
    .sort(
      (l, o) =>
        Pl(o) - Pl(l) ||
        l.lang.localeCompare(o.lang) ||
        l.name.localeCompare(o.name),
    );
}
function Fd(e) {
  let t = e.name
    .replace(/^(Microsoft|Google|Apple)\s+/i, "")
    .replace(/\s*\((?:Natural|Enhanced|Premium)\)/i, "")
    .replace(/\s+Online\b/i, "")
    .replace(/\s*[-–]\s*English.*$/i, "")
    .replace(/\s*\(.*\)\s*$/, "")
    .trim();
  const n = (e.lang.split(/[-_]/)[1] || "").toUpperCase(),
    r = [
      Zm[n] || n || e.lang,
      Pl(e) ? "Natural" : e.localService ? "On device" : "",
    ]
      .filter(Boolean)
      .join(" · ");
  return { name: t || e.name, detail: r };
}
function Vd(e) {
  var n, r;
  const t =
    ((r = (n = ai()) == null ? void 0 : n.getVoices) == null
      ? void 0
      : r.call(n)) || [];
  if (e) {
    const s = t.find((i) => i.voiceURI === e);
    if (s) return s;
  }
  for (const s of Gm) {
    const i = t.find((l) => l.name.includes(s));
    if (i) return i;
  }
  return (
    t.find((s) => {
      var i;
      return (i = s.lang) == null ? void 0 : i.startsWith("en");
    }) || null
  );
}
function Ym() {
  const [e, t] = C.useState(Zo);
  return (
    C.useEffect(() => {
      var i;
      const n = ai();
      if (!n) return;
      const r = () => t(Zo());
      (r(), (i = n.addEventListener) == null || i.call(n, "voiceschanged", r));
      const s = setTimeout(r, 600);
      return () => {
        var l;
        ((l = n.removeEventListener) == null || l.call(n, "voiceschanged", r),
          clearTimeout(s));
      };
    }, []),
    e
  );
}
function Xm(e, t = 1) {
  const n = ai();
  if (!n) return;
  n.cancel();
  const r = new SpeechSynthesisUtterance(
    `Hi, I am ${Fd(e).name}. I will guide you through how AI agents really work.`,
  );
  ((r.voice = e), (r.lang = e.lang), (r.rate = 1.02 * t), n.speak(r));
}
function Jm({ compact: e }) {
  return a.jsxs("a", {
    className: "brand",
    href: "#/",
    "aria-label": "AI Atlas home",
    children: [
      a.jsx("img", {
        className: "brand__logo",
        src: "/brand/cft-logo.jpg",
        alt: "Code First Technologies logo",
        width: "40",
        height: "40",
      }),
      a.jsxs("span", {
        className: "brand__text",
        children: [
          a.jsx("span", { className: "brand__name", children: "AI Atlas" }),
          !e &&
            a.jsx("span", {
              className: "brand__by",
              children: "by Code First Technologies",
            }),
        ],
      }),
    ],
  });
}
function eh({ prefs, setPrefs }) {
  const choices = Ym();
  return a.jsx(VoiceChoices, {
    choices,
    selected: prefs.voice || "",
    describe: Fd,
    select: (voice) => setPrefs({ voice }),
    preview: Xm,
  });
}
function th({ prefs: e, setPrefs: t, onClose: n }) {
  const r = C.useRef(null);
  return (
    C.useEffect(() => {
      const s = (l) => {
          r.current &&
            !r.current.contains(l.target) &&
            !l.target.closest(".appearance-btn, .bnav__item--style") &&
            n();
        },
        i = (l) => l.key === "Escape" && n();
      return (
        document.addEventListener("pointerdown", s),
        document.addEventListener("keydown", i),
        () => {
          (document.removeEventListener("pointerdown", s),
            document.removeEventListener("keydown", i));
        }
      );
    }, [n]),
    a.jsxs("div", {
      className: "appearance",
      ref: r,
      role: "dialog",
      "aria-label": "Appearance settings",
      children: [
        a.jsxs("div", {
          className: "appearance__section",
          children: [
            a.jsx("div", {
              className: "appearance__label",
              children: "Colour palette",
            }),
            a.jsx("div", {
              className: "palettes",
              children: zl.map((s) =>
                a.jsxs(
                  "button",
                  {
                    className: `palette ${e.palette === s.id ? "is-on" : ""}`,
                    onClick: () => t({ palette: s.id }),
                    children: [
                      a.jsxs("span", {
                        className: "palette__sw",
                        style: {
                          background: s.sw[0],
                          borderColor: s.dark ? "#2a2f3a" : "#e3dbd3",
                        },
                        children: [
                          a.jsx("i", { style: { background: s.sw[1] } }),
                          a.jsx("i", { style: { background: s.sw[2] } }),
                          a.jsx("i", { style: { background: s.sw[3] } }),
                        ],
                      }),
                      a.jsx("span", {
                        className: "palette__name",
                        children: s.name,
                      }),
                      a.jsx("span", {
                        className: "palette__note",
                        children: s.note,
                      }),
                    ],
                  },
                  s.id,
                ),
              ),
            }),
          ],
        }),
        a.jsx(eh, { prefs: e, setPrefs: t }),
        a.jsxs("div", {
          className: "appearance__section",
          children: [
            a.jsx("div", { className: "appearance__label", children: "Font" }),
            a.jsx("div", {
              className: "fonts",
              children: Wm.map((s) =>
                a.jsxs(
                  "button",
                  {
                    className: `font-opt font-opt--${s.id} ${e.font === s.id ? "is-on" : ""}`,
                    onClick: () => t({ font: s.id }),
                    children: [
                      a.jsx("span", {
                        className: "font-opt__sample",
                        children: s.sample,
                      }),
                      a.jsx("span", {
                        className: "font-opt__name",
                        children: s.name,
                      }),
                    ],
                  },
                  s.id,
                ),
              ),
            }),
          ],
        }),
        a.jsxs("div", {
          className: "appearance__row",
          children: [
            a.jsxs("div", {
              className: "appearance__section",
              children: [
                a.jsx("div", {
                  className: "appearance__label",
                  children: "Diagram style",
                }),
                a.jsx("div", {
                  className: "seg",
                  children: Km.map((s) =>
                    a.jsx(
                      "button",
                      {
                        className: e.look === s.id ? "is-on" : "",
                        onClick: () => t({ look: s.id }),
                        title: s.note,
                        children: s.name,
                      },
                      s.id,
                    ),
                  ),
                }),
              ],
            }),
            a.jsxs("div", {
              className: "appearance__section",
              children: [
                a.jsx("div", {
                  className: "appearance__label",
                  children: "Text size",
                }),
                a.jsx("div", {
                  className: "seg",
                  children: Qm.map((s) =>
                    a.jsx(
                      "button",
                      {
                        className: e.size === s.id ? "is-on" : "",
                        onClick: () => t({ size: s.id }),
                        children: s.name,
                      },
                      s.id,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function nh({ prefs: e, setPrefs: t, lesson: n, mod: r, open: s, setOpen: i }) {
  var l;
  return a.jsxs("header", {
    className: "header",
    children: [
      a.jsx(Jm, {}),
      n &&
        a.jsxs("nav", {
          className: "crumbs",
          "aria-label": "Breadcrumb",
          children: [
            a.jsx("a", { href: "#/", children: "Course" }),
            a.jsx("span", { className: "crumbs__sep", children: "/" }),
            a.jsx("span", { children: (l = $m(r)) == null ? void 0 : l.title }),
            a.jsx("span", { className: "crumbs__sep", children: "/" }),
            a.jsx("span", { children: r == null ? void 0 : r.title }),
            a.jsx("span", { className: "crumbs__sep", children: "/" }),
            a.jsx("b", { children: n.title }),
          ],
        }),
      a.jsxs("div", {
        className: "header__right",
        children: [
          a.jsxs("a", {className:"site-link", href:"#/canvas", title:"Question canvas", "aria-label":"Question canvas",
            children:[a.jsx("svg",{width:16,height:16,viewBox:"0 0 24 24","aria-hidden":"true",children:a.jsx("path",{d:"m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9",stroke:"currentColor",strokeWidth:1.7,fill:"none"})}),a.jsx("span",{className:"site-link__text",children:"Canvas"})]}),
          a.jsxs("a", {className:"site-link", href:"#/companies", title:"Company models", "aria-label":"Company models",
            children:[a.jsx("svg",{width:16,height:16,viewBox:"0 0 24 24","aria-hidden":"true",children:a.jsx("path",{d:"M3 21h18M5 21V5h10v16m0-12h4v12M8 9h4m-4 4h4m-4 4h4",stroke:"currentColor",strokeWidth:1.7,fill:"none"})}),a.jsx("span",{className:"site-link__text",children:"Companies"})]}),
          a.jsxs("a", {
            className: "site-link site-link--play",
            href: "#/playground",
            title:
              "Azure Design Playground: design Azure infrastructure visually",
            children: [
              a.jsx("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: a.jsx("path", {
                  d: "M4 4h7v7H4z M13 13h7v7h-7z M11 7.5h4.5V13",
                }),
              }),
              a.jsx("span", {
                className: "site-link__text",
                children: "Playground",
              }),
            ],
          }),
          a.jsxs("a", {
            className: "site-link site-link--cert",
            href: "#/exam",
            title: "Certification exams",
            children: [
              a.jsxs("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: [
                  a.jsx("circle", { cx: "12", cy: "9", r: "6" }),
                  a.jsx("path", { d: "M8.5 14 7 22l5-3 5 3-1.5-8" }),
                ],
              }),
              a.jsx("span", {
                className: "site-link__text",
                children: "Certification",
              }),
            ],
          }),
          a.jsxs("a", {
            className: "site-link",
            href: "https://codefirsttech.ai",
            target: "_blank",
            rel: "noopener",
            title: "Visit codefirsttech.ai",
            children: [
              a.jsxs("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: [
                  a.jsx("circle", { cx: "12", cy: "12", r: "9" }),
                  a.jsx("path", {
                    d: "M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z",
                  }),
                ],
              }),
              a.jsx("span", {
                className: "site-link__text",
                children: "codefirsttech.ai",
              }),
              a.jsx("svg", {
                className: "site-link__ext",
                width: "12",
                height: "12",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: a.jsx("path", {
                  d: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
                }),
              }),
            ],
          }),
          a.jsxs("button", {
            className: `appearance-btn ${s ? "is-on" : ""}`,
            onClick: () => i((o) => !o),
            "aria-expanded": s,
            children: [
              a.jsxs("svg", {
                width: "17",
                height: "17",
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: [
                  a.jsx("path", {
                    d: "M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                  }),
                  a.jsx("circle", {
                    cx: "7.5",
                    cy: "11",
                    r: "1.4",
                    fill: "currentColor",
                  }),
                  a.jsx("circle", {
                    cx: "10",
                    cy: "7",
                    r: "1.4",
                    fill: "currentColor",
                  }),
                  a.jsx("circle", {
                    cx: "14.5",
                    cy: "7",
                    r: "1.4",
                    fill: "currentColor",
                  }),
                ],
              }),
              a.jsx("span", { children: "Appearance" }),
            ],
          }),
          s &&
            a.jsxs(a.Fragment, {
              children: [
                a.jsx("div", { className: "appearance__scrim" }),
                a.jsx(th, { prefs: e, setPrefs: t, onClose: () => i(!1) }),
              ],
            }),
        ],
      }),
    ],
  });
}
const rh = (e) =>
  String(e || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
function sh(e) {
  const t = [e.title, ...(e.body || [])];
  return (
    e.callout && t.push(e.callout.text),
    t
      .map(rh)
      .map((n) => (/[.!?…:]$/.test(n) ? n : n + "."))
      .join(" ")
  );
}
function ih(e) {
  const t = [];
  let n = 0;
  const r = /[.!?…](\s+|$)/g;
  let s;
  for (; (s = r.exec(e)); ) {
    const l = s.index + s[0].length,
      o = e.slice(n, l).trim();
    (o && t.push({ start: n, end: l, text: o }), (n = l));
  }
  n < e.length &&
    e.slice(n).trim() &&
    t.push({ start: n, end: e.length, text: e.slice(n).trim() });
  const i = [];
  for (const l of t) {
    if (l.text.length <= 110) {
      i.push(l);
      continue;
    }
    let o = l.start;
    const u = e.slice(l.start, l.end),
      d = /(, |; | — | – |: )/g;
    let m = 0,
      f;
    for (; (f = d.exec(u)); ) {
      const h = f.index + f[0].length;
      h - m >= 55 &&
        u.length - h >= 30 &&
        (i.push({ start: o + m, end: o + h, text: u.slice(m, h).trim() }),
        (m = h));
    }
    i.push({ start: o + m, end: l.end, text: u.slice(m).trim() });
  }
  return i;
}
const Bd = "cft-atlas:guided",
  lh = 0.92,
  Hd = "cft-atlas:speed",
  Ud = [0.75, 0.9, 1, 1.15, 1.3, 1.5];
function ah() {
  try {
    const e = parseFloat(localStorage.getItem(Hd));
    return Ud.includes(e) ? e : 1;
  } catch {
    return 1;
  }
}
function oh(e) {
  try {
    localStorage.setItem(Hd, String(e));
  } catch {}
}
const Yo = "cft-atlas:voice";
let vs = !1,
  Ln = null,
  Wd = 0;
const uh = () => {
  const route = yu().id;
  if (route === "companies" || publishedAI.get(route)?.company) return;
  const e = typeof window < "u" && window.speechSynthesis;
  if (!e) return;
  if (Ln) {
    const n = Ln;
    ((Ln = null), (Wd = Date.now()), n());
    return;
  }
  if (vs || e.speaking || e.pending) return;
  const t = new SpeechSynthesisUtterance(" ");
  ((t.volume = 0), e.speak(t));
};
if (typeof window < "u")
  for (const e of ["touchend", "click", "keydown"])
    window.addEventListener(e, uh, { capture: !0, passive: !0 });
let Vs = !1;
const un = () => {
    const e = typeof window < "u" && window.speechSynthesis;
    (e && Vs && e.cancel(), (Vs = !1));
  },
  ch = () => Date.now() - Wd < 800;
function dh() {
  try {
    return localStorage.getItem(Bd) !== "off";
  } catch {
    return !0;
  }
}
function fh({
  step: e,
  stepIndex: t,
  total: n,
  onNext: r,
  lessonKey: s,
  rate: i = 1,
  voiceURI: l = "",
}) {
  const [o, u] = C.useState(!1),
    [d, m] = C.useState(() => {
      try {
        return localStorage.getItem(Yo) !== "off";
      } catch {
        return !0;
      }
    }),
    [f, h] = C.useState(0),
    [y, c] = C.useState(""),
    [x, M] = C.useState(!1),
    g = (v) => {
      u(v);
      try {
        localStorage.setItem(Bd, v ? "on" : "off");
      } catch {}
    },
    p = C.useRef(r);
  return (
    (p.current = r),
    C.useEffect(() => {
      try {
        localStorage.setItem(Yo, d ? "on" : "off");
      } catch {}
    }, [d]),
    C.useEffect(() => () => un(), [s]),
    C.useEffect(() => {
      if ((h(0), M(!1), (Ln = null), !o || !e)) {
        (un(), c(""));
        return;
      }
      const v = sh(e),
        w = ih(v);
      if (d && !publishedAI.has(s) && (!l || !Vd(l))) {
        return playRecordedScene({
          lesson: s,
          scene: t + 1,
          cues: w,
          rate: i,
          progress: h,
          caption: c,
          needsTap: M,
          onEnd: () => (t < n - 1 ? p.current() : u(false)),
        });
      }
      const k = v.split(/\s+/).length,
        j = Math.max(7, (k * 0.55) / i + 3) * 1e3,
        E = 1800 / i,
        L = performance.now() + 900;
      let A = d && !publishedAI.get(s)?.company && "speechSynthesis" in window ? "voice" : "timer",
        b = L + j,
        F = !1,
        D = 0,
        T = !1,
        R = 0,
        z,
        P = -1,
        V = 0,
        N = 0,
        O = 0,
        $ = 0;
      const Q = w.length ? w : [{ start: 0, end: v.length, text: v }],
        te = A === "voice" ? Vd(l) : null;
      let vt = !1;
      const Te = (ie = !1) => {
          if (T || A !== "voice") return;
          ((A = "timer"), (P = -1), un());
          const Xe = 1 - Math.min(1, D / v.length);
          ((b = Math.max(L + j, performance.now() + j * Xe)),
            ie &&
              (M(!0),
              (Ln = () => {
                if (T) return;
                const it = Math.max(
                  D - 1,
                  Math.floor(
                    Math.min(1, (performance.now() - L) / Math.max(1, b - L)) *
                      v.length,
                  ),
                );
                let ce = Q.findIndex((He) => it >= He.start && it < He.end);
                (ce < 0 && (ce = 0),
                  M(!1),
                  (A = "voice"),
                  (F = !1),
                  (N = 0),
                  st(ce));
              })));
        },
        st = (ie) => {
          if (T || A !== "voice") return;
          if (ie >= Q.length) {
            ((Vs = !1), (F = !0), (P = -1));
            return;
          }
          P = ie;
          const Xe = Q[ie],
            it = Xe.text.split(/\s+/).length,
            ce = new SpeechSynthesisUtterance(Xe.text);
          (te && ((ce.voice = te), (ce.lang = te.lang)),
            (ce.rate = lh * i),
            (ce.pitch = 1),
            (V = performance.now() + 8e3),
            (ce.onstart = () => {
              ((vs = !0),
                (vt = !0),
                P === ie &&
                  ((N = 0),
                  (D = Math.max(D, Xe.start + 1)),
                  (V = performance.now() + ((it * 0.75) / i + 5) * 1e3)));
            }),
            (ce.onboundary = (He) => {
              P === ie &&
                ((D = Xe.start + (He.charIndex || 0) + 1),
                (V = Math.max(V, performance.now() + 5e3)));
            }),
            (ce.onend = () => {
              !T && P === ie && st(ie + 1);
            }),
            (ce.onerror = (He) => {
              if (!(T || P !== ie)) {
                if (He.error === "not-allowed") return Te(!0);
                if (
                  (He.error === "interrupted" || He.error === "canceled") &&
                  O++ < 2
                )
                  return setTimeout(() => !T && P === ie && st(ie), 150);
                Te(!vs);
              }
            }),
            (Vs = !0),
            vt || ($ = performance.now()),
            window.speechSynthesis.speak(ce));
        };
      A === "voice" && (un(), (z = setTimeout(() => st(0), 900)));
      let Be;
      const $t = (ie) => {
        if (T) return;
        const Xe = Math.max(0, ie - L);
        (A === "voice" && !vs && !vt && P >= 0 && ie - $ > 2500 && Te(!0),
          A === "voice" &&
            P >= 0 &&
            ie > V &&
            (++N >= 2 ? Te() : (un(), st(P + 1))));
        let it, ce;
        (A === "voice"
          ? ((it = F ? 1 : Math.min(0.97, Xe / j)), (ce = F && Xe >= 3e3))
          : ((it = Math.min(1, Xe / Math.max(1, b - L))), (ce = ie >= b)),
          h(it));
        const He =
            A === "voice" && D > 0
              ? D - 1
              : Math.max(D - 1, Math.floor(it * v.length)),
          Da = w.find((Oa) => He >= Oa.start && He < Oa.end) || w[w.length - 1];
        if ((c(Da ? Da.text : ""), ce && (R || (R = ie + E), ie >= R))) {
          t < n - 1 ? p.current() : u(!1);
          return;
        }
        Be = requestAnimationFrame($t);
      };
      return (
        (Be = requestAnimationFrame($t)),
        () => {
          ((T = !0),
            (Ln = null),
            clearTimeout(z),
            cancelAnimationFrame(Be),
            un());
        }
      );
    }, [o, e, t, n, d, i, s, l]),
    {
      playing: o,
      setPlaying: u,
      setGuided: g,
      voice: d,
      setVoice: m,
      progress: f,
      caption: y,
      needsTap: x,
    }
  );
}
const Zt = 30,
  Bs = 0.8660254;
let Nr = 1,
  Lr = 0,
  Aa = 0.5,
  za = 1;
function Xo(e = 0, t = 0.5) {
  ((Nr = Math.cos(e)),
    (Lr = Math.sin(e)),
    (Aa = t),
    (za = Math.sqrt(1 - t * t) / Bs));
}
const Ye = () => ({ tilt: Aa, zk: za }),
  H = (e, t, n = 0) => {
    const r = e * Nr - t * Lr,
      s = e * Lr + t * Nr;
    return { x: (r - s) * Zt * Bs, y: (r + s) * Zt * Aa - n * za };
  },
  Jo = (e, t) => e * Nr - t * Lr + (e * Lr + t * Nr),
  bn = (e) => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2),
  eu = (e, t, n) => e + (t - e) * n;
function nn(e, t, n = 0) {
  return {
    N: H(-e / 2, -t / 2, n),
    E: H(e / 2, -t / 2, n),
    S: H(e / 2, t / 2, n),
    W: H(-e / 2, t / 2, n),
  };
}
const Hs = (...e) =>
  e.map((t) => `${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" ");
function ph(e, t, n = 0, r = 0) {
  const s = e / 24,
    i = H(n, r, t),
    l = H(n + 1, r, t),
    o = H(n, r + 1, t);
  return `translate(${i.x.toFixed(1)} ${i.y.toFixed(1)}) matrix(${((l.x - i.x) * s).toFixed(3)} ${((l.y - i.y) * s).toFixed(3)} ${((o.x - i.x) * s).toFixed(3)} ${((o.y - i.y) * s).toFixed(3)} 0 0) translate(-12 -12)`;
}
function Kd(e, t, n, r = 0.6) {
  const s = Math.hypot(t.x - e.x, t.y - e.y) || 1,
    i = (t.x - e.x) / s,
    l = (t.y - e.y) / s,
    o = (Math.min(s, n) * r) / 24,
    u = (e.x + t.x) / 2,
    d = (e.y + t.y) / 2 - n / 2;
  return `translate(${u.toFixed(1)} ${d.toFixed(1)}) matrix(${(i * o).toFixed(3)} ${(l * o).toFixed(3)} 0 ${o.toFixed(3)} 0 0) translate(-12 -12)`;
}
function Tl(e) {
  let t = 0;
  for (let n = 1; n < e.length; n++)
    t += Math.hypot(e[n].x - e[n - 1].x, e[n].y - e[n - 1].y);
  return t;
}
function Qd(e, t) {
  for (let n = 1; n < e.length; n++) {
    const r = Math.hypot(e[n].x - e[n - 1].x, e[n].y - e[n - 1].y);
    if (t <= r || n === e.length - 1) {
      const s = r ? Math.min(1, t / r) : 0;
      return { x: eu(e[n - 1].x, e[n].x, s), y: eu(e[n - 1].y, e[n].y, s) };
    }
    t -= r;
  }
  return e[e.length - 1];
}
function qd(e, t, n = "xy") {
  if (
    n === "straight" ||
    Math.abs(e.gx - t.gx) < 0.01 ||
    Math.abs(e.gy - t.gy) < 0.01
  )
    return [H(e.gx, e.gy), H(t.gx, t.gy)];
  const r = n === "yx" ? { gx: e.gx, gy: t.gy } : { gx: t.gx, gy: e.gy };
  return [H(e.gx, e.gy), H(r.gx, r.gy), H(t.gx, t.gy)];
}
function Gd(e, t, n = "xy") {
  const r = H(e.gx, e.gy),
    s = H(t.gx, t.gy);
  return n === "straight" || Math.abs(r.x - s.x) < 3 || Math.abs(r.y - s.y) < 3
    ? [r, s]
    : n === "yx"
      ? [r, { x: r.x, y: s.y }, s]
      : [r, { x: s.x, y: r.y }, s];
}
const It = {
    sparkle:
      "M12 3 L13.8 10.2 L21 12 L13.8 13.8 L12 21 L10.2 13.8 L3 12 L10.2 10.2 Z M19 3 v4 M17 5 h4",
    brain:
      "M9 4 a3 3 0 0 0 -3 3 a3 3 0 0 0 -2 5 a3 3 0 0 0 2 5 a3 3 0 0 0 3 3 a3 3 0 0 0 3 -1 V5 a3 3 0 0 0 -3 -1 Z M15 4 a3 3 0 0 1 3 3 a3 3 0 0 1 2 5 a3 3 0 0 1 -2 5 a3 3 0 0 1 -3 3 a3 3 0 0 1 -3 -1 M12 5 a3 3 0 0 1 3 -1",
    gear: "M8.5 12 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 M12 2 v3 M12 19 v3 M2 12 h3 M19 12 h3 M4.9 4.9 l2.1 2.1 M17 17 l2.1 2.1 M4.9 19.1 l2.1 -2.1 M17 7 l2.1 -2.1",
    bolt: "M13 2 L4 14 H11 L10 22 L20 9 H13 Z",
    key: "M4.5 12 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 M11 12 H21 M18 12 v3 M15 12 v2",
    search: "M4 10 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M14.5 14.5 L20 20",
    chat: "M4 5 h16 v10 h-9 l-5 4 v-4 h-2 Z M8 9 h8 M8 12 h5",
    lock: "M5 11 h14 v10 h-14 Z M8 11 V8 a4 4 0 0 1 8 0 v3 M12 15 v2",
    plug: "M9 3 v5 M15 3 v5 M6 8 h12 v4 a6 6 0 0 1 -12 0 Z M12 18 v4",
    db: "M5 6 a7 2.5 0 1 0 14 0 a7 2.5 0 1 0 -14 0 M5 6 v12 a7 2.5 0 0 0 14 0 V6 M5 12 a7 2.5 0 0 0 14 0",
    doc: "M6 3 h8 l4 4 v14 h-12 Z M14 3 v4 h4 M9 11 h6 M9 14 h6 M9 17 h4",
    globe:
      "M3 12 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M3 12 h18 M12 3 c-4 4 -4 14 0 18 M12 3 c4 4 4 14 0 18",
    chart: "M4 20 h16 M7 20 v-6 M11 20 v-10 M15 20 v-7 M19 20 v-13",
    queue: "M3 8 h4 v8 h-4 Z M10 8 h4 v8 h-4 Z M17 8 h4 v8 h-4 Z",
    user: "M8 8 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M4 21 a8 7 0 0 1 16 0",
    shield:
      "M12 3 L20 6 v6 c0 5 -4 8 -8 9 c-4 -1 -8 -4 -8 -9 V6 Z M9 12 l2 2 l4 -4",
    chip: "M7 7 h10 v10 h-10 Z M10 10 h4 v4 h-4 Z M9 3 v4 M15 3 v4 M9 17 v4 M15 17 v4 M3 9 h4 M3 15 h4 M17 9 h4 M17 15 h4",
    eye: "M2 12 c4 -7 16 -7 20 0 c-4 7 -16 7 -20 0 Z M9 12 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0",
    cube: "M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5 Z M4 7.5 L12 12 L20 7.5 M12 12 V21",
    wrench:
      "M14.5 4 a5 5 0 0 0 5.5 6.5 L11 19.5 a2.1 2.1 0 0 1 -3 -3 L17 7.5 Z",
    layers: "M12 3 L21 8 L12 13 L3 8 Z M3 12 L12 17 L21 12 M3 16 L12 21 L21 16",
    branch: "M6 3 v18 M6 8 c0 4 12 2 12 8 v5 M18 3 v5",
    check: "M5 12 l4 4 l10 -10",
    clock: "M3 12 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M12 7 v5 l3 3",
    mail: "M3 6 h18 v12 h-18 Z M3 6 l9 7 l9 -7",
    gateway: "M3 8 h13 l-3 -3 M21 16 h-13 l3 3 M3 12 h18",
    cloud: "M7 18 a4 4 0 0 1 -0.5 -8 a6 6 0 0 1 11.5 1 a3.5 3.5 0 0 1 0 7 Z",
    func: "M16 4 c-4 0 -4 4 -5 8 c-1 4 -1 8 -5 8 M7 11 h9",
    wheel:
      "M3 12 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M8.5 12 a3.5 3.5 0 1 0 7 0 a3.5 3.5 0 1 0 -7 0 M12 3 v5.5 M12 15.5 V21 M3 12 h5.5 M15.5 12 H21 M5.6 5.6 l3.9 3.9 M14.5 14.5 l3.9 3.9 M5.6 18.4 l3.9 -3.9 M14.5 9.5 l3.9 -3.9",
    memory:
      "M4 7 h16 v10 h-16 Z M7 7 v10 M10 7 v10 M13 7 v10 M16 7 v10 M4 12 h16",
    list: "M8 6 h12 M8 12 h12 M8 18 h12 M4 6 h1 M4 12 h1 M4 18 h1",
    target:
      "M3 12 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M7 12 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M11 12 a1 1 0 1 0 2 0 a1 1 0 1 0 -2 0",
    code: "M8 6 L2 12 L8 18 M16 6 L22 12 L16 18 M14 4 L10 20",
    hand: "M8 13 V5 a1.5 1.5 0 0 1 3 0 v6 V4 a1.5 1.5 0 0 1 3 0 v7 V6 a1.5 1.5 0 0 1 3 0 v8 c0 4 -3 7 -6 7 c-3 0 -5 -2 -6 -4 l-2 -4 a1.5 1.5 0 0 1 2.6 -1.5 Z",
    router:
      "M12 3 v6 M12 15 v6 M12 9 l-7 6 M12 9 l7 6 M3 15 h4 v4 h-4 Z M17 15 h4 v4 h-4 Z M10 9 h4",
    table: "M3 5 h18 v14 h-18 Z M3 10 h18 M3 15 h18 M9 5 v14 M15 5 v14",
    bell: "M6 16 V11 a6 6 0 0 1 12 0 v5 l2 2 H4 Z M10 20 a2 2 0 0 0 4 0",
    flag: "M5 21 V4 M5 4 h12 l-2 4 l2 4 h-12",
    repeat:
      "M17 2 l3 3 l-3 3 M4 11 V9 a4 4 0 0 1 4 -4 h12 M7 22 l-3 -3 l3 -3 M20 13 v2 a4 4 0 0 1 -4 4 H4",
    vector:
      "M4 20 L20 4 M4 20 L12 6 M4 20 L19 14 M18 4 h2 v2 M11 6 h2 v2 M18 13 h2 v2",
    scale:
      "M12 3 v18 M5 21 h14 M4 8 h16 M4 8 l-2 6 a3 2 0 0 0 4 0 Z M20 8 l-2 6 a3 2 0 0 0 4 0 Z",
  },
  tu = {
    block: [2, 2, 26],
    server: [2, 2, 44],
    llm: [2.4, 2.4, 40],
    agent: [2, 2, 34],
    db: [2, 2, 34],
    docs: [1.8, 1.4, 4],
    queue: [3.6, 1.2, 14],
    chip: [1.2, 1.2, 12],
    users: [2, 2, 0],
    person: [1, 1, 0],
    pad: [2.4, 2.4, 6],
  };
function Pa(e) {
  const t = tu[e.kind] || tu.block,
    n = e.size ?? null,
    r = e.sx ?? n ?? t[0],
    s = e.sy ?? n ?? t[1],
    i = e.h ?? t[2];
  return { sx: r, sy: s, h: i };
}
function Ta(e) {
  const t = mh(e),
    n = 1.15;
  return { w: t.w * n, h: t.h * n };
}
function mh(e) {
  const { sx: t, sy: n } = Pa(e),
    r = e.kind || "block",
    s = Math.max(t, n);
  switch (r) {
    case "users":
      return { w: 64, h: 44 };
    case "person":
      return { w: 30, h: 44 };
    case "db":
      return { w: 30 * s * 0.95, h: 30 * s };
    case "docs":
      return { w: 30 * t, h: 30 * n + 10 };
    case "queue":
      return { w: 26 * t, h: 30 };
    case "chip":
      return { w: 30 * s, h: 30 * s };
    case "server":
      return { w: 28 * s, h: 34 * s };
    case "pad":
      return { w: 30 * t, h: 16 * n };
    default:
      return { w: 29 * s, h: 29 * s };
  }
}
function es({ name: e, size: t, x: n = 0, y: r = 0 }) {
  const s = It[e];
  if (!s) return null;
  const i = t / 24;
  return a.jsx("path", {
    className: "ico",
    d: s,
    transform: `translate(${n - t / 2} ${r - t / 2}) scale(${i})`,
    vectorEffect: "non-scaling-stroke",
  });
}
function cn({ w: e, h: t, r: n = 14 }) {
  return a.jsxs("g", {
    className: "card",
    children: [
      a.jsx("rect", {
        className: "card__shadow",
        x: -e / 2,
        y: -t / 2 + 3,
        width: e,
        height: t,
        rx: n,
      }),
      a.jsx("rect", {
        className: "card__body",
        x: -e / 2,
        y: -t / 2,
        width: e,
        height: t,
        rx: n,
      }),
      a.jsx("rect", {
        className: "card__shine",
        x: -e / 2 + 2,
        y: -t / 2 + 2,
        width: e - 4,
        height: t * 0.42,
        rx: n - 2,
      }),
    ],
  });
}
function nu({ x: e = 0, y: t = 0, s: n = 1 }) {
  return a.jsxs("g", {
    className: "avatar",
    transform: `translate(${e} ${t}) scale(${n})`,
    children: [
      a.jsx("path", {
        className: "avatar__body",
        d: "M-11,14 a11,10 0 0 1 22,0 Z",
      }),
      a.jsx("circle", { className: "avatar__head", cx: 0, cy: -2, r: 7 }),
    ],
  });
}
function hh({ d: e }) {
  const t = e.kind || "block",
    { w: n, h: r } = Ta(e);
  switch (t) {
    case "users": {
      const s = Math.max(1, Math.min(3, e.count ?? 3)),
        i = s === 1 ? [0] : s === 2 ? [-10, 10] : [-18, 0, 18];
      return a.jsx("g", {
        children: i.map((l, o) =>
          a.jsx(
            nu,
            {
              x: l,
              y: o === 1 && s === 3 ? -4 : 0,
              s: o === 1 && s === 3 ? 1.08 : 1,
            },
            o,
          ),
        ),
      });
    }
    case "person":
      return a.jsx(nu, { s: 1.15 });
    case "db": {
      const s = Math.max(5, n * 0.16),
        i = -r / 2 + s,
        l = r / 2 - s;
      return a.jsxs("g", {
        className: "cyl",
        children: [
          a.jsx("path", {
            className: "card__shadow",
            d: `M${-n / 2},${i + 3} V${l + 3} A${n / 2},${s} 0 0 0 ${n / 2},${l + 3} V${i + 3} Z`,
          }),
          a.jsx("path", {
            className: "card__body",
            d: `M${-n / 2},${i} V${l} A${n / 2},${s} 0 0 0 ${n / 2},${l} V${i} Z`,
          }),
          a.jsx("path", {
            className: "cyl__band",
            d: `M${-n / 2},${(i + l) / 2} A${n / 2},${s} 0 0 0 ${n / 2},${(i + l) / 2}`,
          }),
          a.jsx("ellipse", {
            className: "cyl__top",
            cx: 0,
            cy: i,
            rx: n / 2,
            ry: s,
          }),
          e.icon &&
            a.jsx(es, {
              name: e.icon,
              size: n * 0.36,
              y: (i + l) / 2 + s * 0.5,
            }),
        ],
      });
    }
    case "docs": {
      const s = Math.max(1, Math.min(4, e.count ?? 3)),
        i = n * 0.78,
        l = r - 10;
      return a.jsx("g", {
        children: Array.from({ length: s }).map((o, u) => {
          const d = (s - 1 - u) * 5;
          return a.jsxs(
            "g",
            {
              transform: `translate(${d - (s - 1) * 2.5} ${-d + (s - 1) * 2.5})`,
              children: [
                a.jsx("rect", {
                  className: "sheet__shadow",
                  x: -i / 2,
                  y: -l / 2 + 2,
                  width: i,
                  height: l,
                  rx: 5,
                }),
                a.jsx("rect", {
                  className: "sheet",
                  x: -i / 2,
                  y: -l / 2,
                  width: i,
                  height: l,
                  rx: 5,
                }),
                u === s - 1 &&
                  [0.28, 0.46, 0.64].map((m, f) =>
                    a.jsx(
                      "line",
                      {
                        className: "sheet__line",
                        x1: -i / 2 + 8,
                        x2: i / 2 - (f === 2 ? 16 : 8),
                        y1: -l / 2 + l * m,
                        y2: -l / 2 + l * m,
                      },
                      f,
                    ),
                  ),
              ],
            },
            u,
          );
        }),
      });
    }
    case "queue": {
      const s = Math.max(3, Math.round(n / 22)),
        i = (n - 12) / s;
      return a.jsxs("g", {
        children: [
          a.jsx(cn, { w: n, h: r, r: r / 2 }),
          Array.from({ length: s }).map((l, o) =>
            a.jsx(
              "rect",
              {
                className: `q-seg ${o % 2 ? "alt" : ""}`,
                x: -n / 2 + 6 + o * i + 1.5,
                y: -r / 2 + 7,
                width: i - 3,
                height: r - 14,
                rx: 3,
              },
              o,
            ),
          ),
        ],
      });
    }
    case "server":
      return a.jsxs("g", {
        children: [
          a.jsx(cn, { w: n, h: r, r: 10 }),
          Array.from({ length: 3 }).map((i, l) => {
            const o = -r / 2 + r * (0.45 + l * 0.17);
            return a.jsxs(
              "g",
              {
                children: [
                  a.jsx("line", {
                    className: "slot",
                    x1: -n / 2 + 9,
                    x2: n / 2 - 17,
                    y1: o,
                    y2: o,
                  }),
                  a.jsx("circle", {
                    className: "led",
                    cx: n / 2 - 10,
                    cy: o,
                    r: 2.2,
                    style: { animationDelay: `${l * 0.37}s` },
                  }),
                ],
              },
              l,
            );
          }),
          e.icon &&
            a.jsx(es, { name: e.icon, size: n * 0.34, y: -r / 2 + r * 0.22 }),
        ],
      });
    case "agent":
      return a.jsxs("g", {
        children: [
          a.jsxs("g", {
            className: "antenna",
            children: [
              a.jsx("line", { x1: 0, y1: -r / 2, x2: 0, y2: -r / 2 - 11 }),
              a.jsx("circle", { cx: 0, cy: -r / 2 - 13, r: 3.4 }),
            ],
          }),
          a.jsx(cn, { w: n, h: r, r: 16 }),
          a.jsxs("g", {
            className: "face",
            children: [
              a.jsx("rect", {
                className: "visor",
                x: -n * 0.32,
                y: -r * 0.2,
                width: n * 0.64,
                height: r * 0.3,
                rx: r * 0.15,
              }),
              a.jsx("ellipse", {
                className: "eye",
                cx: -n * 0.13,
                cy: -r * 0.05,
                rx: 3,
                ry: 3.6,
              }),
              a.jsx("ellipse", {
                className: "eye",
                cx: n * 0.13,
                cy: -r * 0.05,
                rx: 3,
                ry: 3.6,
              }),
              a.jsx("path", {
                className: "mouth",
                d: `M${-n * 0.12},${r * 0.2} q${n * 0.12},${r * 0.09} ${n * 0.24},0`,
              }),
            ],
          }),
        ],
      });
    case "llm":
      return a.jsxs("g", {
        children: [
          a.jsx("circle", { className: "llm-ring", r: Math.max(n, r) * 0.66 }),
          a.jsx(cn, { w: n, h: r, r: 18 }),
          a.jsx("circle", { className: "core", r: n * 0.28 }),
          a.jsx(es, { name: e.icon || "sparkle", size: n * 0.48 }),
        ],
      });
    case "pad":
      return a.jsx(cn, { w: n, h: r, r: 8 });
    default:
      return a.jsxs("g", {
        children: [
          a.jsx(cn, { w: n, h: r, r: t === "chip" ? 10 : 14 }),
          e.icon && a.jsx(es, { name: e.icon, size: Math.min(n, r) * 0.46 }),
        ],
      });
  }
}
const vh = {
    db: "cyl",
    router: "appliance",
    gateway: "appliance",
    scale: "appliance",
    plug: "appliance",
    chart: "monitor",
    eye: "monitor",
    search: "monitor",
    lock: "vault",
    key: "vault",
    shield: "vault",
    globe: "sphere",
    cloud: "sphere",
  },
  gh = (e) =>
    e.shape || ((e.kind === "block" || !e.kind) && vh[e.icon]) || "box";
function Ia(e, t = "flat") {
  if (e.screen) return { l: -75, r: 75, t: t === "flat" ? -72 : -110, b: 78 };
  if (t === "flat") {
    const { w: m, h: f } = Ta(e),
      h =
        -f / 2 -
        (e.tag || e.status === "thinking" ? 36 : 0) -
        (e.kind === "agent" ? 14 : 0) -
        (e.kind === "llm" ? 10 : 0);
    return {
      l: -Math.max(m / 2, 46) - 8,
      r: Math.max(m / 2, 46) + 8,
      t: h - 10,
      b: f / 2 + (e.label ? 40 : 10) + (e.meter ? 16 : 0),
    };
  }
  const { sx: n, sy: r, h: s } = Pa(e),
    i = nn(n, r, 0),
    l = nn(n, r, s),
    o = [i.N.x, i.E.x, i.S.x, i.W.x],
    u =
      Math.min(l.N.y, l.E.y, l.S.y, l.W.y, -30) -
      (e.tag || e.status === "thinking" ? 34 : 0) -
      (e.kind === "agent" ? 16 : 0),
    d = Math.max(i.N.y, i.E.y, i.S.y, i.W.y);
  return {
    l: Math.min(...o) - 10,
    r: Math.max(...o) + 10,
    t: u - 8,
    b: d + (e.label ? 40 : 10) + (e.meter ? 16 : 0),
  };
}
function Zd(e, t) {
  const n = nn(e, t, 0),
    r = [n.N, n.E, n.S, n.W],
    s = [];
  for (let i = 0; i < 4; i++) {
    const l = r[i],
      o = r[(i + 1) % 4],
      u = o.y - l.y,
      d = -(o.x - l.x);
    d > 0.01 && s.push({ P: l, Q: o, nx: u, ny: d, mid: (l.y + o.y) / 2 });
  }
  return s.sort((i, l) => i.mid - l.mid);
}
function Vn(e, t) {
  const n = Zd(e, t),
    r = n.find((s) => s.nx < 0) || n[n.length - 1];
  return r ? (r.P.x <= r.Q.x ? { L: r.P, R: r.Q } : { L: r.Q, R: r.P }) : null;
}
const fe = (e, t, n, r) => ({
  x: e.L.x + (e.R.x - e.L.x) * n,
  y: e.L.y + (e.R.y - e.L.y) * n - t * Ye().zk * r,
});
function rn({ sx: e, sy: t, h: n, cls: r = "" }) {
  const s = nn(e, t, n),
    i = n * Ye().zk;
  return a.jsxs("g", {
    className: `box ${r}`,
    children: [
      Zd(e, t).map(({ P: l, Q: o, nx: u }, d) =>
        a.jsx(
          "polygon",
          {
            className: u < 0 ? "f-left" : "f-right",
            points: Hs(l, o, { x: o.x, y: o.y - i }, { x: l.x, y: l.y - i }),
          },
          d,
        ),
      ),
      a.jsx("polygon", { className: "f-top", points: Hs(s.N, s.E, s.S, s.W) }),
    ],
  });
}
function Zn({ name: e, k: t, h: n, ox: r = 0, oy: s = 0 }) {
  const i = It[e];
  return i
    ? a.jsx("path", {
        className: "ico",
        d: i,
        transform: ph(t, n, r, s),
        vectorEffect: "non-scaling-stroke",
      })
    : null;
}
function yh({ name: e, sx: t, sy: n, h: r, k: s = 0.55 }) {
  const i = It[e],
    l = Vn(t, n);
  return !i || !l
    ? null
    : a.jsx("path", {
        className: "ico ico--face",
        d: i,
        transform: Kd(l.L, l.R, r * Ye().zk, s),
        vectorEffect: "non-scaling-stroke",
      });
}
function xh({ sx: e, sy: t, h: n, n: r = 3 }) {
  const s = Vn(e, t);
  if (!s) return null;
  const i = [];
  for (let l = 1; l <= r; l++) {
    const o = l / (r + 1),
      u = fe(s, n, 0.12, o),
      d = fe(s, n, 0.7, o);
    i.push(
      a.jsx(
        "line",
        { className: "slot", x1: u.x, y1: u.y, x2: d.x, y2: d.y },
        l,
      ),
    );
    const m = fe(s, n, 0.84, o);
    i.push(
      a.jsx(
        "circle",
        {
          className: "led",
          cx: m.x,
          cy: m.y,
          r: 1.7,
          style: { animationDelay: `${l * 0.37}s` },
        },
        "d" + l,
      ),
    );
  }
  return a.jsx("g", { children: i });
}
function _h({ sx: e, sy: t, h: n }) {
  const r = Vn(e, t);
  if (!r) return null;
  const s = fe(r, n, 0.33, 0.58),
    i = fe(r, n, 0.67, 0.58),
    l = fe(r, n, 0.35, 0.3),
    o = fe(r, n, 0.65, 0.3);
  return a.jsxs("g", {
    className: "face",
    children: [
      a.jsx("ellipse", {
        className: "eye",
        cx: s.x,
        cy: s.y,
        rx: 2.6,
        ry: 3.4,
      }),
      a.jsx("ellipse", {
        className: "eye",
        cx: i.x,
        cy: i.y,
        rx: 2.6,
        ry: 3.4,
      }),
      a.jsx("line", { className: "mouth", x1: l.x, y1: l.y, x2: o.x, y2: o.y }),
    ],
  });
}
function ru({ sx: e, h: t }) {
  const n = e / 2,
    { tilt: r, zk: s } = Ye(),
    i = n * Zt * Bs * Math.SQRT2 * 0.92,
    l = (i * r) / Bs,
    o = t * s;
  return a.jsxs("g", {
    className: "box",
    children: [
      a.jsx("path", {
        className: "f-left",
        d: `M${-i},0 A${i},${l} 0 0 0 ${i},0 V${-o} H${-i} Z`,
      }),
      a.jsx("path", {
        className: "f-right",
        d: `M0,${l} A${i},${l} 0 0 0 ${i},0 V${-o} H0 Z`,
      }),
      a.jsx("path", {
        className: "band",
        d: `M${-i},${-o * 0.5} A${i},${l} 0 0 0 ${i},${-o * 0.5}`,
      }),
      a.jsx("path", {
        className: "band",
        d: `M${-i},${-o * 0.25} A${i},${l} 0 0 0 ${i},${-o * 0.25}`,
      }),
      a.jsx("ellipse", { className: "f-top", cx: 0, cy: -o, rx: i, ry: l }),
    ],
  });
}
function wh({ sx: e, sy: t, h: n }) {
  const r = Vn(e, t),
    s = [];
  if (r) {
    for (let i = 0; i < 5; i++) {
      const l = fe(r, n, 0.12 + i * 0.13, 0.32),
        o = fe(r, n, 0.12 + i * 0.13 + 0.08, 0.32);
      s.push(
        a.jsx(
          "polygon",
          {
            className: "port",
            points: Hs(
              l,
              o,
              { x: o.x, y: o.y - n * Ye().zk * 0.28 },
              { x: l.x, y: l.y - n * Ye().zk * 0.28 },
            ),
          },
          i,
        ),
      );
    }
    for (let i = 0; i < 2; i++) {
      const l = fe(r, n, 0.84 + i * 0.07, 0.5);
      s.push(
        a.jsx(
          "circle",
          {
            className: "led",
            cx: l.x,
            cy: l.y,
            r: 1.6,
            style: { animationDelay: `${i * 0.5}s` },
          },
          "l" + i,
        ),
      );
    }
  }
  return a.jsxs(a.Fragment, {
    children: [a.jsx(rn, { sx: e, sy: t, h: n }), s],
  });
}
function kh({ sx: e, sy: t, h: n, icon: r }) {
  const s = e * 0.95,
    i = t * 0.28,
    l = 5,
    o = Vn(s, i),
    u = Ye().zk;
  return a.jsxs(a.Fragment, {
    children: [
      a.jsx(rn, { sx: e * 0.5, sy: t * 0.45, h: l, cls: "stand" }),
      a.jsxs("g", {
        transform: `translate(0 ${-l * u})`,
        children: [
          a.jsx(rn, { sx: s, sy: i, h: n * 1.25, cls: "bezel" }),
          o &&
            a.jsxs(a.Fragment, {
              children: [
                a.jsx("polygon", {
                  className: "screen",
                  points: Hs(
                    fe(o, n * 1.25, 0.08, 0.12),
                    fe(o, n * 1.25, 0.92, 0.12),
                    fe(o, n * 1.25, 0.92, 0.9),
                    fe(o, n * 1.25, 0.08, 0.9),
                  ),
                }),
                It[r] &&
                  a.jsx("path", {
                    className: "ico ico--screen",
                    d: It[r],
                    transform: Kd(o.L, o.R, n * 1.25 * u, 0.6),
                    vectorEffect: "non-scaling-stroke",
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
function jh({ sx: e, sy: t, h: n }) {
  const r = Vn(e, t);
  let s = null;
  if (r) {
    const i = fe(r, n, 0.42, 0.5),
      l = Math.hypot(r.R.x - r.L.x, r.R.y - r.L.y),
      o = Math.min(l * 0.22, n * Ye().zk * 0.28),
      u = fe(r, n, 0.78, 0.66),
      d = fe(r, n, 0.78, 0.34);
    s = a.jsxs("g", {
      children: [
        a.jsx("ellipse", { className: "dial", cx: i.x, cy: i.y, rx: o, ry: o }),
        a.jsx("ellipse", {
          className: "dial dial--in",
          cx: i.x,
          cy: i.y,
          rx: o * 0.45,
          ry: o * 0.45,
        }),
        a.jsx("line", {
          className: "handle",
          x1: u.x,
          y1: u.y,
          x2: d.x,
          y2: d.y,
        }),
      ],
    });
  }
  return a.jsxs(a.Fragment, {
    children: [a.jsx(rn, { sx: e, sy: t, h: n }), s],
  });
}
function Eh({ sx: e, icon: t }) {
  const n = e * Zt * 0.6,
    { tilt: r } = Ye(),
    s = -n * 1.05;
  return a.jsxs("g", {
    className: "sphere",
    children: [
      a.jsx("ellipse", {
        className: "sphere__shadow",
        cx: 0,
        cy: 0,
        rx: n * 0.95,
        ry: n * 0.95 * r,
      }),
      a.jsx("circle", { className: "f-right", cx: 0, cy: s, r: n }),
      a.jsx("circle", {
        className: "f-top sphere__lit",
        cx: -n * 0.22,
        cy: s - n * 0.22,
        r: n * 0.72,
      }),
      a.jsx("ellipse", {
        className: "sphere__line",
        cx: 0,
        cy: s,
        rx: n,
        ry: n * 0.32,
      }),
      a.jsx("ellipse", {
        className: "sphere__line",
        cx: 0,
        cy: s,
        rx: n * 0.42,
        ry: n,
      }),
      It[t] &&
        a.jsx("path", {
          className: "ico",
          d: It[t],
          transform: `translate(0 ${s.toFixed(1)}) scale(${((n * 1.05) / 24).toFixed(3)}) translate(-12 -12)`,
          vectorEffect: "non-scaling-stroke",
        }),
    ],
  });
}
function Yd({ x: e = 0, y: t = 0, s: n = 1 }) {
  return a.jsxs("g", {
    className: "person",
    transform: `translate(${e} ${t}) scale(${n * 1.2})`,
    children: [
      a.jsx("ellipse", { className: "shadow", cx: 0, cy: 1, rx: 7, ry: 3.5 }),
      a.jsx("path", {
        className: "f-left",
        d: "M-6,0 C-6,-4 -6,-12 -4,-15 C-2,-17 2,-17 4,-15 C6,-12 6,-4 6,0 C3,2.5 -3,2.5 -6,0 Z",
      }),
      a.jsx("circle", { className: "f-top", cx: 0, cy: -21, r: 5 }),
    ],
  });
}
function Sh({ count: e = 3 }) {
  const t = Math.max(1, Math.min(9, e)),
    r = [
      [0, 0],
      [-0.7, 0.5],
      [0.6, -0.5],
      [-0.6, -0.6],
      [0.7, 0.6],
      [0, -1.1],
      [0, 1.1],
      [-1.2, 0],
      [1.2, 0],
    ]
      .slice(0, t)
      .map(([s, i]) => H(s * 0.9, i * 0.9))
      .sort((s, i) => s.y - i.y);
  return a.jsx("g", {
    children: r.map((s, i) => a.jsx(Yd, { x: s.x, y: s.y }, i)),
  });
}
function Mh({ sx: e, sy: t, n = 3 }) {
  const r = [];
  for (let i = 0; i < n; i++)
    r.push(
      a.jsx(
        "g",
        {
          transform: `translate(${(i - (n - 1) / 2) * 1.5} ${-i * 7})`,
          children: a.jsx(rn, { sx: e, sy: t, h: 3, cls: "paper" }),
        },
        i,
      ),
    );
  const s = nn(e, t, n * 7 - 4);
  return a.jsxs("g", {
    children: [
      r,
      a.jsx("g", {
        transform: `translate(${((n - 1) / 2) * 1.5} 0)`,
        children: [0.3, 0.5, 0.7].map((i, l) => {
          const o = {
              x: s.W.x + (s.N.x - s.W.x) * i + (s.S.x - s.W.x) * 0.15,
              y: s.W.y + (s.N.y - s.W.y) * i + (s.S.y - s.W.y) * 0.15,
            },
            u = {
              x: o.x + (s.S.x - s.W.x) * 0.65,
              y: o.y + (s.S.y - s.W.y) * 0.65,
            };
          return a.jsx(
            "line",
            { className: "slot", x1: o.x, y1: o.y, x2: u.x, y2: u.y },
            l,
          );
        }),
      }),
    ],
  });
}
function Ch({ sx: e, sy: t, h: n }) {
  const r = Math.max(3, Math.round(e * 1.4)),
    s = [];
  for (let i = 0; i < r; i++) {
    const l = e / r,
      o = -e / 2 + l * (i + 0.5);
    s.push({ i, w: l, o: H(o, 0) });
  }
  return (
    s.sort((i, l) => i.o.y - l.o.y),
    a.jsx("g", {
      children: s.map(({ i, w: l, o }) =>
        a.jsx(
          "g",
          {
            transform: `translate(${o.x} ${o.y})`,
            children: a.jsx(rn, {
              sx: l * 0.8,
              sy: t,
              h: n,
              cls: i % 2 ? "alt" : "",
            }),
          },
          i,
        ),
      ),
    })
  );
}
const su = (e) =>
  e < 1 / 2.75
    ? 7.5625 * e * e
    : e < 2 / 2.75
      ? 7.5625 * (e -= 1.5 / 2.75) * e + 0.75
      : e < 2.5 / 2.75
        ? 7.5625 * (e -= 2.25 / 2.75) * e + 0.9375
        : 7.5625 * (e -= 2.625 / 2.75) * e + 0.984375;
function iu({
  d: e,
  x: t,
  y: n,
  ap: r,
  part: s = "body",
  look: i = "flat",
  fall: l = 0,
}) {
  const o = i === "flat",
    { sx: u, sy: d, h: m } = Pa(e),
    f = e.kind || "block",
    h = o ? Ta(e) : null,
    y = o ? 1 : Ye().zk,
    c = nn(u, d, 0),
    x = nn(u, d, m),
    M = o ? h.w / 2 : Math.max(c.N.x, c.E.x, c.S.x, c.W.x),
    g = o ? h.h / 2 : Math.max(c.N.y, c.E.y, c.S.y, c.W.y),
    p = o
      ? -h.h / 2 - (f === "agent" ? 14 : 0)
      : Math.min(x.N.y, x.E.y, x.S.y, x.W.y),
    v = Math.max(0, Math.min(1, r)),
    w = o ? (1 - v) * -26 : l < 1 ? -(1 - su(Math.max(0, l))) * 120 : 0,
    k = o ? v : Math.min(1, v * 2.2),
    j = o ? 0.7 + 0.3 * v : 1,
    E = o ? "box" : gh(e),
    L = [
      "ent",
      `ent--${f}`,
      `ent--shape-${E}`,
      `t-${e.tone || bh(f)}`,
      e.status ? `is-${e.status}` : "",
      e.dim ? "is-dim" : "",
    ].join(" ");
  let A;
  if (o) A = a.jsx(hh, { d: e });
  else
    switch (f) {
      case "users":
        A = a.jsx(Sh, { count: e.count ?? 3 });
        break;
      case "person":
        A = a.jsx(Yd, {});
        break;
      case "db":
        A = a.jsxs(a.Fragment, {
          children: [
            a.jsx(ru, { sx: u, h: m }),
            e.icon &&
              a.jsx(Zn, { name: e.icon, k: Math.min(u, d) * 0.55, h: m }),
          ],
        });
        break;
      case "docs":
        A = a.jsx(Mh, { sx: u, sy: d, n: e.count ?? 3 });
        break;
      case "queue":
        A = a.jsx(Ch, { sx: u, sy: d, h: m });
        break;
      default:
        if (E === "cyl")
          A = a.jsxs(a.Fragment, {
            children: [
              a.jsx(ru, { sx: u, h: m }),
              a.jsx(Zn, { name: e.icon, k: Math.min(u, d) * 0.55, h: m }),
            ],
          });
        else if (E === "appliance") {
          const T = Math.max(12, m * 0.55);
          A = a.jsxs(a.Fragment, {
            children: [
              a.jsx(wh, { sx: u, sy: d, h: T }),
              a.jsx(Zn, { name: e.icon, k: Math.min(u, d) * 0.55, h: T }),
            ],
          });
        } else
          E === "monitor"
            ? (A = a.jsx(kh, { sx: u, sy: d, h: m, icon: e.icon }))
            : E === "vault"
              ? (A = a.jsxs(a.Fragment, {
                  children: [
                    a.jsx(jh, { sx: u, sy: d, h: m }),
                    a.jsx(Zn, { name: e.icon, k: Math.min(u, d) * 0.5, h: m }),
                  ],
                }))
              : E === "sphere"
                ? (A = a.jsx(Eh, { sx: u, icon: e.icon }))
                : (A = a.jsxs(a.Fragment, {
                    children: [
                      a.jsx(rn, { sx: u, sy: d, h: m }),
                      f === "server" &&
                        a.jsx(xh, {
                          sx: u,
                          sy: d,
                          h: m,
                          n: Math.max(2, Math.round(m / 14)),
                        }),
                      f === "agent" && a.jsx(_h, { sx: u, sy: d, h: m }),
                      f === "agent" &&
                        a.jsxs("g", {
                          className: "antenna",
                          children: [
                            a.jsx("line", {
                              x1: 0,
                              y1: -m * y,
                              x2: 0,
                              y2: -m * y - 14,
                            }),
                            a.jsx("circle", { cx: 0, cy: -m * y - 16, r: 3.2 }),
                          ],
                        }),
                      f === "llm" &&
                        a.jsx("ellipse", {
                          className: "core",
                          cx: 0,
                          cy: -m * y,
                          rx: u * Zt * 0.5,
                          ry: (u * Zt * 0.29 * Ye().tilt) / 0.5,
                        }),
                      (e.icon || f === "llm") &&
                        a.jsx(Zn, {
                          name: e.icon || "sparkle",
                          k: Math.min(u, d) * 0.62,
                          h: m,
                        }),
                      f === "block" &&
                        e.icon &&
                        m >= 18 &&
                        a.jsx(yh, { name: e.icon, sx: u, sy: d, h: m }),
                    ],
                  }));
    }
  const b = o
      ? h.h / 2 + (f === "users" || f === "person" ? 16 : 17)
      : g + (f === "users" ? 22 : 18),
    F =
      E === "sphere"
        ? -u * Zt * 0.6 * 2.1
        : E === "monitor"
          ? p - m * 0.35 * y
          : E === "appliance"
            ? p + (m - Math.max(12, m * 0.55)) * y
            : p,
    D = o
      ? p - (f === "llm" ? 16 : 8)
      : f === "users" || f === "person"
        ? -34
        : F - (f === "agent" ? 26 : 12);
  return s === "body"
    ? a.jsxs("g", {
        className: L,
        "data-entity": e.id,
        transform: `translate(${t.toFixed(1)} ${(n + w).toFixed(1)})`,
        opacity: k,
        children: [
          !o &&
            l < 1 &&
            f !== "users" &&
            f !== "person" &&
            a.jsx("ellipse", {
              className: "fall-shadow",
              cx: 0,
              cy: -w,
              rx: M * (0.5 + 0.5 * su(Math.max(0, l))),
              ry: g * 0.6,
            }),
          e.active &&
            a.jsx("g", {
              className: "halo",
              children: o
                ? a.jsx("rect", {
                    x: -h.w / 2 - 9,
                    y: -h.h / 2 - 9,
                    width: h.w + 18,
                    height: h.h + 18,
                    rx: 20,
                  })
                : a.jsx("ellipse", { cx: 0, cy: 0, rx: M + 14, ry: g + 8 }),
            }),
          a.jsx("g", { transform: `scale(${j.toFixed(3)})`, children: A }),
          e.screen && a.jsx(DiffusionDisplay, { screen: e.screen, flat: o }),
        ],
      })
    : a.jsxs("g", {
        className: L + " ent-over",
        "data-entity": e.id,
        transform: `translate(${t.toFixed(1)} ${(n + w).toFixed(1)})`,
        opacity: k,
        children: [
          e.badge &&
            a.jsxs("g", {
              transform: `translate(${M - 4} ${o ? -h.h / 2 - 2 : -m * y - 4})`,
              className: "badge",
              children: [
                a.jsx("rect", {
                  x: -2,
                  y: -10,
                  width: e.badge.length * 6.6 + 10,
                  height: 17,
                  rx: 8.5,
                }),
                a.jsx("text", { x: 3, y: 2.5, children: e.badge }),
              ],
            }),
          e.status === "fail" &&
            a.jsxs("g", {
              className: "fail-x",
              transform: `translate(0 ${F - 14})`,
              children: [
                a.jsx("circle", { r: 9 }),
                a.jsx("path", { d: "M-3.6,-3.6 L3.6,3.6 M3.6,-3.6 L-3.6,3.6" }),
              ],
            }),
          e.status === "ok" &&
            a.jsxs("g", {
              className: "ok-check",
              transform: `translate(${M - 2} ${F + 6})`,
              children: [
                a.jsx("circle", { r: 8 }),
                a.jsx("path", { d: "M-3.5,0 L-1,2.6 L3.8,-2.6" }),
              ],
            }),
          e.status === "thinking" &&
            a.jsxs("g", {
              className: "think",
              transform: `translate(0 ${D - (e.tag ? 26 : 4)})`,
              children: [
                a.jsx("rect", {
                  x: -20,
                  y: -11,
                  width: 40,
                  height: 20,
                  rx: 10,
                }),
                a.jsx("circle", { cx: -9, cy: -1, r: 2.6 }),
                a.jsx("circle", { cx: 0, cy: -1, r: 2.6 }),
                a.jsx("circle", { cx: 9, cy: -1, r: 2.6 }),
              ],
            }),
          e.tag && a.jsx(Nh, { text: e.tag, y: D, tone: e.tagTone }),
          e.label &&
            a.jsxs("g", {
              className: "label",
              transform: `translate(0 ${b})`,
              children: [
                a.jsx("text", {
                  className: "label__main",
                  y: 0,
                  children: e.label,
                }),
                e.sub &&
                  a.jsx("text", {
                    className: "label__sub",
                    y: 13,
                    children: e.sub,
                  }),
              ],
            }),
          e.meter && a.jsx(Lh, { m: e.meter, y: b + (e.sub ? 22 : 10) }),
        ],
      });
}
function Nh({ text: e, y: t, tone: n }) {
  const r = e.length * 6.5 + 16;
  return a.jsxs("g", {
    className: `tag tag--${n || "plain"}`,
    transform: `translate(0 ${t})`,
    children: [
      a.jsx("path", {
        d: `M${-r / 2},-17 h${r} v16 h${-r / 2 + 5} l-5 5 l-5 -5 h${-r / 2 + 5} Z`,
      }),
      a.jsx("text", { y: -5.5, children: e }),
    ],
  });
}
function Lh({ m: e, y: t }) {
  const r = Math.max(0, Math.min(1, e.value ?? 0)),
    s = r > 0.9 ? "bad" : r > 0.7 ? "warn" : "good";
  return a.jsxs("g", {
    className: `meter meter--${e.level || s}`,
    transform: `translate(${-74 / 2} ${t})`,
    children: [
      a.jsx("rect", { className: "meter__bg", width: 74, height: 6, rx: 3 }),
      a.jsx("rect", {
        className: "meter__fg",
        width: Math.max(3, 74 * r),
        height: 6,
        rx: 3,
      }),
      e.label && a.jsx("text", { x: 74 / 2, y: 17, children: e.label }),
    ],
  });
}
function bh(e) {
  return (
    {
      users: "sand",
      person: "sand",
      llm: "green",
      agent: "violet",
      db: "blue",
      server: "slate",
      docs: "paper",
      queue: "orange",
    }[e] || "slate"
  );
}
const Ah = "http://www.w3.org/2000/svg",
  Ft = (e, t = {}) => {
    const n = document.createElementNS(Ah, e);
    for (const [r, s] of Object.entries(t)) n.setAttribute(r, s);
    return n;
  };
class zh {
  constructor(t) {
    ((this.layer = t),
      (this.flows = []),
      (this.list = []),
      (this.speedMul = 1));
  }
  setFlows(t) {
    const n = new Map(this.flows.map((s) => [s.key, s]));
    this.flows = t.map((s) => ({
      ...s,
      acc: n.has(s.key) ? n.get(s.key).acc : (s.offset ?? 0.9),
      wait: n.has(s.key) ? 0 : (s.delay ?? 0.9),
    }));
    const r = new Set(this.flows.map((s) => s.key));
    for (const s of this.list) r.has(s.key) || this.kill(s);
  }
  clear() {
    for (const t of this.list) t.el.remove();
    this.list = [];
  }
  makeEl(t, n) {
    const r = Ft("g", { class: `pkt pkt--${t || "req"}` });
    if (n) {
      const s = n.length * 6.3 + 14;
      r.appendChild(
        Ft("rect", { x: -s / 2, y: -8.5, width: s, height: 17, rx: 8.5 }),
      );
      const i = Ft("text", { y: 3.6 });
      ((i.textContent = n), r.appendChild(i));
    } else r.appendChild(Ft("circle", { r: 4.6 }));
    return (this.layer.appendChild(r), r);
  }
  spawn(t) {
    const n = {
      key: t.key,
      flow: t,
      path: t.path,
      seg: 0,
      d: 0,
      back: !1,
      dwell: 0,
      kind: t.kind || "req",
      el: this.makeEl(t.kind, t.label),
      alpha: 0,
      dying: !1,
    };
    this.list.push(n);
  }
  kill(t) {
    t.dying = !0;
  }
  burst(t, n, r) {
    const s = Ft("g", {
      class: `fx fx--${r}`,
      transform: `translate(${t.toFixed(1)} ${n.toFixed(1)})`,
    });
    (s.appendChild(Ft("circle", { r: 5, class: "fx-ring" })),
      r === "fail" &&
        s.appendChild(
          Ft("path", {
            d: "M-3.6,-3.6 L3.6,3.6 M3.6,-3.6 L-3.6,3.6",
            class: "fx-x",
          }),
        ),
      this.layer.appendChild(s),
      setTimeout(() => s.remove(), 700));
  }
  tick(t, n, arrived) {
    for (const s of this.flows) {
      if (s.wait > 0) {
        s.wait -= t;
        continue;
      }
      s.acc += t * (s.rate ?? 0.7) * this.speedMul;
      const i = s.max ?? 14;
      for (; s.acc >= 1; )
        ((s.acc -= 1),
          this.list.filter((l) => l.key === s.key && !l.dying).length < i &&
            this.spawn(s));
    }
    const r = [];
    for (const s of this.list) {
      if (s.dying) {
        if (((s.alpha -= t * 4), s.alpha <= 0)) {
          s.el.remove();
          continue;
        }
        ((s.el.style.opacity = s.alpha), r.push(s));
        continue;
      }
      s.alpha = Math.min(1, s.alpha + t * 5);
      const i = s.flow;
      if (s.dwell > 0) {
        ((s.dwell -= t), (s.el.style.opacity = s.alpha), r.push(s));
        continue;
      }
      let l = n(s.path[s.seg], s.path[s.seg + 1]);
      if (!l) {
        s.el.remove();
        continue;
      }
      let o = Tl(l);
      s.d += t * 150 * (i.speed ?? 1) * this.speedMul;
      let u = !1;
      for (; s.d >= o; ) {
        if (((s.d -= o), s.seg++, s.seg >= s.path.length - 1)) {
          u = !0;
          break;
        }
        const payload = !s.back && i.outputs?.[s.seg - 1];
        if (payload) {
          s.el.remove();
          s.kind = payload.kind;
          s.el = this.makeEl(payload.kind, payload.label);
        }
        if (((l = n(s.path[s.seg], s.path[s.seg + 1])), !l)) break;
        o = Tl(l);
      }
      if (!l) {
        s.el.remove();
        continue;
      }
      if (u) {
        const m = l[l.length - 1];
        if (i.fail && !s.back && Math.random() < i.fail) {
          (this.burst(m.x, m.y - 7, "fail"), s.el.remove());
          continue;
        }
        if (i.back && !s.back) {
          ((s.back = !0),
            (s.path = [...s.path].reverse()),
            (s.seg = 0),
            (s.d = 0),
            (s.dwell = i.hold ?? 0.35));
          const f = i.backKind || "resp",
            h = i.backLabel;
          (s.el.remove(), (s.el = this.makeEl(f, h)), (s.el.style.opacity = 0));
          const y = n(s.path[0], s.path[1]);
          (y &&
            s.el.setAttribute(
              "transform",
              `translate(${y[0].x.toFixed(1)} ${(y[0].y - 7).toFixed(1)})`,
            ),
            r.push(s));
          continue;
        }
        i.onArrival?.();
        if (i.arrivalText) arrived(s.path[s.path.length - 1], i.arrivalText);
        (this.burst(m.x, m.y - 7, s.back ? i.backKind || "resp" : s.kind),
          s.el.remove());
        continue;
      }
      const d = Qd(l, s.d);
      (s.el.setAttribute(
        "transform",
        `translate(${d.x.toFixed(1)} ${(d.y - 7).toFixed(1)})`,
      ),
        (s.el.style.opacity = s.alpha),
        r.push(s));
    }
    this.list = r;
  }
}
const Ph = 0.85,
  ts = 0.45,
  Th = 0.8,
  lu = [0.26, 0.82],
  ns = { yaw: 0, tilt: 0.5 },
  Ti = Math.PI * 2,
  au = (e) => (((e % Ti) + Ti + Math.PI) % Ti) - Math.PI,
  Ii = (e) => (e.look === "flat" ? Xo(0, 0.5) : Xo(e.view.yaw, e.view.tilt));
function Ih(e, t, n) {
  const r = n.x - t.x,
    s = n.y - t.y,
    i = r * r + s * s || 1,
    l = Math.max(0, Math.min(1, ((e.x - t.x) * r + (e.y - t.y) * s) / i));
  return Math.hypot(e.x - (t.x + l * r), e.y - (t.y + l * s));
}
function ou(e, t, n) {
  const r = e.look === "flat" ? Gd : qd,
    s = H(0, 0),
    i = H(1, 0),
    l = Math.hypot(i.x - s.x, i.y - s.y) * 1.1,
    o = [];
  for (const f of e.ents.values())
    f !== t &&
      f !== n &&
      f.target === 1 &&
      f.ap > 0.05 &&
      o.push(H(f.tx, f.ty));
  const u = (f) => o.some((h) => f.slice(1).some((y, c) => Ih(h, f[c], y) < l)),
    d = r(t, n, "xy");
  if (d.length < 3 || !u(d)) return d;
  const m = r(t, n, "yx");
  return u(m) ? d : m;
}
function uu(e, t) {
  const [n, r] = t ? [e[e.length - 1], e[e.length - 2]] : [e[0], e[1]],
    s = Math.hypot(r.x - n.x, r.y - n.y) || 1;
  return { x: (r.x - n.x) / s, y: (r.y - n.y) / s };
}
function cu(e, t, n, r) {
  const s = e.look === "flat" ? Gd : qd;
  if (r) return s(t, n, r);
  const i = ou(e, t, n);
  if (i.length < 3) return i;
  for (const l of e.links.values()) {
    if (l.target !== 1 || l.d.route) continue;
    const o = e.ents.get(l.d.a),
      u = e.ents.get(l.d.b);
    if (!o || !u || (o === t && u === n) || (o === n && u === t)) continue;
    const d = o === t || u === t ? t : o === n || u === n ? n : null;
    if (!d) continue;
    const m = ou(e, o, u),
      f = uu(i, d === t ? 0 : 1),
      h = uu(m, d === o ? 0 : 1);
    if (f.x * h.x + f.y * h.y > 0.995) return s(t, n, "straight");
  }
  return i;
}
function Dh(e) {
  const t = e.lines || [],
    n = Math.max(
      (e.title || "").length * 6.6,
      ...t.map((r) => r.length * 6.75),
      60,
    );
  return {
    w: Math.min(360, n + 26),
    h: (e.title ? 26 : 10) + t.length * 15.5 + 8,
  };
}
function Xd({ scene: e, speed: t = 1, look: n = "flat", fitContent = false }) {
  const r = C.useRef(null),
    s = C.useRef(null),
    i = C.useRef(null),
    l = C.useRef(null),
    o = C.useRef(null),
    u = C.useRef(null),
    [, d] = C.useReducer((c) => c + 1, 0),
    m = C.useRef({
      ents: new Map(),
      links: new Map(),
      notes: new Map(),
      zones: new Map(),
      cam: null,
      camT: null,
      dirty: !0,
      view: { ...ns },
      viewT: { ...ns },
    });
  ((m.current.fitContent = fitContent), (m.current.look = n),
    Ii(m.current),
    C.useEffect(() => {
      m.current.dirty = !0;
    }, [n]),
    C.useEffect(() => {
      const c = m.current;
      let x = 0;
      const M = new Set();
      for (const [p, v] of Object.entries(e.ents)) {
        M.add(p);
        const [w, k] = v.at || [0, 0],
          j = c.ents.get(p);
        j
          ? ((j.d = v),
            (j.target = 1),
            (j.tx !== w || j.ty !== k) &&
              Object.assign(j, {
                fx: j.gx,
                fy: j.gy,
                tx: w,
                ty: k,
                t: 0,
                mdelay: 0.2,
              }))
          : c.ents.set(p, {
              d: v,
              gx: w,
              gy: k,
              fx: w,
              fy: k,
              tx: w,
              ty: k,
              t: 1,
              mdelay: 0,
              ap: 0,
              fall: 0,
              target: 1,
              delay: 0.3 + x++ * 0.12,
            });
      }
      for (const [p, v] of c.ents)
        M.has(p) || Object.assign(v, { target: 0, delay: 0 });
      const g = (p, v, w, k, j) => {
        const E = new Set();
        let L = 0;
        for (const A of v) {
          const b = w(A);
          E.add(b);
          const F = p.get(b);
          F
            ? Object.assign(F, { d: A, target: 1 })
            : p.set(b, { d: A, ap: 0, target: 1, delay: k + L++ * j });
        }
        for (const [A, b] of p)
          E.has(A) || Object.assign(b, { target: 0, delay: 0 });
      };
      (g(c.links, Object.values(e.links), (p) => p.id, 0.7, 0.06),
        g(c.notes, e.notes, (p) => p.key, 1.05, 0.22),
        g(c.zones, e.zones, (p) => p.key, 0.05, 0.1),
        u.current && u.current.setFlows(e.flows),
        (c.user = { z: 1, px: 0, py: 0 }),
        (c.dirty = !0));
    }, [e]));
  const f = () => {
    const c = m.current;
    ((c.user = { z: 1, px: 0, py: 0 }),
      (c.viewT = { yaw: c.view.yaw - au(c.view.yaw), tilt: ns.tilt }),
      (c.dirty = !0));
  };
  (C.useEffect(() => {
    const c = r.current,
      x = m.current;
    x.user = x.user || { z: 1, px: 0, py: 0 };
    const M = () => (x.cam ? x.cam[2] / Math.max(1, c.clientWidth) : 1),
      g = (T) => {
        (T.preventDefault(),
          (x.user.z = Math.max(
            1,
            Math.min(4, x.user.z * Math.exp(-T.deltaY * 0.0015)),
          )),
          x.user.z === 1 && (x.user.px = x.user.py = 0));
      },
      p = new Map();
    let v = null,
      w = 0;
    const k = () => {
      const [T, R] = [...p.values()];
      return Math.hypot(T.x - R.x, T.y - R.y);
    };
    let j = null;
    const E = (T) => {
        (T.pointerType === "mouse" && T.preventDefault(),
          p.set(T.pointerId, { x: T.clientX, y: T.clientY }));
        const R = T.shiftKey || T.button === 1 || T.button === 2;
        if (
          ((j =
            x.look !== "flat" && !R && p.size === 1
              ? "rotate"
              : R || x.user.z > 1.01
                ? "pan"
                : null),
          T.pointerType === "touch" && p.size === 1)
        ) {
          const z = performance.now();
          (z - w < 300 && (x.user = { z: 1, px: 0, py: 0 }), (w = z));
        }
        (p.size === 2 && (v = { d: k(), z: x.user.z }),
          (p.size === 2 || j) &&
            (c.setPointerCapture(T.pointerId), c.classList.add("is-dragging")));
      },
      L = (T) => {
        const R = p.get(T.pointerId);
        if (!R) return;
        const z = { x: T.clientX, y: T.clientY };
        if ((p.set(T.pointerId, z), p.size === 2 && v)) {
          ((x.user.z = Math.max(
            1,
            Math.min(4, (v.z * k()) / Math.max(1, v.d)),
          )),
            x.user.z === 1 && (x.user.px = x.user.py = 0));
          return;
        }
        if (p.size === 1 && j === "rotate")
          ((x.viewT.yaw += (z.x - R.x) * 0.009),
            (x.viewT.tilt = Math.max(
              lu[0],
              Math.min(lu[1], x.viewT.tilt - (z.y - R.y) * 0.0025),
            )),
            (x.rotating = !0),
            (x.dirty = !0));
        else if (p.size === 1 && j === "pan") {
          const P = M();
          ((x.user.px -= (z.x - R.x) * P), (x.user.py -= (z.y - R.y) * P));
        }
      },
      A = (T) => {
        (p.delete(T.pointerId),
          p.size < 2 && (v = null),
          p.size === 0 &&
            (c.classList.remove("is-dragging"), (j = null), (x.rotating = !1)));
      },
      b = () => f(),
      F = (T) => T.preventDefault(),
      D = (T) => x.look !== "flat" && T.preventDefault();
    return (
      c.addEventListener("wheel", g, { passive: !1 }),
      c.addEventListener("pointerdown", E),
      c.addEventListener("pointermove", L),
      c.addEventListener("pointerup", A),
      c.addEventListener("pointercancel", A),
      c.addEventListener("dblclick", b),
      c.addEventListener("contextmenu", D),
      c.addEventListener("mousedown", F),
      () => {
        (c.removeEventListener("mousedown", F),
          c.removeEventListener("contextmenu", D),
          c.removeEventListener("wheel", g),
          c.removeEventListener("pointerdown", E),
          c.removeEventListener("pointermove", L),
          c.removeEventListener("pointerup", A),
          c.removeEventListener("pointercancel", A),
          c.removeEventListener("dblclick", b));
      }
    );
  }, []),
    C.useEffect(() => {
      u.current && (u.current.speedMul = t);
    }, [t]),
    C.useEffect(() => {
      const c = m.current;
      ((u.current = new zh(s.current)), u.current.setFlows(e.flows));
      let x,
        M = performance.now();
      const g = (v, w) => {
          const k = c.links.get(Id(v, w)),
            j = c.ents.get(v),
            E = c.ents.get(w);
          if (!k || !j || !E || k.target === 0 || k.ap < 0.6) return null;
          const L = k.d.a === v ? j : E,
            A = k.d.a === v ? E : j,
            b = cu(c, L, A, k.d.route);
          return k.d.a === v ? b : b.reverse();
        },
        p = (v) => {
          var T;
          const w = Math.min(0.05, (v - M) / 1e3);
          M = v;
          const k = c.view,
            j = c.viewT,
            E =
              Math.abs(j.yaw - k.yaw) > 1e-4 ||
              Math.abs(j.tilt - k.tilt) > 1e-4;
          if (E) {
            const R = 1 - Math.exp(-w * 14);
            ((k.yaw += (j.yaw - k.yaw) * R), (k.tilt += (j.tilt - k.tilt) * R));
          }
          Ii(c);
          let L = c.dirty || E;
          c.dirty = !1;
          for (const [R, z] of c.ents) {
            if (z.delay > 0) {
              ((z.delay -= w), (L = !0));
              continue;
            }
            if (
              (z.fall < 1 &&
                z.target === 1 &&
                ((z.fall = Math.min(1, z.fall + w / Th)), (L = !0)),
              z.ap !== z.target &&
                ((z.ap =
                  z.target > z.ap
                    ? Math.min(1, z.ap + w / ts)
                    : Math.max(0, z.ap - w / (ts * 0.7))),
                (L = !0),
                z.ap === 0 && z.target === 0 && c.ents.delete(R)),
              z.t < 1)
            ) {
              if (z.mdelay > 0) z.mdelay -= w;
              else {
                z.t = Math.min(1, z.t + w / Ph);
                const P = bn(z.t);
                ((z.gx = z.fx + (z.tx - z.fx) * P),
                  (z.gy = z.fy + (z.ty - z.fy) * P));
              }
              L = !0;
            }
          }
          for (const R of [c.links, c.notes, c.zones])
            for (const [z, P] of R) {
              if (P.delay > 0) {
                ((P.delay -= w), (L = !0));
                continue;
              }
              P.ap !== P.target &&
                ((P.ap =
                  P.target > P.ap
                    ? Math.min(1, P.ap + w / ts)
                    : Math.max(0, P.ap - w / (ts * 0.6))),
                (L = !0),
                P.ap === 0 && P.target === 0 && R.delete(z));
            }
          const A = r.current;
          A && A.clientHeight && (c.aspect = A.clientWidth / A.clientHeight);
          let b = Oh(c);
          if (b && c.user && (c.user.z !== 1 || c.user.px || c.user.py)) {
            const { z: R, px: z, py: P } = c.user,
              V = b[0] + b[2] / 2 + z,
              N = b[1] + b[3] / 2 + P;
            b = [V - b[2] / R / 2, N - b[3] / R / 2, b[2] / R, b[3] / R];
          }
          if (b) {
            c.cam || (c.cam = b);
            const R = 1 - Math.exp(-w * (c.rotating || E ? 7 : 3.4)),
              z = c.cam;
            let P = !1;
            for (let V = 0; V < 4; V++) {
              const N = z[V] + (b[V] - z[V]) * R;
              (Math.abs(N - z[V]) > 0.05 && (P = !0), (z[V] = N));
            }
            if (P || L) {
              const V = `${z[0].toFixed(1)} ${z[1].toFixed(1)} ${z[2].toFixed(1)} ${z[3].toFixed(1)}`;
              (T = r.current) == null || T.setAttribute("viewBox", V);
              for (const N of [i.current, l.current])
                N &&
                  (N.setAttribute("x", z[0] - z[2]),
                  N.setAttribute("y", z[1] - z[3]),
                  N.setAttribute("width", z[2] * 3),
                  N.setAttribute("height", z[3] * 3));
            }
          }
          const D =
            (c.look !== "flat" &&
              (Math.abs(au(j.yaw)) > 0.02 ||
                Math.abs(j.tilt - ns.tilt) > 0.01)) ||
            c.user.z > 1.01 ||
            Math.abs(c.user.px) > 1 ||
            Math.abs(c.user.py) > 1;
          (o.current && o.current.hidden === D && (o.current.hidden = !D),
            u.current.tick(w, g, (id, tag) => {
              const node = c.ents.get(id);
              if (node && node.d.tag !== tag) {
                node.d = { ...node.d, tag };
                c.dirty = true;
              }
            }),
            L && d(),
            (x = requestAnimationFrame(p)));
        };
      return (
        (x = requestAnimationFrame(p)),
        () => {
          (cancelAnimationFrame(x), u.current.clear());
        }
      );
    }, []));
  const h = m.current;
  Ii(h);
  const y = [...h.ents.entries()].sort(
    (c, x) => Jo(c[1].gx, c[1].gy) - Jo(x[1].gx, x[1].gy) || c[1].gx - x[1].gx,
  );
  return a.jsxs(a.Fragment, {
    children: [
      a.jsxs("button", {
        ref: o,
        type: "button",
        className: "viewreset",
        hidden: !0,
        onClick: f,
        title: "Back to the starting view (or double-click the scene)",
        children: [
          a.jsxs("svg", {
            viewBox: "0 0 16 16",
            "aria-hidden": "true",
            children: [
              a.jsx("path", { d: "M3.2 6.2A5 5 0 1 1 3 9.5" }),
              a.jsx("path", { d: "M3 2.6v3.8h3.8" }),
            ],
          }),
          "Reset view",
        ],
      }),
      a.jsxs("svg", {
        ref: r,
        className: "stage__svg",
        viewBox: "-400 -250 800 500",
        preserveAspectRatio: "xMidYMid meet",
        children: [
          a.jsx("defs", {
            children: a.jsxs("radialGradient", {
              id: "vignette",
              cx: "0.5",
              cy: "0.5",
              r: "0.5",
              children: [
                a.jsx("stop", { offset: "0.22", className: "vig-0" }),
                a.jsx("stop", { offset: "0.62", className: "vig-1" }),
              ],
            }),
          }),
          a.jsx("rect", {
            ref: l,
            x: -3e3,
            y: -3e3,
            width: 6e3,
            height: 6e3,
            fill: "url(#vignette)",
          }),
          a.jsx("g", {
            className: "layer-zones",
            children: [...h.zones.values()].map((c) =>
              a.jsx(du, { z: c.d, ap: c.ap, part: "floor", M: h }, c.d.key),
            ),
          }),
          a.jsx("g", {
            className: "layer-links",
            children: [...h.links.values()].map((c) => {
              const x = h.ents.get(c.d.a),
                M = h.ents.get(c.d.b);
              return !x || !M
                ? null
                : a.jsx(
                    Fh,
                    {
                      l: c.d,
                      p: cu(h, x, M, c.d.route),
                      ap: Math.min(c.ap, x.ap, M.ap),
                      look: n,
                    },
                    c.d.id,
                  );
            }),
          }),
          a.jsx("g", { className: "layer-packets", ref: s }),
          a.jsx("g", {
            className: "layer-ents",
            children: y.map(([c, x]) => {
              const M = H(x.gx, x.gy);
              return a.jsx(
                iu,
                {
                  d: x.d,
                  x: M.x,
                  y: M.y,
                  ap: bn(x.ap),
                  fall: x.fall ?? 1,
                  look: n,
                },
                c,
              );
            }),
          }),
          a.jsx("g", {
            className: "layer-over",
            children: y.map(([c, x]) => {
              const M = H(x.gx, x.gy);
              return a.jsx(
                iu,
                {
                  d: x.d,
                  x: M.x,
                  y: M.y,
                  ap: bn(x.ap),
                  fall: x.fall ?? 1,
                  part: "over",
                  look: n,
                },
                c,
              );
            }),
          }),
          a.jsx("g", {
            className: "layer-zone-labels",
            children: [...h.zones.values()].map((c) =>
              a.jsx(du, { z: c.d, ap: c.ap, part: "label", M: h }, c.d.key),
            ),
          }),
          a.jsx("g", {
            className: "layer-notes",
            children: [...h.notes.values()].map((c) =>
              a.jsx(Rh, { n: c.d, ap: c.ap, M: h }, c.d.key),
            ),
          }),
        ],
      }),
    ],
  });
}
function Oh(e) {
  let t = 1 / 0,
    n = 1 / 0,
    r = -1 / 0,
    s = -1 / 0;
  const i = (h, y, c, x) => {
    ((t = Math.min(t, h)),
      (n = Math.min(n, y)),
      (r = Math.max(r, c)),
      (s = Math.max(s, x)));
  };
  for (const h of e.ents.values()) {
    if (h.target === 0) continue;
    const y = H(h.tx, h.ty),
      c = Ia(h.d, e.look);
    i(y.x + c.l, y.y + c.t, y.x + c.r, y.y + c.b);
  }
  for (const h of e.zones.values()) {
    if (h.target === 0) continue;
    if (e.look === "flat") {
      const p = ef(h.d, e, !0).box;
      i(p.x, p.y, p.x + p.w, p.y + p.h);
      continue;
    }
    const [y, c] = h.d.from,
      [x, M] = h.d.to,
      g = [H(y, c), H(x, c), H(x, M), H(y, M)];
    for (const p of g) i(p.x, p.y - 20, p.x, p.y);
  }
  for (const h of e.notes.values()) {
    if (h.target === 0) continue;
    const y = Jd(h.d, e, !0);
    y && i(y.x, y.y, y.x + y.w, y.y + y.h);
  }
  if (!isFinite(t)) return null;
  const l = e.fitContent ? 20 : 34;
  ((t -= l), (n -= l), (r += l), (s += l));
  let o = r - t,
    u = s - n;
  const d = (e.aspect || 1.6) < 1.1,
    m = e.fitContent ? 320 : d ? 380 : 720,
    f = e.fitContent ? 245 : d ? 360 : 440;
  return (
    o < m && ((t -= (m - o) / 2), (o = m)),
    u < f && ((n -= (f - u) / 2), (u = f)),
    [t, n, o, u]
  );
}
function Jd(e, t, n) {
  const { w: r, h: s } = Dh(e);
  let i, l, o;
  if (e.at) {
    const h = t.ents.get(e.at);
    if (!h) return null;
    const y = n ? H(h.tx, h.ty) : H(h.gx, h.gy);
    ((i = y.x), (l = y.y), (o = Ia(h.d, t.look)));
  } else if (e.xy) {
    const h = H(e.xy[0], e.xy[1]);
    return {
      x: h.x - r / 2 + (e.dx || 0),
      y: h.y - s / 2 + (e.dy || 0),
      w: r,
      h: s,
      lead: null,
    };
  } else return null;
  const u = e.side || "up";
  let d, m, f;
  return (
    u === "up"
      ? ((d = i - r / 2),
        (m = l + o.t - s - 14),
        (f = { x1: i, y1: m + s, x2: i, y2: l + o.t + 6 }))
      : u === "down"
        ? ((d = i - r / 2), (m = l + o.b + 8), (f = null))
        : u === "right"
          ? ((d = i + o.r + 26),
            (m = l + (o.t + 0) / 2 - s / 2),
            (f = { x1: d, y1: m + s / 2, x2: i + o.r * 0.6, y2: l + o.t / 2 }))
          : ((d = i + o.l - 26 - r),
            (m = l + o.t / 2 - s / 2),
            (f = {
              x1: d + r,
              y1: m + s / 2,
              x2: i + o.l * 0.6,
              y2: l + o.t / 2,
            })),
    (d += e.dx || 0),
    (m += e.dy || 0),
    f && ((f.x1 += e.dx || 0), (f.y1 += e.dy || 0)),
    { x: d, y: m, w: r, h: s, lead: f }
  );
}
function Rh({ n: e, ap: t, M: n }) {
  const r = Jd(e, n, !1);
  if (!r) return null;
  const s = bn(t),
    { x: i, y: l, w: o, h: u, lead: d } = r;
  return a.jsxs("g", {
    className: `note note--${e.tone || "plain"}`,
    opacity: s,
    transform: `translate(0 ${((1 - s) * 10).toFixed(1)})`,
    children: [
      d &&
        a.jsx("line", {
          className: "note__lead",
          x1: d.x1,
          y1: d.y1,
          x2: d.x2,
          y2: d.y2,
        }),
      a.jsx("rect", {
        className: "note__shadow",
        x: i + 2,
        y: l + 3,
        width: o,
        height: u,
        rx: 9,
      }),
      a.jsx("rect", {
        className: "note__card",
        x: i,
        y: l,
        width: o,
        height: u,
        rx: 9,
      }),
      e.title &&
        a.jsxs(a.Fragment, {
          children: [
            a.jsx("rect", {
              className: "note__head",
              x: i,
              y: l,
              width: o,
              height: 20,
              rx: 9,
            }),
            a.jsx("rect", {
              className: "note__head",
              x: i,
              y: l + 10,
              width: o,
              height: 10,
            }),
            a.jsx("line", {
              className: "note__rule",
              x1: i,
              y1: l + 20,
              x2: i + o,
              y2: l + 20,
            }),
            a.jsx("text", {
              className: "note__title",
              x: i + 11,
              y: l + 14,
              children: e.title,
            }),
          ],
        }),
      (e.lines || []).map((m, f) =>
        a.jsx(
          "text",
          {
            className: `note__line ${$h(m)}`,
            x: i + 12,
            y: l + (e.title ? 37 : 22) + f * 15.5,
            children: m,
          },
          f,
        ),
      ),
    ],
  });
}
const $h = (e) =>
  e.startsWith("+")
    ? "is-add"
    : e.startsWith("!")
      ? "is-warn"
      : e.startsWith("//") || e.startsWith("#")
        ? "is-dim"
        : "";
function Fh({ l: e, p: t, ap: n, look: r }) {
  let s = t
    .map((u, d) => `${d ? "L" : "M"}${u.x.toFixed(1)},${u.y.toFixed(1)}`)
    .join(" ");
  if (r === "flat" && t.length === 3) {
    const [u, d, m] = t,
      f = Math.min(
        16,
        Math.hypot(d.x - u.x, d.y - u.y) / 2,
        Math.hypot(m.x - d.x, m.y - d.y) / 2,
      ),
      h = { x: Math.sign(d.x - u.x), y: Math.sign(d.y - u.y) },
      y = { x: Math.sign(m.x - d.x), y: Math.sign(m.y - d.y) },
      c = { x: d.x - h.x * f, y: d.y - h.y * f },
      x = { x: d.x + y.x * f, y: d.y + y.y * f };
    s = `M${u.x.toFixed(1)},${u.y.toFixed(1)} L${c.x.toFixed(1)},${c.y.toFixed(1)} Q${d.x.toFixed(1)},${d.y.toFixed(1)} ${x.x.toFixed(1)},${x.y.toFixed(1)} L${m.x.toFixed(1)},${m.y.toFixed(1)}`;
  }
  const i = bn(n),
    l = Tl(t),
    o = Qd(t, l / 2);
  return a.jsxs("g", {
    className: `link ${e.dashed ? "link--dashed" : ""} link--${e.tone || "plain"}`,
    opacity: e.dashed ? i : 1,
    children: [
      a.jsx("path", {
        className: "link__under",
        d: s,
        strokeDasharray: e.dashed ? void 0 : `${(l * i).toFixed(1)} ${l + 10}`,
      }),
      a.jsx("path", {
        className: "link__line",
        d: s,
        strokeDasharray: e.dashed ? "6 6" : `${(l * i).toFixed(1)} ${l + 10}`,
      }),
      e.label &&
        i > 0.9 &&
        a.jsxs("g", {
          className: "link__label",
          transform: `translate(${o.x.toFixed(1)} ${(o.y + 1).toFixed(1)})`,
          children: [
            a.jsx("rect", {
              x: -(e.label.length * 6.1 + 12) / 2,
              y: -8.5,
              width: e.label.length * 6.1 + 12,
              height: 17,
              rx: 4,
            }),
            a.jsx("text", { y: 3.5, children: e.label }),
          ],
        }),
    ],
  });
}
function Vh(e) {
  const t = [...e].sort((i, l) => i.x - l.x || i.y - l.y);
  if (t.length < 3) return t;
  const n = (i, l, o) => (l.x - i.x) * (o.y - i.y) - (l.y - i.y) * (o.x - i.x),
    r = [],
    s = [];
  for (const i of t) {
    for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], i) <= 0; )
      r.pop();
    r.push(i);
  }
  for (let i = t.length - 1; i >= 0; i--) {
    const l = t[i];
    for (; s.length >= 2 && n(s[s.length - 2], s[s.length - 1], l) <= 0; )
      s.pop();
    s.push(l);
  }
  return r.slice(0, -1).concat(s.slice(0, -1));
}
function Bh(e, t = 18) {
  const n = e.length;
  if (n < 3) return "";
  let r = "";
  for (let s = 0; s < n; s++) {
    const i = e[(s - 1 + n) % n],
      l = e[s],
      o = e[(s + 1) % n],
      u = Math.hypot(l.x - i.x, l.y - i.y) || 1,
      d = Math.hypot(o.x - l.x, o.y - l.y) || 1,
      m = Math.min(t, u / 2),
      f = Math.min(t, d / 2),
      h = { x: l.x + ((i.x - l.x) / u) * m, y: l.y + ((i.y - l.y) / u) * m },
      y = { x: l.x + ((o.x - l.x) / d) * f, y: l.y + ((o.y - l.y) / d) * f };
    r += `${s ? "L" : "M"}${h.x.toFixed(1)},${h.y.toFixed(1)} Q${l.x.toFixed(1)},${l.y.toFixed(1)} ${y.x.toFixed(1)},${y.y.toFixed(1)} `;
  }
  return r + "Z";
}
function ef(e, t, n) {
  const [r, s] = e.from,
    [i, l] = e.to,
    o = [Math.min(r, i), Math.min(s, l)],
    u = [Math.max(r, i), Math.max(s, l)],
    d = [];
  for (const c of t.ents.values()) {
    if (c.target === 0) continue;
    const x = n ? c.tx : c.gx,
      M = n ? c.ty : c.gy;
    if (x < o[0] || x > u[0] || M < o[1] || M > u[1]) continue;
    const g = H(x, M),
      p = Ia(c.d, "flat"),
      v = 14;
    d.push(
      { x: g.x + p.l - v, y: g.y + p.t - v - 12 },
      { x: g.x + p.r + v, y: g.y + p.t - v - 12 },
      { x: g.x + p.r + v, y: g.y + p.b + v - 6 },
      { x: g.x + p.l - v, y: g.y + p.b + v - 6 },
    );
  }
  if (!d.length)
    for (const [c, x] of [
      [r, s],
      [i, s],
      [i, l],
      [r, l],
    ])
      d.push(H(c, x));
  const m = Vh(d),
    f = m.reduce(
      (c, x) =>
        x.y < c.y - 0.5 || (Math.abs(x.y - c.y) <= 0.5 && x.x < c.x) ? x : c,
      m[0],
    ),
    h = m.map((c) => c.x),
    y = m.map((c) => c.y);
  return {
    d: Bh(m, 22),
    label: { x: f.x + 14, y: f.y + 17 },
    box: {
      x: Math.min(...h),
      y: Math.min(...y),
      w: Math.max(...h) - Math.min(...h),
      h: Math.max(...y) - Math.min(...y),
    },
  };
}
function du({ z: e, ap: t, part: n, M: r }) {
  const s = bn(t);
  if (r.look === "flat") {
    const f = ef(e, r, !1);
    return a.jsxs("g", {
      className: `zone zone--flat zone--${e.tone || "blue"} ${e.dashed === !1 ? "" : "zone--dashed"}`,
      opacity: s,
      children: [
        n === "floor" && a.jsx("path", { d: f.d }),
        n === "label" &&
          e.label &&
          a.jsx("text", {
            x: f.label.x,
            y: f.label.y,
            className: "zone__label zone__label--flat",
            children: e.label,
          }),
      ],
    });
  }
  const [i, l] = e.from,
    [o, u] = e.to,
    d = [H(i, l), H(o, l), H(o, u), H(i, u)],
    m = H(i + 0.35, l + 0.35);
  return a.jsxs("g", {
    className: `zone zone--${e.tone || "blue"} ${e.dashed === !1 ? "" : "zone--dashed"}`,
    opacity: s,
    children: [
      n === "floor" &&
        a.jsx("polygon", {
          points: d.map((f) => `${f.x.toFixed(1)},${f.y.toFixed(1)}`).join(" "),
        }),
      n === "label" &&
        e.label &&
        a.jsx("text", {
          x: m.x,
          y: m.y + 14,
          className: "zone__label",
          children: e.label,
        }),
    ],
  });
}
const Hh = {
  setup: "flag",
  concept: "sparkle",
  problem: "bolt",
  solution: "check",
  flow: "repeat",
  tradeoff: "scale",
  recap: "list",
};
function Uh(e, t) {
  if (e == null) return "—";
  if (typeof e == "string") return e;
  const n = (r) =>
    r >= 1e9
      ? (r / 1e9).toFixed(r >= 1e10 ? 0 : 1) + "B"
      : r >= 1e6
        ? (r / 1e6).toFixed(r >= 1e7 ? 0 : 1) + "M"
        : r >= 1e3
          ? (r / 1e3).toFixed(r >= 1e4 ? 0 : 1) + "k"
          : String(Math.round(r * 100) / 100);
  switch (t) {
    case "ms":
      return e >= 1e3 ? (e / 1e3).toFixed(1) + " s" : Math.round(e) + " ms";
    case "usd":
      return "$" + (e < 1 ? e.toFixed(3) : n(e));
    case "pct":
      return Math.round(e) + "%";
    case "num":
      return n(e);
    default:
      return String(e) + (t ? " " + t : "");
  }
}
const Di = {
    restart: a.jsx("path", {
      d: "M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
    full: a.jsx("path", {
      d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
    }),
    unfull: a.jsx("path", {
      d: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
    }),
  },
  Wh = {
    0.75: "Slow",
    0.9: "Relaxed",
    1: "Normal",
    1.15: "Brisk",
    1.3: "Fast",
    1.5: "Fastest",
  };
function Kh({ speed: e, setSpeed: t }) {
  const [n, r] = C.useState(!1),
    s = C.useRef(null);
  return (
    C.useEffect(() => {
      if (!n) return;
      const i = (o) => {
          var u;
          return !((u = s.current) != null && u.contains(o.target)) && r(!1);
        },
        l = (o) => o.key === "Escape" && r(!1);
      return (
        document.addEventListener("pointerdown", i),
        document.addEventListener("keydown", l),
        () => {
          (document.removeEventListener("pointerdown", i),
            document.removeEventListener("keydown", l));
        }
      );
    }, [n]),
    a.jsxs("span", {
      className: "speedmenu",
      ref: s,
      children: [
        a.jsxs(tr, {
          onClick: () => r(!n),
          title: "Narration & animation speed",
          on: n,
          className: "pbtn--text",
          children: [e, "×"],
        }),
        n &&
          a.jsxs("div", {
            className: "speedmenu__pop",
            role: "menu",
            "aria-label": "Narration and animation speed",
            children: [
              a.jsx("div", {
                className: "speedmenu__head",
                children: "Narration & animation speed",
              }),
              Ud.map((i) =>
                a.jsxs(
                  "button",
                  {
                    role: "menuitemradio",
                    "aria-checked": i === e,
                    className: `speedmenu__opt ${i === e ? "is-on" : ""}`,
                    onClick: () => {
                      (t(i), r(!1));
                    },
                    children: [
                      a.jsxs("b", { children: [i, "×"] }),
                      a.jsx("span", { children: Wh[i] }),
                    ],
                  },
                  i,
                ),
              ),
              a.jsx("p", {
                className: "speedmenu__note",
                children:
                  "Scenes move on when the narrator finishes, so the lesson follows the voice.",
              }),
            ],
          }),
      ],
    })
  );
}
function tr({
  onClick: e,
  title: t,
  children: n,
  on: r,
  disabled: s,
  className: i = "",
}) {
  return a.jsx("button", {
    className: `pbtn ${r ? "is-on" : ""} ${i}`,
    onClick: e,
    title: t,
    "aria-label": t,
    disabled: s,
    children: n,
  });
}
function Qh({
  lesson: e,
  scene: t,
  step: n,
  stepIndex: r,
  goStep: s,
  player: i,
  prefs: l,
  setPrefs: o,
  speed: u,
  setSpeed: d,
  onRestart: m,
}) {
  const f = C.useRef(null),
    [h, y] = C.useState(!1),
    c = C.useRef(null),
    {
      playing: x,
      setGuided: M,
      caption: g,
      progress: p,
      voice: v,
      setVoice: w,
      needsTap: k,
    } = i,
    j = e.steps.length;
  (C.useEffect(() => {
    const D = c.current,
      T = D == null ? void 0 : D.querySelector(".step.is-current");
    !D ||
      !T ||
      D.scrollWidth <= D.clientWidth ||
      D.scrollTo({
        left: T.offsetLeft + T.offsetWidth / 2 - D.clientWidth / 2,
        behavior: "smooth",
      });
  }, [r]),
    C.useEffect(() => {
      const D = () => y(!!document.fullscreenElement);
      return (
        document.addEventListener("fullscreenchange", D),
        () => document.removeEventListener("fullscreenchange", D)
      );
    }, []));
  const E = [
      ...new Set(
        ((n == null ? void 0 : n.flows) || []).flatMap((D) => [
          D.kind || "req",
          ...(D.outputs || []).map(payload => payload.kind),
          ...(D.back ? [D.backKind || "resp"] : []),
        ]),
      ),
    ],
    L = { ...Hm, ...(e.legend || {}) },
    A = Et[n.chapter] || Et.concept,
    b = (t == null ? void 0 : t.metrics) || {},
    F = () => {
      var D, T;
      document.fullscreenElement
        ? document.exitFullscreen()
        : (T = (D = f.current) == null ? void 0 : D.requestFullscreen) ==
            null || T.call(D);
    };
  return a.jsxs("section", {
    className: `player ${h ? "is-full" : ""} ${x ? "is-playing" : ""}`,
    ref: f,
    children: [
      a.jsxs("div", {
        className: "screen",
        children: [
          a.jsxs(
            "div",
            {
              className: "screen__head",
              children: [
                a.jsx("span", {
                  className: `chip-ch chip-ch--${A.tone}`,
                  children: A.label,
                }),
                a.jsxs("span", {
                  className: "screen__count",
                  children: ["Scene ", r + 1, " of ", j],
                }),
                a.jsx("h2", { className: "screen__title", children: n.title }),
              ],
            },
            r,
          ),
          (e.metrics || []).length > 0 &&
            a.jsx("div", {
              className: "metrics",
              children: e.metrics.map((D) => {
                const T = b[D.id],
                  [R, z] = Array.isArray(T) ? T : [T, null];
                return a.jsxs(
                  "div",
                  {
                    className: "metric",
                    "data-level": z || "none",
                    children: [
                      a.jsx("span", {
                        className: "metric__label",
                        children: D.label,
                      }),
                      a.jsx("span", {
                        className: "metric__value",
                        children: Uh(R, D.fmt),
                      }),
                    ],
                  },
                  D.id,
                );
              }),
            }),
          a.jsx("div", {
            className: "screen__canvas",
            children: e.id === "image-generation"
              ? a.jsx(DiffusionStage, { diagram: t, scene: r, Stage: Xd, speed: u, look: l.look })
              : t && (e.company
                ? a.jsx(CompanyFlowStage, {lesson:e,diagram:t,scene:r,Stage:Xd,speed:u,look:l.look})
                : a.jsx(Xd, { scene: t, speed: u, look: l.look })),
          }),
          E.length > 0 &&
            a.jsx("div", {
              className: "legend",
              children: E.map((D) =>
                a.jsxs(
                  "span",
                  {
                    children: [
                      a.jsx("i", { className: `lg-dot pkt-c--${D}` }),
                      L[D] || D,
                    ],
                  },
                  D,
                ),
              ),
            }),
          a.jsx("div", {
            className: "zoom-hint",
            children:
              l.look === "flat"
                ? "scroll to zoom · drag to pan · double-click to reset"
                : "drag to rotate · shift-drag to pan · scroll to zoom · double-click to reset",
          }),
          x &&
            v &&
            k &&
            a.jsxs("div", {
              className: "taphint",
              "aria-live": "polite",
              children: [
                a.jsxs("svg", {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true",
                  children: [
                    a.jsx("path", {
                      d: "M4 9h4l5-4v14l-5-4H4z",
                      fill: "currentColor",
                    }),
                    a.jsx("path", {
                      d: "M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                    }),
                  ],
                }),
                "Tap anywhere to hear the narration",
              ],
            }),
          x &&
            !e.company && l.captions &&
            g &&
            a.jsx(
              "div",
              {
                className: "caption",
                children: a.jsx("span", { children: g }),
              },
              g,
            ),
        ],
      }),
      a.jsxs("div", {
        className: "controls",
        children: [
          a.jsx("div", {
            className: "stepper",
            ref: c,
            children: a.jsxs("ol", {
              className: "stepper__list",
              style: { "--n": j },
              children: [
                a.jsx("li", {
                  className: "stepper__track",
                  "aria-hidden": "true",
                  children: a.jsx("span", {
                    className: "stepper__fill",
                    style: {
                      width: `${j > 1 ? Math.min(1, (r + (x ? p : 0)) / (j - 1)) * 100 : 100}%`,
                    },
                  }),
                }),
                e.steps.map((D, T) => {
                  const R = Et[D.chapter] || Et.concept,
                    z = T === r;
                  return a.jsx(
                    "li",
                    {
                      children: a.jsxs("button", {
                        className: `step tone--${R.tone} ${z ? "is-current" : ""} ${T < r ? "is-done" : ""}`,
                        style: z ? { "--p": x ? p : 0 } : void 0,
                        onClick: () => s(T),
                        title: `${R.label}: ${D.title}`,
                        "aria-current": z ? "step" : void 0,
                        children: [
                          a.jsx("span", {
                            className: "step__node",
                            children: a.jsx("svg", {
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true",
                              children: a.jsx("path", {
                                d: It[Hh[D.chapter] || "sparkle"],
                              }),
                            }),
                          }),
                          a.jsxs("span", {
                            className: "step__label",
                            children: [
                              a.jsx("b", { children: T + 1 }),
                              " ",
                              D.short,
                            ],
                          }),
                        ],
                      }),
                    },
                    T,
                  );
                }),
              ],
            }),
          }),
          a.jsxs("div", {
            className: "controls__row",
            children: [
              a.jsx("button", {
                className: "btn btn--ghost btn--sm",
                onClick: () => s(r - 1),
                disabled: r === 0,
                children: "← Back",
              }),
              a.jsxs("span", {
                className: "controls__scene",
                children: [
                  "Scene ",
                  r + 1,
                  " of ",
                  j,
                  " · ",
                  a.jsx("b", { children: n.short }),
                ],
              }),
              a.jsx("span", { className: "controls__gap" }),
              a.jsxs("button", {
                className: `guide ${x ? "is-on" : ""}`,
                onClick: () => M(!x),
                role: "switch",
                "aria-checked": x,
                title: e.company ? "Advance through the silent animation" : "Guided mode narrates each scene and moves on by itself",
                children: [
                  a.jsx("span", { className: "guide__switch" }),
                  "Guided mode",
                ],
              }),
              a.jsxs("span", {
                className: "controls__tools",
                children: [
                  !e.company && a.jsx(tr, {
                    onClick: () => !ch() && w(!v),
                    title: v ? "Narration voice on" : "Narration voice off",
                    on: v,
                    children: a.jsxs("svg", {
                      width: "16",
                      height: "16",
                      viewBox: "0 0 24 24",
                      children: [
                        a.jsx("path", {
                          d: "M4 9h4l5-4v14l-5-4H4z",
                          fill: "currentColor",
                        }),
                        v
                          ? a.jsx("path", {
                              d: "M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                            })
                          : a.jsx("path", {
                              d: "M16.5 9.5l5 5M21.5 9.5l-5 5",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                            }),
                      ],
                    }),
                  }),
                  !e.company && a.jsx(tr, {
                    onClick: () => o({ captions: !l.captions }),
                    title: "Captions",
                    on: l.captions,
                    className: "pbtn--text",
                    children: "CC",
                  }),
                  a.jsx(Kh, { speed: u, setSpeed: d }),
                  a.jsx(tr, {
                    onClick: m,
                    title: "Start the lesson again",
                    children: a.jsx("svg", {
                      width: "15",
                      height: "15",
                      viewBox: "0 0 24 24",
                      children: Di.restart,
                    }),
                  }),
                  a.jsx(tr, {
                    onClick: F,
                    title: "Full screen",
                    children: a.jsx("svg", {
                      width: "15",
                      height: "15",
                      viewBox: "0 0 24 24",
                      children: h ? Di.unfull : Di.full,
                    }),
                  }),
                ],
              }),
              a.jsx("button", {
                className: "btn btn--primary btn--sm",
                onClick: () => s(r + 1),
                disabled: r === j - 1,
                children: "Next →",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const fu = {
  insight: { label: "Key idea", icon: "◆" },
  tip: { label: "Tip", icon: "✓" },
  warn: { label: "Watch out", icon: "!" },
  azure: { label: "On Azure", icon: "☁" },
  next: { label: "Up next", icon: "→" },
};
function qh({
  lesson: e,
  step: t,
  stepIndex: n,
  goStep: r,
  nextLesson: s,
  go: i,
}) {
  var d, m, f, h, y;
  const l = Et[t.chapter] || Et.concept,
    o = e.steps.length,
    u = n === o - 1;
  return a.jsxs(
    "div",
    {
      className: "explain",
      children: [
        a.jsxs("div", {
          className: "explain__eyebrow",
          children: [
            a.jsx("span", {
              className: `chip-ch chip-ch--${l.tone}`,
              children: l.label,
            }),
            a.jsxs("span", { children: ["Scene ", n + 1, " / ", o] }),
          ],
        }),
        a.jsx("h3", { className: "explain__title", children: t.title }),
        a.jsx("div", {
          className: "explain__body",
          children: (t.body || []).map((c, x) =>
            a.jsx(
              "p",
              {
                style: { animationDelay: `${0.06 + x * 0.08}s` },
                dangerouslySetInnerHTML: { __html: c },
              },
              x,
            ),
          ),
        }),
        e.labNotebook==="uber-pickup" && a.jsx("p",{children:a.jsx("a",{href:"/assets/labs/uber-pickup.ipynb",download:true,children:"Download the pickup notebook"})}),
        e.workbook && a.jsx("p",{children:a.jsx(Workbook,{lesson:e})}),
        t.reading && /^https:\/\/(www\.uber\.com|learn\.microsoft\.com)\//.test(t.reading) && a.jsx("p",{children:a.jsx("a",{href:t.reading,target:"_blank",rel:"noreferrer",children:t.reading.includes("www.uber.com")?"Read Uber Engineering’s account":"Read the Azure deployment guide"})}),
        e.company && a.jsx("p", {children:a.jsx("a",{href:"#/companies/"+e.company.id,children:e.company.name+" business model & Azure lab"})}),
        publishedAI.has(e.id) && a.jsx("a", { href: e.source, target: "_blank", rel: "noreferrer", children: e.company ? "Microsoft Learn" : "Read the source" }),
        t.callout &&
          a.jsxs("div", {
            className: `callout callout--${t.callout.kind || "insight"}`,
            children: [
              a.jsxs("div", {
                className: "callout__head",
                children: [
                  a.jsx("span", {
                    className: "callout__icon",
                    children:
                      (d = fu[t.callout.kind || "insight"]) == null
                        ? void 0
                        : d.icon,
                  }),
                  (m = fu[t.callout.kind || "insight"]) == null
                    ? void 0
                    : m.label,
                ],
              }),
              a.jsx("div", {
                dangerouslySetInnerHTML: { __html: t.callout.text },
              }),
            ],
          }),
        ((f = t.changes) == null ? void 0 : f.length) > 0 &&
          a.jsxs("div", {
            className: "changes",
            children: [
              a.jsx("div", {
                className: "eyebrow",
                children: "What changed in this scene",
              }),
              a.jsx("ul", {
                children: t.changes.map((c, x) => {
                  const M = c[0],
                    g =
                      M === "+"
                        ? "add"
                        : M === "-" || M === "−"
                          ? "del"
                          : "mod";
                  return a.jsxs(
                    "li",
                    {
                      className: `chg chg--${g}`,
                      children: [
                        a.jsx("b", {
                          children: g === "add" ? "+" : g === "del" ? "−" : "~",
                        }),
                        a.jsx("span", {
                          children: c.replace(/^[+~\-−]\s*/, ""),
                        }),
                      ],
                    },
                    x,
                  );
                }),
              }),
            ],
          }),
        n === 0 &&
          ((h = e.goals) == null ? void 0 : h.length) > 0 &&
          a.jsxs("div", {
            className: "goals",
            children: [
              a.jsx("div", {
                className: "eyebrow",
                children: "In this lesson you will",
              }),
              a.jsx("ul", {
                children: e.goals.map((c, x) =>
                  a.jsx(
                    "li",
                    {
                      children: a.jsxs("button", {
                        onClick: () => r(c.step ? c.step - 1 : 0),
                        children: [
                          a.jsx("span", {
                            className: "goals__n",
                            children: c.step || 1,
                          }),
                          c.text,
                        ],
                      }),
                    },
                    x,
                  ),
                ),
              }),
            ],
          }),
        u &&
          ((y = e.takeaways) == null ? void 0 : y.length) > 0 &&
          a.jsxs("div", {
            className: "takeaways",
            children: [
              a.jsx("div", { className: "eyebrow", children: "Takeaways" }),
              a.jsx("ul", {
                children: e.takeaways.map((c, x) =>
                  a.jsx("li", { dangerouslySetInnerHTML: { __html: c } }, x),
                ),
              }),
            ],
          }),
        a.jsxs("div", {
          className: "explain__nav",
          children: [
            a.jsx("button", {
              className: "btn btn--ghost",
              onClick: () => r(n - 1),
              disabled: n === 0,
              children: "← Previous",
            }),
            u
              ? s
                ? a.jsx("button", {
                    className: "btn btn--primary",
                    onClick: () => i(s.id, 0),
                    children: "Next lesson →",
                  })
                : null
              : a.jsx("button", {
                  className: "btn btn--primary",
                  onClick: () => r(n + 1),
                  children: "Next scene →",
                }),
          ],
        }),
        u &&
          s &&
          a.jsxs("div", {
            className: "explain__nextname",
            children: ["Up next: ", s.title],
          }),
        a.jsxs("div", {
          className: "kbd-hint",
          "aria-label": "Keyboard shortcuts",
          children: [
            a.jsxs("span", {
              children: [a.jsx("kbd", { children: "Space" }), " guided mode"],
            }),
            a.jsxs("span", {
              children: [
                a.jsx("kbd", { children: "←" }),
                " ",
                a.jsx("kbd", { children: "→" }),
                " scenes",
              ],
            }),
          ],
        }),
      ],
    },
    `${e.id}-${n}`,
  );
}
function Gh({ lesson: e, stepIndex: t, goStep: n }) {
  return a.jsx("ol", {
    className: "scenes",
    children: e.steps.map((r, s) => {
      const i = Et[r.chapter] || Et.concept;
      return a.jsx(
        "li",
        {
          children: a.jsxs("button", {
            className: `scene ${s === t ? "is-current" : ""} ${s < t ? "is-done" : ""}`,
            onClick: () => n(s),
            children: [
              a.jsx("span", {
                className: `scene__n tone--${i.tone}`,
                children: s < t ? "✓" : s + 1,
              }),
              a.jsxs("span", {
                className: "scene__text",
                children: [
                  a.jsx("b", { children: r.short }),
                  a.jsx("span", { children: r.title }),
                ],
              }),
              a.jsx("span", { className: "scene__ch", children: i.label }),
            ],
          }),
        },
        s,
      );
    }),
  });
}
function Zh(e) {
  const { lesson: t } = e,
    [n, r] = C.useState("explain");
  return (
    C.useEffect(() => r("explain"), [t.id]),
    a.jsxs("aside", {
      className: "panel",
      children: [
        a.jsx("div", {
          className: "tabs",
          role: "tablist",
          children: [
            ["explain", "Explain"],
            ["scenes", `Scenes · ${t.steps.length}`],
          ].map(([s, i]) =>
            a.jsx(
              "button",
              {
                role: "tab",
                "aria-selected": n === s,
                className: `tab ${n === s ? "is-on" : ""}`,
                onClick: () => r(s),
                children: i,
              },
              s,
            ),
          ),
        }),
        a.jsxs("div", {
          className: "panel__body",
          children: [
            n === "explain" && a.jsx(qh, { ...e }),
            n === "scenes" && a.jsx(Gh, { ...e }),
          ],
        }),
      ],
    })
  );
}
function Yh({ current: e, visited: t, go: n }) {
  var d;
  const r = (d = $e.find((m) => m.lessons.includes(e))) == null ? void 0 : d.id,
    [s, i] = C.useState(() => new Set([r || $e[0].id]));
  C.useEffect(() => {
    r && i((m) => new Set(m).add(r));
  }, [r]);
  const l = C.useRef(null),
    o = C.useRef(null),
    u = () => {
      var x, M;
      const m =
          (x = l.current) == null
            ? void 0
            : x.querySelector(".clesson.is-current"),
        f = (M = l.current) == null ? void 0 : M.closest(".sidebar__body");
      if (!m || !f || !f.clientHeight) return !1;
      const h = m.getBoundingClientRect(),
        y = f.getBoundingClientRect(),
        c = f.scrollTop + (h.top - y.top) - (y.height - h.height) / 2;
      return (f.scrollTo({ top: Math.max(0, c), behavior: "smooth" }), !0);
    };
  return (
    C.useEffect(() => {
      if (((o.current = e || null), !e)) return;
      const m = setTimeout(() => u() && (o.current = null), 380);
      return () => clearTimeout(m);
    }, [e]),
    C.useEffect(() => {
      var h;
      const m = (h = l.current) == null ? void 0 : h.closest(".sidebar__body");
      if (!m || typeof ResizeObserver > "u") return;
      const f = new ResizeObserver(() => {
        o.current &&
          m.clientHeight &&
          setTimeout(() => u() && (o.current = null), 50);
      });
      return (f.observe(m), () => f.disconnect());
    }, []),
    a.jsx("div", {
      className: "coursenav",
      ref: l,
      children: an.map((m) => {
        const f = m.modules.flatMap((y) => y.lessons).filter((y) => Y[y]),
          h = f.filter((y) => (t[y] || 0) >= Y[y].stepCount).length;
        return a.jsxs(
          "div",
          {
            className: `ctrack ctrack--${m.id}`,
            children: [
              a.jsxs("div", {
                className: "ctrack__head",
                children: [
                  a.jsx("span", {
                    className: "ctrack__icon",
                    "aria-hidden": "true",
                    children: a.jsx("svg", {
                      viewBox: "0 0 24 24",
                      children: a.jsx("path", { d: m.icon }),
                    }),
                  }),
                  a.jsx("b", { children: m.title }),
                  a.jsxs("small", { children: [h, "/", f.length] }),
                ],
              }),
              m.modules.map((y) => {
                const c = y.lessons.filter((g) => Y[g]),
                  x = c.filter((g) => (t[g] || 0) >= Y[g].stepCount).length,
                  M = s.has(y.id);
                return a.jsxs(
                  "section",
                  {
                    className: `cmod cmod--${y.color} ${M ? "is-open" : ""}`,
                    children: [
                      a.jsxs("button", {
                        className: "cmod__head",
                        onClick: () =>
                          i((g) => {
                            const p = new Set(g);
                            return (
                              p.has(y.id) ? p.delete(y.id) : p.add(y.id),
                              p
                            );
                          }),
                        "aria-expanded": M,
                        children: [
                          a.jsx("span", {
                            className: "cmod__num",
                            children: y.num,
                          }),
                          a.jsxs("span", {
                            className: "cmod__title",
                            children: [
                              y.title,
                              a.jsxs("small", {
                                children: [x, "/", c.length, " complete"],
                              }),
                            ],
                          }),
                          a.jsx("svg", {
                            className: "cmod__chev",
                            width: "12",
                            height: "12",
                            viewBox: "0 0 12 12",
                            "aria-hidden": "true",
                            children: a.jsx("path", {
                              d: "M3 4.5 L6 7.5 L9 4.5",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "1.8",
                              strokeLinecap: "round",
                            }),
                          }),
                        ],
                      }),
                      a.jsx("div", {
                        className: "cmod__body",
                        children: a.jsx("div", {
                          className: "cmod__clip",
                          children: a.jsx("ul", {
                            children: c.map((g) => {
                              const p = Y[g],
                                v = t[g] || 0,
                                w = Math.min(1, v / p.stepCount);
                              return a.jsx(
                                "li",
                                {
                                  children: a.jsxs("button", {
                                    className: `clesson ${e === g ? "is-current" : ""}`,
                                    onClick: () => n(g, 0),
                                    children: [
                                      a.jsx("span", {
                                        className: "ring",
                                        style: { "--p": w },
                                        children: w >= 1 ? "✓" : "",
                                      }),
                                      a.jsx("span", {
                                        className: "clesson__title",
                                        children: p.title,
                                      }),
                                      a.jsxs("span", {
                                        className: "clesson__meta",
                                        children: [p.minutes || 8, "m"],
                                      }),
                                    ],
                                  }),
                                },
                                g,
                              );
                            }),
                          }),
                        }),
                      }),
                    ],
                  },
                  y.id,
                );
              }),
            ],
          },
          m.id,
        );
      }),
    })
  );
}
let br = null,
  Oi = null;
const Xh = () => !!br;
function Jh() {
  return (
    Oi ||
      (Oi = _(() => import("./search-index.js"), []).then(
        (e) => {
          ((br = Object.fromEntries([...e.default.map((t) => [t.id, t]), ...publishedAI])),
            (Il = null));
        },
        (e) => {
          throw ((Oi = null), e);
        },
      )),
    Oi
  );
}
const tf = (e) =>
    String(e || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&[a-z]+;/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  Ht = (e) =>
    tf(e)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[’']/g, ""),
  rs = {
    k8s: "kubernetes",
    kube: "kubernetes",
    vm: "virtual machine",
    vms: "virtual machines",
    db: "database",
    dbs: "databases",
    nosql: "cosmos",
    sql: "sql",
    vnet: "virtual network",
    lb: "load balancer",
    waf: "firewall",
    cdn: "front door",
    iam: "identity",
    aad: "entra",
    "azure ad": "entra",
    secrets: "key vault",
    siem: "sentinel",
    etl: "data factory",
    serverless: "serverless",
    llm: "llm",
    ai: "ai",
    gpt: "openai",
    mcp: "model context protocol",
    rag: "retrieval",
    kafka: "event hubs",
    cache: "redis",
    postgres: "postgresql",
    container: "container",
  };
let Il = null;
function ev() {
  const e = {};
  for (const n of $e) for (const r of n.lessons) e[r] = n;
  const t = (n) =>
    an.find((r) => r.id === ((n == null ? void 0 : n.track) || "ai"));
  return Td()
    .filter((n) => br[n])
    .map((n) => {
      const r = br[n],
        s = e[n],
        i = t(s);
      return {
        id: n,
        lesson: r,
        mod: s,
        track: i,
        title: Ht(r.title),
        head: Ht(
          `${s == null ? void 0 : s.title} ${i == null ? void 0 : i.title}`,
        ),
        summary: Ht(
          `${r.summary} ${(r.takeaways || []).join(" ")} ${(r.goals || []).map((l) => l.text).join(" ")}`,
        ),
        cast: Ht(
          Object.values(r.cast || {})
            .map((l) => `${l.label || ""} ${l.sub || ""}`)
            .join(" "),
        ),
        steps: r.steps.map((l) => {
          var o;
          return {
            title: Ht(`${l.title} ${l.short}`),
            body: Ht(
              `${(l.body || []).join(" ")} ${((o = l.callout) == null ? void 0 : o.text) || ""}`,
            ),
            raw: l,
          };
        }),
      };
    });
}
const tv = (e) => nf(e).flat(),
  nf = (e) => {
    let t = Ht(e);
    for (const [n, r] of Object.entries(rs))
      n.includes(" ") && t.includes(n) && (t = t.replace(n, r));
    return t
      .split(/[^a-z0-9#+.]+/)
      .filter(Boolean)
      .map((n) => (rs[n] && rs[n] !== n ? [n, rs[n]] : [n]));
  },
  nv = (e, t) => {
    if (!e) return 0;
    const n = e.indexOf(t);
    return n < 0
      ? 0
      : n === 0 || /[^a-z0-9]/.test(e[n - 1])
        ? 2
        : t.length >= 4
          ? 1
          : 0;
  };
function rv(e, t = 12) {
  const n = nf(e);
  if (!n.length || !br) return [];
  Il || (Il = ev());
  const r = (i, l) => {
      const u = l.split(" ").map((d) => nv(i, d));
      return u.every(Boolean) ? Math.min(...u) : 0;
    },
    s = [];
  for (const i of Il) {
    let l = 0,
      o = !0,
      u = !0;
    const d = i.steps.map(() => 0);
    for (const c of n) {
      let x = 0,
        M = 0,
        g = 0;
      const p = i.steps.map(() => 0);
      for (const v of c) {
        const w = r(i.title, v);
        ((g = Math.max(g, w)),
          (x = Math.max(
            x,
            12 * w + 5 * r(i.head, v) + 3 * r(i.summary, v) + 2 * r(i.cast, v),
          )),
          i.steps.forEach((k, j) => {
            const E = 4 * r(k.title, v) + r(k.body, v);
            ((p[j] = Math.max(p[j], E)), (M = Math.max(M, E)));
          }));
      }
      if (!x && !M) {
        o = !1;
        break;
      }
      (g || (u = !1), p.forEach((v, w) => (d[w] += v)), (l += x + M));
    }
    if (!o || !l) continue;
    let m = { i: 0, s: 0 };
    d.forEach((c, x) => c > m.s && (m = { i: x, s: c }));
    const f = !u && m.s >= 4,
      h = f ? m.i : 0,
      y = i.lesson.steps[h];
    s.push({
      id: i.id,
      lesson: i.lesson,
      mod: i.mod,
      track: i.track,
      step: h,
      stepTitle: f ? y.title : "",
      snippet: sv(
        f ? tf((y.body || []).join(" ")) : i.lesson.summary,
        n.flat(),
      ),
      score: l + (u ? 20 : 0),
    });
  }
  return s.sort((i, l) => l.score - i.score).slice(0, t);
}
function sv(e, t) {
  const n = e.toLowerCase();
  let r = -1;
  for (const i of t) {
    const l = n.indexOf(i);
    l >= 0 && (r < 0 || l < r) && (r = l);
  }
  if (r < 0 || e.length <= 120)
    return e.length > 120 ? e.slice(0, 117) + "…" : e;
  const s = Math.max(0, r - 40);
  return (s ? "…" : "") + e.slice(s, s + 117).trim() + "…";
}
function iv(e, t) {
  const n = tv(t).filter((s) => s.length > 1);
  if (!n.length) return [{ t: e, m: !1 }];
  const r = new RegExp(
    `(${n.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "ig",
  );
  return String(e)
    .split(r)
    .filter(Boolean)
    .map((s) => ({ t: s, m: n.some((i) => i === s.toLowerCase()) }));
}
typeof window < "u" &&
  window.addEventListener("keydown", (e) => {
    var n, r;
    if (
      e.key !== "/" ||
      ((r = (n = e.target).closest) != null &&
        r.call(n, "input, textarea, select, [contenteditable]"))
    )
      return;
    const t = [...document.querySelectorAll(".search__input")].find(
      (s) => s.offsetParent !== null,
    );
    t && (e.preventDefault(), t.focus());
  });
const Ri = ({ text: e, query: t }) =>
  iv(e, t).map((n, r) =>
    n.m
      ? a.jsx("mark", { children: n.t }, r)
      : a.jsx("span", { children: n.t }, r),
  );
function rf({
  value: e,
  onChange: t,
  onKeyDown: n,
  placeholder: r = "Search concepts…",
  inputRef: s,
  size: i = "md",
  expanded: l,
  listId: o,
}) {
  return a.jsxs("div", {
    className: `search search--${i}`,
    children: [
      a.jsxs("svg", {
        className: "search__icon",
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        children: [
          a.jsx("circle", { cx: "11", cy: "11", r: "6.5" }),
          a.jsx("path", { d: "M16 16l4.5 4.5" }),
        ],
      }),
      a.jsx("input", {
        ref: s,
        className: "search__input",
        type: "search",
        value: e,
        onChange: (u) => t(u.target.value),
        onKeyDown: n,
        placeholder: r,
        "aria-label": "Search concepts",
        role: "combobox",
        "aria-expanded": !!l,
        "aria-controls": o,
        autoComplete: "off",
        spellCheck: "false",
        enterKeyHint: "search",
      }),
      e
        ? a.jsx("button", {
            className: "search__clear",
            onClick: () => t(""),
            "aria-label": "Clear search",
            type: "button",
            children: a.jsx("svg", {
              viewBox: "0 0 24 24",
              "aria-hidden": "true",
              children: a.jsx("path", { d: "M7 7l10 10M17 7L7 17" }),
            }),
          })
        : a.jsx("kbd", { className: "search__kbd", children: "/" }),
    ],
  });
}
function sf({ results: e, query: t, onPick: n, active: r = -1, id: s }) {
  return e.length
    ? a.jsx("ul", {
        className: "sresults",
        id: s,
        role: "listbox",
        children: e.map((i, l) => {
          var o, u;
          return a.jsx(
            "li",
            {
              role: "option",
              "aria-selected": l === r,
              children: a.jsxs("button", {
                className: `sresult ${l === r ? "is-active" : ""}`,
                onMouseDown: (d) => d.preventDefault(),
                onClick: () => n(i),
                children: [
                  a.jsx("span", {
                    className: `sresult__tag modtag--${(o = i.mod) == null ? void 0 : o.color}`,
                    children: ba(i.mod) || "AI",
                  }),
                  a.jsxs("span", {
                    className: "sresult__text",
                    children: [
                      a.jsx("b", {
                        children: a.jsx(Ri, { text: i.lesson.title, query: t }),
                      }),
                      a.jsxs("small", {
                        children: [
                          (u = i.mod) == null ? void 0 : u.title,
                          i.stepTitle &&
                            a.jsxs(a.Fragment, {
                              children: [
                                " · ",
                                "scene ",
                                i.step + 1,
                                ": ",
                                a.jsx(Ri, { text: i.stepTitle, query: t }),
                              ],
                            }),
                        ],
                      }),
                      a.jsx("span", {
                        className: "sresult__snip",
                        children: a.jsx(Ri, { text: i.snippet, query: t }),
                      }),
                    ],
                  }),
                ],
              }),
            },
            i.id,
          );
        }),
      })
    : a.jsxs("div", {
        className: "sresults sresults--empty",
        id: s,
        children: [
          "No concepts match “",
          t,
          "”. Try a service or idea, like ",
          a.jsx("b", { children: "Kubernetes" }),
          ", ",
          a.jsx("b", { children: "tokens" }),
          " or ",
          a.jsx("b", { children: "private endpoint" }),
          ".",
        ],
      });
}
function lf(e, t) {
  const [n, r] = C.useState(""),
    [s, i] = C.useState(0),
    [l, o] = C.useState(Xh);
  C.useEffect(() => {
    !l &&
      n &&
      Jh().then(
        () => o(!0),
        () => {},
      );
  }, [n, l]);
  const u = C.useMemo(
    () => (l && n.trim().length >= 2 ? rv(n, t) : []),
    [n, t, l],
  );
  C.useEffect(() => i(0), [n]);
  const d = (f) => {
    (e(f.id, f.step), r(""));
  };
  return {
    q: n,
    setQ: r,
    results: u,
    active: s,
    pick: d,
    onKeyDown: (f) => {
      f.key === "ArrowDown"
        ? (f.preventDefault(), i((h) => Math.min(u.length - 1, h + 1)))
        : f.key === "ArrowUp"
          ? (f.preventDefault(), i((h) => Math.max(0, h - 1)))
          : f.key === "Enter" && u[s]
            ? (f.preventDefault(), d(u[s]))
            : f.key === "Escape" && (r(""), f.currentTarget.blur());
    },
    open: n.trim().length >= 2,
  };
}
function lv({ go: e }) {
  const t = lf(e, 8),
    [n, r] = C.useState(!1),
    s = C.useRef(null);
  return a.jsxs("div", {
    className: "herosearch",
    onFocus: () => r(!0),
    onBlur: () => r(!1),
    children: [
      a.jsx(rf, {
        value: t.q,
        onChange: t.setQ,
        onKeyDown: t.onKeyDown,
        inputRef: s,
        size: "lg",
        placeholder:
          typeof matchMedia < "u" && matchMedia("(max-width: 760px)").matches
            ? "Search any concept…"
            : "Search any concept: agents, RAG, Kubernetes, Key Vault…",
        expanded: t.open && n,
        listId: "hero-results",
      }),
      t.open &&
        n &&
        a.jsx("div", {
          className: "herosearch__pop",
          children: a.jsx(sf, {
            id: "hero-results",
            results: t.results,
            query: t.q,
            onPick: t.pick,
            active: t.active,
          }),
        }),
    ],
  });
}
const pu = "cft-atlas:sidebar";
function av({ current: e, visited: t, go: n, narrow: r }) {
  const [s, i] = C.useState(() => {
    try {
      return localStorage.getItem(pu) === "collapsed";
    } catch {
      return !1;
    }
  });
  C.useEffect(() => {
    try {
      localStorage.setItem(pu, s ? "collapsed" : "open");
    } catch {}
  }, [s]);
  const l = $e.flatMap((f) => f.lessons).filter((f) => Y[f]),
    o = l.filter((f) => (t[f] || 0) >= Y[f].stepCount).length,
    u = $e.find((f) => f.lessons.includes(e)),
    d = s && !r,
    m = lf(n, 30);
  return a.jsx(a.Fragment, {
    children: a.jsxs("aside", {
      className: `sidebar ${d ? "is-collapsed" : ""} `,
      "aria-label": "Course navigation",
      children: [
        a.jsxs("div", {
          className: "sidebar__head",
          children: [
            !d &&
              a.jsxs("div", {
                className: "sidebar__title",
                children: [
                  "Course",
                  a.jsxs("small", {
                    children: [o, "/", l.length, " lessons complete"],
                  }),
                ],
              }),
            a.jsx("button", {
              className: "sidebar__toggle",
              onClick: () => i((f) => !f),
              title: s ? "Expand course menu" : "Collapse course menu",
              "aria-label": s ? "Expand course menu" : "Collapse course menu",
              children: a.jsx("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: s
                  ? a.jsx("path", { d: "M9 6l6 6-6 6" })
                  : a.jsx("path", { d: "M15 6l-6 6 6 6" }),
              }),
            }),
          ],
        }),
        !d &&
          a.jsx("div", {
            className: "sidebar__bar",
            children: a.jsx("span", {
              style: { width: `${(o / l.length) * 100}%` },
            }),
          }),
        !d &&
          a.jsx("div", {
            className: "sidebar__search",
            children: a.jsx(rf, {
              value: m.q,
              onChange: m.setQ,
              onKeyDown: m.onKeyDown,
              size: "sm",
              expanded: m.open,
              listId: "nav-results",
            }),
          }),
        a.jsx("div", {
          className: "sidebar__body",
          children: d
            ? a.jsx("div", {
                className: "sidebar__rail",
                children: an.map((f, h) => [
                  h > 0 &&
                    a.jsx(
                      "span",
                      { className: "rail__sep", "aria-hidden": "true" },
                      `sep-${f.id}`,
                    ),
                  ...f.modules.map((y) =>
                    a.jsx(
                      "button",
                      {
                        className: `railmod cmod--${y.color} ${(u == null ? void 0 : u.id) === y.id ? "is-current" : ""}`,
                        title: `${f.title} · ${y.title}`,
                        onClick: () => {
                          (i(!1),
                            (u == null ? void 0 : u.id) !== y.id &&
                              n(y.lessons[0], 0));
                        },
                        children: y.rail || y.num,
                      },
                      y.id,
                    ),
                  ),
                ]),
              })
            : m.open
              ? a.jsx(sf, {
                  id: "nav-results",
                  results: m.results,
                  query: m.q,
                  onPick: m.pick,
                  active: m.active,
                })
              : a.jsx(Yh, { current: e, visited: t, go: n }),
        }),
      ],
    }),
  });
}
const ov = [
  {
    id: "home",
    label: "Home",
    d: "M4 11 12 4l8 7M6 9.5V20h4.5v-5.5h3V20H18V9.5",
  },
  {
    id: "course",
    label: "Course",
    d: "M4 5.5h6.5a2 2 0 0 1 1.5.7 2 2 0 0 1 1.5-.7H20v13h-6.5a1.5 1.5 0 0 0-1.5 1.3 1.5 1.5 0 0 0-1.5-1.3H4zM12 6.2v13",
  },
  {
    id: "learn",
    label: "Lesson",
    d: "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5zM8 15.5l3-4 2.5 2.5L16 9",
  },
  {
    id: "explain",
    label: "Explain",
    d: "M5 5h14v10H10l-4 4v-4H5zM8.5 9h7M8.5 12h4.5",
    needsLesson: !0,
  },
  {
    id: "style",
    label: "Style",
    d: "M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-1-.9-1.4-.9-2.4 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3ZM7.5 11h.01M10 7h.01M14.5 7h.01",
  },
];
function uv({ tab: e, hasLesson: t, onTab: n }) {
  return a.jsx("nav", {
    className: "bnav",
    "aria-label": "App navigation",
    children: ov.map((r) => {
      const s = r.needsLesson && !t;
      return a.jsxs(
        "button",
        {
          className: `bnav__item bnav__item--${r.id} ${e === r.id ? "is-on" : ""}`,
          onClick: () => n(r.id),
          disabled: s,
          "aria-current": e === r.id ? "page" : void 0,
          children: [
            a.jsx("span", {
              className: "bnav__icon",
              children: a.jsx("svg", {
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: a.jsx("path", { d: r.d }),
              }),
            }),
            a.jsx("span", { className: "bnav__label", children: r.label }),
          ],
        },
        r.id,
      );
    }),
  });
}
const cv = { questions: 40, minutes: 60, maxScore: 1e3, passScore: 700 },
  af = {
    azure: {
      track: "azure",
      code: "CFT-AZ-101",
      level: "Fundamentals",
      title: "Azure Cloud Practitioner",
      certificate: "CFT Certified: Azure Cloud Practitioner",
      blurb:
        "Compute, storage, databases, networking, AI & data services, identity, security and governance on Microsoft Azure.",
      color: "blue",
    },
    ai: {
      track: "ai",
      code: "CFT-AI-201",
      level: "Associate",
      title: "AI Agents & LLM Engineer",
      certificate: "CFT Certified: AI Agents & LLM Engineer",
      blurb:
        "LLMs, RAG, AI agents, tool calling, the Model Context Protocol, memory, agentic patterns and building agents on Azure.",
      color: "green",
    },
    aiops: {
      track: "aiops",
      code: "CFT-OPS-201",
      level: "Associate",
      title: "AIOps & MLOps Practitioner",
      certificate: "CFT Certified: AIOps & MLOps Practitioner",
      blurb:
        "Telemetry, correlation, anomaly detection, root cause, self-healing, and the MLOps pipeline that keeps the models accurate.",
      color: "orange",
    },
    devops: {
      track: "devops",
      code: "CFT-DSO-301",
      level: "Professional",
      title: "DevOps & DevSecOps Engineer",
      certificate: "CFT Certified: DevOps & DevSecOps Engineer",
      blurb:
        "Git workflows, CI/CD and release strategies, Terraform and Ansible, Docker and Kubernetes, cloud networking and IAM, supply-chain security, observability and SLOs, platform engineering and GitOps. Includes practical questions on real YAML, Dockerfiles, Terraform and pipelines.",
      color: "rust",
      rules: { questions: 50, minutes: 100 },
    },
    dsa: {
      track: "dsa",
      code: "CFT-DSA-201",
      level: "Associate",
      title: "Data Structures & Algorithms Practitioner",
      certificate: "CFT Certified: Data Structures & Algorithms Practitioner",
      blurb:
        "Complexity analysis, arrays and strings, linked lists, stacks and queues, hashing, trees and heaps, tries and range queries, graphs, sorting and searching, greedy, backtracking and dynamic programming. Includes practical questions: trace code, spot the bug, pick the right structure.",
      color: "violet",
      rules: { questions: 50, minutes: 90 },
    },
    sys: {
      track: "sys",
      code: "CFT-SYS-301",
      level: "Professional",
      title: "System Design Engineer",
      certificate: "CFT Certified: System Design Engineer",
      blurb:
        "Estimation, scaling, load balancing, APIs, databases, replication and sharding, caching, queues and streams, rate limiting and resilience, consistency and consensus, storage, search and security, and complete case-study designs. Includes practical questions on configs, capacity math and failure traces.",
      color: "teal",
      rules: { questions: 50, minutes: 100 },
    },
  },
  dv = ["azure", "ai", "aiops", "devops", "dsa", "sys"],
  Mv = (e) => {
    var t;
    return { ...cv, ...(((t = af[e]) == null ? void 0 : t.rules) || {}) };
  };
function Cv(e) {
  const t = $e.filter((r) => (r.track || "ai") === e),
    n = t.reduce((r, s) => r + s.lessons.length, 0);
  return t.map((r) => ({
    id: r.id,
    title: r.title,
    prefix: r.prefix || "",
    lessons: r.lessons,
    weight: r.lessons.length / n,
  }));
}
const Us = (e) => ba(e) || "AI",
  $i = (() => {
    const e = [];
    for (const t of an) {
      const n = [...new Set(t.modules.map(Us))];
      for (const r of n) {
        const s = t.modules.find((i) => Us(i) === r);
        e.push({
          id: r,
          label: n.length === 1 ? t.title : r,
          color:
            (n.length === 1 && t.color) ||
            (s == null ? void 0 : s.color) ||
            "blue",
        });
      }
    }
    return e;
  })(),
  mu = "cft-atlas:filter",
  fv = (() => {
    const e = {
        user: {
          id: "user",
          kind: "users",
          at: [-1, 4],
          count: 2,
          label: "You",
        },
        agent: {
          id: "agent",
          kind: "agent",
          at: [3, 3],
          label: "Agent",
          tone: "violet",
          active: !0,
        },
        llm: {
          id: "llm",
          kind: "llm",
          at: [4, -1.5],
          label: "LLM",
          tone: "green",
        },
        mcp: {
          id: "mcp",
          kind: "block",
          at: [7.5, 1],
          label: "MCP server",
          icon: "plug",
          tone: "orange",
        },
        mem: {
          id: "mem",
          kind: "db",
          at: [2.5, 7.5],
          label: "Memory",
          tone: "teal",
          icon: "memory",
        },
        az: {
          id: "az",
          kind: "server",
          at: [7.5, 5.5],
          label: "Azure",
          tone: "blue",
          icon: "cloud",
        },
      },
      t = [
        {
          key: "h1",
          path: ["user", "agent", "llm"],
          kind: "req",
          back: !0,
          rate: 0.5,
        },
        {
          key: "h2",
          path: ["agent", "mcp"],
          kind: "tool",
          back: !0,
          rate: 0.45,
          offset: 0.4,
        },
        {
          key: "h3",
          path: ["agent", "mem"],
          kind: "memory",
          back: !0,
          rate: 0.35,
          offset: 0.2,
        },
        { key: "h4", path: ["mcp", "az"], kind: "data", back: !0, rate: 0.4 },
      ],
      n = {};
    for (const r of t)
      for (let s = 0; s < r.path.length - 1; s++) {
        const [i, l] = [r.path[s], r.path[s + 1]],
          o = i < l ? `${i}~${l}` : `${l}~${i}`;
        n[o] = { id: o, a: i, b: l };
      }
    return { ents: e, links: n, flows: t, notes: [], zones: [] };
  })(),
  pv = {
    llm: "M12 3 L13.8 10.2 L21 12 L13.8 13.8 L12 21 L10.2 13.8 L3 12 L10.2 10.2 Z",
    agents: "M6 8h12v10H6z M9 12h.01 M15 12h.01 M12 4v4",
    mcp: "M9 3v5 M15 3v5 M6 8h12v4a6 6 0 0 1-12 0z M12 18v3",
    memory: "M4 7h16v10H4z M8 7v10 M12 7v10 M16 7v10",
    agentic:
      "M17 2l3 3-3 3 M4 11V9a4 4 0 0 1 4-4h12 M7 22l-3-3 3-3 M20 13v2a4 4 0 0 1-4 4H4",
    "azure-ai": "M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 0 7z",
    "azure-platform": "M3 5h18v14H3z M3 10h18 M9 10v9",
    capstone:
      "M12 3 L21 8 L12 13 L3 8 Z M3 12 L12 17 L21 12 M3 16 L12 21 L21 16",
    "az-compute": "M4 5h16v10H4z M9 19h6 M12 15v4 M8 9h.01 M11 9h5",
    "az-storage":
      "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3 M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    "az-databases": "M3 5h18v14H3z M3 10h18 M3 14.5h18 M9 5v14",
    "az-networking":
      "M12 3v5 M5 16v-3h14v3 M12 8v5 M9 3h6v5H9z M2 16h6v5H2z M16 16h6v5h-6z",
    "az-ai-data": "M4 20V10 M10 20V4 M16 20v-7 M21 20H3 M14 6l2-2 2 2 M16 4v5",
    "aiops-collect": "M4 6h16M4 12h10M4 18h6 M17 14v6 M14 17l3 3 3-3",
    "aiops-detect":
      "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l5 5 M7 11h2l1-2 2 4 1-2h1",
    "mlops-build":
      "M12 3l8 4.5v9L12 21l-8-4.5v-9z M12 12l8-4.5 M12 12v9 M12 12L4 7.5",
    "mlops-ship":
      "M5 19l4-4 M14 4c3 0 6 3 6 6l-6 6-6-6 6-6z M14 10h.01 M4 20l1-4 3 3z",
    "aiops-act": "M20 11a8 8 0 1 1-2.3-5.7 M20 4v5h-5 M9 12l2 2 4-4",
    "az-identity":
      "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M9 12l2 2 4-4",
    "dv-vcs":
      "M6 3v12 M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 9a9 9 0 0 1-9 9",
    "dv-cicd":
      "M4 12a8 8 0 0 1 14-5.3 M20 4v5h-5 M20 12a8 8 0 0 1-14 5.3 M4 20v-5h5",
    "dv-iac": "M8 6l-6 6 6 6 M16 6l6 6-6 6 M13 4l-2 16",
    "dv-containers": "M3 8l9-5 9 5-9 5z M3 8v8l9 5 9-5V8 M12 13v8",
    "dv-cloud":
      "M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 0 7z M9 14h6 M12 11v6",
    "dv-secops":
      "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z M9 11V9a3 3 0 0 1 6 0v2 M8 11h8v5H8z",
    "dv-observe": "M3 12h4l3-8 4 16 3-8h4",
    "dv-platform": "M4 6h16v4H4z M4 14h7v4H4z M13 14h7v4h-7z M12 10v4",
  };
function mv({ go: e, visited: t, look: n }) {
  const r = $e.flatMap((c) => c.lessons).filter((c) => Y[c]),
    [s, i] = C.useState(() => {
      try {
        const c = JSON.parse(localStorage.getItem(mu) || "[]");
        return new Set(c.filter((x) => $i.some((M) => M.id === x)));
      } catch {
        return new Set();
      }
    });
  C.useEffect(() => {
    try {
      localStorage.setItem(mu, JSON.stringify([...s]));
    } catch {}
  }, [s]);
  const l = (c) =>
      i((x) => {
        const M = new Set(x);
        return (
          M.has(c) ? M.delete(c) : M.add(c),
          M.size === $i.length ? new Set() : M
        );
      }),
    o = (c) =>
      $e
        .filter((x) => Us(x) === c)
        .flatMap((x) => x.lessons)
        .filter((x) => Y[x]).length,
    u = an
      .map((c) => ({
        ...c,
        modules: c.modules.filter((x) => !s.size || s.has(Us(x))),
      }))
      .filter((c) => c.modules.length),
    d = u
      .flatMap((c) => c.modules.flatMap((x) => x.lessons))
      .filter((c) => Y[c]).length,
    m = () => {
      var c;
      return (c = document.querySelector(".catalog")) == null
        ? void 0
        : c.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    f = r.reduce((c, x) => c + Y[x].stepCount, 0),
    h = r.filter((c) => (t[c] || 0) >= Y[c].stepCount).length,
    y = r.find((c) => (t[c] || 0) > 0 && (t[c] || 0) < Y[c].stepCount);
  const latestAI = [...publishedAI.values()].at(-1);
  return a.jsxs("main", {
    className: "home",
    children: [
      a.jsxs("section", {
        className: "hero",
        children: [
          a.jsxs("div", {
            className: "hero__text",
            children: [
              a.jsxs("span", {
                className: "hero__kicker",
                children: [
                  a.jsx("img", {
                    src: "/brand/cft-logo.jpg",
                    alt: "",
                    width: "22",
                    height: "22",
                  }),
                  " Code First Technologies presents",
                ],
              }),
              a.jsxs("h1", {
                children: [
                  "See how AI agents ",
                  a.jsx("span", { className: "grad", children: "really work" }),
                  ".",
                ],
              }),
              a.jsx("p", {
                children:
                  "Animated, narrated lessons on LLMs, agents, the Model Context Protocol, memory and agentic patterns, plus every Azure service that runs them in production, how AIOps keeps it all healthy, the DevOps and DevSecOps practices that ship it safely, how to design systems for millions of users, and the data structures and algorithms underneath it all. Step through each scene and watch requests, tool calls and tokens move across the diagram. Each scene is narrated and moves on by itself, or switch guided mode off to go at your own pace.",
              }),
              a.jsx(lv, { go: e }),
              a.jsxs("div", {
                className: "hero__cta",
                children: [
                  a.jsxs("button", {
                    className: "btn btn--primary btn--lg",
                    onClick: () =>
                      e(y || r[0], y ? Math.max(0, (t[y] || 1) - 1) : 0),
                    children: [
                      a.jsx("svg", {
                        width: "15",
                        height: "15",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: a.jsx("path", {
                          d: "M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2Z",
                          fill: "currentColor",
                        }),
                      }),
                      "Start Learning",
                    ],
                  }),
                  a.jsxs("a", {
                    className: "btn btn--ghost btn--lg btn--play",
                    href: "#/playground",
                    children: [
                      a.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: a.jsx("path", {
                          d: "M4 4h7v7H4z M13 13h7v7h-7z M11 7.5h4.5V13",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                        }),
                      }),
                      "Azure Design Playground",
                    ],
                  }),
                ],
              }),
              latestAI && a.jsx("a", {
                href: `#/${latestAI.id}/1`,
                children: "Latest AI lesson · " + latestAI.title,
              }),
              a.jsxs("div", {
                className: "stats",
                children: [
                  a.jsxs("div", {
                    children: [
                      a.jsx("b", { children: $e.length }),
                      a.jsx("span", { children: "modules" }),
                    ],
                  }),
                  a.jsxs("div", {
                    children: [
                      a.jsx("b", { children: r.length }),
                      a.jsx("span", { children: "lessons" }),
                    ],
                  }),
                  a.jsxs("div", {
                    children: [
                      a.jsx("b", { children: f }),
                      a.jsx("span", { children: "animated scenes" }),
                    ],
                  }),
                  a.jsxs("div", {
                    children: [
                      a.jsxs("b", { children: [h, "/", r.length] }),
                      a.jsx("span", { children: "completed" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          a.jsx("div", {
            className: "hero__stage",
            children: a.jsx(Xd, { scene: fv, look: n }),
          }),
        ],
      }),
      a.jsxs("div", {
        className: "filterbar",
        children: [
          a.jsxs("div", {
            className: "chips",
            role: "group",
            "aria-label": "Filter concepts",
            children: [
              a.jsxs("button", {
                className: `chip ${s.size ? "" : "is-on"}`,
                "aria-pressed": !s.size,
                onClick: () => i(new Set()),
                children: ["All ", a.jsx("small", { children: r.length })],
              }),
              $i.map((c) =>
                a.jsxs(
                  "button",
                  {
                    className: `chip chip--${c.color} ${s.has(c.id) ? "is-on" : ""}`,
                    "aria-pressed": s.has(c.id),
                    onClick: () => l(c.id),
                    children: [
                      a.jsx("i", { "aria-hidden": "true" }),
                      c.label,
                      " ",
                      a.jsx("small", { children: o(c.id) }),
                    ],
                  },
                  c.id,
                ),
              ),
            ],
          }),
          s.size > 0 &&
            a.jsxs("button", {
              className: "chips__note",
              onClick: m,
              children: ["Showing ", d, " of ", r.length, " lessons below ↓"],
            }),
        ],
      }),
      u.map((c) =>
        a.jsxs(
          "section",
          {
            className: `catalog catalog--${c.id}`,
            children: [
              a.jsxs("div", {
                className: "catalog__head",
                children: [
                  a.jsxs("span", {
                    className: "catalog__track",
                    children: [
                      a.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: a.jsx("path", {
                          d: c.icon,
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "1.8",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                        }),
                      }),
                      "Main concept",
                    ],
                  }),
                  a.jsx("h2", { children: c.title }),
                  a.jsx("p", { children: c.blurb }),
                ],
              }),
              a.jsx("div", {
                className: "catalog__grid",
                children: c.modules.map((x) => {
                  const M = x.lessons.filter((p) => Y[p]),
                    g = M.filter((p) => (t[p] || 0) >= Y[p].stepCount).length;
                  return a.jsxs(
                    "article",
                    {
                      className: `mcard mcard--${x.color}`,
                      children: [
                        a.jsxs("header", {
                          children: [
                            a.jsx("span", {
                              className: "mcard__icon",
                              children: a.jsx("svg", {
                                width: "22",
                                height: "22",
                                viewBox: "0 0 24 24",
                                "aria-hidden": "true",
                                children: a.jsx("path", {
                                  d: pv[x.id] || c.icon,
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "1.8",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round",
                                }),
                              }),
                            }),
                            a.jsx("span", {
                              className: "mcard__num",
                              children: zd(x),
                            }),
                            a.jsxs("span", {
                              className: "mcard__prog",
                              children: [g, "/", M.length],
                            }),
                          ],
                        }),
                        a.jsx("h3", { children: x.title }),
                        a.jsx("p", { children: x.blurb }),
                        a.jsx("ol", {
                          children: M.map((p) => {
                            const v = Y[p],
                              w = (t[p] || 0) >= v.stepCount;
                            return a.jsx(
                              "li",
                              {
                                children: a.jsxs("button", {
                                  onClick: () => e(p, 0),
                                  children: [
                                    a.jsx("span", {
                                      className: `mcard__dot ${w ? "is-done" : ""}`,
                                      children: w ? "✓" : "",
                                    }),
                                    a.jsx("span", {
                                      className: "mcard__lesson",
                                      children: v.title,
                                    }),
                                    a.jsxs("small", {
                                      children: [v.stepCount, " scenes"],
                                    }),
                                  ],
                                }),
                              },
                              p,
                            );
                          }),
                        }),
                      ],
                    },
                    x.id,
                  );
                }),
              }),
            ],
          },
          c.id,
        ),
      ),
      a.jsxs("section", {
        className: "playcta",
        "aria-labelledby": "playcta-h",
        children: [
          a.jsxs("div", {
            className: "playcta__text",
            children: [
              a.jsx("span", {
                className: "eyebrow",
                children: "New · Azure Design Playground",
              }),
              a.jsx("h2", {
                id: "playcta-h",
                children: "Design your Azure infrastructure by dragging boxes.",
              }),
              a.jsx("p", {
                children:
                  "Build it the way Azure really nests: tenant → subscription → resource group → resources. Drop in networks, subnets, apps, databases and AI services, connect them with traffic, role assignments, managed identities and private endpoints. The playground stops you when something can't go where you put it, explains why out loud, checks your design against best practice, and writes the step-by-step portal guide to build it for real.",
              }),
              a.jsxs("ul", {
                className: "playcta__points",
                children: [
                  a.jsx("li", {
                    children:
                      "85+ Azure resources, including every core networking service",
                  }),
                  a.jsx("li", {
                    children:
                      "Live checks: IP ranges, NSGs, private access, RBAC, monitoring",
                  }),
                  a.jsx("li", {
                    children:
                      "Export a build guide, an Azure CLI script or a PNG diagram",
                  }),
                ],
              }),
              a.jsx("a", {
                className: "btn btn--primary btn--lg",
                href: "#/playground",
                children: "Open the playground",
              }),
            ],
          }),
          a.jsxs("a", {
            className: "playcta__art",
            href: "#/playground",
            "aria-label": "Open the Azure Design Playground",
            tabIndex: -1,
            children: [
              a.jsxs("div", {
                className: "pv pv--tenant",
                children: [
                  a.jsxs("span", {
                    className: "pv__head",
                    children: [
                      a.jsx("i", { style: { background: "#0a6fd6" } }),
                      "Tenant · Contoso",
                    ],
                  }),
                  a.jsxs("div", {
                    className: "pv pv--sub",
                    children: [
                      a.jsxs("span", {
                        className: "pv__head",
                        children: [
                          a.jsx("i", { style: { background: "#d99a00" } }),
                          "Subscription · sub-prod",
                        ],
                      }),
                      a.jsxs("div", {
                        className: "pv pv--rg",
                        children: [
                          a.jsxs("span", {
                            className: "pv__head",
                            children: [
                              a.jsx("i", { style: { background: "#5a7394" } }),
                              "Resource group · rg-shop",
                            ],
                          }),
                          a.jsxs("div", {
                            className: "pv__row",
                            children: [
                              a.jsxs("div", {
                                className: "pv pv--vnet",
                                children: [
                                  a.jsxs("span", {
                                    className: "pv__head",
                                    children: [
                                      a.jsx("i", {
                                        style: { background: "#13926f" },
                                      }),
                                      "vnet-shop · 10.0.0.0/16",
                                    ],
                                  }),
                                  a.jsx("div", {
                                    className: "pv pv--snet",
                                    children: a.jsxs("span", {
                                      className: "pv__card",
                                      children: [
                                        a.jsx("i", {
                                          style: { background: "#1d6fe0" },
                                        }),
                                        "pep-sql",
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                              a.jsxs("div", {
                                className: "pv__col",
                                children: [
                                  a.jsxs("span", {
                                    className: "pv__card",
                                    children: [
                                      a.jsx("i", {
                                        style: { background: "#1f5fd1" },
                                      }),
                                      "app-shop-web",
                                    ],
                                  }),
                                  a.jsxs("span", {
                                    className: "pv__card",
                                    children: [
                                      a.jsx("i", {
                                        style: { background: "#c2491d" },
                                      }),
                                      "sqldb-shop",
                                    ],
                                  }),
                                  a.jsxs("span", {
                                    className: "pv__card",
                                    children: [
                                      a.jsx("i", {
                                        style: { background: "#b42330" },
                                      }),
                                      "kv-shop",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              a.jsx("span", {
                className: "pv__toast",
                children:
                  "✕ A resource group can't go inside a tenant. Drop it inside a subscription.",
              }),
            ],
          }),
        ],
      }),
      a.jsxs("section", {
        className: "certcta",
        "aria-labelledby": "certcta-h",
        children: [
          a.jsx("div", {
            className: "certcta__seal",
            "aria-hidden": "true",
            children: a.jsxs("svg", {
              viewBox: "0 0 24 24",
              width: "40",
              height: "40",
              children: [
                a.jsx("circle", { cx: "12", cy: "9", r: "6" }),
                a.jsx("path", { d: "M8.5 14 7 22l5-3 5 3-1.5-8" }),
                a.jsx("path", { d: "m9.5 9 1.7 1.7L14.6 7.5" }),
              ],
            }),
          }),
          a.jsxs("div", {
            className: "certcta__text",
            children: [
              a.jsx("span", {
                className: "eyebrow",
                children: "Certification",
              }),
              a.jsx("h2", {
                id: "certcta-h",
                children: "Finished a learning path? Get certified.",
              }),
              a.jsxs("p", {
                children: [
                  "Take a proctored, scenario-based exam for each path (",
                  dv.map((c) => af[c].title).join(", "),
                  "). Score 700 or more out of 1000 to earn a verifiable Code First Technologies certificate. Warm up first with free practice tests: topic quizzes and full mock exams.",
                ],
              }),
            ],
          }),
          a.jsx("a", {
            className: "btn btn--primary btn--lg",
            href: "#/exam",
            children: "View certification exams",
          }),
        ],
      }),
    ],
  });
}
const hv = "https://www.linkedin.com/company/code-first-technologies/";
function hu() {
  return a.jsxs("footer", {
    className: "footer",
    children: [
      a.jsxs("div", {
        className: "footer__brand",
        children: [
          a.jsx("img", {
            src: "/brand/cft-logo.jpg",
            alt: "",
            width: "28",
            height: "28",
          }),
          a.jsxs("span", {
            children: [
              a.jsx("b", { children: "AI Atlas" }),
              " is designed & developed by",
              " ",
              a.jsx("a", {
                href: "https://codefirsttech.ai",
                target: "_blank",
                rel: "noopener",
                children: a.jsx("b", { children: "Code First Technologies" }),
              }),
            ],
          }),
        ],
      }),
      a.jsxs("div", {
        className: "footer__end",
        children: [
          a.jsxs("a", {
            className: "footer__social",
            href: hv,
            target: "_blank",
            rel: "noopener",
            "aria-label": "Code First Technologies on LinkedIn",
            title: "Follow us on LinkedIn",
            children: [
              a.jsx("svg", {
                viewBox: "0 0 24 24",
                "aria-hidden": "true",
                children: a.jsx("path", {
                  d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
                }),
              }),
              a.jsx("span", { children: "LinkedIn" }),
            ],
          }),
          a.jsxs("span", {
            className: "footer__copy",
            children: [
              "© ",
              new Date().getFullYear(),
              " Code First Technologies™ ·",
              " ",
              a.jsx("a", {
                href: "https://codefirsttech.ai",
                target: "_blank",
                rel: "noopener",
                children: "codefirsttech.ai",
              }),
              " ",
              "·",
              " ",
              a.jsx("button", {
                className: "linkbtn",
                onClick: () => window.dispatchEvent(new Event("cft:cookies")),
                children: "Storage settings",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const _v = C.lazy(() => _(() => import("./certification.js"), [])),
  wv = C.lazy(() =>
    _(() => import("./certification.js"), []).then((e) => ({
      default: e.ExamHub,
    })),
  ),
  kv = C.lazy(() => _(() => import("./verification.js"), [])),
  jv = C.lazy(() => _(() => import("./playground.js"), [])),
  Ev = C.lazy(() => _(() => import("./practice.js"), []));
function yu() {
  const e = window.location.hash.replace(/^#\/?/, "").split("?")[0],
    [t, n, r] = e.split("/");
  return {
    id: t || null,
    arg: n || "",
    arg2: r || "",
    step: Math.max(0, (parseInt(n, 10) || 1) - 1),
  };
}
function Sv() {
  const [e, t] = C.useState(yu),
    [n, r] = C.useState(ah),
    s = C.useCallback((P) => {
      (r(P), oh(P));
    }, []),
    [i, l] = qm(),
    [o, u] = C.useState(!1),
    [d, m] = C.useState(() => window.matchMedia("(max-width: 1180px)").matches);
  C.useEffect(() => {
    const P = window.matchMedia("(max-width: 1180px)"),
      V = () => m(P.matches);
    return (
      P.addEventListener("change", V),
      () => P.removeEventListener("change", V)
    );
  }, []);
  const [f, h] = C.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cft-atlas:visited") || "{}");
    } catch {
      return {};
    }
  });
  C.useEffect(() => {
    const P = () => t(yu());
    return (
      window.addEventListener("hashchange", P),
      () => window.removeEventListener("hashchange", P)
    );
  }, []);
  const catalogId = e.id==="canvas" && e.arg==="atlas" ? e.arg2 : null;
  const catalogLesson = Vm(catalogId);
  const y = (e.id && Y[e.id]) || null,
    { lesson: c, error: x } = Vm(y ? y.id : null),
    [M, g] = C.useState(y ? "learn" : "home");
  C.useEffect(() => g(e.id && Y[e.id] ? "learn" : "home"), [e.id]);
  const p = c ? Math.min(e.step, c.steps.length - 1) : 0,
    v = c == null ? void 0 : c.steps[p],
    w = C.useCallback((P, V = 0) => {
      var N;
      ((window.location.hash = `#/${P}/${V + 1}`),
        (N = window.scrollTo) == null || N.call(window, 0, 0));
    }, []),
    k = C.useCallback(
      (P) => c && w(c.id, Math.max(0, Math.min(c.steps.length - 1, P))),
      [c, w],
    );
  C.useEffect(() => {
    c &&
      h((P) => {
        const V = Math.max(P[c.id] || 0, p + 1);
        if (V === P[c.id]) return P;
        const N = { ...P, [c.id]: V };
        try {
          localStorage.setItem("cft-atlas:visited", JSON.stringify(N));
        } catch {}
        return N;
      });
  }, [c, p]);
  const j = fh({
      step: v,
      stepIndex: p,
      total: (c == null ? void 0 : c.steps.length) || 0,
      onNext: () => k(p + 1),
      lessonKey: c == null ? void 0 : c.id,
      rate: n,
      voiceURI: i.voice,
    }),
    { setPlaying: E } = j;
  (C.useEffect(() => E(!!c && dh()), [c == null ? void 0 : c.id, E]),
    C.useEffect(() => {
      const P = (V) => {
        !c ||
          V.target.closest('input, textarea, select, [role="dialog"]') ||
          (V.key === "ArrowRight"
            ? k(p + 1)
            : V.key === "ArrowLeft"
              ? k(p - 1)
              : V.key === " " &&
                !V.target.closest("button") &&
                (V.preventDefault(), j.setGuided(!j.playing)));
      };
      return (
        window.addEventListener("keydown", P),
        () => window.removeEventListener("keydown", P)
      );
    }, [c, p, k, j]));
  const L = C.useMemo(() => (c ? Um(c, p) : null), [c, p]),
    A = Td(),
    b = (y && Y[A[A.indexOf(y.id) + 1]]) || null,
    F = y ? Bm(y.id) : null;
  (C.useEffect(() => {
    if (c && b) {
      const P = setTimeout(() => Pd(b.id).catch(() => {}), 1500);
      return () => clearTimeout(P);
    }
  }, [c, b]),
    C.useEffect(() => {
      document.title = y
        ? `${y.title} · AI Atlas`
        : e.id === "canvas" ? "Question canvas ? AI Atlas" : e.id === "companies" ? "Company models · AI Atlas" : e.id === "exam"
          ? "Certification Exams · AI Atlas"
          : e.id === "verify"
            ? "Verify a Certificate · AI Atlas"
            : e.id === "practice"
              ? "Practice Tests · AI Atlas"
              : e.id === "playground"
                ? "Azure Design Playground · AI Atlas"
                : "AI Atlas: Learn AI Agents, LLMs & Azure, Visually";
    }, [y, e.id]));
  const D = !y && (e.id === "exam" || e.id === "verify" || e.id === "practice"),
    T = (P, V) => {
      (w(P, V), g("learn"));
    },
    R = A.find((P) => (f[P] || 0) < Y[P].stepCount) || A[0],
    z = a.jsx(av, {
      current: y == null ? void 0 : y.id,
      visited: f,
      go: T,
      narrow: d,
    });
  if (e.id === "canvas" || !e.id) return a.jsx(QuestionCanvas,{
    dark:i.palette==="midnight",
    onToggleTheme:()=>l(i.palette==="midnight"
      ? {palette:i.lastLightPalette || "ocean"}
      : {palette:"midnight",lastLightPalette:i.palette}),
    id:e.arg,Stage:Xd,compile:Um,atlas:catalogId ? {...catalogLesson,id:catalogId,missing:!Y[catalogId]} : null,
    catalog:$e.flatMap(module=>module.lessons.map(id=>({
      id,title:Y[id].title,module:module.title,scenes:Y[id].stepCount,
      company:Y[id].company?.name,href:"#/canvas/atlas/"+id,status:"ready"
    })))
  },catalogId || e.arg);
  const content = !y && e.id === "playground"
    ? a.jsx(C.Suspense, {
        fallback: a.jsx("div", {
          className: "xloading",
          children: "Loading the playground…",
        }),
        children: a.jsx(jv, { prefs: i }),
      })
    : a.jsxs("div", {
        className: "app",
        "data-view": y ? "lesson" : "home",
        "data-mtab": M,
        children: [
          a.jsx(nh, {
            prefs: i,
            setPrefs: l,
            lesson: y,
            mod: F,
            open: o,
            setOpen: u,
          }),
          y
            ? c
              ? a.jsxs("div", {
                  className: "workspace",
                  children: [
                    z,
                    a.jsxs("main", {
                      className: "stagecol",
                      children: [
                        a.jsxs("div", {
                          className: "lesson-head",
                          children: [
                            a.jsxs("div", {
                              className: "lesson-head__mod",
                              children: [
                                a.jsx("span", {
                                  className: `modtag modtag--${F == null ? void 0 : F.color}`,
                                  children: zd(F),
                                }),
                                a.jsx("span", {
                                  className: "lesson-head__modname",
                                  children: F == null ? void 0 : F.title,
                                }),
                              ],
                            }),
                            a.jsx("h1", {
                              className: "lesson-head__title",
                              children: c.title,
                            }),
                            a.jsxs("div", {
                              className: "lesson-head__meta",
                              children: [
                                a.jsx("span", { children: c.summary }),
                                a.jsxs("span", {
                                  className: "lesson-head__chips",
                                  children: [
                                    a.jsx("span", {
                                      className: `lvl lvl--${c.level || "beginner"}`,
                                      children: c.level || "beginner",
                                    }),
                                    a.jsxs("span", {
                                      className: "pill",
                                      children: [c.minutes || 8, " min"],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        a.jsx(
                          Qh,
                          {
                            lesson: c,
                            scene: L,
                            step: v,
                            stepIndex: p,
                            goStep: k,
                            player: j,
                            prefs: i,
                            setPrefs: l,
                            speed: n,
                            setSpeed: s,
                            onRestart: () => {
                              (k(0), E(!0));
                            },
                          },
                          c.id,
                        ),
                      ],
                    }),
                    a.jsx(Zh, {
                      lesson: c,
                      step: v,
                      stepIndex: p,
                      goStep: k,
                      nextLesson: b,
                      go: T,
                      visited: f,
                    }),
                  ],
                })
              : a.jsxs("div", {
                  className: "workspace",
                  children: [
                    z,
                    a.jsx("main", {
                      className: "stagecol",
                      children: a.jsx("div", {
                        className: "lessonload",
                        role: "status",
                        children: x
                          ? a.jsxs(a.Fragment, {
                              children: [
                                a.jsx("b", {
                                  children: "This lesson couldn't be loaded.",
                                }),
                                a.jsx("span", {
                                  children:
                                    "Check your connection and try again.",
                                }),
                                a.jsx("button", {
                                  className: "btn btn--primary",
                                  onClick: () => window.location.reload(),
                                  children: "Try again",
                                }),
                              ],
                            })
                          : a.jsxs(a.Fragment, {
                              children: [
                                a.jsx("span", {
                                  className: "lessonload__spin",
                                  "aria-hidden": "true",
                                }),
                                a.jsxs("span", {
                                  children: ["Loading ", y.title, "…"],
                                }),
                              ],
                            }),
                      }),
                    }),
                  ],
                })
            : a.jsx("div", {
                className: "homewrap",
                children:
                  e.id === "companies" ? a.jsx("div",{className:"homescroll",children:a.jsx(Companies,{lessons:[...publishedAI.values()],companyId:e.arg,onPublish:installPublishedAI},e.arg)}) : d && M === "course" && !D
                    ? a.jsx("div", { className: "m-course", children: z })
                    : D
                      ? a.jsxs("div", {
                          className: "homescroll",
                          children: [
                            a.jsx(C.Suspense, {
                              fallback: a.jsx("div", {
                                className: "xloading",
                                children: "Loading…",
                              }),
                              children:
                                e.id === "verify"
                                  ? a.jsx(kv, { token: e.arg }, e.arg)
                                  : e.id === "practice"
                                    ? a.jsx(
                                        Ev,
                                        { track: e.arg, module: e.arg2 },
                                        e.arg,
                                      )
                                    : e.arg
                                      ? a.jsx(_v, { track: e.arg }, e.arg)
                                      : a.jsx(wv, { visited: f }),
                            }),
                            a.jsx(hu, {}),
                          ],
                        })
                      : a.jsxs("div", {
                          className: "homescroll",
                          children: [
                            a.jsx(mv, { go: w, visited: f, look: i.look }),
                            a.jsx(hu, {}),
                          ],
                        }),
              }),
          a.jsx(xv, {}),
          a.jsx(uv, {
            tab: o ? "style" : M,
            hasLesson: !!y,
            onTab: (P) => {
              if ((u(!1), P === "style")) return u(!o);
              P === "home"
                ? (y && (window.location.hash = "#/"), g("home"))
                : P === "learn" && !y
                  ? T(
                      R,
                      Math.max(
                        0,
                        Math.min((f[R] || 1) - 1, Y[R].stepCount - 1),
                      ),
                    )
                  : g(P);
            },
          }),
        ],
      });
  return a.jsx(AtlasShell, { children: content });
}
migratePreviewProgress();
$d(Rd());
export {
  Sv as default,
  af as E,
  Y as L,
  $e as M,
  an as T,
  _,
  cv as a,
  dv as b,
  Cv as c,
  Vd as d,
  Mv as e,
  a as j,
  C as r,
};
