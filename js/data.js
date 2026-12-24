/* =========================================================================
   Noteshub — Content & Configuration (js/data.js)
   All content lives here. Adding a subject, module, paper, video, or PDF
   only requires editing this file — no changes to app.js.
   ========================================================================= */

const SITE = {
  name: "Noteshub",
  tagline: "Your KTU notes, all in one place.",
  subline: "2024 scheme. Pick a semester, open a subject, start studying.",
  university: "KTU (2024 Scheme)",
  universityFull: "APJ Abdul Kalam Technological University — 2024 Scheme",
  scheme: "2024 Scheme",
  pdfBase: "files",
  defaultDept: "cse",
  defaultSem: 5,
  year: 2026,
  // Configure real email here for Share yours, Contact & Feedback mailto links
  contactEmail: "noteshub@example.com",
  // Leave blank to hide GitHub / LinkedIn in footer until real URLs are set
  githubUrl: "",
  linkedinUrl: "",
  disclaimer:
    "Entries labelled 'Sample' are placeholder demo data — not official university material."
};

/* Transparent right-side popping study quotes (Lexend) */
const QUOTES = [
  { lines: ["Every bug", "you beat", "builds you."], meta: "Keep debugging" },
  { lines: ["Don't just", "use the future.", "Engineer it."], meta: "Noteshub" },
  { lines: ["Today's theory", "is tomorrow's", "invention."], meta: "Deep focus" },
  { lines: ["Break it,", "understand it,", "build it better."], meta: "Engineering" }
];

/* Primary Navigation */
const NAV_LINKS = [
  { label: "Home", href: "#/", key: "home" },
  { label: "Semesters", href: "#/dept/cse", key: "semesters" },
  { label: "PYQs", href: "#/dept/cse/sem/5/pccst501/pyq", key: "pyq" },
  { label: "Syllabus", href: "#/dept/cse/sem/5/pccst501/syllabus", key: "syllabus" },
  { label: "Departments", href: "#/departments", key: "departments" },
  { label: "Calendar", href: "#/calendar", key: "calendar" },
  { label: "About", href: "#/about", key: "about" }
];

/* 6 Engineering Departments */
const DEPARTMENTS = [
  {
    id: "cse",
    short: "CSE",
    name: "Computer Science Engineering",
    icon: "laptop",
    description: "Algorithms, operating systems, networks, machine learning and core computing.",
    isSample: true
  },
  {
    id: "ece",
    short: "ECE",
    name: "Electronics & Communication",
    icon: "antenna",
    description: "Circuits, signals, communication systems, VLSI and embedded design.",
    isSample: true
  },
  {
    id: "eee",
    short: "EEE",
    name: "Electrical & Electronics",
    icon: "bolt",
    description: "Machines, power systems, control theory and power electronics.",
    isSample: true
  },
  {
    id: "me",
    short: "ME",
    name: "Mechanical Engineering",
    icon: "gear",
    description: "Thermodynamics, mechanics, fluid dynamics and manufacturing.",
    isSample: true
  },
  {
    id: "aids",
    short: "AI&DS",
    name: "Artificial Intelligence & Data Science",
    icon: "bot",
    description: "Machine learning, deep learning, statistics and NLP systems.",
    isSample: true
  },
  {
    id: "ecs",
    short: "ECS",
    name: "Electronics & Computer Science",
    icon: "plug",
    description: "Hybrid hardware-software systems, embedded computing and IoT.",
    isSample: true
  }
];

