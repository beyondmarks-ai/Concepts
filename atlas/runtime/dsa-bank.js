const e = [
    {
      id: "pdsa-101",
      module: "dsa-cost",
      lesson: "ds-big-o",
      type: "yesno",
      stem: `Contoso’s order buffer is a dynamic array that doubles its capacity whenever it is full. Noor notices that most appends are instant but one append in a while takes noticeably longer, and asks whether append is really O(1).

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "A single append that triggers a resize costs O(n), because every element is copied.",
          answer: !0,
        },
        {
          text: "Over a long sequence of appends, the average cost per append is O(1) amortized.",
          answer: !0,
        },
        {
          text: "Amortized O(1) guarantees that no individual append ever takes more than constant time.",
          answer: !1,
        },
      ],
      explain:
        "The resize copies all n items, but resizes are rare enough that total copying stays below 2n. Amortized cost averages over the sequence; it is not a per-operation guarantee.",
    },
    {
      id: "pdsa-102",
      module: "dsa-cost",
      lesson: "ds-big-o",
      type: "single",
      stem: "Maya writes a weekly summary for the contoso.shop dashboard. For each order it checks the seven weekdays, then it sorts the collected orders and returns the ten largest. What is the overall time complexity in terms of n, the number of orders?",
      code: {
        lang: "python",
        text: [
          "def weekly_top(orders):",
          "    picked = []",
          "    for o in orders:",
          "        for day in range(7):",
          "            if o.day == day:",
          "                picked.append(o)",
          "    picked.sort(key=lambda o: o.total, reverse=True)",
          "    return picked[:10]",
        ].join(`
`),
      },
      options: ["O(n)", "O(7n²)", "O(n log n)", "O(n²)"],
      answer: 2,
      explain:
        "The nested loop runs 7n times, which is O(n) because 7 is a constant. The sort is O(n log n) and dominates, so the function is O(n log n).",
    },
    {
      id: "pdsa-103",
      module: "dsa-cost",
      lesson: "ds-big-o",
      type: "order",
      stem: "Noor is asked to give the Big-O of a new report job during a design review instead of timing it on her laptop. Place the steps of a complexity estimate in the correct order. Drag the steps into the correct order.",
      items: [
        "Decide what n is, for example the number of orders in the report",
        "Count how many times each line runs as a function of n",
        "Add the counts into one formula, such as 4n² + 3n log n + 100",
        "Keep only the fastest-growing term, 4n²",
        "Drop the constant factor to state the result as O(n²)",
      ],
      explain:
        "Big-O starts from a clear n and counted operations; lower-order terms and constants are then dropped because they do not change the growth rate.",
    },
    {
      id: "pdsa-104",
      module: "dsa-cost",
      lesson: "ds-recursion",
      type: "single",
      stem: "Noor wants to show the team why naive recursive Fibonacci is slow before introducing memoization for a delivery-route counter. She adds a counter to the function and runs it for n = 5. What does the program print?",
      code: {
        lang: "python",
        text: [
          "calls = 0",
          "",
          "def fib(n):",
          "    global calls",
          "    calls += 1",
          "    if n < 2:",
          "        return n",
          "    return fib(n - 1) + fib(n - 2)",
          "",
          "fib(5)",
          "print(calls)",
        ].join(`
`),
      },
      options: ["5", "9", "15", "31"],
      answer: 2,
      explain:
        "calls(n) = 1 + calls(n − 1) + calls(n − 2) with calls(0) = calls(1) = 1, giving 1, 1, 3, 5, 9, 15. The repeated subcalls are what memoization removes.",
    },
    {
      id: "pdsa-105",
      module: "dsa-cost",
      lesson: "ds-recursion",
      type: "multi",
      stem: "Maya reviews several recursive functions written for Contoso’s category menus and nested promotion rules. She wants a short checklist that guarantees each recursion terminates. Which two properties are required? Choose two.",
      options: [
        "A base case that returns without making another recursive call",
        "Every recursive call works on an input that moves closer to the base case",
        "The recursive call is written as the last statement of the function",
        "Results are cached with functools.cache",
        "The function uses a global variable to count its depth",
      ],
      answer: [0, 1],
      explain:
        "Termination needs a stopping case and progress toward it. Tail position, caching and depth counters can help performance or debugging but do not make a recursion terminate.",
    },
    {
      id: "pdsa-106",
      module: "dsa-cost",
      lesson: "ds-recursion",
      type: "hotspot",
      stem: "A helper prints the levels of a contoso.shop menu from a given level back down to the top level, level 0. Called with level 3 it prints thousands of lines and then fails with RecursionError. Select the line that causes the failure.",
      code: {
        lang: "python",
        text: [
          "def print_levels(level):",
          '    print("level", level)',
          "    if level == 0:",
          "        return",
          "    print_levels(level + 1)",
        ].join(`
`),
      },
      answer: [5],
      explain:
        "The call moves away from the base case, so level == 0 is never reached. It should call print_levels(level - 1).",
    },
    {
      id: "pdsa-107",
      module: "dsa-cost",
      lesson: "ds-number-toolkit",
      type: "single",
      stem: "Noor checks her understanding of modular exponentiation before using it for Contoso’s coupon signatures. She runs the line below in a Python shell. What does it print?",
      code: {
        lang: "python",
        text:
          ["print(pow(2, 10, 1000), pow(3, 4, 5))"].join(`
`) +
          `
# three-argument pow computes (base ** exp) % mod`,
      },
      options: ["24 1", "1024 1", "24 4", "4 1"],
      answer: 0,
      explain:
        "2¹⁰ = 1024 and 1024 mod 1000 = 24; 3⁴ = 81 and 81 mod 5 = 1. pow with three arguments reduces modulo the third.",
    },
    {
      id: "pdsa-108",
      module: "dsa-cost",
      lesson: "ds-number-toolkit",
      type: "match",
      stem: "Contoso’s engineers face several number problems in the coupon and order services. Match each task to the most suitable technique. Drag the appropriate technique to each task.",
      prompts: [
        "List every prime below 1,000,000 once at start-up",
        "Check whether one large coupon serial is prime",
        "Find the first order number on which two promotion cycles coincide",
        "Find the largest batch size that divides two shipment counts",
        "Compute a value like 7 to the power 10¹⁸ modulo a prime",
      ],
      choices: [
        "Sieve of Eratosthenes",
        "Trial division up to √x",
        "Euclid’s GCD",
        "LCM computed as a // gcd(a, b) * b",
        "Fast modular exponentiation",
      ],
      answer: [0, 1, 3, 2, 4],
      explain:
        "The sieve suits many primes up to a limit, trial division to √x suits one number, cycles coincide at the LCM, the common divisor is the GCD, and huge powers need square-and-multiply.",
    },
    {
      id: "pdsa-109",
      module: "dsa-cost",
      lesson: "ds-number-toolkit",
      type: "yesno",
      stem: `Maya ports a counting utility from Python to Java for the order service. It computes remainders of signed order adjustments and the number of ways to pick featured products.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        { text: "In Python, -7 % 3 evaluates to 2.", answer: !0 },
        {
          text: "Choosing 2 of 5 products gives C(5, 2) = 10 unordered pairs and P(5, 2) = 20 ordered pairs.",
          answer: !0,
        },
        {
          text: "21! fits in a signed 64-bit long without overflow.",
          answer: !1,
        },
      ],
      explain:
        "Python remainders take the sign of the divisor, so -7 % 3 is 2 (Java gives -1). P(5, 2) = 5 × 4 = 20 and C = 20 / 2 = 10. 21! is about 5.1×10¹⁹, above the int64 maximum of about 9.2×10¹⁸.",
    },
    {
      id: "pdsa-110",
      module: "dsa-cost",
      lesson: "ds-bits",
      type: "single",
      stem: "Contoso’s image service only resizes thumbnails to widths that are powers of two, such as 64, 128 and 256. Noor needs a constant-time check on a positive or zero integer x that is True exactly for powers of two. Which expression should she use?",
      options: [
        "x > 0 and x & (x - 1) == 0",
        "x & 1 == 0",
        "x % 2 == 0 or x == 1",
        "x & (x + 1) == 0",
      ],
      answer: 0,
      explain:
        "A power of two has exactly one bit set, and x & (x − 1) clears the lowest set bit, leaving 0 only in that case; x > 0 excludes zero. Even numbers such as 6 pass the other checks, and x & (x + 1) == 0 tests for all-ones values like 7.",
    },
    {
      id: "pdsa-111",
      module: "dsa-cost",
      lesson: "ds-bits",
      type: "single",
      stem: "In a returns batch, every scanned parcel ID should appear twice, once at the dock and once at the shelf, but one parcel was scanned only at the dock. Maya finds it with the XOR loop below. What does the program print?",
      code: {
        lang: "python",
        text: [
          "ids = [12, 7, 12, 30, 7]",
          "u = 0",
          "for x in ids:",
          "    u ^= x",
          "print(u)",
        ].join(`
`),
      },
      options: ["30", "0", "7", "68"],
      answer: 0,
      explain:
        "XOR is commutative and a ^ a = 0, so both 12s and both 7s cancel, leaving 0 ^ 30 = 30. 68 would be the sum, not the XOR.",
    },
    {
      id: "pdsa-112",
      module: "dsa-cost",
      lesson: "ds-bits",
      type: "single",
      stem: "Contoso’s gift builder offers four add-ons, and marketing wants to know how many gift sets contain exactly two add-ons. Noor enumerates the subsets with bitmasks as shown. What does the program print?",
      code: {
        lang: "python",
        text: [
          'items = ["mug", "tea", "card", "ribbon"]',
          "count = 0",
          "for mask in range(1 << len(items)):",
          '    if bin(mask).count("1") == 2:',
          "        count += 1",
          "print(count)",
        ].join(`
`),
      },
      options: ["4", "6", "8", "16"],
      answer: 1,
      explain:
        "The loop visits all 2⁴ = 16 masks and counts those with exactly two bits set, which is C(4, 2) = 6.",
    },
  ],
  t = [
    {
      id: "pdsa-201",
      module: "dsa-seq",
      lesson: "ds-arrays",
      type: "single",
      stem: "Noor experiments with the list that backs the contoso.shop “featured” carousel. She inserts a product near the front, removes the oldest one, and then reads a position for the banner. What does the snippet print?",
      code: {
        lang: "python",
        text: [
          "a = [10, 20, 30, 40, 50]",
          "a.insert(1, 15)",
          "a.pop(0)",
          "print(a[2])",
        ].join(`
`),
      },
      options: ["15", "20", "30", "40"],
      answer: 2,
      explain:
        "After insert the list is [10, 15, 20, 30, 40, 50]; pop(0) removes 10, leaving [15, 20, 30, 40, 50], so a[2] is 30. Both insert(1, x) and pop(0) shift the tail, so each is O(n).",
    },
    {
      id: "pdsa-202",
      module: "dsa-seq",
      lesson: "ds-arrays",
      type: "single",
      stem: "A warehouse heat map is a 4 by 6 matrix of 8-byte values stored row-major in one block of memory that starts at address 1000. Rows and columns are numbered from 0. Maya needs the address of the cell in row 2, column 3. What is it?",
      code: {
        lang: "text",
        text: [
          "rows = 4, cols = 6, element size = 8 bytes",
          "base address = 1000, layout = row-major",
          "cell = (row 2, column 3)",
        ].join(`
`),
      },
      options: ["1112", "1120", "1144", "1048"],
      answer: 1,
      explain:
        "Row-major offset = row × cols + col = 2 × 6 + 3 = 15 elements, so the address is 1000 + 15 × 8 = 1120. 1112 would be the column-major position (3 × 4 + 2 = 14).",
    },
    {
      id: "pdsa-203",
      module: "dsa-seq",
      lesson: "ds-arrays",
      type: "multi",
      stem: "Priya is profiling the product grid service, which stores millions of ids in Python lists and walks large row-major matrices for the recommendations heat map. She lists facts that matter for memory and speed. Which two statements are correct? Choose two.",
      options: [
        "A Python list stores references to its objects in one contiguous block",
        "Walking a row-major matrix row by row reads memory sequentially and uses the CPU cache well",
        "Removing the last element of a dynamic array is O(n) because the tail shifts",
        "A static array can grow in place whenever memory after it is free, so it never copies",
        "Reading element i of an array takes O(i) time",
      ],
      answer: [0, 1],
      explain:
        "A list is a dynamic array of references, and row-order walks follow the memory layout. Popping the last element shifts nothing, a static array has a fixed size, and indexing is O(1).",
    },
    {
      id: "pdsa-204",
      module: "dsa-seq",
      lesson: "ds-prefix-sums",
      type: "single",
      stem: "The dashboard’s best-streak widget runs Kadane’s algorithm over a week of daily sales minus target. Noor traces it by hand for the values below before checking the chart. What does the function return?",
      code: {
        lang: "python",
        text: [
          "def best_streak(a):",
          "    cur = best = a[0]",
          "    for x in a[1:]:",
          "        cur = max(x, cur + x)",
          "        best = max(best, cur)",
          "    return best",
          "print(best_streak([-2, 5, -1, 3, -6, 4]))",
        ].join(`
`),
      },
      options: ["4", "5", "7", "8"],
      answer: 2,
      explain:
        "cur runs -2, 5, 4, 7, 1, 5, so the best is 7, from the run 5, -1, 3. Restarting at 4 after -6 only reaches 5.",
    },
    {
      id: "pdsa-205",
      module: "dsa-seq",
      lesson: "ds-prefix-sums",
      type: "yesno",
      stem: "Maya reviews Noor’s notes on prefix sums and difference arrays for the sales dashboard. The prefix array P is built with P[0] = 0 and P[i + 1] = P[i] + a[i]. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        { text: "P has n + 1 entries for an array of n values.", answer: !0 },
        {
          text: "The sum of a[l] through a[r], inclusive, is P[r] - P[l].",
          answer: !1,
        },
        {
          text: "With a difference array, adding v to a whole range is two O(1) writes.",
          answer: !0,
        },
      ],
      explain:
        "The extra leading zero gives n + 1 entries, and the inclusive range sum is P[r + 1] - P[l]. A difference array adds v at D[l] and subtracts it at D[r + 1].",
    },
    {
      id: "pdsa-206",
      module: "dsa-seq",
      lesson: "ds-prefix-sums",
      type: "single",
      stem: "The regional view stores a 2D prefix table P padded with a zero row and column, so P[i][j] is the total of rows 0..i-1 and columns 0..j-1 of the store-by-week grid. Which expression gives the total of rows r1..r2 and columns c1..c2, inclusive?",
      options: [
        "P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1]",
        "P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] - P[r1][c1]",
        "P[r2][c2] - P[r1][c2] - P[r2][c1] + P[r1][c1]",
        "P[r2 + 1][c2 + 1] - P[r1][c1]",
      ],
      answer: 0,
      explain:
        "Take the big rectangle, subtract the strip above and the strip to the left, then add back the top-left corner that was subtracted twice. Without the + 1 offsets the last row and column would be missed.",
    },
    {
      id: "pdsa-207",
      module: "dsa-seq",
      lesson: "ds-strings",
      type: "hotspot",
      stem: "Marketing wants to know whether a new promo code reads the same in both directions. Noor’s two-pointer check crashes with an IndexError on the very first comparison for every code. Select the line that causes the crash.",
      code: {
        lang: "python",
        text: [
          "def is_promo_palindrome(s):",
          "    i, j = 0, len(s)",
          "    while i < j:",
          "        if s[i] != s[j]:",
          "            return False",
          "        i, j = i + 1, j - 1",
          "    return True",
        ].join(`
`),
      },
      answer: [2],
      explain:
        "j must start at the last index, len(s) - 1. Starting at len(s) reads one past the end on the first comparison.",
    },
    {
      id: "pdsa-208",
      module: "dsa-seq",
      lesson: "ds-strings",
      type: "single",
      stem: "Search groups words typed with the same letters in a different order, such as spot and tops. Maya uses the function below on two words of length n drawn from lowercase letters. What is its time complexity?",
      code: {
        lang: "python",
        text: [
          "from collections import Counter",
          "def same_letters(a, b):",
          "    return len(a) == len(b) and Counter(a) == Counter(b)",
        ].join(`
`),
      },
      options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"],
      answer: 0,
      explain:
        "Counting each word is one pass, and comparing two counters over a fixed alphabet is O(k), so the total is O(n). Sorting both words instead would cost O(n log n).",
    },
    {
      id: "pdsa-209",
      module: "dsa-seq",
      lesson: "ds-strings",
      type: "order",
      stem: "Noor implements “find the longest palindrome inside a product code” with the expand-around-centre method, which uses O(1) extra space. Drag the steps of one round of the loop into the correct order.",
      items: [
        "Pick the next centre: a character or the gap between two characters",
        "Set l and r to the two ends of that centre",
        "While l and r are in range and s[l] equals s[r], move l left and r right",
        "Take s[l + 1:r] as the palindrome found for this centre",
        "Keep it if it is longer than the best found so far",
      ],
      explain:
        "Each of the 2n - 1 centres is expanded while both sides match; the loop overshoots by one on each side, so the palindrome is s[l + 1:r]. The whole method is O(n²) time.",
    },
    {
      id: "pdsa-210",
      module: "dsa-seq",
      lesson: "ds-pattern-matching",
      type: "single",
      stem: "Maya computes the Z-array of a short product tag to check her implementation. Z[i] is the length of the longest substring starting at i that matches a prefix of the string; Z[0] is left undefined. Which Z values does she get for the string below?",
      code: {
        lang: "text",
        text: ["i     0 1 2 3 4 5 6", "s     a a b x a a b"].join(`
`),
      },
      options: [
        "- 1 0 0 3 1 0",
        "- 1 0 0 2 1 0",
        "- 0 0 0 3 1 0",
        "- 1 0 0 3 0 0",
      ],
      answer: 0,
      explain:
        "At i = 1 only one a matches; at i = 4 aab matches the prefix aab; at i = 5 one a matches before b differs from a. Positions holding b or x match nothing.",
    },
    {
      id: "pdsa-211",
      module: "dsa-seq",
      lesson: "ds-pattern-matching",
      type: "yesno",
      stem: "Noor summarises the pattern-matching options for the banned-phrase filter in contoso.shop reviews. Maya wants every statement to be precise before it goes into the team wiki. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "In KMP the index into the text never moves backwards.",
          answer: !0,
        },
        {
          text: "In Rabin-Karp, two equal window hashes prove the strings are equal.",
          answer: !1,
        },
        {
          text: "Naive matching can take O(n·m) comparisons on repetitive text.",
          answer: !0,
        },
      ],
      explain:
        "KMP only changes the pattern index on mismatches. Equal hashes can be spurious hits, so Rabin-Karp verifies characters. Naive matching may compare almost m characters at each of about n positions.",
    },
    {
      id: "pdsa-212",
      module: "dsa-seq",
      lesson: "ds-pattern-matching",
      type: "match",
      stem: "Priya builds a reference table of worst-case running times for searching a phrase of length m in a text of length n. Drag the appropriate worst-case complexity to each algorithm.",
      prompts: [
        "Naive sliding comparison",
        "Knuth-Morris-Pratt",
        "Rabin-Karp with verification",
        'Z-algorithm on P + "$" + T',
      ],
      choices: ["O(n + m)", "O(n·m)", "O(n log m)", "O(m²)"],
      answer: [1, 0, 1, 0],
      explain:
        "KMP and Z are linear in the worst case. Rabin-Karp is expected O(n + m) but degrades to O(n·m) when many hash hits need verifying, the same bound as the naive method.",
    },
  ],
  s = [
    {
      id: "pdsa-301",
      module: "dsa-linked",
      lesson: "ds-linked-lists",
      type: "single",
      stem: "Noor adds a push-front helper for the recently viewed list on contoso.shop, shown below. After the first call the panel shows the new product forever and nothing else, and walking the list never reaches None. What went wrong?",
      code: {
        lang: "python",
        text: [
          "def push_front(head, val):",
          "    node = Node(val)",
          "    head = node",
          "    node.next = head",
          "    return head",
        ].join(`
`),
      },
      options: [
        "head is moved before node.next is set, so the node points to itself and the old list is lost",
        "Node(val) must be created after head is updated",
        "The function should return node.next instead of head",
        "Push-front on a singly linked list needs a tail pointer",
      ],
      answer: 0,
      explain:
        "After head = node, the old head is gone, so node.next = head makes the node point to itself. Link the new node to the old head first, then move head.",
    },
    {
      id: "pdsa-302",
      module: "dsa-linked",
      lesson: "ds-linked-lists",
      type: "order",
      stem: "A shopper views the desk again, and Maya's history service moves it to the front of a doubly linked list that has a dict from product id to node. Put the steps in a safe order. Drag the steps into the correct order.",
      items: [
        "Look up the desk node in the dict",
        "Set node.prev.next = node.next and node.next.prev = node.prev to unlink it",
        "Set node.next to the current head and node.prev to None",
        "Set the current head's prev pointer to the desk node",
        "Move head to the desk node",
      ],
      explain:
        "The dict gives O(1) access to the node, unlinking needs only its neighbours, and the new links are set before head moves so no part of the list is lost.",
    },
    {
      id: "pdsa-303",
      module: "dsa-linked",
      lesson: "ds-linked-lists",
      type: "single",
      stem: "Contoso wants a cache of the 10,000 most recently used product pages. A hit must move the page to the most recent position, and a full cache must evict the least recently used page, both in O(1) average time. Which design fits best?",
      options: [
        "A hash map from key to node plus a doubly linked list ordered by recency",
        "A Python list ordered by recency, using remove and insert(0, x)",
        "A singly linked list ordered by recency with no extra index",
        "A sorted array of pages ordered by last access time",
      ],
      answer: 0,
      explain:
        "The map finds the node in O(1) on average and the doubly linked list unlinks and re-inserts it, or drops the tail, in O(1). Python's OrderedDict and Java's LinkedHashMap package this design.",
    },
    {
      id: "pdsa-304",
      module: "dsa-linked",
      lesson: "ds-fast-slow",
      type: "single",
      stem: "Contoso's parcel tracker stores the hops of each delivery as a singly linked list and splits it in half so the first half fits on one page of the support tool. For the six-node list h1 → h2 → h3 → h4 → h5 → h6, which node does the function below return?",
      code: {
        lang: "python",
        text: [
          "def middle(head):",
          "    slow = fast = head",
          "    while fast and fast.next:",
          "        slow = slow.next",
          "        fast = fast.next.next",
          "    return slow",
        ].join(`
`),
      },
      options: ["h3", "h4", "h5", "h6"],
      answer: 1,
      explain:
        "Fast visits h3, h5 and then None after three rounds, while slow moves to h2, h3 and h4. With an even length this loop returns the second middle.",
    },
    {
      id: "pdsa-305",
      module: "dsa-linked",
      lesson: "ds-fast-slow",
      type: "yesno",
      stem: `Priya reviews a proposal to detect loops in Contoso's redirect chains with Floyd's tortoise and hare algorithm instead of a set of visited URLs.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "If the chain has no loop, the fast pointer reaches the end and the check returns False.",
          answer: !0,
        },
        {
          text: "The point where slow and fast first meet is always the first node of the loop.",
          answer: !1,
        },
        {
          text: "Floyd's algorithm uses O(1) extra memory, while the visited set uses O(n).",
          answer: !0,
        },
      ],
      explain:
        "The first meeting point can be anywhere inside the loop; finding the entry needs a second walk from the head. Floyd keeps only two pointers, while the set stores every visited URL.",
    },
    {
      id: "pdsa-306",
      module: "dsa-linked",
      lesson: "ds-fast-slow",
      type: "single",
      stem: 'Contoso runs a "lucky code" promotion: a code is lucky if repeatedly replacing it by the sum of the squares of its digits eventually reaches 1. Maya checks it with the fast and slow pointer function below. Which call returns True?',
      code: {
        lang: "python",
        text: [
          "def step(n):",
          "    return sum(int(d) ** 2 for d in str(n))",
          "",
          "def is_lucky(n):",
          "    slow, fast = n, step(n)",
          "    while fast != 1 and slow != fast:",
          "        slow, fast = step(slow), step(step(fast))",
          "    return fast == 1",
        ].join(`
`),
      },
      options: ["is_lucky(2)", "is_lucky(4)", "is_lucky(7)", "is_lucky(20)"],
      answer: 2,
      explain:
        "7 → 49 → 97 → 130 → 10 → 1, so fast reaches 1. The values 2, 4 and 20 all fall into the loop 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4, where slow and fast eventually meet.",
    },
    {
      id: "pdsa-307",
      module: "dsa-linked",
      lesson: "ds-stacks",
      type: "match",
      stem: "Noor is choosing data structures for several contoso.shop features. Match each feature to the structure that fits it best. Drag the appropriate structure to each feature.",
      prompts: [
        "Undo the shopper's most recent cart change",
        "Ship orders in the order they were placed",
        "For each day, find the next day with a higher price in one pass",
        "Track the largest order count in every sliding 10-minute window",
      ],
      choices: [
        "Stack",
        "Queue",
        "Monotonic stack",
        "Monotonic deque",
        "Hash set",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Undo is LIFO and shipping is FIFO. Next-greater lookups pop smaller waiting days from a monotonic stack, and window maxima need removals at both ends, which a monotonic deque provides.",
    },
    {
      id: "pdsa-308",
      module: "dsa-linked",
      lesson: "ds-stacks",
      type: "single",
      stem: 'Contoso shows "price goes up next on …" hints on product pages, so shoppers know when waiting stops paying off. Before shipping, Maya tests the monotonic stack function below on four daily prices. What does it print?',
      code: {
        lang: "python",
        text: [
          "def next_greater(prices):",
          "    ans = [None] * len(prices)",
          "    st = []",
          "    for i, x in enumerate(prices):",
          "        while st and prices[st[-1]] < x:",
          "            ans[st.pop()] = x",
          "        st.append(i)",
          "    return ans",
          "",
          "print(next_greater([3, 7, 5, 9]))",
        ].join(`
`),
      },
      options: [
        "[7, 9, 9, None]",
        "[7, None, 9, None]",
        "[7, 9, 9, 9]",
        "[None, 9, 9, None]",
      ],
      answer: 0,
      explain:
        "7 pops 3; 5 waits on top of 7; 9 pops 5 and then 7. The last price never finds a greater one, so it stays None.",
    },
    {
      id: "pdsa-309",
      module: "dsa-linked",
      lesson: "ds-stacks",
      type: "multi",
      stem: "Noor implements the cart undo stack with a plain Python list called history. Sessions may hold hundreds of actions and the cart service handles thousands of undos a minute on sale days, so every stack operation must stay cheap. Which three operations run in O(1) time (amortized where relevant)? Choose three.",
      options: [
        "history.append(action)",
        "history.pop()",
        "history[-1]",
        "history.pop(0)",
        "history.insert(0, action)",
        "action in history",
      ],
      answer: [0, 1, 2],
      explain:
        "Using the end of the list as the top keeps push, pop and peek constant time. Working at index 0 shifts every element, and membership tests scan the list.",
    },
    {
      id: "pdsa-310",
      module: "dsa-linked",
      lesson: "ds-queues",
      type: "hotspot",
      stem: "Each Contoso fulfilment worker keeps incoming orders in a fixed array used as a ring buffer of capacity 8, with head and count fields. It runs fine for the first few orders, then raises IndexError after about eight dequeues even though it is never full. Select the line that causes the error.",
      code: {
        lang: "python",
        text: [
          "def pop(self):",
          "    if self.count == 0:",
          '        raise IndexError("empty")',
          "    order = self.buf[self.head]",
          "    self.head = self.head + 1",
          "    self.count -= 1",
          "    return order",
        ].join(`
`),
      },
      answer: [5],
      explain:
        "head must wrap: self.head = (self.head + 1) % len(self.buf). Without the modulo it eventually indexes past the end of the array.",
    },
    {
      id: "pdsa-311",
      module: "dsa-linked",
      lesson: "ds-queues",
      type: "order",
      stem: "Maya computes the fewest hand-offs from the central depot to every pickup zone with breadth-first search. Put the steps in order. Drag the steps into the correct order.",
      items: [
        "Enqueue the depot, mark it visited and set its distance to 0",
        "Dequeue the zone at the front of the queue",
        "For each unvisited neighbour, mark it visited and set its distance to the current distance + 1",
        "Enqueue those neighbours at the rear",
        "Repeat until the queue is empty",
      ],
      explain:
        "FIFO order processes zones level by level, so the first time a zone is reached is along a path with the fewest edges. Marking on enqueue keeps every zone in the queue only once.",
    },
    {
      id: "pdsa-312",
      module: "dsa-linked",
      lesson: "ds-queues",
      type: "single",
      stem: "Priya's dashboard shows the highest order count in each 2-minute window. Maya tests the monotonic deque function below on four minutes of data. What does it print?",
      code: {
        lang: "python",
        text: [
          "from collections import deque",
          "",
          "def window_max(a, k):",
          "    d, out = deque(), []",
          "    for i, x in enumerate(a):",
          "        while d and a[d[-1]] <= x:",
          "            d.pop()",
          "        d.append(i)",
          "        if d[0] <= i - k:",
          "            d.popleft()",
          "        if i >= k - 1:",
          "            out.append(a[d[0]])",
          "    return out",
          "",
          "print(window_max([5, 1, 4, 6], 2))",
        ].join(`
`),
      },
      options: ["[5, 4, 6]", "[5, 5, 6]", "[5, 1, 4, 6]", "[6, 6, 6]"],
      answer: 0,
      explain:
        "The windows are [5, 1], [1, 4] and [4, 6]. When i = 2, index 0 (value 5) has left the window and is popped from the front, so the maximum is 4.",
    },
  ],
  o = [
    {
      id: "pdsa-401",
      module: "dsa-hash",
      lesson: "ds-hash-tables",
      type: "single",
      stem: "Noor builds a small open-addressing table with 7 slots and linear probing to understand how Contoso's cache handles collisions. She inserts three integer keys with the code below. At which index does the key 3 end up?",
      code: {
        lang: "python",
        text: [
          "m = 7",
          "slots = [None] * m",
          "for key in [10, 17, 3]:",
          "    i = key % m",
          "    while slots[i] is not None:",
          "        i = (i + 1) % m",
          "    slots[i] = key",
          "print(slots.index(3))",
        ].join(`
`),
      },
      options: ["3", "4", "5", "6"],
      answer: 2,
      explain:
        "All three keys hash to slot 3. 10 takes slot 3, 17 probes to slot 4, and 3 probes past both to slot 5.",
    },
    {
      id: "pdsa-402",
      module: "dsa-hash",
      lesson: "ds-hash-tables",
      type: "match",
      stem: "Maya explains collision handling to new engineers on the contoso.shop team. Two session ids often hash to the same bucket, and each table design deals with that differently. She writes four short descriptions on the whiteboard. Drag the appropriate technique to each description.",
      prompts: [
        "Each bucket keeps a list of all entries that share its index",
        "On a collision, try the next slot, then the one after it",
        "On a collision, jump 1, 4, 9 and so on slots from the home slot",
        "The step between probes comes from a second hash of the key",
      ],
      choices: [
        "Separate chaining",
        "Linear probing",
        "Quadratic probing",
        "Double hashing",
        "Rehashing",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Chaining stores lists per bucket; the three open-addressing schemes differ in the probe step: +1, +i², or +i·h2(key). Rehashing is moving keys after a resize, not a collision strategy.",
    },
    {
      id: "pdsa-403",
      module: "dsa-hash",
      lesson: "ds-hash-tables",
      type: "single",
      stem: "Contoso's coupon cache is a chained hash table that doubles its bucket count whenever an insert would push the load factor above the limit. Its current state is shown below. What is the load factor right after the next insert completes?",
      code: {
        lang: "text",
        text: [
          "buckets       : 8",
          "entries       : 6",
          "load limit    : 0.75",
          "next action   : insert one more coupon",
        ].join(`
`),
      },
      options: ["0.875", "About 0.44", "0.75", "0.375"],
      answer: 1,
      explain:
        "7 / 8 = 0.875 would exceed 0.75, so the table grows to 16 buckets and rehashes. The load factor becomes 7 / 16 ≈ 0.44.",
    },
    {
      id: "pdsa-404",
      module: "dsa-hash",
      lesson: "ds-hash-tables",
      type: "yesno",
      stem: `Noor is reading about how Python dictionaries behave before using one for Contoso's product lookup by SKU. She writes down three statements to check with Maya.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "Using a list as a dictionary key raises a TypeError because lists are unhashable.",
          answer: !0,
        },
        {
          text: "Two objects that compare equal must return the same hash value.",
          answer: !0,
        },
        {
          text: "With a good hash function, two different keys can never end up in the same bucket.",
          answer: !1,
        },
      ],
      explain:
        "Mutable lists are unhashable, and equal keys must hash equally or lookups break. Collisions still happen with any hash function once there are many keys, which is why tables need a collision strategy.",
    },
    {
      id: "pdsa-405",
      module: "dsa-hash",
      lesson: "ds-hash-patterns",
      type: "single",
      stem: "The Contoso fraud team wants a list of every card that placed at least two orders in the last minute, so those cards can be reviewed before payment. Maya counts the card ids in one pass with the snippet below. What does it print?",
      code: {
        lang: "python",
        text: [
          "from collections import Counter",
          'cards = ["c1", "c2", "c1", "c3", "c1", "c2"]',
          "counts = Counter(cards)",
          "print([c for c, n in counts.items() if n >= 2])",
        ].join(`
`),
      },
      options: ["['c1', 'c2']", "['c1']", "['c1', 'c2', 'c3']", "['c2', 'c1']"],
      answer: 0,
      explain:
        "c1 appears 3 times and c2 twice; c3 once. Counter keeps first-seen order, so the result is c1 then c2.",
    },
    {
      id: "pdsa-406",
      module: "dsa-hash",
      lesson: "ds-hash-patterns",
      type: "order",
      stem: "Noor writes a one-pass check that finds two Contoso orders whose totals add up exactly to a disputed charge-back amount. She uses a map from each order total to its index and must never pair an order with itself. Drag the steps into the correct order.",
      items: [
        "Create an empty map from total to index",
        "Take the next order total t at index i",
        "Compute the complement: target minus t",
        "If the complement is in the map, return its index and i",
        "Otherwise store t with index i and continue",
      ],
      explain:
        "The complement is checked before t is stored, so an order never pairs with itself and the whole check is one O(n) pass.",
    },
    {
      id: "pdsa-407",
      module: "dsa-hash",
      lesson: "ds-hash-patterns",
      type: "multi",
      stem: "Maya is deciding between a hash map and a sorted (tree) map for several Contoso features. A hash map gives O(1) average lookups but no key order; a tree map keeps keys sorted at O(log n) per operation. Which two features need the sorted map? Choose two.",
      options: [
        "List all orders with totals between 40 and 60 euros",
        "Find the smallest order id greater than a given id",
        "Check whether a session id is currently active",
        "Count how many orders each card placed",
        "Detect a repeated basket fingerprint",
      ],
      answer: [0, 1],
      explain:
        "Range queries and next-larger-key lookups need keys in sorted order. Membership, counting and duplicate detection only need exact-key lookups, which a hash map does faster.",
    },
  ],
  a = [
    {
      id: "pdsa-501",
      module: "dsa-trees",
      lesson: "ds-binary-trees",
      type: "single",
      stem: "Noor prints the sports section of the contoso.shop category tree to check a new menu layout. The function visits a category before either of its sub-categories. Given the code below, what does show(root) print, in order?",
      code: {
        lang: "python",
        text: [
          "class Node:",
          "    def __init__(self, name, left=None, right=None):",
          "        self.name, self.left, self.right = name, left, right",
          "",
          "root = Node('Sports',",
          "            Node('Outdoor', Node('Bikes'), Node('Tents')),",
          "            Node('Fitness', None, Node('Yoga')))",
          "",
          "def show(n):",
          "    if n:",
          "        print(n.name)",
          "        show(n.left)",
          "        show(n.right)",
          "",
          "show(root)",
        ].join(`
`),
      },
      options: [
        "Sports Outdoor Bikes Tents Fitness Yoga",
        "Bikes Outdoor Tents Sports Fitness Yoga",
        "Bikes Tents Outdoor Yoga Fitness Sports",
        "Sports Outdoor Fitness Bikes Tents Yoga",
      ],
      answer: 0,
      explain:
        "Printing before the two recursive calls is preorder (N-L-R), so each category appears before its whole left subtree and then its right subtree. The other options are inorder, postorder and level order.",
    },
    {
      id: "pdsa-502",
      module: "dsa-trees",
      lesson: "ds-binary-trees",
      type: "single",
      stem: "Contoso plans a new navigation menu shaped as a perfect binary tree: every level is completely filled and all leaves are at the same depth. The tree has height 3, counting edges on the path from the root to a leaf. How many categories does the menu hold?",
      options: ["15", "8", "7", "16"],
      answer: 0,
      explain:
        "A perfect binary tree of height h has 2^(h+1) − 1 nodes: 2⁴ − 1 = 15. Eight is only the number of leaves on the last level.",
    },
    {
      id: "pdsa-503",
      module: "dsa-trees",
      lesson: "ds-binary-trees",
      type: "order",
      stem: "Maya wants the app to show the category tree one depth level at a time, starting with the root category. She implements a level-order traversal with a queue. Drag the steps into the correct order.",
      items: [
        "Put the root node into an empty queue",
        "While the queue is not empty, remove the node at the front",
        "Visit that node (add its name to the output)",
        "Add its left child, then its right child, to the back of the queue",
      ],
      explain:
        "Level order is breadth-first search: a FIFO queue makes every node at depth d come out before any node at depth d + 1.",
    },
    {
      id: "pdsa-504",
      module: "dsa-trees",
      lesson: "ds-bst",
      type: "single",
      stem: "The price filter needs the third-cheapest product in a category. Prices are inserted into an empty binary search tree in the order shown, and the code takes the k-th node of an inorder walk. Which price does it return for k = 3?",
      code: {
        lang: "text",
        text: [
          "insert: 45, 25, 65, 15, 35, 55",
          "query : k-th smallest, k = 3 (inorder walk, stop at the k-th node)",
        ].join(`
`),
      },
      options: ["35", "65", "25", "45"],
      answer: 0,
      explain:
        "An inorder walk of a BST visits keys in ascending order: 15, 25, 35, 45, 55, 65. The third key is 35, whatever the shape of the tree.",
    },
    {
      id: "pdsa-505",
      module: "dsa-trees",
      lesson: "ds-bst",
      type: "yesno",
      stem: "Contoso’s nightly job loads a million product prices into a plain (non-balancing) binary search tree, reading them from a file that is already sorted by price. Noor wants to know how the tree will perform. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "Inserting the prices in sorted order produces a tree of height n − 1.",
          answer: !0,
        },
        {
          text: "Searching any binary search tree takes O(log n) time in the worst case.",
          answer: !1,
        },
        {
          text: "An inorder traversal of the tree returns the prices in ascending order.",
          answer: !0,
        },
      ],
      explain:
        "Sorted inserts always go to the right, so the tree degenerates into a chain and operations cost O(h) = O(n). Inorder order is sorted for any valid BST, balanced or not.",
    },
    {
      id: "pdsa-506",
      module: "dsa-trees",
      lesson: "ds-bst",
      type: "hotspot",
      stem: "After adding new products, Maya notices that cheaper prices never show up in the price BST, while more expensive ones are stored correctly. The insert function is shown below and is called as root = insert(root, price). Select the line that loses the new nodes.",
      code: {
        lang: "python",
        text: [
          "def insert(n, key):",
          "    if n is None:",
          "        return Node(key)",
          "    if key < n.key:",
          "        insert(n.left, key)",
          "    else:",
          "        n.right = insert(n.right, key)",
          "    return n",
        ].join(`
`),
      },
      answer: [5],
      explain:
        "The recursive call returns the new subtree root, but line 5 throws it away, so a new left child is never linked. It should be n.left = insert(n.left, key), mirroring line 7.",
    },
    {
      id: "pdsa-507",
      module: "dsa-trees",
      lesson: "ds-balanced-trees",
      type: "single",
      stem: "Priya explains to Noor why Contoso’s order database indexes order dates with a B+ tree instead of a red-black tree, even though both keep their height logarithmic. Which reason matters most for an index stored on disk?",
      options: [
        "Each node holds many keys, so the tree is only a few pages deep and lookups need few disk reads",
        "B+ trees never need to split or merge nodes when rows are inserted",
        "B+ trees keep every key in the root page, so one read finds any row",
        "Red-black trees cannot store more than a million keys",
      ],
      answer: 0,
      explain:
        "Disk reads cost far more than comparisons, and high fan-out keeps the height at about 3–4 pages for millions of rows. B+ trees do split and merge pages, and their linked leaves also make range scans cheap.",
    },
    {
      id: "pdsa-508",
      module: "dsa-trees",
      lesson: "ds-balanced-trees",
      type: "single",
      stem: "An AVL tree in Contoso’s cache reports the heights below after an insert (an empty subtree has height −1). Node P is the lowest node that is out of balance, and L is its left child. Which rebalancing does the AVL insert perform?",
      code: {
        lang: "text",
        text: [
          "node P: h(left) = 3, h(right) = 1   -> balance factor +2",
          "node L: h(left) = 1, h(right) = 2   -> balance factor -1",
        ].join(`
`),
      },
      options: [
        "Rotate left at L, then rotate right at P",
        "Rotate right at P only",
        "Rotate left at P only",
        "Rotate right at L, then rotate left at P",
      ],
      answer: 0,
      explain:
        "P leans left (+2) but its left child leans right (−1): the left-right case. A left rotation at L turns it into the left-left case, which a right rotation at P fixes.",
    },
    {
      id: "pdsa-509",
      module: "dsa-trees",
      lesson: "ds-balanced-trees",
      type: "match",
      stem: "Noor is learning AVL rebalancing for an interview at Contoso. For each imbalance found at node Z after an insert, she must name the fix that restores the balance factors. Drag the appropriate rotation to each case.",
      prompts: [
        "Z has balance +2 and its left child has balance +1 (left-left)",
        "Z has balance −2 and its right child has balance −1 (right-right)",
        "Z has balance +2 and its left child has balance −1 (left-right)",
        "Z has balance −2 and its right child has balance +1 (right-left)",
      ],
      choices: [
        "Single right rotation at Z",
        "Single left rotation at Z",
        "Left rotation at the child, then right rotation at Z",
        "Right rotation at the child, then left rotation at Z",
        "No rotation needed",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Straight-line cases need one rotation in the opposite direction of the lean; zig-zag cases first rotate the child to make a straight line, then rotate at Z.",
    },
  ],
  n = [
    {
      id: "pdsa-601",
      module: "dsa-special",
      lesson: "ds-heaps",
      type: "single",
      stem: "Noor wants a max-heap of order values for Contoso’s “biggest baskets today” tile, but Python’s heapq only provides a min-heap. She tries the negation trick in the snippet below. What does the last line print?",
      code: {
        lang: "python",
        text: [
          "import heapq",
          "h = []",
          "for x in [7, 2, 9, 4]:",
          "    heapq.heappush(h, -x)",
          "print(-heapq.heappop(h), -h[0])",
        ].join(`
`),
      },
      options: ["9 7", "2 4", "9 4", "7 9"],
      answer: 0,
      explain:
        "Storing -x turns the smallest stored value into the largest original value. The first pop returns -9, so 9 is printed, and the new top is -7, so 7 is printed.",
    },
    {
      id: "pdsa-602",
      module: "dsa-special",
      lesson: "ds-heaps",
      type: "single",
      stem: "Contoso’s delivery heap is stored as a 0-based Python list, so the tree needs no pointers. Each order sits at a fixed position and its children are found by arithmetic. While debugging a late delivery, Maya looks at the order stored at index 4 and wants to inspect its two children. At which indexes are they stored?",
      options: ["9 and 10", "8 and 9", "5 and 6", "2 and 3"],
      answer: 0,
      explain:
        "In a 0-based array heap, the children of index i are at 2i + 1 and 2i + 2, so 9 and 10. Its parent is at (4 - 1) // 2 = 1.",
    },
    {
      id: "pdsa-603",
      module: "dsa-special",
      lesson: "ds-heaps",
      type: "order",
      stem: "Contoso’s dispatch min-heap holds five open deliveries keyed by minutes until their deadline, shown below as a 0-based array. An urgent delivery due in 3 minutes is pushed into it. Place the actions that push and sift up perform in order. Drag the steps into the correct order.",
      code: {
        lang: "text",
        text: ["index : 0  1  2  3  4", "value : 4  8  6  9  10"].join(`
`),
      },
      items: [
        "Append 3 at index 5",
        "Compare 3 with its parent at index 2, which holds 6",
        "Swap them, so 3 moves to index 2",
        "Compare 3 with its parent at index 0, which holds 4",
        "Swap them, so 3 becomes the root and sift up stops",
      ],
      explain:
        "Push appends at the first free slot to keep the tree complete, then sift up swaps with the parent while the new value is smaller. Parent of 5 is 2 and parent of 2 is 0.",
    },
    {
      id: "pdsa-604",
      module: "dsa-special",
      lesson: "ds-tries",
      type: "single",
      stem: "To show “3 products start with ca” under the search box, Maya stores a counter at every trie node, increased once for every word that passes through it. She tests her insert function with four product words before loading the full catalogue. What does the last line print?",
      code: {
        lang: "python",
        text: [
          "root = {}",
          "def insert(word):",
          "    node = root",
          "    for ch in word:",
          "        node = node.setdefault(ch, {'#': 0})",
          "        node['#'] += 1",
          "for w in ['cab', 'cake', 'cat', 'dog']:",
          "    insert(w)",
          "print(root['c']['a']['#'])",
        ].join(`
`),
      },
      options: ["3", "4", "1", "2"],
      answer: 0,
      explain:
        "Every word passing through a node adds 1 to its counter. cab, cake and cat all pass through c then a; dog does not.",
    },
    {
      id: "pdsa-605",
      module: "dsa-special",
      lesson: "ds-tries",
      type: "yesno",
      stem: `Noor compares a trie with a Python set for storing 1,000,000 Contoso product names. The search box must react to every keystroke, and the names arrive from suppliers in mixed upper and lower case.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "A trie can list every name that starts with a given prefix without scanning all names.",
          answer: !0,
        },
        {
          text: "A set can also answer “which names start with car?” without scanning all names.",
          answer: !1,
        },
        {
          text: "Without normalisation, “Car” and “car” follow different paths in the trie.",
          answer: !0,
        },
      ],
      explain:
        "A trie groups names by shared prefixes, so a prefix walk leads straight to the matches. A hash set only answers exact membership, and characters with different case are different edges.",
    },
    {
      id: "pdsa-606",
      module: "dsa-special",
      lesson: "ds-tries",
      type: "multi",
      stem: "Contoso’s engineers list five upcoming features across search, dispatch, analytics and sessions, and Noor is asked to mark the ones where a trie is the natural data structure. Which two features are a good fit for a trie? Choose two.",
      options: [
        "Suggesting search terms as the shopper types each letter",
        "Counting how many product names begin with a given prefix",
        "Returning the cheapest open order first",
        "Summing sales between two dates while values change",
        "Checking whether a session id exists, with the least memory",
      ],
      answer: [0, 1],
      explain:
        "Both prefix features are walks of L nodes in a trie. The others fit a heap, a segment or Fenwick tree, and a hash set.",
    },
    {
      id: "pdsa-607",
      module: "dsa-special",
      lesson: "ds-range-trees",
      type: "single",
      stem: "Maya traces a Fenwick tree update on a 16-day sales array (1-based, slots 1 to 16). A late sale is recorded for position 5 with the loop below. Which positions does the loop update?",
      code: {
        lang: "python",
        text: ["i = 5", "while i <= 16:", "    t[i] += qty", "    i += i & -i"]
          .join(`
`),
      },
      options: ["5, 6, 8, 16", "5, 6, 7, 8", "5, 4, 0", "5, 10, 20"],
      answer: 0,
      explain:
        "The lowbit of 5 is 1 (5 → 6), of 6 is 2 (6 → 8), of 8 is 8 (8 → 16), and 16 + 16 is past the end.",
    },
    {
      id: "pdsa-608",
      module: "dsa-special",
      lesson: "ds-range-trees",
      type: "match",
      stem: "Contoso’s analytics team has four needs over arrays of daily figures, from frozen archives to live dashboards. They want the lightest structure that meets each one. Drag the appropriate structure to each requirement.",
      prompts: [
        "Range sums over last year’s figures, which never change",
        "Range sums while single days are corrected often",
        "Lowest stock level in a range while levels change",
        "Add a promotion bonus to a whole range of days, then read range sums",
      ],
      choices: [
        "Prefix sums",
        "Fenwick tree",
        "Segment tree",
        "Segment tree with lazy propagation",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Static data needs only prefix sums. Point updates with sums suit a Fenwick tree; min needs a segment tree; range updates need lazy tags.",
    },
    {
      id: "pdsa-609",
      module: "dsa-special",
      lesson: "ds-range-trees",
      type: "hotspot",
      stem: "Maya’s segment tree for the lowest bin stock level in a range always returns 0 when the query range does not cover the whole array, even though no bin is empty. Select the line that causes it.",
      code: {
        lang: "python",
        text: [
          "def query(node, lo, hi, l, r):",
          "    if r < lo or hi < l:",
          "        return 0",
          "    if l <= lo and hi <= r:",
          "        return tree[node]",
          "    mid = (lo + hi) // 2",
          "    return min(query(2 * node, lo, mid, l, r),",
          "               query(2 * node + 1, mid + 1, hi, l, r))",
        ].join(`
`),
      },
      answer: [3],
      explain:
        'A node outside the range must return the identity of the operation. For min that is float("inf"); returning 0 wins every comparison.',
    },
  ],
  i = [
    {
      id: "pdsa-701",
      module: "dsa-graphs",
      lesson: "ds-graph-basics",
      type: "single",
      stem: `Noor explores the camping-gear part of Contoso's "bought together" graph with the recursive depth-first search below, starting at tent. Each list keeps the order in which the products were linked. In which order are the products visited?`,
      code: {
        lang: "python",
        text: [
          "adj = {",
          "    'tent': ['stove', 'lamp'],",
          "    'stove': ['pot'],",
          "    'lamp': ['pot', 'mug'],",
          "    'pot': [],",
          "    'mug': [],",
          "}",
          "order = []",
          "",
          "def dfs(u, seen):",
          "    seen.add(u)",
          "    order.append(u)",
          "    for v in adj[u]:",
          "        if v not in seen:",
          "            dfs(v, seen)",
          "",
          "dfs('tent', set())",
          "print(order)",
        ].join(`
`),
      },
      options: [
        "['tent', 'stove', 'pot', 'lamp', 'mug']",
        "['tent', 'stove', 'lamp', 'pot', 'mug']",
        "['tent', 'lamp', 'mug', 'pot', 'stove']",
        "['tent', 'stove', 'pot', 'mug', 'lamp']",
      ],
      answer: 0,
      explain:
        "DFS goes as deep as possible first: tent, stove, pot, then backtracks to tent and continues with lamp, whose pot is already seen, then mug. The second option is the breadth-first order.",
    },
    {
      id: "pdsa-702",
      module: "dsa-graphs",
      lesson: "ds-graph-basics",
      type: "single",
      stem: `Contoso's product graph has 50,000 products and about 200,000 "bought together" links. The main query is "list everything bought with product X". Maya must pick a representation that keeps memory low and makes that query fast. Which should she choose?`,
      options: [
        "An adjacency list: O(V + E) space and neighbours listed in O(degree)",
        "An adjacency matrix: O(V²) space but every neighbour list in O(1)",
        "An edge list: O(E) space and neighbours listed in O(1)",
        "A single sorted array of products with binary search",
      ],
      answer: 0,
      explain:
        "The graph is sparse, so a list stores about 250,000 entries while a matrix would need 2.5 billion cells and still scan a whole row to list neighbours. An edge list must scan all E edges to find one product's neighbours.",
    },
    {
      id: "pdsa-703",
      module: "dsa-graphs",
      lesson: "ds-graph-basics",
      type: "yesno",
      stem: "Noor is preparing for an interview using the Contoso recommendation graph, which is undirected and unweighted. She writes three claims about graph searches in her notes. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "BFS from a product finds the fewest number of links to every reachable product.",
          answer: !0,
        },
        {
          text: "To count connected components, start a BFS or DFS from every vertex that is still unvisited and count the starts.",
          answer: !0,
        },
        {
          text: "An undirected connected graph with V vertices and V edges can never contain a cycle.",
          answer: !1,
        },
      ],
      explain:
        "BFS processes vertices in order of distance, and each fresh start in the outer loop discovers a new component. A connected undirected graph with V − 1 edges is a tree; one more edge always creates exactly one cycle.",
    },
    {
      id: "pdsa-704",
      module: "dsa-graphs",
      lesson: "ds-topo-sort",
      type: "hotspot",
      stem: "Maya's topological sort for warehouse tasks returns only the tasks that had no dependencies at the start, even though the graph is definitely acyclic. Everything that depends on them is never scheduled. Select the line that causes the bug.",
      code: {
        lang: "python",
        text: [
          "from collections import deque",
          "def order(graph):",
          "    indeg = {v: 0 for v in graph}",
          "    for u in graph:",
          "        for v in graph[u]:",
          "            indeg[v] += 1",
          "    q = deque(v for v in graph if indeg[v] == 0)",
          "    out = []",
          "    while q:",
          "        u = q.popleft()",
          "        out.append(u)",
          "        for v in graph[u]:",
          "            indeg[u] -= 1",
          "            if indeg[v] == 0:",
          "                q.append(v)",
          "    return out",
        ].join(`
`),
      },
      answer: [13],
      explain:
        "Removing u must lower the in-degree of each neighbour v, not of u itself. With indeg[u] decremented, no neighbour ever reaches 0, so nothing after the first tasks is queued.",
    },
    {
      id: "pdsa-705",
      module: "dsa-graphs",
      lesson: "ds-topo-sort",
      type: "single",
      stem: "For the goods-in area, Noor orders tasks with DFS reverse post-order instead of Kahn's algorithm. An edge u to v means u must happen before v. What order does the script print?",
      code: {
        lang: "python",
        text: [
          "graph = {",
          "    'unload': ['sort', 'weigh'],",
          "    'sort': ['stack'],",
          "    'weigh': ['stack'],",
          "    'stack': [],",
          "}",
          "post, seen = [], set()",
          "",
          "def dfs(u):",
          "    seen.add(u)",
          "    for v in graph[u]:",
          "        if v not in seen:",
          "            dfs(v)",
          "    post.append(u)",
          "",
          "dfs('unload')",
          "print(post[::-1])",
        ].join(`
`),
      },
      options: [
        "['unload', 'weigh', 'sort', 'stack']",
        "['unload', 'sort', 'weigh', 'stack']",
        "['stack', 'sort', 'weigh', 'unload']",
        "['unload', 'sort', 'stack', 'weigh']",
      ],
      answer: 0,
      explain:
        "Post-order finishes stack, then sort, then weigh, then unload. Reversing gives unload, weigh, sort, stack, which is valid. The third option is the unreversed post-order, and the last puts stack before weigh.",
    },
    {
      id: "pdsa-706",
      module: "dsa-graphs",
      lesson: "ds-topo-sort",
      type: "multi",
      stem: "Contoso engineers list several problems they face this quarter. Noor must point out which ones are solved directly by a topological sort of a directed acyclic graph. Which two problems fit? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Deciding the order to compile modules when each module imports others",
        "Recomputing dashboard formulas so every input cell is computed before cells that use it",
        "Choosing the cheapest set of cables that links all warehouses",
        "Finding the fewest hops between two products in an undirected graph",
        "Finding roads whose closure would split the delivery network",
      ],
      answer: [0, 1],
      explain:
        "Build order and formula recalculation are dependency-ordering problems on a DAG. Cheapest cables is a minimum spanning tree, fewest hops is BFS, and critical roads are bridges.",
    },
    {
      id: "pdsa-707",
      module: "dsa-graphs",
      lesson: "ds-shortest-paths",
      type: "single",
      stem: "Contoso adds partner deliveries: some one-way legs now earn a credit, modelled as a negative cost. Priya needs single-source cheapest routes and must be warned if a loop of legs could earn money forever. Which algorithm should Maya use?",
      options: [
        "Bellman-Ford, relaxing every edge V − 1 times and checking one more round",
        "Dijkstra with a min-heap, skipping stale heap entries",
        "Breadth-first search, counting each leg as one hop",
        "Prim's algorithm, growing a tree from the start depot",
      ],
      answer: 0,
      explain:
        "Bellman-Ford handles negative edge weights in O(VE) and detects a reachable negative cycle when a further round still improves a distance. Dijkstra can settle vertices too early with negative edges.",
    },
    {
      id: "pdsa-708",
      module: "dsa-graphs",
      lesson: "ds-shortest-paths",
      type: "single",
      stem: "In Contoso's yard, some lanes are free (cost 0) and others need a toll pass (cost 1). Maya computes the minimum number of toll lanes with the 0-1 BFS below. What does the script print?",
      code: {
        lang: "python",
        text: [
          "from collections import deque",
          "",
          "adj = {",
          "    's': [('a', 1), ('b', 0)],",
          "    'b': [('a', 0), ('t', 1)],",
          "    'a': [('t', 1)],",
          "    't': [],",
          "}",
          "dist = {v: float('inf') for v in adj}",
          "dist['s'] = 0",
          "dq = deque(['s'])",
          "while dq:",
          "    u = dq.popleft()",
          "    for v, w in adj[u]:",
          "        if dist[u] + w < dist[v]:",
          "            dist[v] = dist[u] + w",
          "            if w == 0:",
          "                dq.appendleft(v)",
          "            else:",
          "                dq.append(v)",
          "print(dist['t'])",
        ].join(`
`),
      },
      options: ["1", "2", "0", "3"],
      answer: 0,
      explain:
        "From s, b costs 0 and a 1. Through b, a drops to 0 and t gets 1; from a, t would also cost 1, which is not smaller. Weight-0 neighbours go to the front, so the deque always processes the smallest distances first.",
    },
    {
      id: "pdsa-709",
      module: "dsa-graphs",
      lesson: "ds-shortest-paths",
      type: "order",
      stem: "Noor traces Dijkstra's algorithm from depot S on the undirected road list below. Put the depots in the order Dijkstra settles them (pops them from the heap with a final distance). Drag the steps into the correct order.",
      code: {
        lang: "text",
        text: [
          "road  km",
          "S-A   2",
          "S-B   5",
          "A-B   1",
          "A-C   6",
          "B-C   2",
          "C-D   1",
        ].join(`
`),
      },
      items: ["S (0 km)", "A (2 km)", "B (3 km)", "C (5 km)", "D (6 km)"],
      explain:
        "S settles at 0 and sets A = 2, B = 5. A settles at 2 and lowers B to 3 and sets C = 8. B settles at 3 and lowers C to 5. C settles at 5 and sets D = 6, which settles last.",
    },
    {
      id: "pdsa-710",
      module: "dsa-graphs",
      lesson: "ds-union-find-mst",
      type: "single",
      stem: `Contoso's link tracker uses a union-find over 1,000,000 parcel lockers and answers millions of "are these two lockers in the same network?" queries. Profiling shows long chains of parent pointers. Maya adds path compression and union by rank. What is the resulting cost per operation?`,
      options: [
        "O(α(n)) amortized, where α is the inverse Ackermann function",
        "O(log n) worst case for every single operation",
        "O(1) worst case for every single operation",
        "O(n) amortized, because compression rewrites whole paths",
      ],
      answer: 0,
      explain:
        "With both optimisations the amortized cost per operation is O(α(n)), which is at most 4 for any realistic n. Individual operations can still take longer, so it is not O(1) worst case.",
    },
    {
      id: "pdsa-711",
      module: "dsa-graphs",
      lesson: "ds-union-find-mst",
      type: "single",
      stem: "Contoso has quotes for linking five pickup points A to E. Noor runs Kruskal's algorithm with a union-find on the quotes below to get the cheapest network that connects all five. What is the total cost of the minimum spanning tree?",
      code: {
        lang: "python",
        text: [
          "quotes = [",
          "    (1, 'A', 'B'),",
          "    (2, 'B', 'C'),",
          "    (2, 'A', 'C'),",
          "    (3, 'C', 'D'),",
          "    (4, 'B', 'D'),",
          "    (5, 'D', 'E'),",
          "]",
        ].join(`
`),
      },
      options: ["11", "13", "10", "17"],
      answer: 0,
      explain:
        "Kruskal takes A-B (1), B-C (2), skips A-C (same set), takes C-D (3), skips B-D, and takes D-E (5): 1 + 2 + 3 + 5 = 11 with V − 1 = 4 edges.",
    },
    {
      id: "pdsa-712",
      module: "dsa-graphs",
      lesson: "ds-union-find-mst",
      type: "match",
      stem: "Maya plans several features for Contoso's network tools. For each requirement, choose the best algorithm or structure. A choice may be used once or not at all. Drag the appropriate algorithm to each requirement.",
      prompts: [
        "Build the cheapest cable network when quotes arrive as a list of (cost, site, site)",
        "Build the cheapest cable network on a dense graph stored as an adjacency matrix",
        'Answer "are these two sites already linked?" while new links keep being added',
        "Find the fewest hops between two sites",
      ],
      choices: [
        "Kruskal's algorithm",
        "Prim's algorithm",
        "Union-find (DSU)",
        "Breadth-first search",
        "Floyd-Warshall",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "Kruskal works straight from an edge list, Prim suits dense adjacency-matrix graphs, a union-find answers connectivity under added links in near-constant time, and BFS finds fewest hops in an unweighted graph.",
    },
    {
      id: "pdsa-713",
      module: "dsa-graphs",
      lesson: "ds-graph-advanced",
      type: "single",
      stem: "A road inspector wants to drive along every road of a connected district exactly once. Noor counts the roads at each depot, shown below. What can she conclude?",
      code: {
        lang: "text",
        text: [
          "depot  roads",
          "A      2",
          "B      3",
          "C      4",
          "D      3",
          "E      2",
        ].join(`
`),
      },
      options: [
        "An Euler path exists; it must start at B or D and end at the other",
        "An Euler circuit exists, so the route can start and end at any depot",
        "No route is possible because some depots have an odd number of roads",
        "The question is NP-hard, so only a brute-force search can tell",
      ],
      answer: 0,
      explain:
        "Exactly two vertices (B and D) have odd degree, so an Euler path exists between them but no circuit. Euler questions are decided by degrees in linear time; the NP-hard problem is visiting every vertex once.",
    },
    {
      id: "pdsa-714",
      module: "dsa-graphs",
      lesson: "ds-graph-advanced",
      type: "yesno",
      stem: "Priya studies Contoso's microservice call graph, where an edge u to v means service u calls service v, and the undirected depot road map. She writes down three facts for the resilience review. For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
      statements: [
        {
          text: "Collapsing every strongly connected component of the call graph into one node always produces a DAG.",
          answer: !0,
        },
        {
          text: "Tarjan's SCC algorithm needs two DFS passes, one of them on the reversed graph.",
          answer: !1,
        },
        {
          text: "In the road map, a depot is an articulation point if removing it increases the number of connected components.",
          answer: !0,
        },
      ],
      explain:
        "If the condensation had a cycle, those components would merge into one SCC. Tarjan uses one DFS with a stack and low-links; the two-pass method is Kosaraju. Removing an articulation point disconnects part of the graph.",
    },
    {
      id: "pdsa-715",
      module: "dsa-graphs",
      lesson: "ds-graph-advanced",
      type: "multi",
      stem: "Maya must run several network checks after every map update for 2,000 depots and 10,000 roads, so each check should be linear in the size of the graph. Which two checks can be done in O(V + E)? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Finding all bridges with one DFS that tracks discovery times and low-links",
        "Finding all strongly connected components with Tarjan's algorithm",
        "Finding a route that visits every depot exactly once",
        "Computing shortest distances between all pairs with Floyd-Warshall",
        "Removing each road in turn and re-running BFS to test connectivity",
      ],
      answer: [0, 1],
      explain:
        "Bridges and SCCs each need a single DFS-style pass. A Hamiltonian path is NP-hard, Floyd-Warshall is O(V³), and remove-and-retest is O(E·(V + E)).",
    },
  ],
  r = [
    {
      id: "pdsa-801",
      module: "dsa-search",
      lesson: "ds-sorting-comparison",
      type: "single",
      stem: "Noor is learning bubble sort on four of Contoso's basket sizes. She runs only the first pass of the loop below, which compares each neighbouring pair once from left to right. What does the program print?",
      code: {
        lang: "python",
        text: [
          "a = [5, 1, 4, 2]",
          "for j in range(len(a) - 1):",
          "    if a[j] > a[j + 1]:",
          "        a[j], a[j + 1] = a[j + 1], a[j]",
          "print(a)",
        ].join(`
`),
      },
      options: ["[1, 2, 4, 5]", "[1, 4, 2, 5]", "[1, 5, 4, 2]", "[5, 1, 4, 2]"],
      answer: 1,
      explain:
        "The 5 is swapped with 1, then 4, then 2, so it bubbles to the end after one pass. The rest of the list is only partly ordered.",
    },
    {
      id: "pdsa-802",
      module: "dsa-search",
      lesson: "ds-sorting-comparison",
      type: "yesno",
      stem: `Maya compares several classic sorting algorithms before choosing one for the order export on contoso.shop, where orders with the same date must keep the order in which they were received.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "The usual merge sort is stable because it takes from the left half first when two items are equal.",
          answer: !0,
        },
        {
          text: "The usual in-place quicksort partition is not stable.",
          answer: !0,
        },
        {
          text: "Selection sort takes O(n) time when the input is already sorted.",
          answer: !1,
        },
      ],
      explain:
        "Merge sort keeps equal items in order when ties go to the left half. Partitioning swaps items over long distances, and selection sort always scans the remaining items to find the minimum, so it is quadratic.",
    },
    {
      id: "pdsa-803",
      module: "dsa-search",
      lesson: "ds-sorting-comparison",
      type: "single",
      stem: "Priya must sort 50 million Contoso log records by timestamp. Records with the same timestamp must stay in arrival order, and the job must finish within a guaranteed time bound even on unlucky input. Memory for a second copy of the data is available. Which algorithm is the best fit?",
      options: [
        "Merge sort, because it is stable and O(n log n) in every case",
        "Quicksort with the last element as pivot, because it needs no extra space",
        "Selection sort, because it makes the fewest swaps",
        "Insertion sort, because it is stable and simple to write",
      ],
      answer: 0,
      explain:
        "Merge sort is stable with a worst case of O(n log n), and the extra O(n) space is acceptable here. Insertion sort is stable but quadratic, and quicksort with a fixed pivot is neither stable nor safe against bad input.",
    },
    {
      id: "pdsa-804",
      module: "dsa-search",
      lesson: "ds-sorting-linear",
      type: "order",
      stem: "Contoso sorts product prices that are spread evenly between 0 and 1 using a bucket sort. Noor writes the steps of the algorithm on the whiteboard and asks the team to check their order. Drag the steps into the correct order.",
      items: [
        "Create empty buckets that each cover an equal slice of the value range",
        "Put every price into the bucket that covers its value",
        "Sort the contents of each bucket, for example with insertion sort",
        "Join the buckets from the lowest range to the highest",
      ],
      explain:
        "Items are distributed first, each small bucket is sorted on its own, and the buckets are then concatenated in range order. Even data keeps each bucket small, which gives O(n) on average.",
    },
    {
      id: "pdsa-805",
      module: "dsa-search",
      lesson: "ds-sorting-linear",
      type: "single",
      stem: "Maya continues a counting sort over order status codes. She has already counted how many orders have each code and now turns the counts into running totals, which tell her where each group ends in the sorted output. What does the program print?",
      code: {
        lang: "python",
        text: [
          "count = [1, 2, 0, 3]",
          "for i in range(1, len(count)):",
          "    count[i] += count[i - 1]",
          "print(count)",
        ].join(`
`),
      },
      options: ["[1, 3, 3, 6]", "[1, 2, 2, 5]", "[0, 1, 3, 3]", "[6, 5, 3, 3]"],
      answer: 0,
      explain:
        "Each entry becomes the sum of itself and all earlier entries: 1, 1 + 2 = 3, 3 + 0 = 3, 3 + 3 = 6. The last value equals the number of items.",
    },
    {
      id: "pdsa-806",
      module: "dsa-search",
      lesson: "ds-sorting-linear",
      type: "match",
      stem: "Contoso's data team has four sorting jobs and wants to pick the algorithm whose strengths fit each input best. Drag the appropriate algorithm to each job.",
      prompts: [
        "Sort 5 million customer ages that are whole numbers from 0 to 120",
        "Sort 64-bit order IDs by processing 8 bits per pass",
        "Sort prices that are spread evenly across the range 0 to 1",
        "Sort product objects by a custom rule that compares two products",
      ],
      choices: [
        "Counting sort",
        "Radix sort",
        "Bucket sort",
        "Comparison sort such as Timsort",
      ],
      answer: [0, 1, 2, 3],
      explain:
        "A tiny key range suits counting sort, fixed-width keys suit radix sort, and evenly spread values suit bucket sort. A custom comparison rule leaves only comparison sorts.",
    },
    {
      id: "pdsa-807",
      module: "dsa-search",
      lesson: "ds-binary-search",
      type: "hotspot",
      stem: "Noor writes a binary search over a sorted list of product IDs. It finds most IDs, but it reports -1 for an ID that is in the list whenever the search narrows down to exactly one remaining candidate. Select the line that causes the missed result.",
      code: {
        lang: "python",
        text: [
          "def find(a, x):",
          "    lo, hi = 0, len(a) - 1",
          "    while lo < hi:",
          "        mid = (lo + hi) // 2",
          "        if a[mid] == x:",
          "            return mid",
          "        if a[mid] < x:",
          "            lo = mid + 1",
          "        else:",
          "            hi = mid - 1",
          "    return -1",
        ].join(`
`),
      },
      answer: [3],
      explain:
        "With hi = len(a) - 1 the range is inclusive, so the loop must run while lo <= hi. Otherwise the last remaining index is never checked.",
    },
    {
      id: "pdsa-808",
      module: "dsa-search",
      lesson: "ds-binary-search",
      type: "single",
      stem: "Priya wants to know the worst-case number of comparisons when contoso.shop looks up one price in a sorted array of 1,000,000 prices with binary search. Each comparison halves the remaining range. About how many comparisons are needed?",
      options: ["About 20", "About 1,000", "About 500,000", "About 1,000,000"],
      answer: 0,
      explain:
        "The range halves every step, so about log2(1,000,000) steps are needed. That is roughly 20, since 2 to the power 20 is about 1,048,576.",
    },
    {
      id: "pdsa-809",
      module: "dsa-search",
      lesson: "ds-binary-search",
      type: "single",
      stem: "Contoso's sorted list of daily order totals contains many equal values. Maya needs the index of the first occurrence of a given total, or where it would be inserted. Her search finds some occurrence but not always the first. Which change to the search gives the first one?",
      options: [
        "When the middle value is at least the target, keep it as a candidate and continue in the left half",
        "When the middle value equals the target, return it immediately",
        "When the middle value equals the target, continue in the right half",
        "Sort the list in descending order before searching",
      ],
      answer: 0,
      explain:
        "Moving hi to mid when a[mid] >= x never discards a possible first occurrence, so the loop ends on the leftmost position. Returning at the first equal item stops at an arbitrary one.",
    },
    {
      id: "pdsa-810",
      module: "dsa-search",
      lesson: "ds-two-pointers",
      type: "single",
      stem: "Noor removes duplicate prices from a sorted list in place with a read pointer and a write pointer, so the unique prices end up at the front of the same list. What does the program print?",
      code: {
        lang: "python",
        text: [
          "a = [1, 1, 2, 2, 2, 3]",
          "w = 1",
          "for r in range(1, len(a)):",
          "    if a[r] != a[w - 1]:",
          "        a[w] = a[r]",
          "        w += 1",
          "print(w, a[:w])",
        ].join(`
`),
      },
      options: [
        "3 [1, 2, 3]",
        "3 [1, 1, 2]",
        "4 [1, 2, 2, 3]",
        "6 [1, 1, 2, 2, 2, 3]",
      ],
      answer: 0,
      explain:
        "The write pointer advances only when the read pointer finds a value different from the last kept one. That happens for 2 and for 3, so w ends at 3 with the list 1, 2, 3 at the front.",
    },
    {
      id: "pdsa-811",
      module: "dsa-search",
      lesson: "ds-two-pointers",
      type: "single",
      stem: "Contoso's dashboard shows the best 7-day sales total from a year of 365 daily totals. Maya's first version adds up all 7 values for each window start. Priya suggests a fixed-size sliding window. How should each new window total be computed?",
      options: [
        "Add the day that enters the window and subtract the day that leaves, which takes O(1) per window",
        "Sort the 7 days and add the largest values",
        "Recompute the sum of all 7 days, because stored totals become invalid",
        "Use binary search on the totals to find the best window",
      ],
      answer: 0,
      explain:
        "Consecutive windows share 6 of 7 days, so only one value enters and one leaves. The whole scan takes O(n) instead of O(n · k).",
    },
    {
      id: "pdsa-812",
      module: "dsa-search",
      lesson: "ds-two-pointers",
      type: "multi",
      stem: "Maya builds a variable-size window that finds the shortest run of page views containing every page of a checkout flow. A teammate asks how the technique works and why it is efficient. Which two statements are correct? Each correct answer presents part of the solution. Choose two.",
      options: [
        "The right pointer expands the window, and the left pointer shrinks it while the condition still holds",
        "A counter or map of the items inside the window is updated as items enter and leave",
        "Every window has to be recomputed from scratch to give a correct answer",
        "The list must be sorted before a window can be used",
        "The inner shrinking loop makes the total time O(n²)",
      ],
      answer: [0, 1],
      explain:
        "The two pointers and a running summary of the window are the whole technique. Each pointer only moves forward, so the total work is O(n), and sorting is not needed.",
    },
  ],
  d = [
    {
      id: "pdsa-901",
      module: "dsa-paradigms",
      lesson: "ds-divide-conquer",
      type: "single",
      stem: "Contoso measures how far a new product ranking is from the old one by counting inversions: pairs that appear in the wrong order. Maya adapts merge sort to count them while merging. What does the program below print?",
      code: {
        lang: "python",
        text: [
          "def count(a):",
          "    if len(a) <= 1:",
          "        return a, 0",
          "    mid = len(a) // 2",
          "    left, x = count(a[:mid])",
          "    right, y = count(a[mid:])",
          "    merged, i, j, z = [], 0, 0, 0",
          "    while i < len(left) and j < len(right):",
          "        if left[i] <= right[j]:",
          "            merged.append(left[i]); i += 1",
          "        else:",
          "            merged.append(right[j]); j += 1",
          "            z += len(left) - i",
          "    merged += left[i:] + right[j:]",
          "    return merged, x + y + z",
          "",
          "print(count([4, 1, 3, 2])[1])",
        ].join(`
`),
      },
      options: ["2", "3", "4", "6"],
      answer: 2,
      explain:
        "The out-of-order pairs are (4,1), (4,3), (4,2) and (3,2). Each half contributes one, and the final merge adds two when 2 and 3 jump ahead of the remaining 4.",
    },
    {
      id: "pdsa-902",
      module: "dsa-paradigms",
      lesson: "ds-divide-conquer",
      type: "order",
      stem: "Noor is explaining merge sort to a new teammate using the list of today's basket sizes. She wants the phases of one call in the order they happen. Drag the steps into the correct order.",
      items: [
        "Return the list unchanged if it has zero or one item",
        "Split the list at mid = len(list) // 2",
        "Sort the left half recursively",
        "Sort the right half recursively",
        "Merge the two sorted halves by repeatedly taking the smaller front item",
      ],
      explain:
        "Base case first, then divide, conquer both halves and combine with a linear merge. That shape gives T(n) = 2T(n/2) + O(n) = O(n log n).",
    },
    {
      id: "pdsa-903",
      module: "dsa-paradigms",
      lesson: "ds-divide-conquer",
      type: "single",
      stem: "A Contoso pricing job computes the number of ways to split a delivery fee into steps with a recursive function that calls itself for n − 1 and n − 2. Profiling shows the same arguments are computed millions of times and the job slows sharply as n grows. What is the best change?",
      options: [
        "Cache each result by its argument (memoization), turning it into dynamic programming",
        "Split the input into four parts instead of two to make the recursion shallower",
        "Run the two recursive calls on separate threads",
        "Sort the inputs first so that binary search can be used",
      ],
      answer: 0,
      explain:
        "The subproblems overlap, which plain divide and conquer cannot exploit. Storing each answer once reduces the exponential call tree to O(n) distinct calls.",
    },
    {
      id: "pdsa-904",
      module: "dsa-paradigms",
      lesson: "ds-backtracking",
      type: "hotspot",
      stem: "The bundle page on contoso.shop needs every set of k different items from the gift list. The function below returns bundles that contain the same item twice and lists some bundles more than once. Select the line that causes the duplicates.",
      code: {
        lang: "python",
        text: [
          "def comb(start, k, pick, out):",
          "    if len(pick) == k:",
          "        out.append(pick[:])",
          "        return",
          "    for j in range(start, len(items)):",
          "        pick.append(items[j])",
          "        comb(start + 1, k, pick, out)",
          "        pick.pop()",
        ].join(`
`),
      },
      answer: [7],
      explain:
        "The next level must start after the item just chosen, so the call should pass j + 1. Passing start + 1 lets the same item, and earlier items, be picked again.",
    },
    {
      id: "pdsa-905",
      module: "dsa-paradigms",
      lesson: "ds-backtracking",
      type: "match",
      stem: "Before Maya runs a backtracking search over the 10 most popular gift items, she estimates how many complete candidates each variant will generate. Drag the appropriate count to each search.",
      prompts: [
        "Every bundle of any size, including the empty bundle",
        "Every order in which all 10 items could be shown in a carousel",
        "Every bundle of exactly 3 different items",
      ],
      choices: ["120", "720", "1,024", "3,628,800"],
      answer: [2, 3, 0],
      explain:
        "Subsets number 2¹⁰ = 1,024, permutations 10! = 3,628,800, and combinations C(10, 3) = 120. 720 is the number of ordered picks of 3 (10 × 9 × 8).",
    },
    {
      id: "pdsa-906",
      module: "dsa-paradigms",
      lesson: "ds-backtracking",
      type: "yesno",
      stem: `Contoso adds a daily Sudoku puzzle to its loyalty app and Noor writes a backtracking solver. It fills empty cells one by one and checks each digit before placing it.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "The 3×3 box of cell (r, c) can be identified by (r // 3, c // 3).",
          answer: !0,
        },
        {
          text: "When no digit fits a later cell, the solver must remove the digit it placed most recently and try the next one.",
          answer: !0,
        },
        {
          text: "Because every placement is checked, the solver is guaranteed to run in polynomial time on any puzzle.",
          answer: !1,
        },
      ],
      explain:
        "Row, column and box checks prune the search, and undoing the last choice is the core of backtracking. Pruning helps in practice, but the worst case is still exponential.",
    },
    {
      id: "pdsa-907",
      module: "dsa-paradigms",
      lesson: "ds-greedy",
      type: "single",
      stem: "Contoso ships bulk spices that can be split by weight. Maya's loader below picks goods by value per kilogram for a 10 kg crate. What does the program print?",
      code: {
        lang: "python",
        text: [
          "def best_load(items, cap):",
          "    items.sort(key=lambda it: it[0] / it[1], reverse=True)",
          "    total = 0.0",
          "    for value, weight in items:",
          "        take = min(weight, cap)",
          "        total += value * take / weight",
          "        cap -= take",
          "        if cap == 0:",
          "            break",
          "    return total",
          "",
          "print(best_load([(24, 6), (12, 4), (30, 5)], 10))",
        ].join(`
`),
      },
      options: ["42.0", "50.0", "54.0", "66.0"],
      answer: 1,
      explain:
        "Ratios are 6, 4 and 3 per kg. The loader takes all 5 kg of the first item (30) and 5 of the 6 kg of the second (20), for 50.0.",
    },
    {
      id: "pdsa-908",
      module: "dsa-paradigms",
      lesson: "ds-greedy",
      type: "multi",
      stem: "An architect at Contoso wants to replace several slow planners with greedy algorithms, but only where a greedy rule is proven to give the optimal answer. Which two problems qualify? Each correct answer presents part of the solution. Choose two.",
      options: [
        "Choosing the most non-overlapping delivery slots by taking the earliest-ending slot first",
        "Building a prefix-free code by repeatedly merging the two least frequent symbols",
        "Packing indivisible parcels by highest value per kilogram first",
        "Paying any amount with the fewest vouchers from an arbitrary set of values by taking the largest first",
        "Finding the longest simple route in the delivery network by always taking the longest next road",
      ],
      answer: [0, 1],
      explain:
        "Interval scheduling by end time and Huffman coding are classic greedy algorithms with exchange-argument proofs. The 0/1 knapsack, arbitrary coin systems and longest paths all have counter-examples.",
    },
    {
      id: "pdsa-909",
      module: "dsa-paradigms",
      lesson: "ds-greedy",
      type: "single",
      stem: "Contoso's refund service pays store credit using vouchers worth 4, 3 and 1 euro, with the greedy function below. A customer is owed 6 euro. What does the program print, and is it the minimum number of vouchers?",
      code: {
        lang: "python",
        text: [
          "def vouchers(amount, values):",
          "    used = []",
          "    for v in sorted(values, reverse=True):",
          "        while amount >= v:",
          "            used.append(v)",
          "            amount -= v",
          "    return used",
          "",
          "print(len(vouchers(6, [1, 3, 4])))",
        ].join(`
`),
      },
      options: [
        "2, and it is the minimum",
        "3, but 2 vouchers would be enough",
        "3, and it is the minimum",
        "6, because only 1-euro vouchers are used",
      ],
      answer: 1,
      explain:
        "Largest-first uses 4 + 1 + 1, which is three vouchers, while 3 + 3 needs only two. For this voucher set the greedy rule is not optimal, so dynamic programming is needed.",
    },
  ],
  h = [
    {
      id: "pdsa-001",
      module: "dsa-dp",
      lesson: "ds-dp-foundations",
      type: "single",
      stem: "Noor is deciding whether dynamic programming fits a new Contoso problem: counting how many ways the checkout can split a basket into delivery boxes. Her mentor says DP needs two properties. Which pair is it?",
      options: [
        "Overlapping subproblems and optimal substructure",
        "Sorted input and a monotonic yes/no test",
        "Non-negative weights and an acyclic graph",
        "Independent subproblems and a greedy-choice property",
      ],
      answer: 0,
      explain:
        "DP reuses answers to subproblems that repeat (overlap) and builds the full answer from them (optimal substructure). Independent subproblems point to divide and conquer instead.",
    },
    {
      id: "pdsa-002",
      module: "dsa-dp",
      lesson: "ds-dp-foundations",
      type: "single",
      stem: "Before adding a memo, Maya counts how many times the naive route counter below is called, to show Priya how quickly the work grows. How many calls to ways are made in total, including the first one, for ways(5)?",
      code: {
        lang: "python",
        text: [
          "def ways(n):",
          "    if n <= 1:",
          "        return 1",
          "    return ways(n - 1) + ways(n - 2)",
          "",
          "ways(5)",
        ].join(`
`),
      },
      options: ["6", "9", "15", "25"],
      answer: 2,
      explain:
        "Calls satisfy C(n) = 1 + C(n - 1) + C(n - 2) with C(0) = C(1) = 1, giving 3, 5, 9, 15 for n = 2 to 5. A memo would cut this to 6 distinct states.",
    },
    {
      id: "pdsa-003",
      module: "dsa-dp",
      lesson: "ds-dp-foundations",
      type: "yesno",
      stem: `The Contoso route planner team compares a top-down memoized version of their counter with a bottom-up loop that keeps only two variables. Both return the same counts for 50 stops.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,
      statements: [
        {
          text: "Decorating the recursive function with functools.cache turns it into top-down memoization.",
          answer: !0,
        },
        {
          text: "The bottom-up loop can hit Python's recursion limit for very long streets.",
          answer: !1,
        },
        {
          text: "Keeping only the last two values is possible because each state reads only the two states before it.",
          answer: !0,
        },
      ],
      explain:
        "functools.cache memoizes by arguments; a plain loop uses no call stack, so it has no recursion limit; rolling variables work because the transition looks back a fixed distance.",
    },
    {
      id: "pdsa-004",
      module: "dsa-dp",
      lesson: "ds-dp-classics",
      type: "single",
      stem: "Contoso packs crates of one standard size into a container, and any number of identical crates may be used. Maya runs the function below with a single crate type of 2 kg worth 30 euros and a 6 kg limit. What does it return?",
      code: {
        lang: "python",
        text: [
          "def best(items, W):",
          "    dp = [0] * (W + 1)",
          "    for w, v in items:",
          "        for c in range(w, W + 1):",
          "            dp[c] = max(dp[c], dp[c - w] + v)",
          "    return dp[W]",
          "",
          "print(best([(2, 30)], 6))",
        ].join(`
`),
      },
      options: ["30", "60", "90", "0"],
      answer: 2,
      explain:
        "The capacity loop runs upwards, so dp[c - w] can already contain this crate: this is unbounded knapsack and three crates fit, 3 × 30 = 90.",
    },
    {
      id: "pdsa-005",
      module: "dsa-dp",
      lesson: "ds-dp-classics",
      type: "match",
      stem: "Noor prepares a revision card for the classic DP problems used at Contoso: van packing, description comparison and sales trends. Match each algorithm to its time complexity. Drag the appropriate complexity to each algorithm.",
      prompts: [
        "0/1 knapsack with n items and capacity W",
        "Longest common subsequence of strings of length n and m",
        "Longest increasing subsequence with a tails array and binary search",
        "Longest increasing subsequence comparing each pair of positions",
      ],
      choices: ["O(n·W)", "O(n·m)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
      answer: [0, 1, 2, 3],
      explain:
        "Knapsack fills n × W cells, LCS n × m cells; the patience/tails LIS does one binary search per element, while the simple LIS DP checks every earlier index.",
    },
    {
      id: "pdsa-006",
      module: "dsa-dp",
      lesson: "ds-dp-classics",
      type: "multi",
      stem: "Maya reviews a teammate's notes on longest common subsequence and longest increasing subsequence before a code review of the description-comparison feature. Which two statements are correct? Each correct answer presents part of the solution. Choose two.",
      options: [
        "A common subsequence keeps the order of characters but may skip characters",
        "After the O(n log n) LIS loop, the tails array always holds an actual increasing subsequence",
        "If only the LCS length is needed, two rows of the table are enough",
        "LCS of two strings is always the same as their longest common substring",
        "LIS in O(n log n) needs the input to be sorted first",
      ],
      answer: [0, 2],
      explain:
        "Subsequences may skip characters, and each LCS row reads only the previous row. tails holds the smallest possible ending values per length, not necessarily one real subsequence.",
    },
    {
      id: "pdsa-007",
      module: "dsa-dp",
      lesson: "ds-dp-patterns",
      type: "hotspot",
      stem: "The warehouse robot moves only right or down. Noor's function should count its distinct routes across an R by C aisle grid (6 routes for 3 by 3), but it always returns 0. Select the line that causes the bug.",
      code: {
        lang: "python",
        text: [
          "def count_routes(R, C):",
          "    dp = [[0] * C for _ in range(R)]",
          "    for r in range(R):",
          "        for c in range(C):",
          "            if r == 0 or c == 0:",
          "                dp[r][c] = 0",
          "            else:",
          "                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]",
          "    return dp[R - 1][C - 1]",
        ].join(`
`),
      },
      answer: [6],
      explain:
        "There is exactly one route to every cell of the first row and first column, so they must be 1. With 0 there, every sum stays 0.",
    },
    {
      id: "pdsa-008",
      module: "dsa-dp",
      lesson: "ds-dp-patterns",
      type: "order",
      stem: "Contoso's zones form a tree of power circuits, and the robot must audit the most items without auditing two directly connected zones on the same night. Place the steps of the tree DP in the correct order. Drag the steps into the correct order.",
      items: [
        "Root the tree and visit nodes in post-order (children first)",
        "For a leaf, set take = its value and skip = 0",
        "For a parent, set take = its value + the sum of its children's skip",
        "For a parent, set skip = the sum of max(take, skip) over its children",
        "Return max(take, skip) at the root",
      ],
      explain:
        "Post-order guarantees children are finished before their parent; take forbids taking any child, skip lets each child choose its best; the root holds the answer.",
    },
    {
      id: "pdsa-009",
      module: "dsa-dp",
      lesson: "ds-dp-patterns",
      type: "single",
      stem: "In the bitmask DP that plans the robot's visit to every warehouse, bit k of mask is set when warehouse k has been visited. The robot has visited warehouses 0 and 2 and now moves to warehouse 1. What value does mask hold after the code below?",
      code: {
        lang: "python",
        text: [
          "mask = 0b0101          # warehouses 0 and 2 visited",
          "nxt = 1",
          "mask = mask | (1 << nxt)",
          "print(mask)",
        ].join(`
`),
      },
      options: ["5", "6", "7", "13"],
      answer: 2,
      explain:
        "1 << 1 is 0b0010; OR with 0b0101 gives 0b0111, which is 7. The value 13 (0b1101) would mean warehouse 3 was added instead.",
    },
  ],
  l = [...e, ...t, ...s, ...o, ...a, ...n, ...i, ...r, ...d, ...h];
export { l as default };
