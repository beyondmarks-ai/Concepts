const e = [
    {
      id: "psys-101",
      module: "sys-scale",
      lesson: "sd-requirements",
      type: "single",
      stem: "Contoso Deliver will store one record per delivery, and Noor needs to know whether the data fits on a single database server. She writes the assumptions below. Which total is closest to the storage needed for one year, including all copies?",
      code: {
        lang: "text",
        text: [
          "deliveries per day     100,000",
          "record size            2 KB",
          "copies (replication)   3",
          "days per year          365",
        ].join(`
`),
      },
      options: ["About 22 GB", "About 73 GB", "About 219 GB", "About 2.2 TB"],
      answer: 2,
      explain:
        "100,000 x 2 KB = 200 MB a day, about 73 GB a year, and three copies make about 219 GB. That still fits comfortably on one modern server.",
    },
    {
      id: "psys-102",
      module: "sys-scale",
      lesson: "sd-requirements",
      type: "single",
      stem: 'Noor is asked to design the Contoso Feed of deals from followed brands. She has the whiteboard open and the interviewer says only "build a news feed". Which action should she take first to follow good system design practice?',
      options: [
        "Ask clarifying questions about users, scale, latency and freshness, then state her assumptions",
        "Draw a load balancer, cache and database right away to show speed",
        "Pick a database technology and justify it with benchmarks",
        "Start writing the code for the ranking algorithm",
      ],
      answer: 0,
      explain:
        "Requirements and assumptions come before any diagram. The scale and freshness needs decide which components are even necessary.",
    },
    {
      id: "psys-103",
      module: "sys-scale",
      lesson: "sd-requirements",
      type: "yesno",
      stem: `Maya reviews an estimate Noor wrote for the Contoso catalogue API, which serves 5 million requests a day with a peak of three times the average. She checks the reasoning in several steps.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "A day has about 86,400 seconds, so 5 million requests a day is roughly 58 requests per second on average.",
          answer: !0,
        },
        {
          text: "Capacity should be planned for the average rate, because the peak is rare.",
          answer: !1,
        },
        {
          text: "A read/write ratio of 100:1 suggests that caching and read replicas will be useful.",
          answer: !0,
        },
      ],
      explain:
        "5M / 86,400 is about 58 per second. Systems must be sized for the peak, not the average. A read-heavy ratio is what makes caches and replicas pay off.",
    },
    {
      id: "psys-104",
      module: "sys-scale",
      lesson: "sd-scaling",
      type: "single",
      stem: "After the sale ends, Leo checks the Contoso web tier that the command below configured. The deployment currently runs 4 replicas, and the average CPU utilisation has dropped to 30%. Using desired = ceil(current x metric / target), how many replicas will the autoscaler move toward?",
      code: {
        lang: "bash",
        text: [
          "kubectl autoscale deployment shop \\",
          "  --cpu-percent=60 --min=3 --max=30",
        ].join(`
`),
      },
      options: [
        "2 replicas, below the minimum",
        "3 replicas, the configured minimum",
        "4 replicas, unchanged",
        "8 replicas",
      ],
      answer: 1,
      explain:
        "ceil(4 x 30 / 60) = 2, but the minimum is 3, so the autoscaler stops at 3. The minimum protects availability.",
    },
    {
      id: "psys-105",
      module: "sys-scale",
      lesson: "sd-scaling",
      type: "multi",
      stem: "Contoso currently uses sticky sessions on its load balancer so each shopper reaches the same app server. The platform team is considering moving to a shared session store. Which two problems of sticky sessions justify the change? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Sessions are lost when the pinned server crashes or is scaled in",
        "Load can become uneven when a few shoppers send many requests",
        "The balancer can no longer use HTTPS",
        "Sticky sessions prevent the app from using more than one CPU core",
        "The database stops accepting writes from pinned shoppers",
      ],
      answer: [0, 1],
      explain:
        "Pinning ties data to one server, so its loss destroys sessions, and it can skew load. The other options are not effects of sticky routing.",
    },
    {
      id: "psys-106",
      module: "sys-scale",
      lesson: "sd-scaling",
      type: "order",
      stem: "Contoso's single server runs the shop, the sessions and the database, and it is overloaded. Leo plans the journey to a scalable design in sensible order. Place the steps in order. Drag the steps into the correct order.",
      items: [
        "Move the database to its own machine",
        "Move sessions out of the app server into a shared store",
        "Put a load balancer in front of two or more identical app servers",
        "Enable an autoscaler with a minimum, a maximum and a target",
      ],
      explain:
        "Separate the data tier, make the app stateless, then scale out behind a balancer, and finally automate the number of servers.",
    },
    {
      id: "psys-107",
      module: "sys-scale",
      lesson: "sd-latency",
      type: "single",
      stem: "The Contoso search API passes its health review because the average latency is low, yet support keeps receiving complaints about freezing pages. Priya exports the snapshot below from monitoring. What is the best next step?",
      code: {
        lang: "json",
        text: [
          "{",
          '  "service": "search",',
          '  "avg_ms": 210,',
          '  "p50_ms": 90,',
          '  "p95_ms": 400,',
          '  "p99_ms": 4200',
          "}",
        ].join(`
`),
      },
      options: [
        "Set the SLO and alerts on p99, then use traces to find what makes the slowest 1% slow",
        "Ignore it because the average is under the 300 ms target",
        "Double the number of servers without looking at the traces",
        "Report the p50 as the official latency because it is the most stable number",
      ],
      answer: 0,
      explain:
        "A p99 of 4.2 s shows a long tail that the average hides. Percentile targets and traces point at the cause.",
    },
    {
      id: "psys-108",
      module: "sys-scale",
      lesson: "sd-latency",
      type: "single",
      stem: "The Contoso inventory service is observed in a quiet minute, and Leo notes the counters below. Use Little's law, L = lambda x W, to find the request rate the service is handling.",
      code: {
        lang: "text",
        text: [
          "average requests in flight (L)   40",
          "average time in system (W)       0.25 s",
        ].join(`
`),
      },
      options: [
        "10 requests per second",
        "40 requests per second",
        "160 requests per second",
        "1,000 requests per second",
      ],
      answer: 2,
      explain: "lambda = L / W = 40 / 0.25 = 160 requests per second.",
    },
    {
      id: "psys-109",
      module: "sys-scale",
      lesson: "sd-latency",
      type: "match",
      stem: "Noor is learning the vocabulary used in Contoso performance reviews and matches each description to the correct term. Drag the appropriate term to each description.",
      prompts: [
        "How long one request takes from start to finish",
        "How many requests the system completes each second",
        "The maximum data rate a network link can carry",
        "The value that 99% of requests are faster than",
      ],
      choices: ["Latency", "Throughput", "Bandwidth", "p99"],
      answer: [0, 1, 2, 3],
      explain:
        "Latency is time per request, throughput is work per second, bandwidth is the capacity of the pipe, and p99 is a percentile of latency.",
    },
    {
      id: "psys-110",
      module: "sys-scale",
      lesson: "sd-availability",
      type: "multi",
      stem: "Priya audits the Contoso Pay staging design below before a launch that requires no single point of failure. Each line says how many instances run. Which two components are single points of failure? Each correct answer presents part of the solution. Choose two.",
      code: {
        lang: "text",
        text: [
          "load balancer   1 instance  (zone a)",
          "app servers     3 instances (zones a, b, c)",
          "database        1 primary, no replica",
          "cache           3 nodes     (zones a, b, c)",
        ].join(`
`),
      },
      options: [
        "The load balancer",
        "The app servers",
        "The database",
        "The cache",
      ],
      answer: [0, 2],
      explain:
        "A single balancer and a primary database with no replica each stop the whole path if they fail. The app servers and cache have copies in several zones.",
    },
    {
      id: "psys-111",
      module: "sys-scale",
      lesson: "sd-availability",
      type: "yesno",
      stem: `Priya is explaining availability rules to the Contoso platform team ahead of the design review for a database that spans two zones joined by a network that can fail.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "For a database spread over a network, you can decide not to tolerate partitions and avoid the CAP trade-off.",
          answer: !1,
        },
        {
          text: "A CP system may reject some requests during a partition so that it never returns stale data.",
          answer: !0,
        },
        {
          text: "Two independent servers of 99.9% each in parallel give about 99.9999% availability.",
          answer: !0,
        },
      ],
      explain:
        "Partitions happen on real networks, so the choice is between consistency and availability while one lasts. CP systems may refuse requests. Parallel independent parts multiply their failure probabilities.",
    },
    {
      id: "psys-112",
      module: "sys-scale",
      lesson: "sd-availability",
      type: "single",
      stem: "Contoso runs the checkout app active-active on two nodes in different zones, and the load balancer spreads traffic evenly. Priya wants the shop to keep working at full traffic when one zone is lost. What load should each node normally stay under?",
      options: [
        "Under 50% of its capacity, so the survivor can carry everything",
        "Under 90% of its capacity, to use the hardware well",
        "Any load, because the balancer queues requests during failover",
        "Exactly 100%, so no capacity is wasted",
      ],
      answer: 0,
      explain:
        "With two nodes, the survivor must absorb the lost node's traffic, so each should normally run below 50%. This is N+1 capacity planning.",
    },
  ],
  t = [
    {
      id: "psys-201",
      module: "sys-traffic",
      lesson: "sd-dns-cdn",
      type: "single",
      stem: "Noor runs dig against the resolver that her office uses and gets the answer below. Ten minutes ago Priya changed the address of www.contoso.shop at the authoritative server, but Noor still receives the old one. What does the number 280 tell her?",
      code: {
        lang: "text",
        text: [
          ";; ANSWER SECTION:",
          "www.contoso.shop.   280   IN   A   203.0.113.10",
        ].join(`
`),
      },
      options: [
        "The resolver may keep serving this cached answer for about 280 more seconds",
        "The authoritative server needs 280 seconds to respond",
        "The record has been queried 280 times today",
        "The origin server has 280 open connections",
      ],
      answer: 0,
      explain:
        "The number in a DNS answer is the remaining time to live of the cached record. After it reaches zero, the resolver asks again and sees the new address.",
    },
    {
      id: "psys-202",
      module: "sys-traffic",
      lesson: "sd-dns-cdn",
      type: "single",
      stem: "During a flash sale the Contoso CDN serves most image requests from its edges. Maya wants to know how much traffic the Frankfurt origin must be able to handle, using the figures below. What origin request rate should she plan for, ignoring headroom?",
      code: {
        lang: "text",
        text: [
          "peak requests to the CDN : 40,000 req/s",
          "cache hit ratio          : 90%",
        ].join(`
`),
      },
      options: ["400 req/s", "4,000 req/s", "36,000 req/s", "40,000 req/s"],
      answer: 1,
      explain:
        "Only misses reach the origin: 10% of 40,000 is 4,000 requests per second. The CDN absorbs the other 36,000.",
    },
    {
      id: "psys-203",
      module: "sys-traffic",
      lesson: "sd-dns-cdn",
      type: "multi",
      stem: "Leo configures the Contoso CDN and has to decide which responses may be stored in shared edge caches. Customers around the world share the same edges. Which two kinds of content are the best candidates for long edge caching? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Product photos with content-hashed file names",
        "A script named app.9f2c1.js that changes its name whenever the code changes",
        "The /account page that shows a signed-in customer order history",
        "The /cart page that contains a personal basket",
        "A checkout response that sets a session cookie",
      ],
      answer: [0, 1],
      explain:
        "Static, versioned files are identical for everyone and a new name forces a new cache entry. Personal pages and cookie-setting responses must not be shared between users.",
    },
    {
      id: "psys-204",
      module: "sys-traffic",
      lesson: "sd-load-balancing",
      type: "single",
      stem: "Contoso adds a larger machine to its web pool and gives it a higher weight in the nginx configuration below. The other two servers have the default weight. Over a long time, roughly what share of requests does the first server receive with round robin?",
      code: {
        lang: "ini",
        text: [
          "upstream shop {",
          "    server 10.0.1.11:8080 weight=3;",
          "    server 10.0.1.12:8080;",
          "    server 10.0.1.13:8080;",
          "}",
        ].join(`
`),
      },
      options: ["20%", "33%", "60%", "75%"],
      answer: 2,
      explain:
        "Weights 3, 1 and 1 add up to 5, so the first server gets 3 of every 5 requests, which is 60%.",
    },
    {
      id: "psys-205",
      module: "sys-traffic",
      lesson: "sd-load-balancing",
      type: "order",
      stem: "Contoso runs an active and a standby load balancer that share a virtual IP address using VRRP. The active one crashes during the night. Place the events in the order they occur. Drag the steps into the correct order.",
      items: [
        "The active load balancer sends regular heartbeats to the standby",
        "The active load balancer crashes and the heartbeats stop",
        "The standby notices several missed heartbeats",
        "The standby takes over the virtual IP address",
        "Shoppers keep using the same address, now served by the standby",
      ],
      explain:
        "Failover relies on missed heartbeats. Because the virtual IP moves, clients keep the same address and need no DNS change.",
    },
    {
      id: "psys-206",
      module: "sys-traffic",
      lesson: "sd-load-balancing",
      type: "single",
      stem: "Contoso adds a multiplayer quiz game that talks to its servers over a custom protocol on UDP port 7777. The team wants to spread player traffic across servers with the lowest possible overhead. Which type of load balancer fits?",
      options: [
        "A layer 7 HTTP load balancer that routes by URL path",
        "A layer 4 load balancer that forwards by IP address and port",
        "A CDN with an origin shield",
        "A forward proxy in the office network",
      ],
      answer: 1,
      explain:
        "The traffic is not HTTP, so there is no path or header to read. A layer 4 balancer forwards connections or datagrams by address and port with very little overhead.",
    },
    {
      id: "psys-207",
      module: "sys-traffic",
      lesson: "sd-gateways",
      type: "single",
      stem: "The Contoso web app needs rich product pages, while the mobile app needs a small response with one image to save data. Today one shared gateway returns the same large payload to both, and every change for one team breaks the other. Which approach addresses this best?",
      options: [
        "Add a second layer 4 load balancer in front of the gateway",
        "Use one backend for frontend per client type, each owned by that client team",
        "Move all rate limiting into the mobile app",
        "Replace the gateway with a forward proxy",
      ],
      answer: 1,
      explain:
        "A backend for frontend shapes and aggregates data for one client and can change independently. A load balancer or forward proxy does not change payload shape.",
    },
    {
      id: "psys-208",
      module: "sys-traffic",
      lesson: "sd-gateways",
      type: "hotspot",
      stem: "Priya wants every call between services in the payments namespace to be encrypted and mutually authenticated by the Istio sidecars. She applies the policy below, but plain-text connections are still accepted. Select the line that allows non-mTLS traffic.",
      code: {
        lang: "yaml",
        text: [
          "apiVersion: security.istio.io/v1",
          "kind: PeerAuthentication",
          "metadata:",
          "  name: default",
          "  namespace: payments",
          "spec:",
          "  mtls:",
          "    mode: PERMISSIVE",
        ].join(`
`),
      },
      answer: [8],
      explain:
        "PERMISSIVE mode accepts both plain text and mTLS. STRICT requires mTLS for every connection to the workloads in the namespace.",
    },
    {
      id: "psys-209",
      module: "sys-traffic",
      lesson: "sd-gateways",
      type: "yesno",
      stem: `Contoso runs a single API gateway instance in front of all services. On Black Friday it reaches full CPU and every service slows down, although the services themselves have plenty of capacity. The team reviews what to change.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "Running several stateless gateway instances behind a load balancer reduces the risk of a bottleneck.",
          answer: !0,
        },
        {
          text: "Moving business rules such as refund approval into the gateway keeps it lean and fast.",
          answer: !1,
        },
        {
          text: "Keeping rate-limit counters in a shared store lets all gateway instances enforce one limit.",
          answer: !0,
        },
      ],
      explain:
        "A gateway should be thin and scaled out. Business logic in it makes it heavy and a shared point of change, while a shared counter store keeps limits consistent.",
    },
    {
      id: "psys-210",
      module: "sys-traffic",
      lesson: "sd-api-design",
      type: "single",
      stem: "A Contoso partner script calls the public API in a tight loop. After a burst, every call returns the response below. What should the well-behaved script do next?",
      code: {
        lang: "text",
        text: [
          "HTTP/1.1 429 Too Many Requests",
          "Retry-After: 30",
          "Content-Type: application/json",
          "",
          '{"error":"rate_limit_exceeded"}',
        ].join(`
`),
      },
      options: [
        "Retry immediately, because 429 is a temporary server crash",
        "Wait at least 30 seconds before sending the next request",
        "Switch from GET to POST to avoid the limit",
        "Give up permanently, since all 4xx codes are final",
      ],
      answer: 1,
      explain:
        "429 means the client is sending too many requests, and Retry-After says how long to wait. Retrying at once makes it worse.",
    },
    {
      id: "psys-211",
      module: "sys-traffic",
      lesson: "sd-api-design",
      type: "match",
      stem: "Noor is choosing how the Contoso app learns about changes without constant guessing. Match each technique to its description. Drag the appropriate technique to each description.",
      prompts: [
        "The client asks again every few seconds, whether or not there is news",
        "The client asks and the server holds the request open until there is news or a timeout",
        "The server streams events to the client over one long HTTP response, one direction only",
        "One long-lived connection that carries messages in both directions",
      ],
      choices: [
        "Short polling",
        "Long polling",
        "Server-sent events",
        "WebSocket",
        "gRPC unary call",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "The four techniques move from simplest and most wasteful to the most capable. SSE is one-way, WebSocket is two-way.",
    },
    {
      id: "psys-212",
      module: "sys-traffic",
      lesson: "sd-api-design",
      type: "single",
      stem: "Contoso wants to rename the total field of the orders API to grand_total. Thousands of customers run an old mobile app version that reads total, and app store updates take weeks. What is the safest way to introduce the change?",
      options: [
        "Rename the field in place and ask customers to update",
        "Remove total and return an error for old clients",
        "Keep total, add grand_total, release the new shape as /v2, and retire /v1 after a deprecation period",
        "Return both names in the URL path of every request",
      ],
      answer: 2,
      explain:
        "Additive changes and a new version let old clients keep working while new ones migrate. A deprecation window gives time to move before v1 is removed.",
    },
  ],
  s = [
    {
      id: "psys-301",
      module: "sys-data",
      lesson: "sd-sql-nosql",
      type: "single",
      stem: "Contoso wants to store shopper login sessions for contoso.shop. Each session is looked up by a random token, must be read in about a millisecond and should disappear on its own after 30 minutes. Nobody ever queries sessions by any other field. Which kind of store is the best fit?",
      options: [
        "A key-value store such as Redis with a time-to-live on each key",
        "A graph database such as Neo4j",
        "A relational database with a join to the users table",
        "A wide-column store partitioned by country",
      ],
      answer: 0,
      explain:
        "The only access pattern is fetch by key with expiry, which is exactly what a key-value store with TTL does. The other options add power the workload never uses.",
    },
    {
      id: "psys-302",
      module: "sys-data",
      lesson: "sd-sql-nosql",
      type: "yesno",
      stem: "Maya stores the product catalogue of contoso.shop as documents in MongoDB. One laptop document is shown below, while a coffee mug document in the same collection has a completely different specs object. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      code: {
        lang: "json",
        text: [
          "{",
          '  "sku": "LAP-0088",',
          '  "name": "Contoso Air 14",',
          '  "price": 899,',
          '  "specs": { "ram_gb": 16, "cpu": "8-core", "screen_in": 14 }',
          "}",
        ].join(`
`),
      },
      statements: [
        {
          text: "Documents in one collection can have different fields, such as laptop and mug specs.",
          answer: !0,
        },
        {
          text: "The whole product can be read with a single lookup by sku.",
          answer: !0,
        },
        {
          text: "A document database gives you the same multi-table ACID joins as PostgreSQL by default.",
          answer: !1,
        },
      ],
      explain:
        "Document stores are schema-flexible and keep a whole object together for one-lookup reads. Joins across collections and multi-document transactions are weaker or costlier than in a relational database.",
    },
    {
      id: "psys-303",
      module: "sys-data",
      lesson: "sd-sql-nosql",
      type: "single",
      stem: "Contoso now runs PostgreSQL for orders, Redis for carts and MongoDB for the catalogue. A product price is edited in the catalogue, yet an order confirmation still shows the old price. Noor asks what went wrong with this polyglot persistence design. What is the most likely root cause?",
      options: [
        "The price exists in several stores and there is no single source of truth that updates the copies",
        "Polyglot persistence forbids storing prices in more than one database",
        "The relational database cannot store decimal numbers accurately",
        "Redis rejected the write because it is a NoSQL store",
      ],
      answer: 0,
      explain:
        "Polyglot persistence duplicates data. Without one source of truth and a reliable way to propagate changes, the copies drift apart.",
    },
    {
      id: "psys-304",
      module: "sys-data",
      lesson: "sd-indexing",
      type: "single",
      stem: "Leo created a composite index for Contoso orders and then reviewed three queries from the admin console. Which of these queries can NOT use the index efficiently? The index and queries are shown below.",
      code: {
        lang: "text",
        text: [
          "CREATE INDEX idx_o ON orders (customer_id, status, created_at);",
          "",
          "Q1: WHERE customer_id = 7",
          "Q2: WHERE customer_id = 7 AND status = 'paid'",
          "Q3: WHERE status = 'paid'",
          "Q4: WHERE customer_id = 7 AND status = 'paid' AND created_at > '2026-11-01'",
        ].join(`
`),
      },
      options: ["Q1", "Q2", "Q3", "Q4"],
      answer: 2,
      explain:
        "The index is sorted by customer_id first. Q3 skips that leftmost column, so the index cannot narrow the search and the database falls back to a scan. The other queries use a leftmost prefix.",
    },
    {
      id: "psys-305",
      module: "sys-data",
      lesson: "sd-indexing",
      type: "multi",
      stem: "The orders table at Contoso has grown to eight indexes, several created years ago by different teams. Inserts have slowed and the database memory is full. Priya reviews the costs of indexing before dropping some. Which two statements about indexes are correct? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Every insert or update must also update each affected index",
        "Indexes use extra disk space and memory",
        "An index speeds up writes because rows are kept sorted",
        "A B-tree index can only be used for exact match lookups, never for ranges",
        "Adding more indexes never changes the query planner's choices",
      ],
      answer: [0, 1],
      explain:
        "Indexes speed reads but add write work and storage. B-trees are sorted, so they also serve ranges and ordering; and more indexes give the planner more choices.",
    },
    {
      id: "psys-306",
      module: "sys-data",
      lesson: "sd-indexing",
      type: "match",
      stem: "Noor is reading the documentation of an LSM-tree database used for the Contoso chat history and wants to connect each term to what it does. Drag the appropriate term to each description.",
      prompts: [
        "The sorted in-memory structure that receives new writes first",
        "An immutable sorted file written to disk when the memtable is flushed",
        "A background job that merges files and drops overwritten values",
        "A compact structure that quickly says a key is definitely not in a file",
      ],
      choices: [
        "Memtable",
        "SSTable",
        "Compaction",
        "Bloom filter",
        "Write-ahead log",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "The memtable takes writes, the SSTable is the flushed file, compaction merges files, and the Bloom filter lets reads skip files that cannot contain the key.",
    },
    {
      id: "psys-307",
      module: "sys-data",
      lesson: "sd-replication",
      type: "single",
      stem: "Contoso configures PostgreSQL for its order leader with the settings below, where replica1 and replica2 are standbys. During a network problem both standbys become unreachable. What happens to new write transactions on the leader?",
      code: {
        lang: "ini",
        text: [
          "synchronous_commit = on",
          "synchronous_standby_names = 'FIRST 1 (replica1, replica2)'",
        ].join(`
`),
      },
      options: [
        "Commits wait, because at least one listed standby must confirm each commit",
        "Commits continue normally, because replication is asynchronous by default",
        "The leader silently drops the writes until a standby returns",
        "The leader promotes itself to a second leader and keeps accepting writes",
      ],
      answer: 0,
      explain:
        "FIRST 1 means the commit waits for one synchronous standby. If none is available, commits block until one returns or the setting is relaxed. That is the price of not losing acknowledged writes.",
    },
    {
      id: "psys-308",
      module: "sys-data",
      lesson: "sd-replication",
      type: "order",
      stem: "The leader of Contoso's inventory database stops sending heartbeats. Priya wants the standard failover sequence for leader-follower replication, ending with the old leader coming back safely. Drag the steps into the correct order.",
      items: [
        "Followers notice that heartbeats from the leader have stopped",
        "The most up-to-date follower is chosen as the new leader",
        "The application and other followers are pointed at the new leader",
        "The old leader returns and is demoted to a follower of the new one",
      ],
      explain:
        "Detect, choose the most caught-up follower, redirect traffic, and fence the old leader by demoting it so two leaders never accept writes (split brain).",
    },
    {
      id: "psys-309",
      module: "sys-data",
      lesson: "sd-replication",
      type: "single",
      stem: "Contoso runs a leaderless cluster with N=5 replicas and wants to write to 4 replicas before acknowledging, for extra safety. The team wants reads to always overlap with the latest write, using the fewest replicas per read. What is the smallest read quorum R that satisfies W + R greater than N?",
      options: ["1", "2", "3", "4"],
      answer: 1,
      explain:
        "With W=4 and N=5, R must satisfy 4 + R > 5, so R=2 is the smallest value. Any two replicas must include at least one of the four that stored the latest write.",
    },
    {
      id: "psys-310",
      module: "sys-data",
      lesson: "sd-sharding",
      type: "single",
      stem: "Contoso shards the orders table by month using range sharding. The load figures for the four shards are shown below, and the last shard is struggling every day. What is the underlying problem and the best change?",
      code: {
        lang: "text",
        text: [
          "shard  range            writes/s   cpu",
          "1      2026-01..2026-03       2     3%",
          "2      2026-04..2026-06       3     4%",
          "3      2026-07..2026-09       4     5%",
          "4      2026-10..2026-12  21,000    96%",
        ].join(`
`),
      },
      options: [
        "A rising timestamp key concentrates new writes on one shard; shard by a hash of customer_id",
        "Hash sharding is always slower, so more range shards should be added",
        "The shards have too few replicas; add read replicas to shard 4",
        "The database needs a larger index on the created_at column",
      ],
      answer: 0,
      explain:
        "With range sharding on a time key, all current writes land on the newest range, a hot shard. A hash of a high-cardinality key spreads writes evenly, at the cost of cheap time-range scans.",
    },
    {
      id: "psys-311",
      module: "sys-data",
      lesson: "sd-sharding",
      type: "yesno",
      stem: "Priya explains consistent hashing to the Contoso team using a ring of nodes. Keys are placed on the ring and each key is served by the first node clockwise from it. The team then adds virtual nodes. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "When one node is added to a ring of N nodes, only about 1/N of the keys move.",
          answer: !0,
        },
        {
          text: "Virtual nodes let each physical node own many small arcs, which evens out load.",
          answer: !0,
        },
        {
          text: "With virtual nodes, a failed node always dumps all its keys on a single neighbour.",
          answer: !1,
        },
      ],
      explain:
        "Consistent hashing limits movement to a small slice. Virtual nodes spread both load and the keys of a failed node across many neighbours instead of one.",
    },
    {
      id: "psys-312",
      module: "sys-data",
      lesson: "sd-sharding",
      type: "hotspot",
      stem: "Leo checks the configuration of a Cassandra node in the Contoso event cluster. Data is spread unevenly, and a single large arc of the ring is owned by each node, so adding a node is slow and unbalanced. Select the line that limits the number of virtual nodes per node.",
      code: {
        lang: "yaml",
        text: [
          "cluster_name: contoso-events",
          "num_tokens: 1",
          "partitioner: org.apache.cassandra.dht.Murmur3Partitioner",
          "endpoint_snitch: GossipingPropertyFileSnitch",
        ].join(`
`),
      },
      answer: [2],
      explain:
        "In Cassandra, num_tokens sets how many virtual-node tokens each node owns. A value of 1 gives one big arc per node; a larger value (for example 16) spreads many small arcs and balances the ring.",
    },
  ],
  a = [
    {
      id: "psys-401",
      module: "sys-caching",
      lesson: "sd-caching",
      type: "single",
      stem: "The Contoso Feed service first asks Redis for a deal. If Redis has no copy, the service itself queries the database, stores the result in Redis for 60 seconds and returns it. Redis never talks to the database. Which caching pattern is this?",
      options: ["Write-around", "Cache-aside", "Write-back", "Read-through"],
      answer: 1,
      explain:
        "In cache-aside the application owns the logic: check the cache, load from the database on a miss and fill the cache. In read-through the cache would do the loading.",
    },
    {
      id: "psys-402",
      module: "sys-caching",
      lesson: "sd-caching",
      type: "single",
      stem: "Noor measures the Contoso product cache and wants to know the average read time. A hit costs about 1 ms, and a miss costs the 1 ms cache check plus a 20 ms database query. Which average read time does the data below give?",
      code: {
        lang: "text",
        text: [
          "hit ratio          80%",
          "cache check        1 ms",
          "extra on a miss   20 ms",
          "avg = 1 + (1 - hit) x 20",
        ].join(`
`),
      },
      options: ["4 ms", "5 ms", "8 ms", "16 ms"],
      answer: 1,
      explain:
        "The average is 1 + 0.2 x 20 = 5 ms. Raising the hit ratio to 95% would cut it to 2 ms.",
    },
    {
      id: "psys-403",
      module: "sys-caching",
      lesson: "sd-caching",
      type: "hotspot",
      stem: "Contoso serves product photos through a CDN, but the CDN and the shoppers' browsers fetch every image from the origin each time, which wastes bandwidth. These are the response headers of an image. Select the line that stops browsers and the CDN from caching it.",
      code: {
        lang: "text",
        text: [
          "HTTP/1.1 200 OK",
          "Content-Type: image/webp",
          "Cache-Control: no-store",
          'ETag: "9f2c41"',
          "Content-Length: 48211",
        ].join(`
`),
      },
      answer: [3],
      explain:
        "Cache-Control: no-store forbids any cache from keeping the response. Something like public, max-age=86400 lets the browser and CDN reuse the image.",
    },
    {
      id: "psys-404",
      module: "sys-caching",
      lesson: "sd-caching",
      type: "yesno",
      stem: "Leo is picking an eviction policy for the Redis cache that holds Contoso product pages. Memory is full and some entries must be dropped to make room. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "LRU removes the entries that were used least recently.",
          answer: !0,
        },
        {
          text: "FIFO removes the entries that are read least often.",
          answer: !1,
        },
        {
          text: "LFU keeps entries that are used often, even if they are old.",
          answer: !0,
        },
      ],
      explain:
        "LRU looks at recency and LFU at frequency. FIFO removes the oldest inserted entry, no matter how popular it is.",
    },
    {
      id: "psys-405",
      module: "sys-caching",
      lesson: "sd-cache-pitfalls",
      type: "order",
      stem: "Maya changes the price of a product in contoso.shop and the team wants shoppers to see it immediately. The service uses delete-on-write invalidation with cache-aside reads. Place the steps in the order they happen. Drag the steps into the correct order.",
      items: [
        "The service updates the price in the database",
        "The service deletes the product key from Redis",
        "The next shopper request misses the cache",
        "The service reads the new price from the database",
        "The service stores the new copy in Redis with a TTL",
      ],
      explain:
        "Update the source of truth first, delete the stale copy, and let the next read miss, reload and refill the cache.",
    },
    {
      id: "psys-406",
      module: "sys-caching",
      lesson: "sd-cache-pitfalls",
      type: "match",
      stem: "Priya reviews four incidents on contoso.shop and picks a defence for each one. Choose the best defence for every incident. Drag the appropriate defence to each incident.",
      prompts: [
        "A popular key expires and hundreds of requests rebuild it at once",
        "Bots request thousands of IDs that do not exist",
        "One key receives 200,000 reads per second and overloads one node",
        "A deleted price keeps showing for ten minutes after a database update",
      ],
      choices: [
        "Rebuild lock with early refresh",
        "Bloom filter and negative caching",
        "Local copy or key splitting",
        "Delete the key on write",
        "Write-back caching",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "A stampede needs a lock or early refresh, penetration needs a Bloom filter or negative cache, a hot key needs spreading, and a stale copy needs invalidation on write.",
    },
    {
      id: "psys-407",
      module: "sys-caching",
      lesson: "sd-caching",
      type: "multi",
      stem: "Noor checks the Redis cache for Contoso and finds a low hit ratio, memory at its limit and constant evictions, as shown below. Which two actions most directly improve the hit ratio? Each correct answer presents part of the solution. Choose two.",
      code: {
        lang: "text",
        text: [
          "used_memory_human:4.00G",
          "maxmemory_human:4.00G",
          "evicted_keys:1830442",
          "keyspace_hits:7200000",
          "keyspace_misses:2800000",
        ].join(`
`),
      },
      options: [
        "Increase maxmemory so more hot entries fit",
        "Stop caching rarely reused large objects",
        "Lower every TTL to 5 seconds",
        "Switch the policy to noeviction",
      ],
      answer: [0, 1],
      explain:
        "Hits are 72% and the cache is evicting entries it still needs. More memory, or keeping out data that is rarely reused, retains more hot keys. Short TTLs would lower the ratio and noeviction would make writes fail.",
    },
  ],
  o = [
    {
      id: "psys-501",
      module: "sys-async",
      lesson: "sd-queues",
      type: "single",
      stem: "Contoso workers poll an SQS queue in a loop with the command below. The queue is empty most of the night, yet the bill shows millions of ReceiveMessage calls and many of them return nothing. Which change reduces empty responses and cost without delaying messages when they do arrive?",
      code: {
        lang: "bash",
        text: [
          "while true; do",
          "  aws sqs receive-message \\",
          '    --queue-url "$QUEUE_URL" \\',
          "    --wait-time-seconds 0 \\",
          "    --max-number-of-messages 1",
          "done",
        ].join(`
`),
      },
      options: [
        "Use long polling, for example --wait-time-seconds 20, so a call waits for a message",
        "Set the visibility timeout to 0 so messages return faster",
        "Switch to a FIFO queue so empty receives are not billed",
        "Delete the dead-letter queue to reduce the number of calls",
      ],
      answer: 0,
      explain:
        "Short polling returns immediately even when the queue is empty. Long polling holds the request open up to 20 seconds and returns as soon as a message appears, which cuts empty responses and cost.",
    },
    {
      id: "psys-502",
      module: "sys-async",
      lesson: "sd-queues",
      type: "yesno",
      stem: "Contoso uses an SQS Standard queue with a dead-letter queue and three competing workers to process shipping labels. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "A message that fails more times than the configured maximum receive count is moved to the dead-letter queue.",
          answer: !0,
        },
        {
          text: "Each message is delivered to all three workers at the same time.",
          answer: !1,
        },
        {
          text: "Alerting on dead-letter queue depth helps the team notice poison messages.",
          answer: !0,
        },
      ],
      explain:
        "Competing consumers share the queue so each message goes to one worker. After too many failed receives the broker parks the message in the DLQ, and a depth alarm makes it visible to the team.",
    },
    {
      id: "psys-503",
      module: "sys-async",
      lesson: "sd-queues",
      type: "single",
      stem: "Contoso processes order updates with ten workers on one queue. Support reports that a customer's cancel request is sometimes handled before the order it cancels, because different workers take the two messages. The team still needs to keep the ten workers busy for other customers. What is the best design change?",
      options: [
        "Use a FIFO queue and set the message group id to the customer id",
        "Reduce the queue to a single worker for all customers",
        "Increase the visibility timeout so messages are processed slower",
        "Send every update to every worker and let them vote",
      ],
      answer: 0,
      explain:
        "In a FIFO queue, messages with the same group id are delivered in order and one at a time, while different groups run in parallel. That keeps per-customer order without giving up parallelism.",
    },
    {
      id: "psys-504",
      module: "sys-async",
      lesson: "sd-streams",
      type: "single",
      stem: "Contoso's checkout publishes payment events to Kafka. During a broker failure the team lost a few events that the producer had already seen acknowledged, because the leader replica had not copied them yet. The producer configuration is shown below. Which change best prevents losing acknowledged events?",
      code: {
        lang: "ini",
        text: [
          "bootstrap.servers=broker1:9092,broker2:9092",
          "acks=1",
          "retries=5",
          "linger.ms=5",
        ].join(`
`),
      },
      options: [
        "Set acks=all and use a topic with min.insync.replicas=2",
        "Set linger.ms=0 so that records are sent faster",
        "Increase the number of consumer pods in the group",
        "Set acks=0 so that the producer never waits for the broker",
      ],
      answer: 0,
      explain:
        "With acks=1 only the leader confirms, so a leader crash can lose the record. acks=all waits for the in-sync replicas, and min.insync.replicas=2 ensures at least two copies exist before the ack.",
    },
    {
      id: "psys-505",
      module: "sys-async",
      lesson: "sd-streams",
      type: "multi",
      stem: "Contoso has an SQS queue today. Leo wants a design where Billing, Inventory and a new Analytics service all receive every order event, and where Analytics can rebuild its numbers by reading last week's events again. Which two properties make a Kafka topic a better fit than a standard queue? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Records are retained after reading, so a group can rewind its offsets and replay",
        "Each consumer group keeps its own offsets, so every group receives every record",
        "A topic removes each record as soon as the first consumer reads it",
        "A topic guarantees global ordering across all partitions",
        "A topic needs no keys or partition planning",
      ],
      answer: [0, 1],
      explain:
        "Retention and per-group offsets give replay and fan-out to many services. Records are not deleted on read, ordering holds only inside a partition, and the partition key matters.",
    },
    {
      id: "psys-506",
      module: "sys-async",
      lesson: "sd-streams",
      type: "match",
      stem: "Noor is learning Kafka terms from the Contoso orders topic. Match each description to the right term. Drag the appropriate term to each description.",
      prompts: [
        "An append-only log that holds a share of a topic's records and is the unit of parallelism and ordering.",
        "The position number of a record inside a partition.",
        "A set of consumers that share a topic's partitions among them and track their own progress.",
        "The setting that decides how long records stay on the broker after they were written.",
      ],
      choices: [
        "Partition",
        "Offset",
        "Consumer group",
        "Retention",
        "Watermark",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "A partition is an ordered log, an offset numbers its records, a consumer group splits partitions among its members, and retention defines how long data is kept. A watermark belongs to stream processing time handling.",
    },
    {
      id: "psys-507",
      module: "sys-async",
      lesson: "sd-batch-stream",
      type: "single",
      stem: "Priya configures a fraud rule in a stream job: count the cards used on one device in the last 10 minutes, and update the result every 2 minutes. The window definition is shown below. How many windows does a single event belong to?",
      code: {
        lang: "text",
        text: [
          "window type    sliding",
          "window size    10 minutes",
          "slide interval  2 minutes",
          "time basis     event time",
        ].join(`
`),
      },
      options: [
        "5 windows, because the size is five times the slide",
        "1 window, because windows never overlap",
        "10 windows, one for each minute of the window size",
        "2 windows, one for each slide",
      ],
      answer: 0,
      explain:
        "A sliding window overlaps with its neighbours: size divided by slide gives 10 / 2 = 5 windows per event. A tumbling window would place each event in exactly one window.",
    },
    {
      id: "psys-508",
      module: "sys-async",
      lesson: "sd-batch-stream",
      type: "multi",
      stem: "Contoso's data team lists workloads and decides where a nightly batch job is enough and where stream processing is needed. Which two workloads are best served by a batch job? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Monthly sales reports for finance, needed by 08:00 the next day",
        "Rebuilding recommendation models from the last year of orders every night",
        "Blocking a stolen card within seconds of the first suspicious purchase",
        "A live dashboard showing orders per minute during the Black Friday sale",
        "Alerting when a checkout error rate crosses 5% in the last minute",
      ],
      answer: [0, 1],
      explain:
        "Reports and model rebuilds over large bounded data tolerate hours of delay, so batch is cheaper and simpler. Fraud blocking, live dashboards and error alerts need results in seconds.",
    },
    {
      id: "psys-509",
      module: "sys-async",
      lesson: "sd-batch-stream",
      type: "single",
      stem: "A MapReduce job counts reviews per product. The job takes four hours, and the task report below shows that one reducer runs far longer than the others because one product id appears in most of the records. What is the best way to reduce the total run time?",
      code: {
        lang: "text",
        text: [
          "reducer  records_in   duration",
          "r1       1,100,000    4 min",
          "r2       1,300,000    5 min",
          "r3       48,000,000   3 h 52 min",
          "r4       900,000      3 min",
        ].join(`
`),
      },
      options: [
        "Add a combiner and spread the hot key across reducers, for example by salting it",
        "Add more mappers, because the map phase is the bottleneck",
        "Move the output to a data warehouse instead of the lake",
        "Increase the number of tumbling windows",
      ],
      answer: 0,
      explain:
        "One hot key sends most pairs to one reducer after the shuffle, so the job waits for it. A combiner shrinks the data before the shuffle, and salting the key splits the hot key over several reducers that are merged afterwards.",
    },
  ],
  n = [
    {
      id: "psys-601",
      module: "sys-resilience",
      lesson: "sd-rate-limiting",
      type: "single",
      stem: "Contoso gives each partner API key a token bucket, configured as below. A partner has been idle for a long time, so its bucket is full. Then the partner sends 30 requests at the same instant. Ignoring refill during that instant, how many are accepted and how many get HTTP 429?",
      code: {
        lang: "yaml",
        text: [
          "rate_limit:",
          "  algorithm: token_bucket",
          "  capacity: 20",
          "  refill_per_second: 5",
          "  key: api_key",
        ].join(`
`),
      },
      options: [
        "20 accepted, 10 rejected",
        "5 accepted, 25 rejected",
        "30 accepted, none rejected",
        "25 accepted, 5 rejected",
      ],
      answer: 0,
      explain:
        "A full bucket holds 20 tokens, so 20 requests pass at once. The other 10 find the bucket empty and are rejected until tokens refill at 5 per second.",
    },
    {
      id: "psys-602",
      module: "sys-resilience",
      lesson: "sd-rate-limiting",
      type: "yesno",
      stem: `Noor is writing the API documentation for contoso.shop and wants to describe how the gateway behaves when a client is over its limit, and how the counters work behind the scenes.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "A Retry-After header on a 429 response tells the client how long to wait before trying again.",
          answer: !0,
        },
        {
          text: "A fixed window counter can let through about twice the limit across a window boundary.",
          answer: !0,
        },
        {
          text: "Counting requests separately in each of three gateways enforces one global limit exactly.",
          answer: !1,
        },
      ],
      explain:
        "Retry-After guides well-behaved clients, and fixed windows reset sharply at the boundary. Separate local counters multiply the real limit by the number of gateways unless they share a store.",
    },
    {
      id: "psys-603",
      module: "sys-resilience",
      lesson: "sd-rate-limiting",
      type: "hotspot",
      stem: "The gateway rejects requests that exceed the limit with the response below, but the partner’s client library keeps retrying immediately because it reads the status as a server failure. Select the line that uses the wrong status for a rate limit rejection.",
      code: {
        lang: "text",
        text: [
          "HTTP/1.1 503 Service Unavailable",
          "Retry-After: 30",
          "RateLimit-Limit: 100",
          "RateLimit-Remaining: 0",
        ].join(`
`),
      },
      answer: [1],
      explain:
        "Rate limit rejections use 429 Too Many Requests. 503 tells clients the whole service is unavailable, which they often retry differently.",
    },
    {
      id: "psys-604",
      module: "sys-resilience",
      lesson: "sd-fault-tolerance",
      type: "single",
      stem: "Maya adds a retry budget to the checkout client so retries cannot overwhelm payments-api during an incident. The budget and the current traffic are shown below. What is the largest number of retries per second the client may send?",
      code: {
        lang: "text",
        text: [
          "normal requests : 2,000 / s",
          "retry budget    : 10% of requests",
          "max attempts    : 3 per request",
        ].join(`
`),
      },
      options: [
        "200 retries per second",
        "600 retries per second",
        "2,000 retries per second",
        "6,000 retries per second",
      ],
      answer: 0,
      explain:
        "A 10% budget on 2,000 requests per second allows 200 retries per second. The per-request cap of 3 attempts does not raise the total beyond the budget.",
    },
    {
      id: "psys-605",
      module: "sys-resilience",
      lesson: "sd-fault-tolerance",
      type: "order",
      stem: "A circuit breaker protects calls from checkout to the inventory service. Inventory has a bad deployment, then recovers after a rollback. Place the events in the order the breaker moves through its states. Drag the steps into the correct order.",
      items: [
        "Closed: calls pass and failures are counted in a sliding window",
        "The failure rate passes the threshold and the breaker opens",
        "Open: calls fail fast or use a fallback for the wait duration",
        "Half-open: a few trial calls are let through",
        "The trial calls succeed and the breaker closes again",
      ],
      explain:
        "The breaker counts while closed, trips to open, waits, tests in half-open, and returns to closed only when the trial calls succeed.",
    },
    {
      id: "psys-606",
      module: "sys-resilience",
      lesson: "sd-fault-tolerance",
      type: "multi",
      stem: "The retry settings below caused a retry storm when the pricing service slowed down: every client retried at once, and the extra load kept the service down. The team wants clients to retry more politely. Which two changes help most? Choose two.",
      code: {
        lang: "yaml",
        text: [
          "retry:",
          "  maxAttempts: 6",
          "  waitDuration: 0ms",
          "  retryOn: [timeout, 503, 500]",
        ].join(`
`),
      },
      options: [
        "Add exponential backoff with random jitter to the wait",
        "Reduce the attempts and cap retries with a budget",
        "Set waitDuration to 0ms for every attempt",
        "Raise maxAttempts to 12 so more requests succeed",
        "Retry on every HTTP status including 4xx errors",
      ],
      answer: [0, 1],
      explain:
        "Backoff with jitter spreads retries out, and fewer attempts with a budget limits amplification. More attempts or no wait only make the overload worse.",
    },
    {
      id: "psys-607",
      module: "sys-resilience",
      lesson: "sd-fault-tolerance",
      type: "match",
      stem: "Priya is explaining resilience patterns to Noor during an incident review. Each pattern solves a different part of the problem. Drag the appropriate pattern to each description.",
      prompts: [
        "Separate thread pools so a slow payments call cannot use up threads needed by search",
        "Dropping reviews and recommendations first when the system is overloaded",
        "Showing pay on delivery when card payments are unavailable",
        "Failing a call after 2 seconds rather than waiting indefinitely",
      ],
      choices: [
        "Bulkhead",
        "Load shedding",
        "Graceful degradation",
        "Timeout",
        "Backpressure",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Bulkheads isolate resources, shedding drops low-priority work, degradation offers a reduced feature, and timeouts bound the wait. Backpressure slows producers instead.",
    },
    {
      id: "psys-608",
      module: "sys-resilience",
      lesson: "sd-disaster-recovery",
      type: "single",
      stem: "Contoso Pay needs a disaster recovery design for its order service in a second EU region. The business accepts losing up to one minute of data and up to 10 minutes of downtime, and asks for the lowest cost that meets both numbers. Which strategy fits best?",
      options: [
        "Warm standby with continuous replication and a scaled-down running stack",
        "Backup and restore with a nightly copy to the second region",
        "Pilot light with the application servers switched off and no automation",
        "Active-active in both regions with spare capacity for either one",
      ],
      answer: 0,
      explain:
        "A warm standby has seconds of RPO and minutes of RTO at less cost than active-active. Backup and restore is far too slow, and a cold pilot light usually needs more than 10 minutes.",
    },
    {
      id: "psys-609",
      module: "sys-resilience",
      lesson: "sd-disaster-recovery",
      type: "hotspot",
      stem: "Leo configures failover DNS for contoso.shop. During a drill the primary region was declared down, yet many shoppers kept reaching it for almost a day because their resolvers kept the old answer. Select the line that causes this delay.",
      code: {
        lang: "yaml",
        text: [
          "record:",
          "  name: contoso.shop",
          "  type: A",
          "  routing: failover",
          "  ttl: 86400",
          "  health_check: https://eu-west.contoso.shop/health",
        ].join(`
`),
      },
      answer: [5],
      explain:
        "A TTL of 86,400 seconds lets resolvers cache the answer for a full day. Failover records should use a short TTL, such as 60 seconds.",
    },
  ],
  r = [
    {
      id: "psys-701",
      module: "sys-distributed",
      lesson: "sd-consistency",
      type: "single",
      stem: "Contoso moves its account service to Azure Cosmos DB with replicas in several regions. Customers complain that right after changing their email they sometimes see the old one, but nobody minds if other users see it a moment later. The account is currently set up as below. Which default consistency level is the cheapest one that fixes the complaint?",
      code: {
        lang: "json",
        text: [
          "{",
          '  "name": "contoso-accounts",',
          '  "consistencyPolicy": {',
          '    "defaultConsistencyLevel": "Eventual"',
          "  }",
          "}",
        ].join(`
`),
      },
      options: [
        "Session, which gives each client read-your-writes",
        "Strong, which makes every read linearizable",
        "Keep Eventual and ask users to refresh",
        "Consistent Prefix, which only keeps writes in order",
      ],
      answer: 0,
      explain:
        "Session consistency guarantees that a client reads its own writes and sees monotonic reads, without the latency and availability cost of Strong. Consistent Prefix keeps order but does not guarantee seeing your own latest write.",
    },
    {
      id: "psys-702",
      module: "sys-distributed",
      lesson: "sd-consistency",
      type: "order",
      stem: "Contoso wants read-your-writes on profile pages while serving most reads from lagging replicas. The app saves a change and returns the version number to the browser session. Place the steps in the order they happen. Drag the steps into the correct order.",
      items: [
        "The user saves a change and the leader returns version 12",
        "The app stores version 12 in the user's session",
        "The next page load sends a read with a minimum version of 12",
        "A replica that is still at version 11 is skipped or the read goes to the leader",
        "The user sees the new data",
      ],
      explain:
        "The version token carries what the user has already seen, so any replica older than that is skipped for this user, and others are unaffected.",
    },
    {
      id: "psys-703",
      module: "sys-distributed",
      lesson: "sd-consistency",
      type: "multi",
      stem: "A Contoso service stores each record on 5 replicas. Priya must pick write and read quorum sizes for the checkout table so that every read is guaranteed to overlap the most recent successful write. Which two settings satisfy the overlap rule W + R greater than N? Each correct answer presents part of the solution. Choose two.",
      options: [
        "W = 3 and R = 3",
        "W = 5 and R = 1",
        "W = 2 and R = 2",
        "W = 1 and R = 3",
        "W = 3 and R = 2",
      ],
      answer: [0, 1],
      explain:
        "With N = 5, W + R must be at least 6. 3 + 3 = 6 and 5 + 1 = 6 qualify. The others sum to 4, 4 and 5, which can miss the latest write.",
    },
    {
      id: "psys-704",
      module: "sys-distributed",
      lesson: "sd-consensus",
      type: "single",
      stem: "Contoso runs a five-node Raft group for its configuration store across three availability zones. A network fault isolates zone C, leaving nodes as shown below. Clients on both sides keep sending writes. What happens?",
      code: {
        lang: "text",
        text: [
          "zone A: node-1 (leader), node-2",
          "zone B: node-3, node-4",
          "zone C: node-5   <- cut off from A and B",
          "",
          "cluster size 5, majority 3",
        ].join(`
`),
      },
      options: [
        "Zones A and B keep committing writes; node-5 cannot commit anything",
        "Both sides keep committing writes and merge later",
        "The whole cluster stops because a node is unreachable",
        "Node-5 elects itself leader because it has the highest node id",
      ],
      answer: 0,
      explain:
        "Four connected nodes form a majority of five, so the leader keeps committing. Node-5 alone can never gather three votes, so it cannot become leader or commit writes.",
    },
    {
      id: "psys-705",
      module: "sys-distributed",
      lesson: "sd-consensus",
      type: "multi",
      stem: "Noor is reading about how Raft keeps a cluster safe when leaders fail and messages are delayed. She lists some rules of the protocol and wants to confirm which ones are real. Which two statements about Raft are correct? Each correct answer presents part of the solution. Choose two.",
      options: [
        "A node votes for at most one candidate in a given term",
        "An entry is committed once it is stored on a majority of nodes",
        "Every node accepts client writes and replicates them peer to peer",
        "A node that sees a lower term in a message adopts that term",
        "Election timeouts are identical on all nodes so elections finish fast",
      ],
      answer: [0, 1],
      explain:
        "One vote per term and majority commit are core safety rules. Only the leader takes writes, nodes adopt a higher (not lower) term, and timeouts are randomised to avoid split votes.",
    },
    {
      id: "psys-706",
      module: "sys-distributed",
      lesson: "sd-consensus",
      type: "yesno",
      stem: "Leo is deciding how Contoso should coordinate its background workers, so that exactly one of them runs the nightly price import. He is considering a lock stored in etcd with a lease. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "A lock with only an expiry time can still be held by a paused process that does not know it has expired, so a fencing token is needed for correctness.",
          answer: !0,
        },
        {
          text: "A three-node etcd cluster keeps working when one node fails.",
          answer: !0,
        },
        {
          text: "Running the same lock on two etcd nodes that do not replicate to each other is a safe way to avoid a single point of failure.",
          answer: !1,
        },
      ],
      explain:
        "Leases can expire while a process is paused, so storage should check fencing tokens. Three nodes tolerate one failure. Two unreplicated lock servers can each grant the lock, which is split brain.",
    },
    {
      id: "psys-707",
      module: "sys-distributed",
      lesson: "sd-transactions",
      type: "hotspot",
      stem: "Maya defines the Contoso checkout saga in a workflow file. When shipping fails, customers are charged a second time instead of getting their money back. Select the line that defines the wrong compensating action.",
      code: {
        lang: "yaml",
        text: [
          "saga: checkout",
          "steps:",
          "  - name: reserve-stock",
          "    action: inventory.reserve",
          "    compensate: inventory.release",
          "  - name: charge-card",
          "    action: payment.charge",
          "    compensate: payment.charge",
          "  - name: book-courier",
          "    action: shipping.book",
        ].join(`
`),
      },
      answer: [8],
      explain:
        "The compensation for a charge is a refund. Charging again repeats the original effect instead of undoing it. The last step has no compensation because nothing runs after it that needs undoing.",
    },
    {
      id: "psys-708",
      module: "sys-distributed",
      lesson: "sd-transactions",
      type: "match",
      stem: "Priya is explaining the trade-offs between ways of keeping a multi-service operation consistent. She wants the team to connect each description with the pattern it fits best. Drag the appropriate pattern to each description.",
      prompts: [
        "Services react to each other's events with no central controller",
        "A central component tells each service what to do and tracks the progress",
        "All participants vote, then all commit or all abort, holding locks meanwhile",
        "Each service commits locally and undoes earlier steps if a later one fails",
      ],
      choices: [
        "Choreographed saga",
        "Orchestrated saga",
        "Two-phase commit",
        "Saga with compensations",
        "Read replica",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Choreography is decentralised events, orchestration has a controller, 2PC is the vote-then-commit protocol with locks, and a saga undoes committed steps with compensations.",
    },
    {
      id: "psys-709",
      module: "sys-distributed",
      lesson: "sd-transactions",
      type: "single",
      stem: "Contoso's Payment service saves each charge in its database and then needs to publish a PaymentTaken event for Shipping. The team adopts a transactional outbox. A colleague asks why the outbox row has to be written in the same database transaction as the charge instead of a separate call afterwards. What is the best answer?",
      options: [
        "So the charge and the event record commit or fail together, leaving no gap where one exists without the other",
        "So the broker can enforce exactly-once delivery to every consumer",
        "So the database can run two-phase commit with the broker",
        "So consumers no longer need to handle duplicate messages",
      ],
      answer: 0,
      explain:
        "One local transaction makes the data change and the event record atomic. Delivery from the outbox to the broker is still at least once, so consumers must remain idempotent.",
    },
    {
      id: "psys-710",
      module: "sys-distributed",
      lesson: "sd-time-ids",
      type: "single",
      stem: "Contoso evaluates UUID v7 for order IDs. Leo generates three IDs one after the other on a server and prints them. He asks which part of a UUID v7 makes such IDs sort roughly by creation time. Look at the output below and choose the best explanation.",
      code: {
        lang: "text",
        text: [
          "018f3c2a-7b10-7c3e-9a41-2f6d8e01b7aa",
          "018f3c2a-7b11-7d02-8c55-0a9e41d3c2f0",
          "018f3c2a-7b13-7a98-b1e7-5d20c4a98e13",
        ].join(`
`),
      },
      options: [
        "The leading 48 bits hold a millisecond timestamp",
        "The final 12 hexadecimal digits hold a counter",
        "The digit 7 is a random number that grows over time",
        "The hyphens encode the creation order",
      ],
      answer: 0,
      explain:
        "UUID v7 begins with a 48-bit Unix millisecond timestamp, so later IDs sort higher. The digit 7 is the version number, and the rest is mostly random bits.",
    },
    {
      id: "psys-711",
      module: "sys-distributed",
      lesson: "sd-time-ids",
      type: "order",
      stem: "Contoso's Snowflake-style generator must produce a unique 64-bit ID each time an order is created, without calling any other service. Place the generator steps in the order they run. Drag the steps into the correct order.",
      items: [
        "Read the current time in milliseconds",
        "Check the time is not earlier than the last timestamp used",
        "Increment the sequence if it is the same millisecond, otherwise reset it to zero",
        "Combine the timestamp, machine id and sequence into one 64-bit number",
        "Return the ID to the caller",
      ],
      explain:
        "The generator guards against a clock moving backwards, advances the per-millisecond sequence, then packs the three fields into the ID.",
    },
    {
      id: "psys-712",
      module: "sys-distributed",
      lesson: "sd-time-ids",
      type: "single",
      stem: "Contoso uses Lamport clocks to order events in an audit log. Server A is at logical time 4 and sends a message. Server B, currently at logical time 2, receives it. The trace is shown below. What is B's logical clock after processing the message?",
      code: {
        lang: "text",
        text: [
          "A: L=4  --send(msg, L=4)-->  B",
          "B: L=2  receive(msg)",
          "rule: L = max(local, received) + 1",
        ].join(`
`),
      },
      options: ["5", "4", "3", "6"],
      answer: 0,
      explain:
        "max(2, 4) + 1 = 5. The receive event gets a number greater than the send event, which preserves cause before effect.",
    },
  ],
  i = [
    {
      id: "psys-801",
      module: "sys-storage",
      lesson: "sd-object-storage",
      type: "order",
      stem: "A merchant uploads a 4 GB product video to Contoso. To keep the app servers free, the upload goes straight from the browser to the bucket using a presigned URL and multipart upload. Place the steps in the order they happen. Drag the steps into the correct order.",
      items: [
        "The browser asks the app server for permission to upload",
        "The app server signs a short-lived URL and returns it",
        "The browser uploads the parts directly to the bucket in parallel",
        "The bucket sends an ObjectCreated event to the app",
        "The app saves a metadata row with the key and size in the database",
      ],
      explain:
        "The app only signs a link and later records metadata. The bytes never pass through the app server, which is the point of presigned URLs.",
    },
    {
      id: "psys-802",
      module: "sys-storage",
      lesson: "sd-object-storage",
      type: "single",
      stem: "Contoso serves product photos through a CDN, yet the dashboard shows a 0% cache hit ratio and the bucket bill keeps growing. Priya inspects the response headers of one image, shown below. What should the team change to let the CDN cache the photo for a long time?",
      code: {
        lang: "text",
        text: [
          "HTTP/1.1 200 OK",
          "Content-Type: image/jpeg",
          "Cache-Control: no-store",
          'ETag: "a1b2c3"',
          "Content-Length: 412331",
        ].join(`
`),
      },
      options: [
        "Replace no-store with a long max-age and put a version or hash in the key",
        "Change the Content-Type to application/octet-stream",
        "Remove the ETag so the CDN cannot compare versions",
        "Move the photos to a block storage volume",
      ],
      answer: 0,
      explain:
        "Cache-Control: no-store forbids caching. A long max-age lets the edge keep the file, and a versioned key (main.v7.jpg) means a new image gets a new URL, so nothing stale is served.",
    },
    {
      id: "psys-803",
      module: "sys-storage",
      lesson: "sd-object-storage",
      type: "single",
      stem: "A security scan found a Contoso bucket that exposed customer uploads to the internet after someone attached a public access control list. Leo runs the command below on the media bucket. What does it achieve?",
      code: {
        lang: "bash",
        text: [
          "aws s3api put-public-access-block \\",
          "  --bucket contoso-media \\",
          "  --public-access-block-configuration \\",
          "  BlockPublicAcls=true,IgnorePublicAcls=true,\\",
          "  BlockPublicPolicy=true,RestrictPublicBuckets=true",
        ].join(`
`),
      },
      options: [
        "It deletes every object that was ever public",
        "It blocks public access even if a public ACL or policy is added later",
        "It encrypts the bucket with a customer-managed key",
        "It moves the bucket to the archive tier",
      ],
      answer: 1,
      explain:
        "Block Public Access overrides public ACLs and bucket policies, so a mistake later cannot expose the data. Shoppers should reach media through presigned URLs or the CDN instead.",
    },
    {
      id: "psys-804",
      module: "sys-storage",
      lesson: "sd-search",
      type: "hotspot",
      stem: "Maya indexes product names with the mapping below. Shoppers who search for running shoes do not find products titled Runs well, because the words never match. Select the line that makes the query side use different rules than the index side.",
      code: {
        lang: "json",
        text: [
          "{",
          '  "properties": {',
          '    "name": {',
          '      "type": "text",',
          '      "analyzer": "english",',
          '      "search_analyzer": "keyword"',
          "    }",
          "  }",
          "}",
        ].join(`
`),
      },
      answer: [6],
      explain:
        "The query text must go through the same analysis as the indexed text. The keyword search analyzer keeps the whole query as one unstemmed token, so it can never meet the stemmed terms in the index.",
    },
    {
      id: "psys-805",
      module: "sys-storage",
      lesson: "sd-search",
      type: "single",
      stem: "The products index has three primary shards and one replica of each, spread over three nodes as listed below. Node n3 loses power during Black Friday. What happens to search?",
      code: {
        lang: "text",
        text: [
          "index    shard prirep state    node",
          "products 0     p      STARTED  n1",
          "products 0     r      STARTED  n2",
          "products 1     p      STARTED  n2",
          "products 1     r      STARTED  n3",
          "products 2     p      STARTED  n3",
          "products 2     r      STARTED  n1",
        ].join(`
`),
      },
      options: [
        "Search stops until n3 comes back, because shard 2 is lost",
        "The replica of shard 2 on n1 is promoted to primary and all data stays searchable",
        "Only shards 0 and 1 are searched, and results are silently incomplete",
        "The cluster deletes the replicas to free memory",
      ],
      answer: 1,
      explain:
        "A replica lives on a different node from its primary. When n3 fails, the copy of shard 2 on n1 becomes the primary, and the cluster rebuilds the missing replica copies on the surviving nodes if there is room.",
    },
    {
      id: "psys-806",
      module: "sys-storage",
      lesson: "sd-search",
      type: "yesno",
      stem: "Contoso's search team reviews a proposal for the new typeahead box and its data pipeline. The box sends a request on every keystroke, and the index is fed from PostgreSQL. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "Debouncing keystrokes and caching popular short prefixes reduce load on the cluster.",
          answer: !0,
        },
        {
          text: "The search index should be treated as the source of truth for product prices.",
          answer: !1,
        },
        {
          text: "Change data capture avoids the drift that a failed dual write can cause.",
          answer: !0,
        },
      ],
      explain:
        "Typeahead traffic is heavy, so debounce and cache. The index is a derived copy, and CDC reads the database log so a failed update can be retried rather than lost.",
    },
    {
      id: "psys-807",
      module: "sys-storage",
      lesson: "sd-security",
      type: "order",
      stem: "A shopper signs in to contoso.shop with OpenID Connect using the authorization code flow with PKCE. Place the steps in the order they happen. Drag the steps into the correct order.",
      items: [
        "The shopper clicks Sign in on the shop",
        "The shop redirects the browser to the identity provider with a PKCE code challenge",
        "The shopper enters a password and a second factor at the identity provider",
        "The identity provider redirects back to the shop with a one-time code",
        "The shop backend sends the code and the verifier to the token endpoint and receives tokens",
      ],
      explain:
        "The password is only ever typed at the identity provider. The code travels through the browser, but only the backend holding the PKCE verifier can exchange it for tokens.",
    },
    {
      id: "psys-808",
      module: "sys-storage",
      lesson: "sd-security",
      type: "single",
      stem: "Contoso sees thousands of failed login attempts per minute from rotating addresses using stolen passwords. Leo adds the nginx rule below to the login endpoint. What is the effect on one client address?",
      code: {
        lang: "ini",
        text: [
          "limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;",
          "",
          "server {",
          "  location /login {",
          "    limit_req zone=login burst=3 nodelay;",
          "    limit_req_status 429;",
          "    proxy_pass http://shop_backend;",
          "  }",
          "}",
        ].join(`
`),
      },
      options: [
        "Requests beyond about five per minute plus a small burst receive HTTP 429",
        "Every request is delayed by five minutes before being forwarded",
        "The address is blocked permanently after the first failed password",
        "Only requests with a valid session cookie are counted",
      ],
      answer: 0,
      explain:
        "limit_req allows the configured rate with a short burst and rejects the rest with the chosen status, here 429 Too Many Requests. Rotating addresses still need account-level limits, MFA and bot detection.",
    },
    {
      id: "psys-809",
      module: "sys-storage",
      lesson: "sd-security",
      type: "match",
      stem: "The Contoso security review lists four threats against the shop. For each threat, choose the control that addresses it most directly. Drag the appropriate control to each threat.",
      prompts: [
        "Someone steals a database backup file from a storage bucket",
        "An attacker reads traffic between a browser and the gateway on public Wi-Fi",
        "A request puts SQL injection text in a query string",
        "A developer commits the database password to Git",
      ],
      choices: [
        "Encryption at rest",
        "TLS",
        "Web application firewall",
        "Secrets manager",
        "Rate limiting",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Encryption at rest protects stolen storage, TLS protects traffic in transit, a WAF filters known attack patterns, and a secrets manager keeps credentials out of source code. Rate limiting does not address any of these four directly.",
    },
  ],
  d = [
    {
      id: "psys-901",
      module: "sys-cases",
      lesson: "sd-case-shortener",
      type: "single",
      stem: "Maya plans storage for ctso.link. Contoso expects 100 million new links a month, the links must be kept for five years, and each row (key, long URL, user, timestamps) takes about 500 bytes. Roughly how much raw data will the links table hold at the end of year five?",
      code: {
        lang: "text",
        text: [
          "links per month = 100,000,000",
          "months kept     = 60",
          "bytes per row   = 500",
        ].join(`
`),
      },
      options: ["About 300 GB", "About 3 TB", "About 30 TB", "About 300 TB"],
      answer: 1,
      explain:
        "100 million x 60 = 6 billion rows, and 6 billion x 500 bytes = 3 TB. Replicas multiply the physical footprint but not the raw data size.",
    },
    {
      id: "psys-902",
      module: "sys-cases",
      lesson: "sd-case-shortener",
      type: "single",
      stem: "Contoso prints ctso.link/aZ3kP9x on 50,000 flyers. After printing, the product page moves, and marketing wants the same short link to open the new page. They also want to see how many people scan it each week. Which redirect status should ctso.link return?",
      options: [
        "302, because it is not cached by default, so each click reaches Contoso",
        "301, because browsers cache it and the link then loads faster",
        "404, because the printed link is no longer valid",
        "200, with the target page copied into the response body",
      ],
      answer: 0,
      explain:
        "A 302 passes every click through the service, so Contoso can count it and change the target. A 301 would be remembered by browsers and later clicks could not be changed or counted.",
    },
    {
      id: "psys-903",
      module: "sys-cases",
      lesson: "sd-case-shortener",
      type: "order",
      stem: "An API server in ctso.link creates a short link using the key service with leased batches. Place the steps in the order they happen, starting with the server already holding a batch of 1,000 keys. Drag the steps into the correct order.",
      items: [
        "The client sends POST /v1/links with the long URL",
        "The API server takes the next unused key from its in-memory batch",
        "The API server writes the key and the long URL to the links store",
        "The API server returns the short URL with status 201",
        "When the batch is empty, the server leases the next 1,000 keys",
      ],
      explain:
        "A create pops a key locally, writes it, and answers. The key service is called only once per batch, which keeps it off the hot path.",
    },
    {
      id: "psys-904",
      module: "sys-cases",
      lesson: "sd-case-chat",
      type: "yesno",
      stem: `Leo explains to the support team why Contoso Chat switched from asking the server every 2 seconds to WebSockets. Phones now keep one connection open to a gateway, and a connection registry stores which gateway each user is on.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "A WebSocket lets the server push a message to the phone without the phone asking first.",
          answer: !0,
        },
        {
          text: "The connection registry stores the message history for each conversation.",
          answer: !1,
        },
        {
          text: "Holding millions of idle connections, not CPU per message, is the hard scaling problem for chat gateways.",
          answer: !0,
        },
      ],
      explain:
        "A WebSocket is a long-lived two-way connection. The registry only maps users to gateways (history lives in the message store), and gateways exist because open connections are the scarce resource.",
    },
    {
      id: "psys-905",
      module: "sys-cases",
      lesson: "sd-case-chat",
      type: "single",
      stem: "Contoso expects 50 million daily chat users and assumes 20 percent are connected at the same moment. Noor’s load test shows one WebSocket gateway comfortably holds 100,000 connections. How many gateways does she need to hold the connections, before adding any safety margin?",
      code: {
        lang: "text",
        text: [
          "daily users          = 50,000,000",
          "online at once       = 20 %",
          "connections/gateway  = 100,000",
        ].join(`
`),
      },
      options: [
        "About 10 gateways",
        "About 100 gateways",
        "About 1,000 gateways",
        "About 10,000 gateways",
      ],
      answer: 1,
      explain:
        "20 percent of 50 million is 10 million connections, and 10 million divided by 100,000 is 100 gateways. A real plan adds headroom and spreads them across zones.",
    },
    {
      id: "psys-906",
      module: "sys-cases",
      lesson: "sd-case-chat",
      type: "match",
      stem: "Maya prepares a quick reference for new engineers on Contoso Chat. She matches each mechanism to the problem it solves. A choice may be used once, more than once or not at all. Drag the appropriate mechanism to each problem.",
      prompts: [
        "Finding which gateway currently holds a recipient’s socket.",
        "Giving everyone in a conversation the same message order.",
        "Showing a user as offline after the phone silently loses signal.",
        "Reaching a user whose app is closed.",
      ],
      choices: [
        "Connection registry",
        "Per-conversation sequence number",
        "Heartbeat with a short TTL",
        "Push notification service",
        "Cache-aside",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "The registry maps users to gateways, a sequence number orders messages, an expiring heartbeat key detects silence, and push reaches closed apps.",
    },
    {
      id: "psys-907",
      module: "sys-cases",
      lesson: "sd-case-feed",
      type: "single",
      stem: "Noor is asked why Contoso Feed stores only post ids in each user’s feed cache and not the full post. Brands edit and delete deals often, and the cache holds 500 entries for 20 million users. What is the best reason?",
      options: [
        "Edits and deletes then happen in one place, and the cache stays small",
        "Redis cannot store strings longer than eight bytes",
        "Post bodies must be hidden from the feed service",
        "Ids are required for the CDN to serve images",
      ],
      answer: 0,
      explain:
        "Storing ids means a changed or deleted post is fixed in the posts database once, and each feed entry stays about 8 bytes. Copying bodies would make every edit a huge fan-out.",
    },
    {
      id: "psys-908",
      module: "sys-cases",
      lesson: "sd-case-feed",
      type: "hotspot",
      stem: "Leo implements the hybrid fan-out worker for Contoso Feed. In testing, Contoso Outlet (5 million followers) still triggers millions of cache writes for each post, while small brands are skipped. Select the line that has the logic backwards.",
      code: {
        lang: "python",
        text: [
          "CELEB_LIMIT = 100_000",
          "def on_new_post(post, author):",
          "    followers = graph.followers(author.id)",
          "    if author.follower_count < CELEB_LIMIT:",
          "        return",
          "    for f in followers:",
          '        redis.zadd(f"feed:{f}", {post.id: post.ts})',
        ].join(`
`),
      },
      answer: [4],
      explain:
        "The condition returns early for small accounts, so only large accounts fan out. It should skip accounts at or above the limit, which are pulled at read time.",
    },
    {
      id: "psys-909",
      module: "sys-cases",
      lesson: "sd-case-feed",
      type: "multi",
      stem: "During a sale the ranker service of Contoso Feed becomes slow, and with the configuration below every feed request waits for it and then fails. Priya wants the feed to keep working. Which two changes should she make? Each correct answer presents part of the solution. Choose two.",
      code: {
        lang: "json",
        text: [
          "{",
          '  "ranker": {',
          '    "timeout_ms": 5000,',
          '    "on_timeout": "error"',
          "  }",
          "}",
        ].join(`
`),
      },
      options: [
        "Lower the timeout to a small value such as 30 ms",
        "Set on_timeout to return the feed in time order",
        "Raise the timeout to 30 seconds",
        "Remove the feed cache so the ranker has less to do",
      ],
      answer: [0, 1],
      explain:
        "A short timeout bounds the wait, and falling back to a chronological feed keeps the page useful. A longer timeout makes requests slower, and the cache is unrelated to ranker speed.",
    },
    {
      id: "psys-910",
      module: "sys-cases",
      lesson: "sd-case-video",
      type: "single",
      stem: "Contoso TV lets brands upload videos of up to 1 GB. Leo notices that during uploads the Video API servers run out of connections, because each upload holds one open for minutes. He wants uploads to stop using API capacity entirely. What should the API return to the client instead of receiving the file?",
      options: [
        "A presigned URL so the client uploads straight to object storage",
        "A 301 redirect to the CDN edge nearest the brand",
        "A larger timeout so the API can keep the connection open",
        "A list of ten API servers to upload to in parallel",
      ],
      answer: 0,
      explain:
        "A presigned URL is a time-limited address for one storage key. The bytes go directly to storage, so the API only handles a small request.",
    },
    {
      id: "psys-911",
      module: "sys-cases",
      lesson: "sd-case-video",
      type: "single",
      stem: "A brand’s browser calls POST /videos on Contoso TV and receives the JSON response below. The 300 MB file is ready on the brand’s computer. Which action should the client take next to deliver the video?",
      code: {
        lang: "json",
        text: [
          "{",
          '  "id": "v_8841",',
          '  "status": "UPLOADING",',
          '  "uploadUrl": "https://tv-raw.blob.example/raw/v_8841?sig=Zm9v&exp=900"',
          "}",
        ].join(`
`),
      },
      options: [
        "PUT the file parts to uploadUrl before it expires",
        "POST the file to /videos/v_8841 on the API",
        "Poll until the status is READY, then upload",
        "Send the file to the CDN edge using the id",
      ],
      answer: 0,
      explain:
        "The signed URL points at storage and expires after 900 seconds, so the client uploads the parts there directly. READY is only reached after transcoding.",
    },
    {
      id: "psys-912",
      module: "sys-cases",
      lesson: "sd-case-video",
      type: "match",
      stem: "Priya labels the components in the Contoso TV diagram for new team members. Each description must be matched to the component that does that job. A component may be used once, more than once or not at all. Drag the appropriate component to each description.",
      prompts: [
        "Re-encodes the raw upload into 1080p, 720p, 480p and 240p renditions.",
        "Keeps hot segments close to viewers so the origin sees few requests.",
        "Lists the available renditions so the player can choose one.",
        "Stores one small row per video with its status and title.",
      ],
      choices: [
        "Transcoder workers",
        "CDN edge",
        "Manifest (playlist)",
        "Metadata database",
        "Dead-letter queue",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Workers encode, the CDN caches, the manifest describes renditions and the metadata DB holds small facts. A dead-letter queue only receives jobs that failed repeatedly.",
    },
    {
      id: "psys-913",
      module: "sys-cases",
      lesson: "sd-case-rides",
      type: "single",
      stem: "Contoso Deliver indexes couriers by 6-character geohash cells of about 1.2 km by 0.6 km. A shop sits at the very edge of its cell, and a courier 100 m away is just across the border in the next cell. The matcher searches only the shop’s own cell and misses that courier. What is the standard fix?",
      code: {
        lang: "text",
        text: [
          "shop cell    : u173zq",
          "courier cell : u173zr   (100 m away, next cell)",
          'search       : cell "u173zq" only',
        ].join(`
`),
      },
      options: [
        "Search the shop’s cell and its 8 neighbouring cells",
        "Use a geohash with only 2 characters for every query",
        "Sort all couriers in the city by distance each time",
        "Ask couriers to report their position more often",
      ],
      answer: 0,
      explain:
        "Nearby points can fall in different cells, so the lookup reads the cell plus its 8 neighbours and then sorts that small set by distance. Reporting more often does not change cell borders.",
    },
    {
      id: "psys-914",
      module: "sys-cases",
      lesson: "sd-case-rides",
      type: "yesno",
      stem: "During a football match, orders flood one area of Amsterdam and few couriers are free there. Leo reviews how Contoso Deliver should react, using surge pricing, city shards and batch matching. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "Surge compares open orders with available couriers per area and raises the price multiplier when demand is higher.",
          answer: !0,
        },
        {
          text: "Sharding the matching service by city means a busy city slows down every other city.",
          answer: !1,
        },
        {
          text: "Matching in small batches every couple of seconds can lower total waiting time compared with one order at a time.",
          answer: !0,
        },
      ],
      explain:
        "Surge uses the demand to supply ratio. City shards isolate load, and batching lets the matcher pair several orders and couriers at once.",
    },
    {
      id: "psys-915",
      module: "sys-cases",
      lesson: "sd-case-rides",
      type: "hotspot",
      stem: "Maya writes the SQL that claims a courier for an order at Contoso Deliver. In testing, two orders are assigned to courier 42 at the same time, and both matchers see one row changed. Select the line that has to change to make the claim safe against double-booking.",
      code: {
        lang: "text",
        text: [
          "UPDATE couriers",
          "   SET status = 'BUSY', order_id = 9001",
          " WHERE id = 42;",
          "-- then: if rows_affected = 1 then send the offer",
        ].join(`
`),
      },
      answer: [3],
      explain:
        "The WHERE clause must also require status = AVAILABLE. Then only the first update changes a row, and the second sees zero rows affected and tries another courier.",
    },
    {
      id: "psys-916",
      module: "sys-cases",
      lesson: "sd-case-payments",
      type: "single",
      stem: "Noor is about to store the price of a €49.99 order in the Contoso Pay database using a floating point column called amount. Priya asks her to change the design before any payments are saved. Which storage choice is correct for money?",
      options: [
        "An integer in minor units (4999) plus a currency code",
        "A double named amount holding 49.99",
        'A string such as "49.99 EUR" parsed on every read',
        "A float that is rounded after every calculation",
      ],
      answer: 0,
      explain:
        "Binary floating point cannot represent many decimal fractions exactly, so sums drift. Integers in minor units plus a currency are exact, and the currency tells you how many decimals it has.",
    },
    {
      id: "psys-917",
      module: "sys-cases",
      lesson: "sd-case-payments",
      type: "single",
      stem: "The Contoso Pay webhook worker receives the event below, and a minute later the provider sends the same event again because it did not see the first 200 reply in time. The payment was already marked CAPTURED after the first delivery. What should the worker do with the second delivery?",
      code: {
        lang: "json",
        text: [
          "{",
          '  "id": "evt_88",',
          '  "type": "payment.captured",',
          '  "payment": "pay_901",',
          '  "amount": 4999',
          "}",
        ].join(`
`),
      },
      options: [
        "Skip it, because evt_88 is already recorded, and return 200",
        "Apply it again so the ledger has two capture entries",
        "Return 500 so the provider stops retrying",
        "Refund the payment because it looks duplicated",
      ],
      answer: 0,
      explain:
        "Webhooks are at least once, so handlers store the event id with a unique constraint and ignore repeats. Returning 2xx tells the provider to stop retrying.",
    },
    {
      id: "psys-918",
      module: "sys-cases",
      lesson: "sd-case-payments",
      type: "order",
      stem: "Contoso Pay protects checkout against double charges when a shopper taps Pay twice or the network drops. Leo describes the life of one payment request that carries an Idempotency-Key. Place the steps in the correct order. Drag the steps into the correct order.",
      items: [
        "The client creates a unique Idempotency-Key for this payment",
        "The API inserts the key with a unique constraint to claim it",
        "The API charges the provider using the same key",
        "The API saves the response against the key",
        "A retry with the same key returns the saved response",
      ],
      explain:
        "The key is claimed before any money moves, the provider gets the same key, and the stored result makes later retries return the first outcome instead of charging again.",
    },
  ],
  h = [...e, ...t, ...s, ...a, ...o, ...n, ...r, ...i, ...d];
export { h as default };