/* 8 Resource types (Subject Dashboard + Resource Picker Modal) */
const RESOURCES_META = [
  {
    slug: "notes",
    title: "Semester-wise Notes",
    short: "Notes",
    tag: "NOTES",
    icon: "book-open",
    description: "Module 1–5 PDF notes with preview, download, new tab and full screen."
  },
  {
    slug: "pyq",
    title: "Previous Year Questions",
    short: "PYQs",
    tag: "PYQ",
    icon: "doc",
    description: "Past university question papers by year (2025, 2024, 2023)."
  },
  {
    slug: "model",
    title: "Model Question Papers",
    short: "Model Papers",
    tag: "MODEL",
    icon: "memo",
    description: "Practice model exam papers matching the exam pattern."
  },
  {
    slug: "series",
    title: "Series Exam Papers",
    short: "Series Papers",
    tag: "SERIES",
    icon: "clipboard",
    description: "Internal Series Exam 1, 2 and 3 papers for mid-sem prep."
  },
  {
    slug: "syllabus",
    title: "Complete Syllabus",
    short: "Syllabus",
    tag: "SYLLABUS",
    icon: "list-checks",
    description: "Expandable module-by-module topic breakdown."
  },
  {
    slug: "youtube",
    title: "YouTube Learning Resources",
    short: "Videos",
    tag: "VIDEO",
    icon: "play-circle",
    description: "Playlist slots plus Gate Smashers, Neso, Jenny's & Knowledge Gate."
  },
  {
    slug: "important",
    title: "Important Questions",
    short: "Important Qs",
    tag: "IMP",
    icon: "star",
    description: "Long answer, short answer and frequently asked questions."
  },
  {
    slug: "revision",
    title: "Quick Revision Notes",
    short: "Revision",
    tag: "REVISION",
    icon: "bolt",
    description: "Summaries, formulas, key points, definitions and concept flows."
  }
];

/* Trending list (points to real subject routes) */
const TRENDING = [
  { num: "01", label: "Operating Systems · Unit 3", href: "#/dept/cse/sem/4/os/notes" },
  { num: "02", label: "Database Management Systems · PYQ", href: "#/dept/cse/sem/4/dbms/pyq" },
  { num: "03", label: "Computer Networks · Revision", href: "#/dept/cse/sem/5/pccst501/revision" }
];

/* Quick Formula & Code Peek per department (Sample reference cards) */
const BRANCH_PEEK = {
  cse: {
    tag: "PCCST501 · SAMPLE",
    formula: "C = B · log₂(1 + SNR)",
    caption: "Shannon channel capacity upper bound (bps) for bandwidth B.",
    filename: "binary_search.c",
    comment: "// sample O(log n) revision snippet",
    code: `int lo = 0, hi = n - 1;\nwhile (lo <= hi) {\n  int mid = lo + (hi - lo) / 2;\n  if (a[mid] == key) return mid;\n  if (a[mid] < key) lo = mid + 1;\n  else hi = mid - 1;\n}`
  },
  ece: {
    tag: "ECE · DSP · SAMPLE",
    formula: "X(k) = Σ x(n) · e^(−j2πkn/N)",
    caption: "N-point Discrete Fourier Transform (DFT) converting time to frequency.",
    filename: "rc_filter.txt",
    comment: "// first-order RC low-pass filter (sample)",
    code: `f_c  = 1 / (2 * pi * R * C)   // cutoff Hz\n|H|  = 1 / sqrt(1 + (f / f_c)^2)\nphi  = -atan(f / f_c)         // phase lag\n// -3 dB gain at f = f_c`
  },
  eee: {
    tag: "EEE · POWER · SAMPLE",
    formula: "P = √3 · V_L · I_L · cos(φ)",
    caption: "Balanced three-phase real power (W) with power factor cos(φ).",
    filename: "ohms_power.txt",
    comment: "// core electrical laws (sample)",
    code: `V = I * R            // Ohm's law\nP = V * I = I^2 * R  // real power (W)\nQ = V * I * sin(phi) // reactive (VAR)\nS = sqrt(P^2 + Q^2)  // apparent (VA)`
  },
  me: {
    tag: "ME · THERMO · SAMPLE",
    formula: "q = −k · A · (dT / dx)",
    caption: "Fourier's law of 1D steady-state heat conduction through area A.",
    filename: "thermo_laws.txt",
    comment: "// thermodynamics quick sheet (sample)",
    code: `P * V = n * R * T          // ideal gas\neta   = 1 - (T_c / T_h)    // Carnot max\nRe    = (rho * v * D) / mu // Reynolds no.\n// Re < 2300 laminar (pipe flow)`
  },
  aids: {
    tag: "AI&DS · ML · SAMPLE",
    formula: "Attention = softmax(QKᵀ / √d_k) · V",
    caption: "Scaled dot-product attention used across transformer architectures.",
    filename: "gradient_step.py",
    comment: "# sample gradient descent update",
    code: `for epoch in range(epochs):\n    grad = compute_grad(theta, X, y)\n    theta = theta - lr * grad\n# f1 = 2 * (prec * rec) / (prec + rec)`
  },
  ecs: {
    tag: "ECS · EMBEDDED · SAMPLE",
    formula: "D = T_on / T_pwm  (f = 1 / T_pwm)",
    caption: "PWM duty cycle controlling average voltage for motors and LEDs.",
    filename: "gpio_blink.c",
    comment: "// sample bare-metal toggle loop",
    code: `while (1) {\n  GPIO_PORT ^= (1 << LED_PIN); // toggle\n  delay_ms(500);               // wait\n}\n// pull-up keeps idle input HIGH`
  }
};

/* Recommended YouTube channels (spec section 7) */
const RECOMMENDED_CHANNELS = [
  { name: "Gate Smashers", focus: "OS, DBMS, CN, DAA", note: "Clear exam-focused explanations with worked examples." },
  { name: "Neso Academy", focus: "CN, COA, Digital Logic, ECE", note: "Structured playlists built from fundamentals." },
  { name: "Jenny's Lectures", focus: "DSA, Algorithms, Programming", note: "Step-by-step derivations and walkthroughs." },
  { name: "Knowledge Gate", focus: "Compiler, TOC, One-Shot Revision", note: "Fast revision marathons for semester exams." }
];

/* Helpers for clearly labelled Sample content */
function makeModules(titles) {
  return titles.map((t, i) => ({
    no: i + 1,
    title: `${t} (Sample)`,
    description: `Sample placeholder notes for Module ${i + 1}. Add your PDF inside files/ and update js/data.js.`,
    pdf: "",
    topics: [
      `Sample topic ${i + 1}.1 — Core definitions and overview`,
      `Sample topic ${i + 1}.2 — Key architecture and principles`,
      `Sample topic ${i + 1}.3 — Worked examples and practice`
    ],
    isSample: true
  }));
}

function makePapers(kind) {
  if (kind === "series") {
    return [
      { id: "s1", label: "Series 1", title: "Series Exam 1 (Sample)", university: SITE.university, pdf: "", isSample: true },
      { id: "s2", label: "Series 2", title: "Series Exam 2 (Sample)", university: SITE.university, pdf: "", isSample: true },
      { id: "s3", label: "Series 3", title: "Series Exam 3 (Sample)", university: SITE.university, pdf: "", isSample: true }
    ];
  }
  const prefix = kind === "model" ? "Model Question Paper" : "Previous Year Question Paper";
  return [2025, 2024, 2023].map((year) => ({
    id: `${kind}-${year}`,
    year,
    title: `${prefix} ${year} (Sample)`,
    university: SITE.university,
    pdf: "",
    isSample: true
  }));
}

function makeVideos(name) {
  return [
    { title: `${name} — Core Playlist (Sample Slot)`, channel: "Gate Smashers", duration: "TBD", url: "", isSample: true },
    { title: `${name} — Fundamentals Series (Sample Slot)`, channel: "Neso Academy", duration: "TBD", url: "", isSample: true },
    { title: `${name} — One-Shot Revision (Sample Slot)`, channel: "Knowledge Gate", duration: "TBD", url: "", isSample: true }
  ];
}

function makeImportant(name) {
  return [
    { type: "long", text: `Sample long-answer prompt for ${name}: explain the core architecture with a labelled diagram.`, high: true, isSample: true },
    { type: "long", text: `Sample long-answer prompt for ${name}: compare two key approaches and trade-offs.`, high: false, isSample: true },
    { type: "short", text: `Sample short-answer prompt: define core terminology and assumptions.`, high: false, isSample: true },
    { type: "short", text: `Sample short-answer prompt: state two practical engineering applications.`, high: true, isSample: true },
    { type: "frequent", text: `Sample frequently asked prompt: trace a standard problem from Modules 1–3.`, high: true, isSample: true }
  ];
}

function makeRevision(name, formula, flow) {
  return [
    {
      topic: `${name} — Summary Sheet (Sample)`,
      summary: `Sample quick-revision card for ${name}. Replace with concise exam-ready summaries for each module.`,
      formulas: formula ? [formula] : ["Add key formulas in js/data.js"],
      points: [
        "Keep definitions crisp and exact for short-answer marks.",
        "Pair every long-answer explanation with one clean diagram.",
        "Verify units, assumptions and edge cases before finalizing."
      ],
      definitions: [
        { term: "Sample Term", desc: "Placeholder definition — replace with official unit terms." },
        { term: "Key Metric", desc: "Placeholder metric used to evaluate performance." }
      ],
      flow: flow || ["Problem", "Model", "Analysis", "Result"],
      isSample: true
    }
  ];
}

/* =========================================================================
   SUBJECTS (All counts computed dynamically from this array)
   ========================================================================= */
const SUBJECTS = [
  /* ---------- CSE · Semester 5 (Exact requested KTU 2024 scheme list) ---------- */
  {
    id: "pccst501", code: "PCCST501", dept: "cse", sem: 5,
    name: "Computer Networks", shortName: "Computer Networks", type: "Core", credits: 4, isSample: true,
    description: "Data communication, OSI & TCP/IP layers, routing, congestion control and application protocols.",
    modules: makeModules(["Introduction & Physical Layer", "Data Link Layer", "Network Layer & Routing", "Transport Layer", "Application Layer"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Computer Networks"), important: makeImportant("Computer Networks"),
    revision: makeRevision("Computer Networks", "C = B · log₂(1 + SNR)", ["Application", "Transport", "Network", "Data Link", "Physical"])
  },
  {
    id: "pccst502", code: "PCCST502", dept: "cse", sem: 5,
    name: "Design and Analysis of Algorithms", displayName: "Design & Analysis of Algorithms", shortName: "DAA", type: "Core", credits: 4, isSample: true,
    description: "Asymptotic analysis, divide and conquer, greedy strategy, dynamic programming and NP-completeness.",
    modules: makeModules(["Asymptotic Analysis & Recurrences", "Divide & Conquer", "Greedy Strategy", "Dynamic Programming", "Branch & Bound / Complexity"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("DAA"), important: makeImportant("DAA"),
    revision: makeRevision("DAA", "T(n) = aT(n / b) + f(n)", ["Define", "Paradigm", "Prove Correct", "Analyze O(·)"])
  },
  {
    id: "pccst503", code: "PCCST503", dept: "cse", sem: 5,
    name: "Machine Learning", shortName: "Machine Learning", type: "Core", credits: 4, isSample: true,
    description: "Regression, classification, clustering, dimensionality reduction and model evaluation.",
    modules: makeModules(["Foundations & Preprocessing", "Regression Models", "Classification & SVMs", "Clustering & PCA", "Neural Basics & Evaluation"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Machine Learning"), important: makeImportant("Machine Learning"),
    revision: makeRevision("Machine Learning", "θ := θ − α · ∇J(θ)", ["Data", "Preprocess", "Train", "Evaluate", "Tune"])
  },
  {
    id: "pbcst504", code: "PBCST504", dept: "cse", sem: 5,
    name: "Microcontrollers", shortName: "Microcontrollers", type: "Core", credits: 4, isSample: true,
    description: "Architecture, instruction sets, timers, interrupts, serial communication and embedded C.",
    modules: makeModules(["Architecture & Memory", "Instruction Set & Assembly", "Timers & Interrupts", "Serial & I/O Interfacing", "Embedded C Applications"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Microcontrollers"), important: makeImportant("Microcontrollers"),
    revision: makeRevision("Microcontrollers", "Delay = Counts × Machine Cycle", ["Fetch", "Decode", "Execute", "Interrupt"])
  },
  {
    id: "pecst522", code: "PECST522", dept: "cse", sem: 5,
    name: "Artificial Intelligence", shortName: "AI (Elective)", type: "Elective", credits: 3, isSample: true,
    description: "Intelligent agents, heuristic search, adversarial search, logic and planning.",
    modules: makeModules(["Intelligent Agents", "Heuristic Search", "Adversarial Search", "Knowledge Representation", "Uncertainty & Planning"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Artificial Intelligence"), important: makeImportant("Artificial Intelligence"),
    revision: makeRevision("Artificial Intelligence", "f(n) = g(n) + h(n)", ["Perceive", "Model", "Search", "Act"])
  },

  /* ---------- CSE · Semester 4 (OS & DBMS) ---------- */
  {
    id: "os", code: "SAMPLE401", dept: "cse", sem: 4,
    name: "Operating Systems", shortName: "Operating Systems", type: "Sample", credits: 4, isSample: true,
    description: "Processes, CPU scheduling, synchronization, deadlocks, memory paging and file systems.",
    modules: makeModules(["OS Overview & Processes", "CPU Scheduling & Threads", "Synchronization & Deadlocks", "Memory Management & Paging", "File Systems & Disk Scheduling"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Operating Systems"), important: makeImportant("Operating Systems"),
    revision: makeRevision("Operating Systems", "Turnaround = Completion − Arrival", ["New", "Ready", "Running", "Waiting", "Terminated"])
  },
  {
    id: "dbms", code: "SAMPLE402", dept: "cse", sem: 4,
    name: "Database Management Systems", shortName: "DBMS", type: "Sample", credits: 4, isSample: true,
    description: "ER modeling, relational algebra, SQL, normalization, transactions and indexing.",
    modules: makeModules(["ER Modeling & Keys", "Relational Algebra & SQL", "Normalization & FDs", "Transactions & Concurrency", "Indexing & Storage"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("DBMS"), important: makeImportant("DBMS"),
    revision: makeRevision("DBMS", "ACID: Atomicity · Consistency · Isolation · Durability", ["ER Diagram", "Schema", "Normalize", "Index", "Query"])
  },

  /* ---------- CSE · Other Semesters ---------- */
  {
    id: "c-prog", code: "SAMPLE101", dept: "cse", sem: 1, name: "Programming in C", shortName: "C Programming", type: "Sample", credits: 4, isSample: true,
    description: "Variables, control flow, arrays, pointers, structures and file handling.",
    modules: makeModules(["Basics & Loops", "Arrays & Strings", "Functions & Recursion", "Pointers & Structs", "File I/O"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("C Programming"), important: makeImportant("Programming in C"), revision: makeRevision("Programming in C", "O(1) array indexing")
  },
  {
    id: "oop", code: "SAMPLE201", dept: "cse", sem: 2, name: "Object Oriented Programming", shortName: "OOP", type: "Sample", credits: 4, isSample: true,
    description: "Classes, inheritance, polymorphism, exceptions and standard libraries.",
    modules: makeModules(["Classes & Objects", "Inheritance", "Polymorphism", "Exceptions", "Collections"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("OOP"), important: makeImportant("OOP"), revision: makeRevision("OOP", "Encapsulation · Abstraction · Inheritance · Polymorphism")
  },
  {
    id: "coa", code: "SAMPLE301", dept: "cse", sem: 3, name: "Computer Organization", shortName: "COA", type: "Sample", credits: 4, isSample: true,
    description: "Processor datapath, ALU, pipelining, cache and memory hierarchy.",
    modules: makeModules(["Addressing Modes", "Arithmetic & ALU", "Control Unit", "Pipelining", "Memory & Cache"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Computer Organization"), important: makeImportant("Computer Organization"), revision: makeRevision("Computer Organization", "AMAT = Hit Time + Miss Rate × Miss Penalty")
  },
  {
    id: "ds", code: "SAMPLE302", dept: "cse", sem: 3, name: "Data Structures", shortName: "Data Structures", type: "Sample", credits: 4, isSample: true,
    description: "Stacks, queues, linked lists, trees, graphs and hashing.",
    modules: makeModules(["Complexity & Arrays", "Stacks & Queues", "Linked Lists", "Trees & BST", "Graphs & Hashing"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Data Structures"), important: makeImportant("Data Structures"), revision: makeRevision("Data Structures", "Inorder(BST) = Sorted")
  },
  {
    id: "se", code: "SAMPLE601", dept: "cse", sem: 6, name: "Software Engineering", shortName: "Software Engg", type: "Sample", credits: 4, isSample: true,
    description: "SDLC models, Agile, requirements, UML design, testing and DevOps.",
    modules: makeModules(["SDLC & Agile", "Requirements", "Design & UML", "Testing", "Project Management"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Software Engineering"), important: makeImportant("Software Engineering"), revision: makeRevision("Software Engineering", "V(G) = E − N + 2P")
  },
  {
    id: "cd", code: "SAMPLE602", dept: "cse", sem: 6, name: "Compiler Design", shortName: "Compiler Design", type: "Sample", credits: 4, isSample: true,
    description: "Lexical analysis, parsing, syntax-directed translation, IR and code generation.",
    modules: makeModules(["Lexical Analysis", "Parsing", "SDT", "IR Generation", "Optimization"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Compiler Design"), important: makeImportant("Compiler Design"), revision: makeRevision("Compiler Design", "Lexer → Parser → IR → Optimizer → Codegen")
  },
  {
    id: "crypto", code: "SAMPLE701", dept: "cse", sem: 7, name: "Cryptography & Security", shortName: "Security", type: "Sample", credits: 3, isSample: true,
    description: "Ciphers, AES, RSA, hashing, signatures and network security.",
    modules: makeModules(["Symmetric Ciphers", "AES & Modes", "RSA & Number Theory", "Hashing & Signatures", "Web Security"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Cryptography"), important: makeImportant("Cryptography"), revision: makeRevision("Cryptography", "CIA: Confidentiality · Integrity · Availability")
  },
  {
    id: "dist", code: "SAMPLE801", dept: "cse", sem: 8, name: "Distributed Systems", shortName: "Distributed Sys", type: "Sample", credits: 3, isSample: true,
    description: "Clocks, RPC, replication, consensus and fault tolerance.",
    modules: makeModules(["Time & Clocks", "RPC", "Replication", "Consensus", "Fault Tolerance"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Distributed Systems"), important: makeImportant("Distributed Systems"), revision: makeRevision("Distributed Systems", "CAP: Consistency · Availability · Partition Tolerance")
  },

  /* ---------- Other Departments (Sample Entries) ---------- */
  {
    id: "dsp", code: "SAMPLE-ECE501", dept: "ece", sem: 5, name: "Digital Signal Processing", shortName: "DSP", type: "Sample", credits: 4, isSample: true,
    description: "Discrete-time signals, DFT, FFT, IIR and FIR digital filters.",
    modules: makeModules(["Discrete Signals", "DFT & FFT", "IIR Filters", "FIR Filters", "DSP Processors"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("DSP"), important: makeImportant("DSP"), revision: makeRevision("DSP", "X(k) = Σ x(n) · e^(−j2πkn/N)")
  },
  {
    id: "power-sys", code: "SAMPLE-EEE501", dept: "eee", sem: 5, name: "Power Systems I", shortName: "Power Systems", type: "Sample", credits: 4, isSample: true,
    description: "Power generation, transmission parameters, load flow and protection.",
    modules: makeModules(["Generation", "Transmission Lines", "Load Flow", "Fault Analysis", "Protection"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Power Systems"), important: makeImportant("Power Systems"), revision: makeRevision("Power Systems", "P = √3 · V_L · I_L · cos(φ)")
  },
  {
    id: "hmt", code: "SAMPLE-ME501", dept: "me", sem: 5, name: "Heat & Mass Transfer", shortName: "Heat Transfer", type: "Sample", credits: 4, isSample: true,
    description: "Conduction, fins, convection, radiation and heat exchangers.",
    modules: makeModules(["Conduction", "Transient Heat", "Convection", "Radiation", "Heat Exchangers"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("Heat Transfer"), important: makeImportant("Heat Transfer"), revision: makeRevision("Heat Transfer", "q = −k · A · dT/dx")
  },
  {
    id: "nlp", code: "SAMPLE-AIDS501", dept: "aids", sem: 5, name: "Natural Language Processing", shortName: "NLP", type: "Sample", credits: 4, isSample: true,
    description: "Tokenization, language models, embeddings, sequence models and transformers.",
    modules: makeModules(["Text Preprocessing", "Language Models", "Embeddings", "RNN & Seq2Seq", "Transformers"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("NLP"), important: makeImportant("NLP"), revision: makeRevision("NLP", "Attention(Q,K,V) = softmax(QKᵀ / √d_k) · V")
  },
  {
    id: "iot", code: "SAMPLE-ECS501", dept: "ecs", sem: 5, name: "IoT & Embedded Systems", shortName: "IoT Systems", type: "Sample", credits: 4, isSample: true,
    description: "Sensors, microcontrollers, MQTT/CoAP protocols, edge nodes and security.",
    modules: makeModules(["IoT Architecture", "Sensors & Actuators", "Protocols", "Edge Nodes", "IoT Security"]),
    pyq: makePapers("pyq"), model: makePapers("model"), series: makePapers("series"),
    videos: makeVideos("IoT"), important: makeImportant("IoT"), revision: makeRevision("IoT", "Sensor → MCU → Gateway → Cloud")
  }
];

/* Academic Calendar Events (shared by Countdown & Calendar page) */
const EVENTS = [
  { date: "2026-12-25", type: "holiday", title: "Christmas Day", isSample: true },
  { date: "2027-01-01", type: "holiday", title: "New Year's Day", isSample: true },
  { date: "2027-01-12", type: "exam", title: "Series Exam 3", isSample: true },
  { date: "2027-01-26", type: "holiday", title: "Republic Day", isSample: false },
  { date: "2027-02-18", type: "exam", title: "Model Exam (Sample)", isSample: true },
  { date: "2027-03-10", type: "academic", title: "Lab Internal Assessment (Sample)", isSample: true },
  { date: "2027-04-06", type: "exam", title: "End Semester Exam (Sample)", isSample: true },
  { date: "2027-04-14", type: "holiday", title: "Vishu (Sample)", isSample: true },
  { date: "2027-05-01", type: "holiday", title: "May Day", isSample: false }
];

/* Information pages */
const INFO_PAGES = {
  about: {
    title: "About Noteshub",
    subtitle: "Built for KTU 2024 scheme engineering students who want everything organized without clutter.",
    sections: [
      {
        heading: "One Clean Hub",
        body: "Noteshub brings module notes, syllabus accordions, previous year question papers, model papers, series exam papers, video resources, important questions, and quick revision sheets into one fast static dashboard."
      },
      {
        heading: "Zero Backend, Easy to Maintain",
        body: "All data lives in js/data.js and all PDFs live in files/. Add subjects or PDFs with zero changes to js/app.js and no build step."
      },
      {
        heading: "Sample Content Notice",
        body: "Everything marked 'Sample' is placeholder demo data so every route works out of the box. Replace sample entries with verified university material before publishing."
      }
    ]
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Runs completely in your browser — no backend, no analytics, no accounts.",
    sections: [
      {
        heading: "Local Storage Only",
        body: "Your theme preference, study streak, and intro-seen flag are stored only in your browser (localStorage / sessionStorage)."
      },
      {
        heading: "External Fonts & Lenis",
        body: "Google Fonts (Poppins, Satisfy, Lexend) and Lenis smooth scroll load from CDNs when available. If blocked or offline, Noteshub falls back cleanly to system fonts and native scrolling."
      }
    ]
  },
  terms: {
    title: "Terms of Use",
    subtitle: "Simple ground rules for using and contributing to Noteshub.",
    sections: [
      {
        heading: "Educational Use",
        body: "Noteshub is a study organization tool. Always verify syllabus topics, question formats, and exam dates with official KTU circulars."
      },
      {
        heading: "Permissions",
        body: "Only publish PDFs you created or have permission to share."
      }
    ]
  }
};
