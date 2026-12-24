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
  { label: "Semesters", href: "#/departments", key: "semesters" },
  { label: "Syllabus", href: "#/syllabus", key: "syllabus" },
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
    short: "MECH",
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

/* Community Contributors & Stamp Types (clearly labelled Sample until real entries are added) */
const CONTRIBUTORS = [
  { rank: 1, handle: "@student_one", badge: "Notes Archivist", count: 42, isSample: true },
  { rank: 2, handle: "@student_two", badge: "PYQ Curator", count: 37, isSample: true },
  { rank: 3, handle: "@student_three", badge: "Formula Keeper", count: 29, isSample: true }
];

const STAMP_TYPES = [
  { label: "Handwritten Notes", code: "INK" },
  { label: "Solved PYQs", code: "PYQ" },
  { label: "Quick Revision", code: "REV" }
];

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
  /* ---------- CSE (S3–S6) & ECE (S3–S8) — Official KTU 2024 Syllabus ---------- */
  {
    "id": "gamat301",
    "code": "GAMAT301",
    "dept": "cse",
    "sem": 3,
    "name": "Mathematics for Computer and Information Science-3",
    "shortName": "Mathematics for Computer and Information Science-3",
    "type": "Common course",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Random variables, Discrete random variables and their probability distributions, Cumulative distribution function, Expectation, Mean and variance, the Binomial probability distribution, the Poisson probability distribution, Poisson distribution as a limit of the binomial distribution, Joint pmf of two discrete random variables, Marginal pmf, Independent random variables, Expected value of a function of two discrete variables. [Text 1: Relevant topics from sections 3.1 to 3.4, 3.6, 5.1, 5.2]"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Continuous random variables and their probability distributions, Cumulative distribution function, Expectation, Mean and variance, Uniform, Normal and Exponential distributions, Joint pdf of two Continuous random variables, Marginal pdf, Independent random variables, Expectation value of a function of two continuous variables. [Text 1: Relevant topics from sections 3.1, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2]"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Limit theorems : Markov’s Inequality, Chebyshev’s Inequality, Strong Law of Large Numbers (Without proof), Central Limit Theorem (without proof), Stochastic Processes: Discrete-time process, Continuous-time process, Counting Processes, The Poisson Process, Interarrival times (Theorems without proof) [Text 2: Relevant topics from sections 2.7, 2.9, 5.3]"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Markov Chains, Random Walk Model, Chapman–Kolmogorov Equations, Classification of States, Irreducible Markov chain, Recurrent state, Transient state, Long-Run Proportions. (Theorems without proof) [Text 2: Relevant topics from sections 4.1, 4.2, 4.3, 4.4]"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst302",
    "code": "PCCST302",
    "dept": "cse",
    "sem": 3,
    "name": "Theory of Computation",
    "shortName": "Theory of Computation",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Foundations (Linz, Hopcroft) Motivation for studying computability, need for mathematical modeling - automata, Introducing automata through simple models - On/Off switch, coffee vending machine. Three basic concepts: Alphabet, Strings, and Languages Finite Automata (Linz, Hopcroft) Formal definition of a finite automaton, Deterministic Finite Automata (DFA), Regular languages, Nondeterminism (guess and verify paradigm), Formal definition of a nondeterministic finite automaton, NFA with epsilon transitions, Eliminating epsilon transitions (Proof not expected), Equivalence of NFAs and DFAs (Proof not expected) - The Subset Construction. DFA State Minimization, Applications of finite automata - text search, keyword recognition"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "",
        "pdf": "",
        "topics": [
          "Regular Expressions (Linz) The formal definition of a regular expression, Building Regular Expressions, Equivalence with finite automata (Proof not expected) - Converting FA to Regular Expressions, Converting Regular Expressions to FA, Pattern Matching and Regular Expressions, Regular grammar, Equivalence with FA - Conversion in both directions Properties of Regular Languages (Linz) Closure and Decision Properties of Regular Languages (with proofs), The Pumping Lemma for Regular Languages (with formal proof), Pumping lemma as a tool to prove non regularity of languages Context-Free Grammars and Applications (Linz) Formal definition of a context-free grammar, Designing context-free grammars, Leftmost and Rightmost Derivations Using a Grammar, Parse Trees, Ambiguous Grammars, Resolving ambiguity, Inherent ambiguity, CFGs, and programming languages 11"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Pushdown Automata (Linz) Formal definition of a pushdown automaton, DPDA and NPDA, Examples of pushdown automata Equivalence NPDAs and CFGs (Proof not expected) - conversions in both directions Simplification of Context-Free Languages (Linz) Elimination of useless symbols and productions, Eliminating epsilon productions, Eliminating unit productions, Chomsky normal form, Greibach normal form, Properties of Context-Free Languages (Linz) The Pumping Lemma for Context-Free Languages (with formal proof), Closure and Decision Properties of Context-Free Languages (with formal proofs)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Turing Machines (Kozen) The formal definition of a Turing machine, Examples of Turing machines - Turing machines as language acceptors, Turing machines as computers of functions, Variants of Turing Machines (Proofs for equivalence with basic model not expected), Recursive and recursively enumerable languages Chomskian hierarchy, Linear bounded automaton as a restricted TM. Computability (Kozen) Church Turing thesis, Encoding of TMs, Universal Machine and Diagonalization, Reductions, Decidable and Undecidable Problems, Halting problem, Post Correspondence Problem and the proofs for their undecidability."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst303",
    "code": "PCCST303",
    "dept": "cse",
    "sem": 3,
    "name": "Data Structures and Algorithms",
    "shortName": "Data Structures and Algorithms",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Basic Concepts of Data Structures Definitions; Data Abstraction; Performance Analysis - Time & Space Complexity, Asymptotic Notations; Polynomial representation using Arrays, Sparse matrix (Tuple representation); Stacks and Queues - Stacks, Multi-Stacks, Queues, Circular Queues, Double Ended Queues; Evaluation of Expressions- Infix to Postfix, Evaluating Postfix Expressions."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Linked List and Memory Management Singly Linked List - Operations on Linked List, Stacks and Queues using Linked List, Polynomial representation using Linked List; Doubly Linked List; Circular Linked List; Memory allocation - First-fit, Best-fit, and Worst-fit allocation schemes; Garbage collection and compaction."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Trees and Graphs Trees :- Representation Of Trees; Binary Trees - Types and Properties, Binary Tree Representation, Tree Operations, Tree Traversals; Expression Trees; Binary Search Trees - Binary Search Tree Operations; Binary Heaps - Binary Heap Operations, Priority Queue. Graphs :- Definitions; Representation of Graphs; Depth First Search and Breadth First Search; Applications of Graphs - Single Source All Destination."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Sorting and Searching Sorting Techniques :- Selection Sort, Insertion Sort, Quick Sort, Merge Sort, Heap Sort, Radix Sort. Searching Techniques :- Linear Search, Binary Search, Hashing - Hashing functions : Mid square, Division, Folding, Digit Analysis; Collision Resolution : Linear probing, Quadratic Probing, Double hashing, Open hashing."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbcst304",
    "code": "PBCST304",
    "dept": "cse",
    "sem": 3,
    "name": "Object Oriented Programming",
    "shortName": "Object Oriented Programming",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Java: Structure of a simple java program; Java programming Environment and Runtime Environment (Command Line & IDE); Java compiler; Java Virtual Machine; Primitive Data types and Wrapper Types; Casting and Autoboxing; Arrays; Strings; Vector class; Operators - Arithmetic, Bitwise, Relational, Boolean Logical, Assignment, Conditional (Ternary); Operator Precedence; Control Statements - Selection Statements, Iteration Statements and Jump Statements; Functions; Command Line Arguments; Variable Length Arguments; Classes; Abstract Classes; Interfaces. [Use proper naming conventions] OOP Concepts :- Data abstraction, encapsulation, inheritance, polymorphism, Procedural and object oriented programming paradigm; Microservices. Object Oriented Programming in Java :- Declaring Objects; Object Reference; Introduction to Methods; Constructors; Access Modifiers; this keyword."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Polymorphism :- Method Overloading, Using Objects as Parameters, Returning Objects, Recursion. Static Members, Final Variables, Inner Classes. Inheritance - Super Class, Sub Class, Types of Inheritance, The super keyword, protected Members, Calling Order of Constructors. Method Overriding, Dynamic Method Dispatch, Using final with Inheritance."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Packages and Interfaces – Packages - Defining a Package, CLASSPATH, Access Protection, Importing Packages. Interfaces - Interfaces v/s Abstract classes, defining an interface, implementing interfaces, accessing implementations through interface references, extending interface(s). Exception Handling - Checked Exceptions, Unchecked Exceptions, try Block and catch Clause, Multiple catch Clauses, Nested try Statements, throw, throws and finally, Java Built-in Exceptions, Custom Exceptions. Introduction to design patterns in Java : Singleton and Adaptor."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "SOLID Principles in Java (https://www.javatpoint.com/solid-principles- java) Swings fundamentals – Overview of AWT, Swing v/s AWT, Swing Key Features, Model View Controller (MVC), Swing Controls, Components and Containers, Swing Packages, Event Handling in Swings, Swing Layout Managers, Exploring Swings–JFrame, JLabel, The Swing Buttons, JTextField. Event handling – Event Handling Mechanisms, Delegation Event Model, Event Classes, Sources of Events, Event Listener Interfaces, Using the Delegation Event Model. Developing Database Applications using JDBC – JDBC overview, Types, Steps, Common JDBC Components, Connection Establishment, SQL Fundamentals [For projects only] - Creating and Executing basic SQL Queries, Working with Result Set, Performing CRUD Operations with JDBC."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "gaest305",
    "code": "GAEST305",
    "dept": "cse",
    "sem": 3,
    "name": "Digital Electronics and Logic Design",
    "shortName": "Digital Electronics and Logic Design",
    "type": "Common course",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to digital Systems :- Digital abstraction Number Systems – Binary, Hexadecimal, grouping bits, Base conversion; Binary Arithmetic – Addition and subtraction, Unsigned and Signed numbers; Fixed-Point Number Systems; Floating-Point Number Systems Basic gates- Operation of a Logic circuit; Buffer; Gates - Inverter, AND gate, OR gate, NOR gate, NAND gate, XOR gate, XNOR gate; Digital circuit operation - logic levels, output dc specifications, input dc specifications, noise margins, power supplies; Driving loads - driving other gates, resistive loads and LEDs. Verilog (Part 1) :- HDL Abstraction; Modern digital design flow - Verilog constructs: data types, the module, Verilog operators."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Combinational Logic Design: – Boolean Algebra - Operations, Axioms, Theorems; Combinational logic analysis - Canonical SOP and POS, Minterm and Maxterm equivalence; Logic minimization - Algebraic minimization, K-map minimization, Dont cares, Code convertors. Modeling concurrent functionality in Verilog:- Continuous assignment - Continuous Assignment with logical operators, Continuous assignment with conditional operators, Continuous assignment with delay."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "MSI Logic and Digital Building Blocks MSI logic - Decoders (One-Hot decoder, 7 segment display decoder), Encoders, Multiplexers, Demultiplexers; Digital Building Blocks - Arithmetic Circuits - Half adder, Full adder, half subtractor, full subtractor; Comparators. Structural design and hierarchy - lower level module instantiation, gate level primitives, user defined primitives, adding delay to primitives."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "14 contact hours",
        "pdf": "",
        "topics": [
          "Sequential Logic Design :- Latches and Flip-Flops- SR latch, SR latch with enable, JK flipflop, D flipflop, Register Enabled Flip-Flop, Resettable Flip- Flop. Sequential logic timing considerations; Common circuits based on sequential storage devices - toggle flop clock divider, asynchronous ripple counter, shift register. Finite State Machines :- Finite State Machines - logic synthesis for an FSM, FSM design process and design examples; Synchronous Sequential Circuits - Counters; Verilog (Part 2) : - Procedural assignment; Conditional Programming constructs; Test benches; Modeling a D flipflop in Verilog; Modeling an FSM in Verilog."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut346",
    "code": "UCHUT346",
    "dept": "cse",
    "sem": 3,
    "name": "Economics for Engineers",
    "shortName": "Economics for Engineers",
    "type": "Common course",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Basic Economics Concepts - Basic economic problems – Production Possibility Curve – Utility – Law of diminishing marginal utility – Law of Demand - Law of supply – Elasticity - measurement of elasticity and its applications – Equilibrium- Changes in demand and supply and its effects Production function - Law of variable proportion – Economies of Scale – Internal and External Economies – Cobb-Douglas Production Function"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Cost concepts – Social cost, private cost – Explicit and implicit cost – Sunk cost - Opportunity cost - short run cost curves - Revenue concepts Firms and their objectives – Types of firms – Markets - Perfect Competition – Monopoly - Monopolistic Competition - Oligopoly (features and equilibrium of a firm)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Monetary System – Money – Functions - Central Banking –Inflation - Causes and Effects – Measures to Control Inflation - Monetary and Fiscal policies – Deflation Taxation – Direct and Indirect taxes (merits and demerits) - GST National income – Concepts - Circular Flow – Methods of Estimation and Difficulties - Stock Market – Functions- Problems faced by the Indian stock market-Demat Account and Trading Account – Stock market Indicators- SENSEX and NIFTY"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Value Analysis and value Engineering - Cost Value, Exchange Value, Use Value, Esteem Value - Aims, Advantages and Application areas of Value Engineering - Value Engineering Procedure - Break-even Analysis - Cost- Benefit Analysis - Capital Budgeting - Process planning"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut347",
    "code": "UCHUT347",
    "dept": "cse",
    "sem": 3,
    "name": "Engineering Ethics and Sustainable Development",
    "shortName": "Engineering Ethics and Sustainable Development",
    "type": "Common course",
    "credits": null,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Fundamentals of ethics - Personal vs. professional ethics, Civic Virtue, Respect for others, Profession and Professionalism, Ingenuity, diligence and responsibility, Integrity in design, development, and research domains, Plagiarism, a balanced outlook on law - challenges - case studies, Technology and digital revolution-Data, information, and knowledge, Cybertrust and cybersecurity, Data collection & management, High technologies: connecting people and places-accessibility and social impacts, Managing conflict, Collective bargaining, Confidentiality, Role of confidentiality in moral integrity, Codes of Ethics. Basic concepts in Gender Studies - sex, gender, sexuality, gender spectrum: beyond the binary, gender identity, gender expression, gender stereotypes, Gender disparity and discrimination in education, employment and everyday life, History of women in Science & Technology, Gendered technologies & innovations, Ethical values and practices in connection with gender - equity, diversity & gender justice, Gender policy and women/transgender empowerment initiatives."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Environmental Ethics: Definition, importance and historical development of environmental ethics, key philosophical theories (anthropocentrism, biocentrism, ecocentrism). Sustainable Engineering Principles: Definition and scope, triple bottom line (economic, social and environmental sustainability), life cycle analysis and sustainability metrics. Ecosystems and Biodiversity: Basics of ecosystems and their functions, Importance of biodiversity and its conservation, Human impact on ecosystems and biodiversity loss, An overview of various ecosystems in Kerala/India, and its significance. Landscape and Urban Ecology: Principles of landscape ecology, Urbanization and its environmental impact, Sustainable urban planning and green infrastructure."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Hydrology and Water Management: Basics of hydrology and water cycle, Water scarcity and pollution issues, Sustainable water management practices, Environmental flow, disruptions and disasters. Zero Waste Concepts and Practices: Definition of zero waste and its principles, Strategies for waste reduction, reuse, reduce and recycling, Case studies of successful zero waste initiatives. Circular Economy and Degrowth: Introduction to the circular economy model, Differences between linear and circular economies, degrowth principles, Strategies for implementing circular economy practices and degrowth principles in engineering. Mobility and Sustainable Transportation: Impacts of transportation on the environment and climate, Basic tenets of a Sustainable Transportation design, Sustainable urban mobility solutions, Integrated mobility systems, E-Mobility, Existing and upcoming models of sustainable mobility solutions."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Renewable Energy and Sustainable Technologies: Overview of renewable energy sources (solar, wind, hydro, biomass), Sustainable technologies in energy production and consumption, Challenges and opportunities in renewable energy adoption. Climate Change and Engineering Solutions: Basics of climate change science, Impact of climate change on natural and human systems, Kerala/India and the Climate crisis, Engineering solutions to mitigate, adapt and build resilience to climate change. Environmental Policies and Regulations: Overview of key environmental policies and regulations (national and international), Role of engineers in policy implementation and compliance, Ethical considerations in environmental policy-making. Case Studies and Future Directions: Analysis of real- world case studies, Emerging trends and future directions in environmental ethics and sustainability, Discussion on the role of engineers in promoting a sustainable future. Sl. No. Item Particulars Group/I ndividu al (G/I) Marks 1 Reflective Journal Weekly entries reflecting on what was learned, personal insights, and how it can be applied to local contexts. I 5 2 Micro project (Detailed documentation of the project, including methodologies, findings, and reflections) 1 a) Perform an Engineering Ethics Case Study analysis and prepare a report 1 b) Conduct a literature survey on ‘Code of Ethics for Engineers’ and prepare a sample code of ethics G 8 2. Listen to a TED talk on a Gender-related topic, do a literature survey on that topic and make a report citing the relevant papers with a specific analysis of the Kerala context G 5 3. Undertake a project study based on the concepts of sustainable development* - Module II, Module III & Module IV G 12 3 Activities 2. One activity* each from Module II, Module III & Module IV G 15 4 Final Presentation A comprehensive presentation summarising the key takeaways from the course, personal reflections, and proposed future actions based on the learnings. G 5 Total Marks 50"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl307",
    "code": "PCCSL307",
    "dept": "cse",
    "sem": 3,
    "name": "Data Structures Lab",
    "shortName": "Data Structures Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "1 Find the sum of two sparse polynomials using arrays",
      "2 Find the transpose of a sparse matrix and sum of two sparse matrices.",
      "3 Convert infix expression to postfix (or prefix) and then evaluate using stack,",
      "4 Implement Queue, DEQUEUE, and Circular Queue using arrays.",
      "5 Implement backward and forward navigation of visited web pages in a web browser (i.e. back and forward buttons) using doubly linked list operations.",
      "6 Implement addition and multiplication of polynomials using singly linked lists.",
      "7 Create a binary tree for a given simple arithmetic expression and find the prefix / postfix equivalent.",
      "8 Implement a dictionary of word-meaning pairs using binary search trees.",
      "9 Find the shortest distance of every cell from a landmine inside a maze.",
      "10 We have three containers whose sizes are 10 litres, 7 litres, and 4 litres, respectively. The 7-litre and 4-litre containers start out full of water, but the 10-litre container is initially empty. We are allowed one type of operation: pouring the contents of one container into another, stopping only when the source container is empty or the destination container is full. We want to know if there is a sequence of pourings that leaves exactly 2 litres in the 7",
      "or 4-litre container. Model this as a graph problem and solve.",
      "11 Implement the find and replace feature in a text editor.",
      "12 Given an array of sorted items, implement an efficient algorithm to search for specific item in the array.",
      "13 Implement Bubble sort, Insertion Sort, Radix sort, Quick Sort, and Merge Sort and compare the number of steps involved.",
      "14 The General post office wishes to give preferential treatment to its customers. They have identified the customer categories as Defence personnel, Differently abled, Senior citizen, Ordinary. The customers are to be given preference in the decreasing order - Differently abled, Senior citizen, Defence personnel, Normal person. Generate the possible sequence of completion.",
      "15 Implement a spell checker using a hash table to store a dictionary of words for fast lookup. Implement functions to check if a word is valid and to suggest corrections for misspelled words.",
      "16 Simulation of a basic memory allocator and garbage collector using doubly linked list",
      "17 The CSE dept is organizing a tech fest with so many exciting events. By participating in an event, you can claim for activity points as stipulated by KTU. Each event i gives you A[i] activity points where A is an array. If you are not allowed to participate in more than k events, what’s the max number of points that you can earn?",
      "18 Merge K sorted lists into a single sorted list using a heap. Use a min-heap to keep track of the smallest element from each list. Repeatedly extract the smallest element and insert the next element from the corresponding list into the heap until all lists are merged."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl308",
    "code": "PCCSL308",
    "dept": "cse",
    "sem": 3,
    "name": "Digital Lab",
    "shortName": "Digital Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "Part A (All experiments in this part are mandatory. These experiments give an introduction to the digital design by familiarising the basic gates and combinational circuits on breadboard / circuit simulation softwares along with their HDL based realisation.)",
      "A1. Study of basic digital ICs and verification of Boolean theorems using digital logic gates.",
      "A2.. Familiarisation of the working of circuit simulation software. a. Realize the basic logic gates and analyze their waveforms b. Realize a given Boolean function using basic gates and verify the waveform with the truth table.",
      "A3. Familiarisation of Verilog HDL - Modelling of the basic gates using a. gate level modelling",
      "b. behavioural modelling c. structural modelling d. dataflow modelling",
      "A4. Realization of an SOP and its corresponding POS expression using NAND gates alone and NOR gates alone (to be do on breadboard and simulated using software)",
      "A5. Model a given Boolean function (SOP and POS) in Verilog using a. continuous assignment with logical operators b. continuous assignment with conditional operators c. using gate level primitives",
      "Part B (All experiments to be done using any circuit simulation softwares.)",
      "B1. Design and implement a combinational logic circuit for arbitrary functions (any two) a) Code converters b) Half adder, full adder, half subtractor, full subtractor c) Multiplexer, Demultiplexer,Encoder, Decoder",
      "B2. Design and implement combinational circuits using MSI devices: (any three) 1. 4-bit adder and subtractor using MSI device IC 7483. 2. Parity generator / checker using MSI device IC 74180 3. Magnitude Comparator using MSI device IC 7485 4. Implement a boolean function using MUX IC",
      "B3. Study of D flip flop and JK flip flops using ICs",
      "B4. To design and implement the following shift registers using D flip flops (i) Serial in serial out (ii) Serial in parallel out (iii) Parallel in serial out (iv) Parallel in parallel out",
      "B5. Design and implement an asynchronous counter - 3 bit up counter, 3-bit down counter, 3 bit up down counter with mode control, mod-N counter",
      "B6. Design and implement a synchronous counter - 3 bit up counter, 3-bit down counter, sequence generator.",
      "PART C using Verilog HDL For the all the experiments in part C: 1. Write Verilog program code in the IDE/Software (Other open source or online softwares such as Icarus Verilog / EDAplayground may be used)",
      "2. Simulate the code using a test bench or by giving input values. 3. Synthesize the design and verify the waveforms",
      "C1. Model a 4:1 MUX, 1:4 DEMUX, 4 to 2 encoder, and 2 to 4 decoder and a 7-Segment Display Decoder in Verilog using a. continuous assignment with logical operators b. continuous assignment with conditional operators",
      "C2. Design and synthesize the behavioural model for a D flip flop in Verilog HDL",
      "C3. Design and synthesize the behavioural model for a synchronous counter in Verilog",
      "C4. Design a Verilog HDL behavioral model to implement a finite-state machine - a serial bit sequence detector"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "gamat401",
    "code": "GAMAT401",
    "dept": "cse",
    "sem": 4,
    "name": "Mathematics for Computer and Information Science-4",
    "shortName": "Mathematics for Computer and Information Science-4",
    "type": "Common course",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Graphs - Basic definition, Application of graphs, finite and infinite graphs, Incidence and Degree, Isolated vertex, Pendant vertex and Null graph. Isomorphism, Sub graphs, Walks, Paths and circuits, Connected graphs, Disconnected graphs and components. [Text 1: Relevant topics from sections 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.4, 2.5. Proofs of theorems 2.5, 2.7 are excluded.]"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Euler graphs, Operations on Graphs, Hamiltonian paths and circuits, Travelling Salesman Problem, Connectivity, Edge connectivity, Vertex connectivity, Directed graphs, Types of directed graphs. [Text 1: Relevant topics from sections 2.6, 2.7, 2.8, 2.9, 2.10, 4.1, 4.2, 4.5, 9.1, 9.2. Proofs of theorems 4.6, 4.11, 4.12 are excluded.]"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Trees- properties, Pendant vertices, Distance and centres in a tree, Rooted and binary trees, Counting trees, Spanning trees, Prim's algorithm and Kruskal's algorithm, Dijkstra's shortest path algorithm, Floyd-Warshall shortest path algorithm. [Text 1: Relevant topics from sections 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.10, 11.5. Proofs of theorems 3.10, 3.16 are excluded.]"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Matrix representation of graphs- Adjacency matrix, Incidence Matrix, Circuit Matrix, Path Matrix, Coloring, Chromatic number, Chromatic polynomial, Greedy colouring algorithm. [Text 1: Relevant topics from sections 7.1, 7.3, 7.8, 7.9, 8.1, 8.3. Proofs of theorems 7.4, 7.7, 7.8, 8.2, 8.3, 8.5, 8.6 are excluded.]"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "dbms",
    "code": "PCCST402",
    "dept": "cse",
    "sem": 4,
    "name": "Database Management Systems",
    "shortName": "Database Management Systems",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Databases :- Database System Concepts and Architecture- Data Models, Schemas and Instances, Three-Schema Architecture and Data Independence, Database Languages and Interfaces, Centralized and Client/Server Architectures for DBMSs. Conceptual Data Modelling and Database Design:- Data Modelling Using the Entity, Relationship (ER) Model - Entity Types, Entity Sets, Attributes, and Keys, Relationship Types, Relationship Sets, Roles, and Structural Constraints, Weak Entity Types. Refining the ER Design for the COMPANY Database."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "The Relational Data Model and SQL - The Relational Data Model and Relational Database Constraints-Relational Algebra and Relational Calculus - Structured Query Language (SQL)-Data Definition Language, Data Manipulation Language, Assertions, Triggers, views, Relational Database Design Using ER-to-Relational Mapping."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Database Design Theory & Normalization - Functional Dependencies - Basic definition; Normalization- First, Second, and Third normal forms. Transaction Management - Transaction Processing : Introduction, problems and failures in transaction, Desirable properties of transaction, Characterizing schedules based on recoverability and serializability; Concurrency Control with Two-Phase Locking Techniques- Database Recovery management: Deferred update-immediate update- shadow paging."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction To NoSQL Concepts - types of NoSQL databases- CAP Theorem- BASE properties- Use Cases and limitations of NoSQL. SQL architectural Patterns - Key value Stores, Graph Stores, Column Family stores and Document Stores."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "os",
    "code": "PCCST403",
    "dept": "cse",
    "sem": 4,
    "name": "Operating Systems",
    "shortName": "Operating Systems",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Operating Systems (Book 1 Ch 2 introductory part), Operating System Services (Book 3 Ch 2) Overview of Operating Systems and Kernels, Linux Versus Classic Unix Kernels (Book 2 Ch 1) Process concepts: Process Creation, Process States, Data Structures, Process API (Book 1 Ch 4, 5), Sharing processor among processes - user and kernel modes, context switching (Book 1 Ch 6), System boot sequence (Book 3 Ch 2) Case study: Linux kernel process management (Book 2, Ch 3) Threads and Concurrency: Concept of a thread, Multithreading benefits, Multithreading models (Book 3 Ch 4) Case study: The Linux Implementation of Threads (Book 2, Ch 3) Process scheduling: Concepts and basic algorithms (Book 1 Ch 7), The Multilevel Feedback Queue: Basic Rules (Book 1 Ch 8) Case study: The Linux Completely Fair Scheduler (CFS) (Book 1 Ch 9, Implementation with RB trees not required), The Linux Scheduling Implementation, Preemption and Context Switching (Book 2, Ch 4)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Concurrency and Synchronization - Basic principles (Book 3 Sections 6.1, 6.2), Mechanisms - Locks: The Basic Idea, Building Spin Locks with Test- And-Set, Compare and Swap, Using Queues: Sleeping Instead Of Spinning (Book 1 Ch 28), Semaphores - Definition, Binary Semaphores, The Producer/Consumer (Bounded Buffer) Problem and its solution using semaphores, Reader-Writer Locks (Book 1 Ch 31) Case study: Linux Kernel Synchronization Methods - Spin Locks, Semaphores, Mutexes (Book 2 Ch 10) Concurrency: Deadlock and Starvation - Deadlock Characterization, Deadlock Prevention and Avoidance, Deadlock Detection and recovery (Book 3 Ch 8), Dining Philosophers Problem and its solution (Book 1 Ch 31)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Memory management - Address Space, Memory API, Address Translation - An Example, Dynamic (Hardware-based) Relocation, Segmentation: Generalized Base/Bounds, Address translation in segmentation, Support for Sharing (Book 1 Ch 13 to 16) Virtual memory - Paging: Introduction, page tables and hardware support, TLBs, Example: Accessing An Array, - TLB hits and misses, Handling TLB misses, TLB structure, Reducing the page table size (Book 1 Ch 18 to 20) Going beyond physical memory - Swap space, page fault and its control flow, page replacement policies, Thrashing (Book 1 Ch 21, 22)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "I/O system: Modern System architecture, Programmed I/O, Interrupts, DMA, Device interaction methods, The Device Driver (Book 1 Ch 36), Hard disk: Geometry (Book 1 Ch 37), disk scheduling (Book 3 Section 11.2) Case study: Linux I/O schedulers - Elevator, Complete Fair Queuing (Book 2 Ch 14) Files and Directories: The File System Interface - File descriptor, reading and writing files (sequential and random access), Removing files - Hard links and Symbolic links, Creating, reading and deleting directories, Permission bits and Access Control Lists, Mounting a file system (Book 1 Ch 39) File Organization: The Inode, The Multi-Level Index (Book 1 Ch 40) Case study: VFS Objects and Their Data Structures - The Inode Object, Inode Operations (Book 2 Ch 13)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbcst404",
    "code": "PBCST404",
    "dept": "cse",
    "sem": 4,
    "name": "Computer Organization and Architecture",
    "shortName": "Computer Organization and Architecture",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Basic Structure of computers :– Functional units - Basic operational concepts; Memory map; Endianness. CISC vs RISC architectures:- RISC Introduction - Assembly Language, Assembler directives, Assembling. Programming concepts - Program flow, Branching, Conditional statements, Loops, Arrays, Function calls; Instruction execution cycle. Machine language - Instructions, addressing modes, Stored program concept. Evolution of the RISC Architecture."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Microarchitecture - Introduction; Performance analysis; Single-Cycle Processor - Single Cycle Datapath, Single Cycle Control; Pipelined Processor - Pipelined Data Path, Pipelined Control: Hazards, Solving Data/Control Hazards, Performance Analysis."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Memory Systems: Introduction; performance analysis; Caches - basic concepts, Cache mapping, Cache replacement, Multiple-Level Caches, Reducing Miss Rate, Write Policy; Virtual Memory - Address Translation; Page Table; Translation Lookaside Buffer; Memory Protection."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Input / Output - External Devices; I/O Modules; Programmed I/O, Interrupt Driven I/O; Direct Memory Access; Embedded I/O Systems - Embedded I/O, General Purpose I/O, Serial I/O, Other Peripherals."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst411",
    "code": "PECST411",
    "dept": "cse",
    "sem": 4,
    "name": "Software Engineering",
    "shortName": "Software Engineering",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Software Engineering and Process Models - Software engineering, Software characteristics and types, Layers of Software Engineering-Process, Methods, Tools and Quality focus. Software Process models – Waterfall, Prototype, Spiral, Incremental, Agile model – Values and Principles. Requirement engineering - Functional, Non-functional, System and User requirements. Requirement elicitation techniques, Requirement validation, Feasibility analysis and its types, SRS document characteristics and its structure. Case study: SRS for College Library Management Software"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Software design - Software architecture and its importance, Software architecture patterns: Component and Connector, Layered, Repository, Client- Server, Publish-Subscribe, Functional independence – Coupling and Cohesion Case study: Ariane launch failure Object Oriented Software Design - UML diagrams and relationships– Static and dynamic models, Class diagram, State diagram, Use case diagram, Sequence diagram Case Studies: Voice mail system, ATM Example Software pattern - Model View Controller, Creational Design Pattern types – Factory method, Abstract Factory method, Singleton method, Prototype method, Builder method. Structural Design Pattern and its types – Adapter, Bridge, Proxy, Composite, Decorator, Façade, Flyweight. Behavioral Design Pattern"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Coding, Testing and Maintenance: Coding guidelines - Code review, Code walkthrough and Code inspection, Code debugging and its methods. Testing - Unit testing , Integration testing, System testing and its types, Black box testing and White box testing, Regression testing Overview of DevOps and Code Management - Code management, DevOps automation, Continuous Integration, Delivery, and Deployment (CI/CD/CD), Case study – Netflix. Software maintenance and its types- Adaptive, Preventive, Corrective and Perfective maintenance. Boehm’s maintenance models (both legacy and non- legacy)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Software Project Management - Project size metrics – LOC, Function points and Object points. Cost estimation using Basic COCOMO. Risk management: Risk and its types, Risk monitoring and management model Software Project Management - Planning, Staffing, Organizational structures, Scheduling using Gantt chart. Software Configuration Management and its phases, Software Quality Management – ISO 9000, CMM, Six Sigma for software engineering. Cloud-based Software -Virtualisation and containers, Everything as a service (IaaS, PaaS), Software as a service. Microservices Architecture - Microservices, Microservices architecture, Microservice deployment."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst412",
    "code": "PECST412",
    "dept": "cse",
    "sem": 4,
    "name": "Pattern Recognition",
    "shortName": "Pattern Recognition",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Foundations of Pattern Recognition Introduction to Pattern Recognition - Definitions and applications of pattern recognition, Overview of pattern recognition systems (Text 2, Chapter 1) Statistical Pattern Recognition - Bayes decision theory, Parametric methods: Maximum likelihood estimation, Bayesian estimation (Text 1, Chapters 1, 2) Non-Parametric Methods - k-Nearest neighbors, Parzen windows (Text 2, Chapter 4)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Feature Extraction and Selection Feature Extraction - Importance of feature extraction, Techniques for feature extraction: PCA, LDA, Feature extraction in image and signal processing (Text 1, Chapter 3) Feature Selection - Importance of feature selection, Techniques for feature selection: filter methods, wrapper methods, Feature selection criteria (Text 2, Chapter 6)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Supervised and Unsupervised Learning Supervised Learning - Basics of supervised learning, Linear classifiers: perceptron, logistic regression, Support vector machines (SVM) (Text 1, Chapter 4) Unsupervised Learning - Basics of unsupervised learning, Clustering techniques: k-means, hierarchical clustering, Gaussian Mixture Models (GMM) (Text 1, Chapter 9)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Advanced Topics and Applications Hidden Markov Models (HMMs) - Basics of HMMs, HMM for sequence modeling, Applications of HMMs in speech and language processing (Text 1, Chapter 13) Ensemble Methods - Basics of ensemble methods, Bagging, boosting, and random forests, Applications and case studies (Text 1, Chapter 14) Applications and Case Studies - Real-world applications of pattern recognition, Case studies in image and speech recognition, Future trends in pattern recognition (Text 2, Chapter 10)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst413",
    "code": "PECST413",
    "dept": "cse",
    "sem": 4,
    "name": "Functional Programming",
    "shortName": "Functional Programming",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introducing Functional Programming; Getting Started with Haskell and GHCi; Basic Types and Definitions; Designing and Writing Programs; Data Types, Tuples and Lists. [Text Ch. 1, 2, 3, 4, 5]"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Programming with Lists; Defining Functions over Lists; Playing the Game: I/O in Haskell; Reasoning about Programs; [Text Ch. 6, 7, 8, 9]"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Generalization: Patterns of Computation; Higher-order Functions; Developing Higher-order Programs; Overloading, Type Classes and Type Checking. [Text Ch. 10 11, 12, 13]"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Algebraic Types; Case Study - Huffman Codes; Abstract Data Types; Lazy Programming; Time and Space Behaviour. [Text Ch. 15, 16, 17, 20]"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst414",
    "code": "PECST414",
    "dept": "cse",
    "sem": 4,
    "name": "Coding Theory",
    "shortName": "Coding Theory",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Binary block codes, Minimum distance, Error-detecting capability and error- correcting capability. Introduction to linear block codes, generator matrix and parity check matrix. Properties of linear block codes: Syndrome, error detection. Distance properties of linear block codes. Single parity check codes, Hamming codes, Reed Muller codes."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Cyclic Codes : Generator and Parity-Check Matrices of Cyclic Codes. Encoding of Cyclic Codes, Syndrome Computation and Error Detection, Decoding of Cyclic Codes, Cyclic Hamming Codes, Shortened Cyclic Codes"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Convolutional codes: Encoding, state diagram, trellis diagram, Classification, realization, distance properties. Viterbi algorithm, BCJR algorithm. Performance bounds for convolutional codes"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Turbo codes: Turbo decoding, Distance properties of turbo codes, Convergence of turbo codes. Automatic repeat request schemes. Applications of linear codes"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst416",
    "code": "PECST416",
    "dept": "cse",
    "sem": 4,
    "name": "Signals and Systems",
    "shortName": "Signals and Systems",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "1D Signals - A general introduction to real time signals - CT and DT signals, Sinusoids, Spectrum representation, Sampling and Aliasing (Concept only), Analog frequency and Digital frequency. DTFS - Determining the Fourier-Series Representation of a Sequence, Properties of Discrete-Time Fourier Series - Linearity, Translation (Time Shifting) , Modulation (Frequency Shifting), Reflection (Time Reversal), Conjugation, Duality, Multiplication, Parseval’s Relation, Even/Odd symmetry, Real sequence. Elementary sequences- Real Sinusoidal Sequences, Complex Exponential Sequences. - Unit impulse, step and ramp sequences, Representation of discrete time signals- (Graphical representation, Functional representation, Sequence representation) Properties of DT Signals - Even and Odd, Periodic and non periodic signal, Energy and Power signals. Periodicity and Symmetry property of DT signals, support of sequences, Bounded Sequences. Operations on Signals - Time shifting (Translation), Time Reversal (Reflection), Time scaling - Upsampling and downsampling (Practice of Visualization of a discrete time signal and operations on the DT signal using python. Demonstration of sampling and reconstruction using Python/Matlab.)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Discrete-Time Fourier Transform for Aperiodic Sequences - Properties of the Discrete-Time Fourier Transform (Periodicity, Linearity, Translation (Time Shifting), Modulation (Frequency-Domain Shifting), Conjugation, Time Reversal, Convolution, Multiplication, Frequency-Domain Differentiation, Differencing, Parseval's theorem, Even/Odd symmetry, real sequences) DTFT of periodic sequences - Frequency Spectra of Sequences, Bandwidth of Sequences, Energy density spectra, Characterizing LTI Systems Using the Fourier Transform."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Discrete time systems - Block diagram representation and mathematical representation of discrete-time systems-Some common elements of Discrete- time systems (adder, constant multiplier, signal multiplier, unit delay, unit advance), Recursive DT systems and non recursive discrete time systems, Relaxed system, Linearity and time invariance property of a DT system. Discrete time LTI systems - Discrete time convolution, Properties of Convolution, Characterizing LTI Systems and Convolution - Impulse response of an LTI system, Difference equation, Properties of an LTI system - Causality, Memory, Invertibility, BIBO Stability, Eigen Sequences/ eigen functions for discrete-Time LTI Systems."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Z transform - motivation for z transform, Relationship Between z Transform and Discrete-Time Fourier Transform, Region of Convergence for the z Transform. Properties of z transform - Translation (Time Shifting), Complex Modulation (z-Domain Scaling), Conjugation, Time Reversal, Upsampling (Time Expansion, Downsampling, Convolution, z-Domain Differentiation, Differencing, Initial and Final Value Theorems Determination of the Inverse z Transform LTI systems and difference equations, Characterizing LTI systems using z transform, Transfer function of an LTI system. Solving Difference Equations Using the Unilateral z Transform Block Diagram Representation of Discrete-Time LTI Systems, Interconnection of LTI systems. Block Diagram Representation of Discrete-Time LTI Systems, Interconnection of LTI systems."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst417",
    "code": "PECST417",
    "dept": "cse",
    "sem": 4,
    "name": "Soft Computing",
    "shortName": "Soft Computing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Soft Computing. Difference between Hard Computing & Soft Computing. Applications of Soft Computing. Artificial Neurons Vs Biological Neurons. Basic models of artificial neural networks – Connections, Learning, Activation Functions. McCulloch and Pitts Neuron. Hebb network, Perceptron Networks– Learning rule, Training and testing algorithm. Adaptive Linear Neuron– Architecture, Training and testing algorithm."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Fuzzy logic, Fuzzy sets – Properties, Fuzzy membership functions, Features of Fuzzy membership functions. operations on fuzzy set. Linguistic variables, Linguistic hedges Fuzzy Relations, Fuzy If-Then Rules, Fuzzification, Defuzzification– Lamda cuts, Defuzzification methods. Fuzzy Inference mechanism - Mamdani and Sugeno types."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Evolutionary Computing, Terminologies of Evolutionary Computing, Concepts of genetic algorithm. Operators in genetic algorithm - coding, selection, cross over, mutation. Stopping condition for genetic algorithm."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Multi-objective optimization problem. Principles of Multi- objective optimization, Dominance and pareto-optimality. Optimality conditions. Collective Systems, Biological Self-Organization, Particle Swarm Optimization, Ant Colony Optimization, Swarm Robotics."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst418",
    "code": "PECST418",
    "dept": "cse",
    "sem": 4,
    "name": "Computational Geometry",
    "shortName": "Computational Geometry",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Computational Geometry:- Basics of Computational Geometry - Introduction and applications of computational geometry, Geometric objects, and their representations, Basic geometric primitives: points, lines, segments, polygons (Text 1, Chapters 1, 2) Convex Hulls - Definition and properties of convex hulls, Graham's scan algorithm, Jarvis's march (gift wrapping) algorithm, Divide and conquer algorithm for convex hulls (Text 2, Section 33.3) Line Segment Intersection - Problem definition and applications, Plane sweep algorithm, Bentley-Ottmann algorithm (Text 3, Chapter 7)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Polygon Triangulation and Voronoi Diagrams:- Polygon Triangulation - Definition and applications, Triangulation of monotone polygons, Ear clipping method, Chazelle's algorithm (Text 1, Chapter 3) Voronoi Diagrams - Definition and properties, Incremental construction algorithm, Fortune's sweep line algorithm (Text 1, Chapter 7) Delaunay Triangulations - Definition and properties, Relationship with Voronoi diagrams, Bowyer-Watson algorithm, Lawson's flip algorithm (Text 1, Chapter 9)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Range Searching and Point Location :- Range Searching - Problem definition and applications, 1-dimensional range searching, K-dimensional range trees, Fractional cascading (Text 1, Chapter 5) Point Location - Problem definition and applications, Trapezoidal map and randomized incremental algorithm, Kirkpatrick’s point location algorithm (Text 1, Chapter 6) Binary Space Partitioning - Definition and applications, BSP trees construction and properties, Use in computer graphics and collision detection (Text 1, Chapter 12)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "",
        "pdf": "",
        "topics": [
          "Advanced Topics and Applications :- Arrangements of Lines and Duality - Arrangements of lines and complexity, Zone theorem, Duality transform and its applications (Text 1, Chapter 8) Motion Planning and Geometric Optimization - Problem definition and applications, Visibility graphs and shortest path problems, Art gallery problem, Linear programming in geometry (Text 1, Chapters 10, 11) Computational Geometry in Practice - Computational geometry libraries and software, Applications in robotics, computer graphics, GIS (Text 3, Chapters 9, 10)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst419",
    "code": "PECST419",
    "dept": "cse",
    "sem": 4,
    "name": "Cyber Ethics, Privacy and Legal Issues",
    "shortName": "Cyber Ethics, Privacy and Legal Issues",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Fundamentals of Cyber Law and Cyber Space:- Introduction to cyber law, Contract aspects in cyber law, Security aspects of cyber law, Intellectual property aspects in cyber law and Evidence aspects in cyber law, Criminal aspects in cyber law, Need for Indian cyber law Cyberspace- Web space, Web hosting and web development agreement, Legal and Technological Significance of domain Names, Internet as a tool for global access."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Cyber crime and Cyber Ethics:- Cyber crime and Cyber Ethics:- Introduction to cybercrime- Definition and Origins of Cyber crime- Classifications of Cybercrime, Cyber Offences- Strategic Attacks, Types of Attacks, Security Challenges Faced by Mobile Devices. Organizational Measures for Handling Mobile Phones. Cyber Ethics: The Importance of Cyber Law, Significance of Cyber Ethics, Need for Cyber regulations Based on Cyber Ethics, Ethics in Information society, Artificial Intelligence Ethics- Ethical Issues in AI and core Principles, Block chain Ethics- Definition and Description."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Data Protection and Privacy Concerns in Cyberspace :Need to protect data in cyberspace, Types of data , Legal framework of data protection, Data protection bill -an overview, GDPR, Concept of privacy, Privacy concerns of cyberspace, Constitutional framework of privacy, Judicial interpretation of privacy in India, Privacy Law and Regulation, Organizational Response, Privacy and Data Surveillance"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Security Policies and Information Technology Act Need for an Information Security policy, Information Security Standards- ISO, Introducing various security policies and their review process, Information Technology Act, 2000, Penalties, Adjudication and appeals under the IT Act,2000, Offences under IT Act, 2000, Right to Information Act, 2005, IT Act,2008 and its amendments."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst415",
    "code": "PECST415",
    "dept": "cse",
    "sem": 4,
    "name": "VLSI Design",
    "shortName": "VLSI Design",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Fundamentals for Digital VLSI Design : CPN junction, MOS transistor theory and operation, PMOS, NMOS, CMOS, CMOS Inverter, Voltage Transfer Curve, CMOS logic gates, Tristate Inverter, Tristate buffer. Combinational Circuits Timing - Rise Time, Fall time, Propagation Delay. Introduction to sequential logic circuits, flip-flops and latches, Timing analysis - Set-up time, Hold Time, Propagation Delay, Frequency of Operation, Static and Dynamic Timing Analysis, Pipelining"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Integrated Circuits (ICs): CMOS fabrication process overview- Photolithography, Structure of an Integrated Circuit, Types of Design flow - Custom design, Semi-custom design, array based design. A System Perspective, Hardware – Software Partitioning, example Video compression, Functional Specification to RTL, Behavioural Synthesis."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Semi-custom Design flow Abstraction in VLSI Design Flow- Gajski-Kuhn’s Y-chart, Hardware design using hardware description Languages, Design Verification- Simulation using Testbench, Property Checking, Equivalence Checking, Static Timing Analysis, Logic Synthesis, Physical Design- Min-cut Partitioning, Floor plan- , Global and Detailed Placement, Global and Detailed Routing, Micro project*"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Finite State Machines (FSMs): Mealy and Moore models. Verilog HDL Design and implementation of RISC stored programmed Machine. Field Programmable Gate Arrays (FPGAs) : FPGA Architecture- Programming Technology, Programmable logical blocks, Programmable Interconnects, Programmable I/O blocks, FPGA Design Flow, SoC Design on FPGA, Micro project*."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst495",
    "code": "PECST495",
    "dept": "cse",
    "sem": 4,
    "name": "Advanced Data Structures",
    "shortName": "Advanced Data Structures",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Foundational Data Structures- Overview of Arrays and Linked Lists, implementation of pointers and objects, Representing rooted trees, Hashing - Hash Tables, Hash functions, Cuckoo Hashing; Bloom Filters - Count-Min Sketch, Applications to Networks - Click Stream Processing using Bloom Filters, Applications to Data Science - Heavy Hitters and count-min structures."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Advanced Tree Data Structures - Balanced Trees - AVL Trees (review), Red-Black Trees, Suffix Trees and Arrays, Segment Trees, Heaps and Related Structures – Binomial heap, Fibonacci Heaps, Merkle Trees, Applications to information Retrieval and WWW - AutoComplete using Tries."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Specialized Data Structures - Spatial Data Structures – Quadtree, K-D Trees (k-dimensional tree); R-trees; Temporal Data Structures- Persistence, Retroactivity; Search and Optimization Trees – Skip List, Tango Trees; Applications to Data Science - Approximate nearest neighbor search, Applications to information Retrieval and WWW, Posting List intersection."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Data Structure applications - Distributed and Parallel Data Structures - Distributed Hash Tables (DHTs); Consistent Hashing; Distributed BST; Data Compression and Transformations - Burrows-Wheeler Transform; Histogram; Wavelet Trees; Cryptographic Applications – Hashing."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut346",
    "code": "UCHUT346",
    "dept": "cse",
    "sem": 4,
    "name": "Economics for Engineers",
    "shortName": "Economics for Engineers",
    "type": "Common course",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Basic Economics Concepts - Basic economic problems – Production Possibility Curve – Utility – Law of diminishing marginal utility – Law of Demand - Law of supply – Elasticity - measurement of elasticity and its applications – Equilibrium- Changes in demand and supply and its effects Production function - Law of variable proportion – Economies of Scale – Internal and External Economies – Cobb-Douglas Production Function"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Cost concepts – Social cost, private cost – Explicit and implicit cost – Sunk cost - Opportunity cost - short run cost curves - Revenue concepts Firms and their objectives – Types of firms – Markets - Perfect Competition – Monopoly - Monopolistic Competition - Oligopoly (features and equilibrium of a firm)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Monetary System – Money – Functions - Central Banking –Inflation - Causes and Effects – Measures to Control Inflation - Monetary and Fiscal policies – Deflation Taxation – Direct and Indirect taxes (merits and demerits) - GST National income – Concepts - Circular Flow – Methods of Estimation and Difficulties - Stock Market – Functions- Problems faced by the Indian stock market-Demat Account and Trading Account – Stock market Indicators- SENSEX and NIFTY"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Value Analysis and value Engineering - Cost Value, Exchange Value, Use Value, Esteem Value - Aims, Advantages and Application areas of Value Engineering - Value Engineering Procedure - Break-even Analysis - Cost- Benefit Analysis - Capital Budgeting - Process planning"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl407",
    "code": "PCCSL407",
    "dept": "cse",
    "sem": 4,
    "name": "Operating Systems Lab",
    "shortName": "Operating Systems Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "1 Familiarisation with basic Linux programming commands: ps, strace, gdb, strings, objdump, nm, file, od, xxd, time, fuser, top",
      "2 Use /proc file system to gather basic information about your machine: (a) Number of CPU cores (b) Total memory and the fraction of free memory (c) Number of processes currently running. (d) Number of processes in the running and blocked states. (e) Number of processes forked since the last bootup. How do you compare this value with the one in (c) above? (f) The number of context switches performed since the last bootup for a particular process.",
      "3 Write a simple program to print the system time and execute it. Then use the /proc file system to determine how long this program (in the strict sense, the corresponding process) ran in user and kernel modes.",
      "4 Create a new process using a fork system call. Print the parent and child process IDs. Use the pstree command to find the process tree for the child process starting from the init",
      "process.",
      "5 Write a program to add two integers (received via the command line) and compile it to an executable named “myadder”. Now write another program that creates a new process using a fork system call. Make the child process add two integers by replacing its image with the “myadder” image using execvp system call.",
      "6 Create a new process using a fork system call. The child process should print the string “PCCSL407” and the parent process should print the string “Operating Systems Lab”. Use a wait system call to ensure that the output displayed is “PCCSL407 Operating Systems Lab”",
      "7 Inter-process Communication (https://www.linuxdoc.org/LDP/lpg/node7.html) (a) Using Pipe – Evaluate the expression . The first process evaluates . The second process evaluates and sends it to the first process which evaluates the final expression and displays it. (b) Using Message Queue - The first process sends a string to the second process. The second process reverses the received string and sends it back to the first process. The first process compares the original string and the reversed string received from the second one and then prints whether the string is a palindrome or not. (c) Using Shared Memory - The first process sends three strings to the second process. The second process concatenates them to a single string (with whitespace being inserted between the two individual strings) and sends it back to the first process. The first process prints the concatenated string in the flipped case, that is if the concatenated string is “Hello S4 Students”, the final output should be “hELLO s4 sTUDENTS”",
      "8 Write a multithreaded program that calculates the mean, median, and standard deviation for a list of integers. This program should receive a series of integers on the command line and will then create three separate worker threads. The first thread will determine the mean value, the second will determine the median and the third will calculate the standard deviation of the integers. The variables representing the mean, median, and standard deviation values will be stored globally. The worker threads will set these values, and the parent thread will output the values once the workers have exited.",
      "9 Input a list of processes, their CPU burst times (integral values), arrival times, and priorities. Then simulate FCFS, SRTF, non-preemptive priority (a larger priority number implies a higher priority), and RR (quantum = 3 units) scheduling algorithms on the",
      "process mix, determining which algorithm results in the minimum average waiting time (over all processes).",
      "10 Use semaphores to solve the readers-writers problem with writers being given priority over readers.",
      "11 Obtain a (deadlock-free) process mix and simulate the banker’s algorithm to determine a safe execution sequence.",
      "12 Obtain a process mix and determine if the system is deadlocked.",
      "13 Implement the deadlock-free semaphore-based solution for the dining philosopher’s problem.",
      "14 Simulate the address translation in the paging scheme as follows: The program receives three command line arguments in the order ● size of the virtual address space (in megabytes) ● page size (in kilobytes) ● a virtual address (in decimal notation) The output should be the physical address corresponding to the virtual address in <frame number, offset> format. You may assume that the page table is implemented as an array indexed by page numbers. (NB: If the page table has no index for the page number determined from the virtual address, you may just declare a page table miss!)",
      "15 Simulate the FIFO, LRU, and optimal page-replacement algorithms as follows: First, generate a random page-reference string where page numbers range from 0 to 9. Apply the random page-reference string to each algorithm, and record the number of page faults incurred by each algorithm. Assume that demand paging is used. The length of the reference string and the number of page frames (varying from 1 to 7) are to be received as command line arguments.",
      "16 Simulate the SSTF, LOOK, and CSCAN disk-scheduling algorithms as follows: Your program will service a disk with 5,000 cylinders numbered 0 to 4,999. The program will generate a random series of 10 cylinder requests and service them according to each of the algorithms listed earlier. The program will be passed the initial position of the disk head (as a parameter on the command line) and will report the total number of head movements required by each algorithm."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl408",
    "code": "PCCSL408",
    "dept": "cse",
    "sem": 4,
    "name": "DBMS Lab",
    "shortName": "DBMS Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "1 Design a database schema for an application with ER diagram from a problem description.",
      "2 Creation of database schema - DDL (create tables, set constraints, enforce relationships, create indices, delete and modify tables). Export ER diagram from the database and verify relationships (with the ER diagram designed in step 1).",
      "3 Database initialization - Data insert, Data import to a database (bulk import using UI and SQL Commands).",
      "4 Practice SQL commands for DML (insertion, updating, altering, deletion of data, and viewing/querying records based on condition in databases).",
      "5 Implementation of various aggregate functions, Order By, Group By & Having clause in SQL.",
      "6 Implementation of set operators nested queries, and join queries.",
      "7 Practice of SQL TCL DCL commands like Rollback, Commit, Savepoint,Practice of SQL DCL commands for granting and revoking user privileges.",
      "8 Practice of SQL commands for creation of views and assertions.",
      "9 Creation of Procedures, Triggers and Functions.",
      "10 Creation of Packages and cursors.",
      "11 Design a database application using any front-end tool for any problem selected in experiment number 1. The application constructed should have five or more tables**.",
      "12 Perform basic CRUD (Create, Read, Update, Delete) operations on a Cassandra table.",
      "13 Write and execute CQL queries to retrieve specific data from Cassandra tables",
      "14 Create a simple application using Mongodb with python"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst501",
    "code": "PCCST501",
    "dept": "cse",
    "sem": 5,
    "name": "Computer Networks",
    "shortName": "Computer Networks",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Overview of the Internet, Protocol layering (Book 1 Ch 1) Application Layer: Application-Layer Paradigms, Client-server applications - World Wide Web and HTTP, FTP. Electronic Mail, DNS. Peer-to-peer paradigm - P2P Networks, Case study: BitTorrent (Book 1 Ch 2)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "18 contact hours",
        "pdf": "",
        "topics": [
          "Transport Layer: Services, Protocols, UDP, TCP (Book 1 Ch 3). Hands-on: Sockets Introduction, Elementary TCP Sockets, TCP Client/Server Example, I/O Multiplexing: The select and poll Functions (Book 2 Ch 3 to 6), Elementary UDP Sockets (Book 2 Ch 8), Advanced I/O Functions (Book 2 Ch 14) Network Layer: Introduction, Network-layer protocols, Unicast routing, Multicast routing - Multicasting Basics, Intra domain and inter-domain routing, Next generation IP (Book 1 Ch 4), Quality of Service (Book 1 Ch 8) Hands-on: Linux Kernel Implementation of Routing Table and Caches, Routing Cache Implementation Overview, Adding new entry in the Routing Table using ip command (Book 3 Ch 14)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Data-Link Layer: Data link control (DLC), Multiple access protocols (MAC), Link-layer addressing, Ethernet protocol, Connecting devices (Book 1 Ch 5) Wireless LANs, Mobile IP (Book 1 Ch 6) Hands-on: Datalink Provider Interface, SOCK_PACKET and PF_PACKET (Book 2 Ch 29)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "SNMP, ASN.1 (Book 1 Ch 9) Physical Layer: Data and signals, Digital transmission, Analog transmission, Bandwidth utilization, Transmission media (Book 1 Ch 7)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst502",
    "code": "PCCST502",
    "dept": "cse",
    "sem": 5,
    "name": "Design and Analysis of Algorithms",
    "shortName": "Design and Analysis of Algorithms",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Algorithms – Characteristics, Criteria for Analysing Algorithms; Time and Space Complexity - Best, Worst, and Average Case Complexities; Asymptotic Notations and their properties; Time and Space Complexity Calculation of simple algorithms; Analysis of Recursive Algorithms - Recurrence Equations, Solution of Recurrence Equations : Iteration Method, Recursion Tree Method, Substitution method and Master’s Theorem (proof not expected); Balanced Search Trees - AVL Trees (Insertion and deletion operations with all rotations in detail, algorithms not expected)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Disjoint Sets - Disjoint set operations, Union and find algorithms, Analysis of union by rank with path compression, Connected components of a Graph; Graphs – Representations, Traversals : BFS, DFS and their analysis, Strongly Connected Components; Topological Sorting. Divide and Conquer Strategy – Control Abstraction, Merge Sort, Strassen’s Matrix Multiplication, Analysis."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Greedy Strategy - Control Abstraction, Fractional Knapsack; Minimum Cost Spanning Tree – Kruskal’s and Prim’s, Analysis; Shortest Path Problem – Dijkstra’s Algorithm, Analysis; Dynamic Programming - Control Abstraction, Optimality Principle, Matrix Chain Multiplication, Analysis; All Pairs Shortest Path Algorithm - Floyd-Warshall Algorithm, Analysis; Backtracking - Control Abstraction, N – Queens Problem, Algorithm."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Branch and Bound - Control Abstraction, Travelling Salesman Problem, Algorithm; Complexity - Tractable and Intractable Problems; Complexity Classes : P, NP, NP- Hard and NP-Complete Classes; NP Completeness proof - Clique Problem and Vertex Cover Problem; Approximation algorithms - Bin Packing; Randomized Algorithms - Definitions of Monte Carlo and Las Vegas algorithms; Randomized version of Quick Sort algorithm with analysis."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst503",
    "code": "PCCST503",
    "dept": "cse",
    "sem": 5,
    "name": "Machine Learning",
    "shortName": "Machine Learning",
    "type": "Core",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to ML :- Machine Learning vs. Traditional Programming, Machine learning paradigms - supervised, semi-supervised, unsupervised, reinforcement learning. Parameter Estimation - Maximum likelihood estimation (MLE) and maximum aposteriori estimation (MAP), Bayesian formulation. Supervised Learning :- Feature Representation and Problem Formulation, Role of loss functions and optimization Regression - Linear regression with one variable, Linear regression with multiple variables : solution using gradient descent algorithm and matrix method."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Classification - Logistic regression, Naïve Bayes, KNN, Decision Trees – ID3 Generalisation and Overfitting - Idea of overfitting, LASSO and RIDGE regularization, Idea of Training, Testing, Validation Evaluation measures – Classification - Precision, Recall, Accuracy, F- Measure, Receiver Operating Characteristic Curve(ROC), Area Under Curve (AUC). Regression - Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), R Squared/Coefficient of Determination."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "SVM – Linear SVM, Idea of Hyperplane, Maximum Margin Hyperplane, Non-linear SVM, Kernels for learning non-linear functions Neural Networks (NN) - Perceptron, Neural Network - Multilayer feed- forward network, Activation functions (Sigmoid, ReLU, Tanh), Back propagation algorithm."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Unsupervised Learning Clustering - Similarity measures, Hierarchical Clustering - Agglomerative Clustering, partitional clustering, K-means clustering Dimensionality reduction - Principal Component Analysis, Multidimensional scaling Ensemble methods - bagging, boosting; Resampling methods - Bootstrapping, Cross Validation. Practical aspects - Bias-Variance tradeoff."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbcst504",
    "code": "PBCST504",
    "dept": "cse",
    "sem": 5,
    "name": "Microcontrollers",
    "shortName": "Microcontrollers",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to ARM Cortex-M Architecture:- Overview of Embedded Systems, Applications of Embedded Systems, Introduction to Embedded C, Microcontrollers vs. Microprocessors, Classification of processors, Overview of ARM Cortex-M Series, Introduction to the Cortex-M23 and Cortex-M33 processors and the Armv8-mArchitecture, ARM Core Features: Registers, Memory, and Bus Architecture, Comparison with previous generations of Cortex-M processors."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "STM32 Microcontroller Overview and Peripheral Programming:- Introduction to STM32 Family, STM32U575 Features and Specifications, Power Management and Low-Power Features Libraries, Introduction to Integrated Development Environment and HAL, Writing, and Debugging Your First Program(LED Interfacing), Interfacing Seven-Segment Display, LCD Display, and Matrix Keypad, Relay Interfacing, Analog to Digital Conversion: Potentiometer, temperature sensor, LDR, Microphone, Digital to Analog Conversion: Simple DAC Output Generation, Generating a Sine Wave, Audio Signal Generation, Interrupt Handling, Timer and Counter Applications: Basic Timer Configuration, Timers as Counters, Timer-Based Real-Time Clock (RTC)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Communication Protocols and USB:- Serial port terminal Application, Serial communication (USART, I2C, SPI, CAN), Interfacing an I2C Temperature Sensor and Displaying Data on an LCD, writing to and Reading from an SPI-based EEPROM, Configuring and Implementing CAN Communication between Multiple STM32U575 Microcontrollers, Creating a USB HID Device for Keyboard / Mouse Emulation"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "14 contact hours",
        "pdf": "",
        "topics": [
          "IoT, Wireless Communication, and RTOS:- Introduction to IoT, IoT Architecture, Protocols (MQTT, CoAP), IoT Security Principles and Common Threats Wireless Communication: Interfacing GSM (Call, SMS, Internet), Bluetooth Communication Basics, LoRa Communication Basics and Applications, Designing an IoT-Based Home Automation System, Introduction to RTOS Concepts, FreeRTOS with STM32: Task Creation, Scheduling, and Management, RTOS Timers, Delays, and RTC Integration, Inter-task Communication: Queues and Semaphores Trust Zone Technology: Introduction to ARM Trust Zone, Trust Zone Architecture and Features, Secure and Non-Secure Worlds: Configuration and Management, Implementing Trust Zone in STM32U575, Advanced Debugging and Optimization: Code and Memory Optimization Techniques, Debugging Strategies and Tools"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst521",
    "code": "PECST521",
    "dept": "cse",
    "sem": 5,
    "name": "Software Project Management",
    "shortName": "Software Project Management",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Project scheduling and feasibility study : - Project Overview and Feasibility Studies - Identification, Market and Demand Analysis, Project Cost Estimate, Financial Appraisal; Project Scheduling - Project Scheduling, Introduction to PERT and CPM, Critical Path Calculation, Precedence Relationship, Difference between PERT and CPM, Float Calculation and its importance, Cost reduction by Crashing of activity."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Resource Scheduling, Cost Control and Project management Features :- Cost Control and Scheduling - Project Cost Control (PERT/Cost), Resource Scheduling & Resource Levelling; Project Management Features - Risk Analysis, Project Control, Project Audit and Project Termination."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Agile Project Management :- Agile Project Management - Introduction, Agile Principles, Agile methodologies, Relationship between Agile Scrum, Lean, DevOps and IT Service Management (ITIL;. Other Agile Methodologies - Introduction to XP, FDD, DSDM, Crystal."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Scrum and DevOps in project management :- Scrum - Various terminologies used in Scrum (Sprint, product backlog, sprint backlog, sprint review, retro perspective), various roles (Roles in Scrum), Best practices of Scrum, Case Study; DevOps - Overview and its Components, Containerization Using Docker, Managing Source Code and Automating Builds, Automated Testing and Test-Driven Development, Continuous Integration, Configuration Management, Continuous Deployment, Automated Monitoring, Case Study."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst522",
    "code": "PECST522",
    "dept": "cse",
    "sem": 5,
    "name": "Artificial Intelligence",
    "shortName": "Artificial Intelligence",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Artificial Intelligence:- Introduction, Foundation and history of AI Agents and Environments; The concept of rationality; The nature of environments, Structure of agents. Problem solving Agents Well-defined problems and solutions, Formulating problems; Example problems- vacuum world, 8-puzzle, 8-queens."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Searching:- Depth First Search, Breadth First Search, Iterative Deepening Search. Heuristic Search strategies - Heuristic functions, The effect of heuristic accuracy on performance; Generate and test, Greedy best first search, A* algorithm, Constraint satisfaction problems, Adversarial search - Games, Optimal Decision in games, The minimax algorithm, Alpha–beta pruning."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Knowledge-Based Agents :- The Wumpus World, Logic, Propositional Logic, Reasoning Patterns in Propositional Logic, First order logic, Inference in first order logic, propositional vs. first order inference, unification & lifts forward chaining, Backward chaining."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Reinforcement Learning :- Learning from Rewards, Passive Reinforcement Learning, Active Reinforcement Learning, Generalization in Reinforcement Learning, Policy Search, Apprenticeship and Inverse Reinforcement Learning, Applications of Reinforcement Learning"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst523",
    "code": "PECST523",
    "dept": "cse",
    "sem": 5,
    "name": "Data Analytics",
    "shortName": "Data Analytics",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Data Analytics:- Analytics Process Model, Analytical Model Requirements, Data Analytics Life Cycle overview; Association of two variables - Discrete variables, Ordinal and Continuous variable; Probability calculus - probability distributions; Hypothesis Testing - Basic definitions. Proximity Measures - Data Objects, Attribute types, Dissimilarity and Similarity measures."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Association of Two Variables:- Summarizing the Distribution of Two Discrete Variables, Contingency Tables for Discrete Data, Joint, Marginal, and Conditional Frequency Distributions, Graphical Representation of Two Nominal or Ordinal Variables, Measures of Association for Two Discrete Variables, Association Between Ordinal and Continuous Variables, Visualization of Variables from Different Scales."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Statistical Description of data - Central tendency, Dispersion, Range, Quartiles, Variance, Standard Deviation, and Interquartile Range. Data Preprocessing - Cleaning, Integration, Reduction, Transformation, Discretization. Mining Frequent Patterns - Associations, Correlations, and Apriori Algorithms. Classification - General approach to classification, ID3, Attribute selection measures, Naive Bayesian Classification. Clustering - K-Means, Agglomerative versus Divisive Hierarchical Clustering, BIRCH, DBSCAN."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Text Processing :- Boolean retrieval, Example IR problem, inverted index, processing Boolean queries, tokenization, stemming, phrase queries, vector space model, finite automata and language model, query likelihood model, naïve bayes text classification."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst524",
    "code": "PECST524",
    "dept": "cse",
    "sem": 5,
    "name": "Data Compression",
    "shortName": "Data Compression",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Basic Compression Techniques :- Data Compression Approaches - Variable-Length Codes, Run-Length Encoding, Space - Filling Curves, Dictionary-Based Methods, Transforms, Quantization. Huffman Encoding - Huffman Decoding, Adaptive Huffman Coding, Facsimile Compression. Run Length Encoding (RLE), RLE Text compression, Dictionary based Coding- LZ77, LZ78, LZW and Deflate: Zip and Gzip compression."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Advanced Techniques :- Arithmetic Coding - The Basic Idea, Implementation,Underflow; Image Compression- Introduction, Approaches to Image Compression, History of Gray Codes, Image Transforms, Orthogonal Transforms, The Discrete Cosine Transform, Intermezzo: Statistical Distributions, JPEG, Human Vision and Color, The Wavelet Transform, Filter Banks, WSQ, Fingerprint Compression"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Video Compression :- Video Compression - Analog video, Digital Video, Motion Compensation. MPEG standards MPEG, H.261"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Audio Compression :- Audio Compression - Companding, The Human Auditory System, Heinrich Georg Barkhausen, Linear Prediction, µ-Law and A-Law Companding, Shorten"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst526",
    "code": "PECST526",
    "dept": "cse",
    "sem": 5,
    "name": "Digital Signal Processing",
    "shortName": "Digital Signal Processing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Definition of a digital signal processing system, Sampling, Sampling rate, DFT and IDFT (Properties of DFT). Linear Convolution using Circular Convolution, Convolution of long data sequences- Overlap add method, overlap save method. Linear filtering methods based on DFT – FFT (DIT- FFT only) – efficient computation of the DFT of a 2N point real sequences – correlation – use of FFT in linear filtering and correlation, Symmetries in the DFT"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Types of transfer functions- Ideal filters, Zero phase and linear phase transfer functions, Types of linear phase FIR transfer functions; Simple digital filters: Simple FIR digital filters (Low pass and high pass), Simple IIR digital filters (Low pass and high pass), All pass and minimum phase transfer function Design of FIR filter : window based design (Rectangular, Hamming, Hanning windows). Applications of DSP-Spectral analysis of sinusoidal signals."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Realization structures for FIR filters- direct, cascade, parallel. IIR Filter realization structures (Direct form I, II, cascade and Parallel and transposed structures); Computational accuracy in DSP implementation- Number formats for signals and coefficients in DSP systems, Dynamic range and precision, Sources of error in DSP implementation - A/D conversion error, DSP computational error, D/A Conversion error."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "FFT and FIR Filter realization on a fixed point processor -finite wordlength effects - Quantization, rounding and truncation, overflow and scaling. DSP Algorithm representations, data flow, control flow, signal flow graphs, block diagrams - Loop bound, iteration bound, critical path - Pipelining, parallel processing, low power architectures - Retiming, folding and unfolding techniques, applications. Hands-on : - ● FPGA based hardware realization of the FFT algorithm, circular convolution, IIR and FIR filter structures using iVerilog. ● To realize different DSP algorithms including basic multiply accumulation and shifting operations on a fixed point processor. ● Analyze the effect of the finite wordlength by implementing the FFT algorithm and FIR filters by using fixed point coefficient representation in different formats like Q7, Q15 etc. ● Design an FIR low pass filter using MATLAB/SCILAB and check how it filters a speech signal by recording it and playing the result."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst527",
    "code": "PECST527",
    "dept": "cse",
    "sem": 5,
    "name": "Computer Graphics & Multimedia",
    "shortName": "Computer Graphics & Multimedia",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Basics of Computer graphics - Basics of Computer Graphics and its applications. Video Display devices - LED, OLED, LCD, PDP and FED and reflective displays. Random and Raster scan displays and systems. Line and Circle drawing Algorithms - Line drawing algorithms- Bresenham’s algorithm, Liang-Barsky Algorithm, Circle drawing algorithms - Midpoint Circle generation algorithm, Bresenham’s Circle drawing algorithm."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Geometric transformations - 2D and 3D basic transformations - Translation, Rotation, Scaling, Reflection and Shearing, Matrix representations and homogeneous coordinates. Filled Area Primitives - Scan line polygon filling, Boundary filling and flood filling."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Transformations and Clipping Algorithms - Window to viewport transformation. Cohen Sutherland and Midpoint subdivision line clipping algorithms, Sutherland Hodgeman and Weiler Atherton Polygon clipping algorithms. Three dimensional graphics - Three dimensional viewing pipeline. Projections- Parallel and Perspective projections. Visible surface detection algorithms- Back face detection, Depth buffer algorithm, Scan line algorithm, A buffer algorithm."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Fundamental of Multimedia - Introduction to Multimedia, Authoring and Tools, Graphics and Image Data Representations, Popular File Formats, Fundamental Concepts and types of Video, Basics of Digital Audio and its types. Compression Methods - Lossless Compression Algorithms- Run-Length Coding, Arithmetic Coding. Lossy Compression Algorithms- Transform Coding. JPEG and JPEG-LS Standard Image Compression, H.261. Video Compression Technique."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst528",
    "code": "PECST528",
    "dept": "cse",
    "sem": 5,
    "name": "Advanced Computer Architecture",
    "shortName": "Advanced Computer Architecture",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "",
        "pdf": "",
        "topics": [
          "Introduction – The impact of hardware and software technology trends Self review – Instruction set Architecture, Memory addressing, addressing modes Class of Computers, Concept of Computer Hardware and Organization (P15, 5th Edition) Measuring, Reporting and Summarizing Performance, Benchmarks – Desktop and Server Amdahl’s Law, Processor Performance Equation _____________________________________________________ Beyond the books – Visit www.spec.org. Explore the High Performance Computing benchmarks and compare the results submitted by different vendors for the same benchmark. Are you able to appreciate the need for benchmarks to compare performance? What are retired benchmarks? Can you write a paper and publish results based on a retired benchmark?"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "",
        "pdf": "",
        "topics": [
          "Review the basic Concepts of Parallel Processing and Pipelining Instruction Level Parallelism, data dependencies and hazards Different types of dependences, Compiler Techniques for ILP, Branch Prediction – Correlating branch predictor Dynamic Scheduling – Idea, Introduction to Tomasulo’s scheme. Register Renaming Hardware Speculation, Reorder Buffers Multiple issue and static scheduling, VLIW"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "",
        "pdf": "",
        "topics": [
          "Data Level Parallelism. Vector Processors – How do they work, Memory Banks, Stride, Scatter Gather. SIMD-comparison with vector GPU, Comparison of loops in C vs CUDA NVIDIA GPU Memory structure Vector Processor vs GPU, Multimedia SIMD computers vs GPU Multiprocessor Architecture, Centralized shared memory architecture Cache coherence and snooping protocol (Implementation details – not required). Performance of Symmetric Shared-Memory Processors. Distributed Shared Memory and Directory based protocol – basics. Synchronization – Basic Hardware Primtives. Memory Consistency Models – Sequential and relaxed"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "",
        "pdf": "",
        "topics": [
          "Warehouse Scale Computers – Goals and requirements. Programming frameworks for Batch processing – Map reduce and Hadoop Computer Architecture of Warehouse-scale computers Moore’s Law, Dennard Scaling, Dark Silicon and the transition towards Heterogeneous Architectures Asymmetric multi-core architecture – Static and Dynamic (Overall idea, example processors) Functional Heterogeneous Multicore architecture – GPUs, Accelerators, Reconfigurable Computing Beyond the textbook – Identify the processor used in your PC and mobile phone. Study about its architecture, is it homogeneous or heterogeneous, does it use GPUs, what information can you gather about it from the manufacturer’s website – Discuss in the class"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst525",
    "code": "PECST525",
    "dept": "cse",
    "sem": 5,
    "name": "Data Mining",
    "shortName": "Data Mining",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Data Mining Fundamentals :- Data Mining - concepts and applications, Knowledge Discovery in Database Vs Data mining, Architecture of typical data mining system, Data Mining Functionalities Data warehouse - Differences between Operational Database Systems and Data Warehouses, Multidimensional data model- Warehouse schema, OLAP Operations, Data Warehouse Architecture"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Data Preprocessing :- Data Preprocessing - Need of data preprocessing, Data Cleaning- Missing values, Noisy data, Data Integration and Transformation Data Reduction - Data cube aggregation, Attribute subset selection, Dimensionality reduction, Numerosity reduction, Discretization and concept hierarchy generation."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Classification And Clustering :- Classification - Introduction, Decision tree construction principle, Information Gain, Gini index, Decision tree construction algorithm - ID3, Neural networks, back propagation, Evaluation measures - accuracy, precision, recall, F1 score Clustering - Introduction to clustering, distance measures, Clustering Paradigms, Partitioning Algorithm - k means, Hierarchical Clustering, DBSCAN"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Association Rule Analysis And Advanced Data Mining : - Association Rule Mining - Concepts, Apriori algorithm, FP Growth Algorithm Web Mining - Web Content Mining, Web Structure Mining- Page Rank, Web Usage Mining- Preprocessing, Data structures, Pattern Discovery, Pattern Analysis Text Mining - Text Data Analysis and information Retrieval, Basic measures for Text retrieval, Text Retrieval methods, Text Indexing Technique Part A Part B Total ● 2 Questions from each module. ● Total of 8 Questions, each carrying 3 marks (8x3 =24 marks) 2 questions will be given from each module, out of which 1 question should be answered. Each question can have a maximum of 3 subdivisions. Each question carries 9 marks. (4x9 = 36 marks) 60"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst595",
    "code": "PECST595",
    "dept": "cse",
    "sem": 5,
    "name": "Advanced Graph Algorithms",
    "shortName": "Advanced Graph Algorithms",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Maximum Flow Algorithms - Dinic's Algorithm, Push-Relabel Algorithm. Applications - network bandwidth allocation, data center resource management. Minimum Cost Flow - Cycle-Canceling Algorithm, Capacity Scaling Algorithm. Applications - transportation logistics, network routing with cost constraints. Assignments: 1. Network Bandwidth Allocation - Optimize bandwidth allocation in a communication network using Dinic's Algorithm. Implement Dinic's Algorithm to solve a network flow problem where you are given a communication network represented as a directed graph with capacities on edges. Your goal is to maximize the flow from a source node to a sink node. Use a real-world network dataset (e.g., a telecommunications network with nodes and link capacities). 2. Logistics Optimization - Optimize the transportation of goods in a supply chain network using the Capacity Scaling Algorithm. Use the Capacity Scaling Algorithm to address a logistics problem where you need to minimize transportation costs in a supply chain network. The network is represented as a graph where nodes represent locations (warehouses, distribution centers, etc.), and edges represent transportation routes with associated costs. Use a dataset representing a supply chain network with nodes, edges, and costs."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Strongly Connected Components (SCC) - Tarjan's Algorithm, Kosaraju's Algorithm. Applications - analyzing web page link structures, understanding connected components in social networks. Dynamic Graph Connectivity - Dynamic connectivity algorithms, Eulerian and Hamiltonian paths. Applications - real-time network monitoring, dynamic route planning. Assignments: 1. Web Page Link Analysis - Objective: Analyze strongly connected components (SCC) in a web graph using Tarjan's Algorithm. Implement Tarjan's Algorithm to find SCCs in a web graph where nodes represent web pages and edges represent hyperlinks. SCCs help in understanding the structure of the web and identifying clusters of interconnected pages. Use a real-world web graph dataset with nodes and edges. 2. Dynamic Route Planning - Manage and analyze routes in a transportation network that evolves over time using dynamic connectivity algorithms. Implement dynamic connectivity algorithms to handle a transportation network where edges and nodes may be added or removed over time. The goal is to maintain and update the connectivity information efficiently. Use a dataset representing a transportation network with dynamic updates."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Graph Matching - Edmonds' Algorithm for finding maximum matchings. Applications - job assignment, network design. Graph Coloring - Colorings for special classes of graphs (e.g., planar graphs, interval graphs). Applications - frequency assignment in wireless networks, scheduling problems Assignments: 1. Job Assignment Optimization - Solve job assignment problems using Edmonds' Algorithm. Implement Edmonds' Blossom Algorithm to address job assignment problems where you need to match workers to jobs in a way that maximizes the overall efficiency or minimizes the cost. Use a dataset with job assignments and associated costs or efficiencies. 2. Frequency Assignment - Allocate frequencies in wireless communication systems using graph coloring techniques. Apply graph coloring techniques to allocate frequencies to transmitters in a wireless communication network to avoid interference. The goal is to minimize the number of frequencies used while ensuring that adjacent transmitters do not use the same frequency. Use a dataset representing a network of transmitters with potential interference."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Graph Partitioning and Community Detection - Kernighan-Lin Algorithm, Spectral Partitioning. Applications - social network community detection, large-scale data clustering. Parameterized Algorithms for Graph Problems - Fixed-parameter tractability for vertex cover, feedback vertex set. Applications - network security, bioinformatics. Assignments: 1. Social Network Community Detection - Detect communities in a social network using the Kernighan-Lin Algorithm. Apply the Kernighan-Lin Algorithm to detect communities in a social network where nodes represent individuals and edges represent relationships. The goal is to find clusters of highly interconnected individuals. Use a social network dataset with nodes and edges representing social connections. 2. Network Security Analysis - Identify critical nodes in a network using parameterized algorithms to assess network security. Use parameterized algorithms to identify critical nodes and vulnerabilities in a network. These nodes are crucial for the network's connectivity, and their removal would impact the network's security and robustness. Use a dataset representing a network with nodes and edges, along with possible vulnerabilities."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl507",
    "code": "PCCSL507",
    "dept": "cse",
    "sem": 5,
    "name": "Networks Lab",
    "shortName": "Networks Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "Warm up",
      "1 Familiarize Linux networking commands - ifconfig, ifplugstatus, iftop, ping, ip, traceroute, mtr, netstat, whois, nmap, nmcli, speedtest-cli, bmon, nslookup, tcpdump",
      "Wireshark based",
      "2 Start your web browser and clear the browser's cache memory. Open Wireshark and start capturing. Then visit any webpage of your choice. Type http in the filter field of the Wireshark and click Apply so that only HTTP messages are displayed. After enough packets have been captured, select the Capture from the pull-down menu and select Stop to stop capturing. Using the captured information, determine the following: (a) the source IP address and destination IP address of the first GET message (b) the medium format, the language, the encoding, and the character set that the client can accept. (Use the first GET message) (c) the URL of the website and the user agent (Use the first GET message) (d) the source IP address and destination IP address of the first response message (e) the status codes for the first response message. (f) when the HTML file that you are retrieving was last modified at the server",
      "(g) value of the content-length field of the first response message (h) how long it took from the time the GET message was sent until the response message was received. (Use the timestamps of a GET message and that of the corresponding response message. By default, the time column's value is the amount of time in seconds since Wireshark tracing began.) (i) the HTTP version of your browser.",
      "3 Compose an e-mail and address it to yourself, but do not send it yet. Open the Wireshark and start capturing. Go to your e-mail user agent and send the e-mail. In the Wireshark window, type smtp in the filter field and click Apply. Stop capturing and save the captured file. Using the captured information, answer the following: (a) All SMTP packets have the same two IP addresses. Which one is the IP address of your computer? Which host does the other IP address represent? (b) All SMTP packets have the same two port numbers. Which one is the port number of the SMTP client process? In which range is the client port number? (c) What is the port number of the SMTP server process? (d) Examine the SMTP commands or SMTP response codes in each SMTP packet and write down their meanings. (e) There is an IMF packet that is encapsulated inside an SMTP packet. What is the content of this packet?",
      "4 First, clear the DNS record from the cache memory of your computer. For this, use ipconfig/flushdns on Windows or systemd-resolve --flush-caches on Linux. Next, clear your browser's cache memory. Open the Wireshark and start capturing. In your browser visit your college website. Wireshark starts to capture packets. Type dns in the filter field and press Apply so that only DNS messages are displayed. Stop capturing and save the captured file. Using the captured information, answer the following questions: (a) Locate the first DNS query message resolving your college website. What is the packet number (This “packet number” is assigned by Wireshark for listing purposes only; it is NOT a packet number contained in any real packet header.) in the trace for the DNS query message? (b) Is this query message sent over UDP or TCP? (c) Now locate the corresponding DNS response to the initial DNS query. What is the packet number in the trace for the DNS response message? Is this response message received via UDP or TCP? (d) What are the source and destination port numbers for the DNS query message?",
      "(e) What are the source and destination port numbers for the DNS response message? (f) To what IP address is the DNS query message sent? (g) What is the query message ID number? What is the response message ID number? What is the purpose of this field? (h) What is the length of the flag field in a DNS message? (i) Which bit in the flag field determines whether the message is a query or a response? (j) Which bits are used only in the response message? What is the function of these bits in the response message? (k) How many question records, answer records, authority records, and additional records are present in the query message? (l) How many question records, answer records, authority records, and additional records are present in the response message?",
      "Socket programming based",
      "5 Client-Server communication using TCP:- The client inputs an integer N and creates a square matrix of order N by populating the matrix with random numbers in the range [1,50]. It then sends the matrix to the server which identifies the matrix type (upper triangular, lower triangular, diagonal). The server then informs the type (as a string) to the client which it prints.",
      "6 Client-Server communication using UDP:- You are very good at communicating in the “new generation” English language with all sorts of abbreviations like tbh, ig, etc. Now design a client-server application as follows: The client inputs a new-generation English sentence from the user and sends it to the server. The server then translates the received sentence to formal English and sends the translated sentence back to the client which it prints. Sample string sent to the server Really idc about this stupid server as it is of no use irl but atm, I will design one, tbf to the professor. Translated string sent back to the client Really I don't care about this stupid server as it is of no use in real life but at the moment, I will design one, to be fair to the professor. You may consider only the following abbreviations: tbh, ig, tbf, atm, irl, lol, asap, omg, ttyl, idk, nvm",
      "7 Implement a multi-user chat server using TCP as the transport layer protocol.",
      "8 Implement a concurrent Time Server application using UDP to execute the program at a remote server. The client sends a time request to the server which sends its system time",
      "back. The client then displays the received time value.",
      "9 Develop a concurrent file server that will provide the file requested by the client if it exists. If not, the server sends an appropriate message to the client. The server should also send its process ID (PID) to clients for displaying along with the file contents or with the message.",
      "10 Develop a packet-capturing application using raw sockets.",
      "Cisco’s Packet tracer based",
      "11 Familiarizing router commands (a) Knowing the current mode (user or privileged), switching to privileged mode (b) Switching to configuration mode (c) Obtaining router information such as type, OS, memory stats, interface details etc. (d) Viewing the status of any routing protocols currently configured (e) Showing the routing table (f) Saving the running configuration (g) Viewing the command history (h) Viewing the router clock (i) Viewing the list of hosts (j) Displaying the statistics for all the interfaces (Both detailed and brief views) (k) Knowing the controller type (DTE or DCE) (l) Configuring serial and ethernet interfaces - enabling the interface, setting IP address, mask, and clock rate",
      "Figure 1: A sample network along with the interface addresses (all interfaces use a /24 mask)",
      "12 Set up static routing for the network shown in Figure 1. Once the routes are set up, display the routing table and verify the connectivity using ping.",
      "13 Implement RIPv2 routing for the network shown in Figure 1. Once the routes are set up, display the routing table and verify the connectivity using ping.",
      "14 Implement OSPF routing for the network shown in Figure 1. Once the routes are set up, display the routing table and verify the connectivity using ping.",
      "15 You are the network administrator of your college. A small portion of your campus network is shown in Figure 2. You want to allow only Host_B to communicate with the network 172.16.10.0. Verify your settings by the following checks: (a) Pinging Host_A from Host_B (b) Pinging Host_A from Lab_B and Lab_C",
      "Figure 2: A portion of your college campus network",
      "16 You are the network administrator of your college. The college is assigned a network address 140.80.0.0. There are 20 subnets in your college network. The Central Computing Facility (CCF) resides in the 4th subnet. The department of CSE is organizing an inter- department hackathon for which the registration closed yesterday. The registration was through the hackathon website hosted on a server which is assigned the 7th address in the 16th subnet. As the network administrator, your job now is to block students from accessing the hackathon website from CCF. [The server provides other services than the website hosting as well. Make sure you block only the website access. Other services should not be denied.]",
      "17 Figure 3 shows an IPv6-based network. Interconnect the different subnets using RIPng.",
      "Figure 3: An IPv6 network"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl508",
    "code": "PCCSL508",
    "dept": "cse",
    "sem": 5,
    "name": "Machine Learning Lab",
    "shortName": "Machine Learning Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "1 Implement linear regression with one variable on the California Housing dataset to predict housing prices based on a single feature (e.g., the average number of rooms per dwelling). Tasks: ● Load and preprocess the datase. ● Implement linear regression using both gradient descent and the normal equation. ● Evaluate the model performance using metrics such as Mean Squared Error (MSE) and R-squared. ● Visualize the fitted line along with the data points.",
      "2 Implement polynomial regression on the Auto MPG dataset to predict miles per gallon (MPG) based on engine displacement. Compare polynomial regression results with linear regression. Tasks: ● Load and preprocess the dataset. ● Implement polynomial regression of varying degrees. ● Compare the polynomial regression models with linear regression using metrics such as MSE and R-squared. ● Visualize the polynomial fit.",
      "3 Implement Ridge and Lasso regression on the Diabetes dataset. Compare the performance of these regularized models with standard linear regression. Tasks:",
      "● Load and preprocess the dataset. ● Implement Ridge and Lasso regression. ● Tune hyperparameters using cross-validation. ● Compare performance metrics (MSE, R-squared) with standard linear regression.",
      "4 Estimate the parameters of a logistic regression model using MLE and MAP on the Breast Cancer Wisconsin dataset. Compare the results and discuss the effects of regularization. Tasks: ● Load and preprocess the dataset. ● Implement logistic regression with MLE. ● Apply MAP estimation with different regularization priors (L1 and L2 regularization). ● Compare the performance and parameter estimates with MLE and MAP.",
      "5 Use MLE and MAP to estimate the parameters of a multinomial distribution on the 20 Newsgroups dataset. Explore the impact of different priors on the estimation. Tasks: ● Load and preprocess the dataset. ● Implement MLE for multinomial distribution parameter estimation. ● Apply MAP estimation with various priors (e.g., Dirichlet priors). ● Compare results and evaluate the effect of different priors.",
      "6 Implement a logistic regression model to predict the likelihood of a disease using the Pima Indians Diabetes dataset. Compare the performance with and without feature scaling. Tasks: ● Load and preprocess the Pima Indians Diabetes dataset. ● Implement logistic regression for binary classification. ● Evaluate model performance with and without feature scaling. ● Analyze metrics such as accuracy, precision, recall, and F1-score.",
      "7 Implement a Naïve Bayes classifier to categorize text documents into topics using the 20 Newsgroups dataset. Compare the performance of Multinomial Naïve Bayes with Bernoulli Naïve Bayes. Tasks: ● Load and preprocess the 20 Newsgroups dataset. ● Implement Multinomial Naïve Bayes and Bernoulli Naïve Bayes classifiers. ● Evaluate and compare the performance of both models using metrics such as accuracy and F1-score. ● Discuss the strengths and weaknesses of each Naïve Bayes variant for text classification.",
      "8 Implement the K-Nearest Neighbors (KNN) algorithm for image classification using the Fashion MNIST dataset. Experiment with different values of K and analyze their impact on model performance. Tasks: ● Load and preprocess the Fashion MNIST dataset. ● Implement KNN for multi-class classification. ● Experiment with different values of K and evaluate performance. ● Discuss the impact of different K values on model accuracy and computational efficiency.",
      "9 Implement a Decision Tree classifier using the ID3 algorithm to segment customers based on their purchasing behavior using the Online Retail dataset. Analyze the tree structure and discuss the feature importance. Tasks: ● Load and preprocess the Online Retail dataset. ● Implement Decision Tree using the ID3 algorithm. ● Visualize the decision tree and analyze feature importance. ● Discuss how the tree structure helps in understanding customer behavior.",
      "10 Implement and compare Logistic Regression and Decision Trees on the Adult Income dataset for predicting income levels. Evaluate both models based on performance metrics and interpretability. Tasks: ● Load and preprocess the Adult Income dataset. ● Implement both Logistic Regression and Decision Trees. ● Compare the models based on metrics such as accuracy, precision, recall, and F1- score. ● Discuss the interpretability of both models and their suitability for the dataset.",
      "11 Implement a Linear Support Vector Machine (SVM) to classify the Iris dataset. Visualize the decision boundary and discuss how the margin is determined. Tasks: ● Load and preprocess the Iris dataset. ● Implement a Linear SVM for binary classification (e.g., classify Setosa vs. Non- Setosa). ● Visualize the decision boundary and margin. ● Discuss the concept of the margin and how it influences classification.",
      "12 Implement and compare the performance of SVM classifiers with linear, polynomial, and RBF kernels on the Fashion MNIST dataset. Analyze the advantages and disadvantages of each kernel type.",
      "Tasks: ● Load and preprocess the Fashion MNIST dataset. ● Implement SVM with linear, polynomial, and RBF kernels. ● Compare the classification performance for each kernel. ● Discuss the strengths and weaknesses of each kernel type.",
      "13 Implement and train a Multilayer Feed-Forward Network (MLP) on the Wine Quality dataset. Experiment with different numbers of hidden layers and neurons, and discuss how these choices affect the network’s performance. Tasks: ● Load and preprocess the Wine Quality dataset. ● Design and implement an MLP with varying architectures (different hidden layers and neurons). ● Train and evaluate the network. ● Discuss the impact of architecture choices on performance.",
      "14 Implement and compare the performance of a neural network using different activation functions (Sigmoid, ReLU, Tanh) on the MNIST dataset. Analyze how each activation function affects the training process and classification accuracy. Tasks: ● Load and preprocess the MNIST dataset. ● Implement neural networks using Sigmoid, ReLU, and Tanh activation functions. ● Train and evaluate each network. ● Compare training times, convergence, and classification accuracy.",
      "15 Implement and perform hyperparameter tuning for a neural network on the Fashion MNIST dataset. Experiment with different learning rates, batch sizes, and epochs, and discuss the impact on model performance. Tasks: ● Load and preprocess the Fashion MNIST dataset. ● Experiment with different hyperparameters (learning rate, batch size, epochs). ● Train and evaluate the network. ● Discuss how hyperparameter choices affect model performance.",
      "16 Implement and compare hierarchical (agglomerative) and partitional (K-means) clustering algorithms on the Mall Customers dataset. Discuss the strengths and weaknesses of each method based on clustering results and evaluation metrics. Tasks: ● Load and preprocess the Mall Customers dataset. ● Apply both hierarchical (agglomerative) and K-means clustering. ● Compare results using metrics such as inertia, silhouette score, and clustering",
      "visualization. ● Discuss the advantages and disadvantages of each clustering method.",
      "17 Implement and apply K-means clustering to the Digits dataset. Experiment with different numbers of clusters and evaluate the clustering results using metrics such as inertia and silhouette score. Analyze how the choice of K affects clustering performance. Tasks: ● Load and preprocess the Digits dataset. ● Implement K-means clustering with various numbers of clusters. ● Evaluate clustering performance using inertia and silhouette score. ● Analyze the impact of the number of clusters on clustering quality.",
      "18 Implement bootstrapping and cross-validation on the Iris dataset. Compare the model performance metrics (e.g., accuracy, F1-score) obtained using these resampling methods. Discuss the advantages and disadvantages of each method. Tasks: ● Load and preprocess the Iris dataset. ● Implement bootstrapping to generate multiple samples and evaluate the model. ● Implement k-fold cross-validation and evaluate the model. ● Compare the performance metrics and discuss the pros and cons of each resampling method.",
      "19 Implement bagging and boosting ensemble methods on the Titanic dataset. Compare the performance of both methods in terms of accuracy, precision, recall, and F1-score. Discuss how each method improves model performance and their respective strengths and weaknesses. Tasks: ● Load and preprocess the Titanic dataset. ● Implement bagging using a base classifier (e.g., decision tree) and evaluate performance. ● Implement boosting using a boosting algorithm (e.g., AdaBoost) and evaluate performance. ● Compare performance metrics and discuss the strengths and weaknesses of each method.",
      "20 Investigate the bias-variance tradeoff using polynomial regression on the Boston Housing dataset. Plot the training and validation errors for various polynomial degrees and discuss the tradeoff between bias and variance. Tasks: ● Load and preprocess the Boston Housing dataset. ● Implement polynomial regression with varying degrees.",
      "● Plot training and validation errors for each degree. ● Discuss the bias-variance tradeoff and its impact on model performance."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst601",
    "code": "PCCST601",
    "dept": "cse",
    "sem": 6,
    "name": "Compiler Design",
    "shortName": "Compiler Design",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Introduction - Compiler Structure, Overview of Translation: The Front End; The Optimizer; The Back End. Scanners - Recognizing Words, Regular Expressions, From Regular Expression to Scanner: FSA (Brush-up only), Implementing Scanners Hands-on: Recognizing Words with Lex, Regular Expressions in Lex"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Parsing - Introduction, Expressing Syntax Top-Down Parsing - Transforming A Grammar: Eliminating Left Recursion; Backtrack-free Parsing; Left-Factoring To Eliminate Backtracking, Recursive Descent Parsers, Table-Driven LL(1) Parsers"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "16 contact hours",
        "pdf": "",
        "topics": [
          "Bottom-Up Parsing - Shift Reduce Parser, The LR(1) Parsing Algorithm, Building LR(1) Tables, Errors in the Table Construction, Reducing the Size of LR (1) Tables. Hands-on: Building a calculator with YACC Intermediate Representations: An IR Taxonomy, Graphical IRs - Syntax-Related Trees, Graphs; Linear IRs - Stack-Machine Code - Three-Address Code - Representing Linear Codes Syntax-Driven Translation: Introduction, Translating Expressions, Translating Control-Flow Statements"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "14 contact hours",
        "pdf": "",
        "topics": [
          "Code generation: Code Shape - Arithmetic Operators, Boolean and Relational Operators, Control-Flow Constructs (Conditional Execution, Loops and Iteration, Case Statements only), Procedure Calls Code Optimization - Introduction, Opportunities for Optimization, Scope Of Optimization Local Optimization: Local Value Numbering, Tree-Height Balancing Regional Optimization: Superlocal Value Numbering, Loop Unrolling Global Optimization: Finding Uninitialized Variables with Live Sets, Global Code Placement"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccst602",
    "code": "PCCST602",
    "dept": "cse",
    "sem": 6,
    "name": "Advanced Computing Systems",
    "shortName": "Advanced Computing Systems",
    "type": "Core",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "7 contact hours",
        "pdf": "",
        "topics": [
          "Distributed System Models and Enabling Technologies:- The age of internet computing:- – High performance and high throughput computing, Centralized, Parallel, Distributed and Cloud Computing. Design objectives of HPC and HTC. IoT and Cyber Physical systems. Technologies for Network-Based systems:- Multicore CPUs and Multithreading Technologies. GPU Computing. Virtual Machines. System models for distributed and cloud computing:- Clusters, Grids, P2P Systems, Clouds."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Computer Clusters :- Clustering for massive parallelism:- Design objectives, Design Issues – Ensuring high availability, Cluster families. Cluster Architecture. GPU Clusters – Components. Computer Clusters – Design principles – Single System Image features. High availability through redundancy. Fault tolerant cluster configurations, checkpoint and recovery techniques. Cluster Job and Resource Management:- – Job Scheduling methods, Job management system – administration, job types, migration schemes."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Virtualization:- Introduction, Virtualization at different levels and their comparison. VMM design requirements, OS level virtualization. Virtualization structures and mechanisms. CPU, Memory and I/O Virtualization. Virtual clusters and resource management. Live VM migration steps, migration of memory, files and network resources."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Cloud Computing, Microservices and Containers:- Cloud Computing and Service models:- Private, Public and Hybrid clouds. Cloud Design objectives and Cost Model. Infrastructure-as-a-Service, Platform-as-a-Service, Software-as-a-Service. Microservices:- – Introduction, advantages and disadvantages. Interprocess Communication – Types of interactions, Protocol, Standard and Message Format, Discovery Service, API Gateway, Service Registry Containers – Comparison of Virtual Machines and Containers. Introduction to Docker. Case Study - Docker Containers – Architecture, Components, Examples."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst631",
    "code": "PECST631",
    "dept": "cse",
    "sem": 6,
    "name": "Software Testing",
    "shortName": "Software Testing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Software Testing & Automation:- Introduction to Software Testing - Concepts, importance of testing, software quality, and real-world failures (e.g., Ariane 5, Therac 25); Software Testing Processes - Levels of thinking in testing; Testing Terminologies - Verification, validation, fault, error, bug, test cases, and coverage criteria; Types of Testing - Unit, Integration, System, Acceptance, Performance (stress, usability, regression), and Security Testing; Industry Trends - AI in test case automation, Introduction to GenAI in testing; Testing Methods - Black-Box, White-Box, and Grey- Box Testing; Automation in Testing - Introduction to automation tools (e.g., Selenium, Cypress, JUnit); Case Study- Automation of Unit Testing and Mutation Testing using JUnit."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Unit Testing, Mutation Testing & AI-Driven Automation:- Unit Testing- Static and Dynamic Unit Testing, control flow testing, data flow testing, domain testing; Mutation Testing- Mutation operators, mutants, mutation score, and modern mutation testing tools (e.g., Muclipse); JUnit Framework - Automation of unit testing, frameworks for testing in real-world projects; AI in Testing - GenAI for test case generation and optimization, impact on automation; Industry Tools - Application of AI-driven testing tools in automation and predictive testing; Case Study - Mutation testing using JUnit, AI-enhanced test case automation."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Advanced White Box Testing & Security Testing:- Graph Coverage Criteria - Node, edge, and path coverage; prime path and round trip coverage; Data Flow Criteria - du paths, du pairs, subsumption relationships; Graph Coverage for Code - Control flow graphs (CFGs) for complex structures (e.g., loops, exceptions); Graph Coverage for Design Elements - Call graphs, class inheritance testing, and coupling data-flow pairs; Security Testing - Fundamentals, tools (OWASP, Burp Suite), and their role in protecting modern applications; Case Study - Application of graph based testing and security testing using industry standard tools."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Black Box Testing, Grey Box Testing, and Responsive Testing:- Black Box Testing - Input space partitioning, domain testing, functional testing (equivalence class partitioning, boundary value analysis, decision tables, random testing); Grey Box Testing - Introduction, advantages, and methodologies (matrix testing, regression testing, orthogonal array testing); Performance Testing - Network latency testing, browser compatibility, responsive testing across multiple devices (e.g., BrowserStack, LambdaTest); Introduction to PEX - Symbolic execution, parameterized unit testing, symbolic execution trees, and their application; GenAI in Testing - Advanced use cases for predictive and responsive testing across devices and environments; Case Study- Implementation of black-box, grey-box, and responsive testing using PEX and AI-driven tools."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst632",
    "code": "PECST632",
    "dept": "cse",
    "sem": 6,
    "name": "Deep Learning",
    "shortName": "Deep Learning",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Neural Networks Multilayer Perceptron, Back-propagation algorithm and its variants Stochastic gradient descent, Curse of Dimensionality, Deep feedforward networks."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Machine Learning and Deep learning, Representation Learning, Width and Depth of Neural Networks, Activation Functions: RELU, LRELU, ERELU, Unsupervised Training of Neural Networks, Restricted Boltzmann Machines, Auto Encoders, Deep Learning Applications."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "CNN-Architectural Overview, Motivation, Layers, Filters, Parameter sharing, Regularization, Popular CNN Architectures: ResNet, Alexnet – Applications. Recurrent Neural Networks, Bidirectional RNNs, Encoder – decoder sequence to sequence architectures – BPTT for training RNN, Long Short Term Memory Networks."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Computer Vision - Speech Recognition - Natural language Processing, Case studies in classification, Regression and deep networks. Regularized Autoencoder, stochastic Encoders and Decoders, Contractive Encoders. GAN and its variants"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst633",
    "code": "PECST633",
    "dept": "cse",
    "sem": 6,
    "name": "Wireless & Mobile Computing",
    "shortName": "Wireless & Mobile Computing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Wireless LAN - Advantages, Design goals, Applications, Infrastructure Vs Ad-hoc mode, IEEE 802.11 System Architecture, Protocol Architecture, Physical layer, Medium Access Control layer, HIPERLAN-1, Bluetooth"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to mobile computing – Functions, Middleware and Gateways, Application and services. Mobile computing architecture – Internet: The Ubiquitous network, Three-tier architecture for Mobile Computing, Design considerations for mobile computing."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Spread spectrum – Direct sequence, Frequency hopping. Medium Access Control – Space Division Multiple Access (SDMA), Frequency Division Multiple Access (FDMA), Time Division Multiple Access (TDMA), Code Division Multiple Access (CDMA). Satellite Systems – Basics, Applications, Geostationary Earth Orbit (GEO), Low Earth Orbit (LEO), Medium Earth Orbit (MEO), Routing, Localization, Handover. Telecommunication Systems - Global System for Mobile Communication (GSM)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Mobile network layer – Mobile Internet Protocol (IP), Dynamic Host Configuration Protocol (DHCP), Mobile ad-hoc networks – Routing, Dynamic Source Routing (DSR), Destination Sequenced Distance Vector (DSDV), Ad-hoc routing protocols; Mobile transport layer – Traditional Transmission Control Protocol (TCP), Improvements in Classical TCP; Security issues in mobile computing - Information security, Security techniques and algorithms, Security models."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst634",
    "code": "PECST634",
    "dept": "cse",
    "sem": 6,
    "name": "Advanced Database Systems",
    "shortName": "Advanced Database Systems",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Query Processing and Optimization - Measures of query cost, Algorithms for Selection with cost analysis, Algorithms for Join with cost analysis, Evaluation of expressions; Heuristics in Query Optimization - Optimization of Relational Algebra expressions; Physical Database Design and Tuning - Introduction to Physical Database Design, Overview of Database Tuning, Tuning the Conceptual Schema, Tuning Queries and Views; Impact of Concurrency."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Distributed Databases - Distributed Systems, Introduction, Architecture, Distributed Database Concepts, Distributed Data Storage, Distributed Transactions, Commit Protocols, Concurrency Control; Query Processing and Decomposition - Query Processing Objectives, Characterization of Query Processors, Layers of Query Processing, Query Decomposition, Localization of Distributed Data."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "XML and Non Relational Databases - Introduction to Semi Structured Data and XML Databases, XML Data Model – XSD, XML: DTD and XML Schema, XML Presentation, XPath Queries, XQuery; NoSQL Databases - CAP Theorem, Document based; MongoDB Operation - Insert, Update, Delete, Query, Indexing, Application, Replication, Sharding, Deployment; Cassandra - Data Model, Key Space, Table Operations, CRUD Operations."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Graph database - Introduction, Data Modelling with Graphs, Building a Graph Database application, Data Modeling, Predictive Analysis with Graph Theory; Depth and Breadth First Search; Path-Finding with Dijkstra’s Algorithm; Graph Theory and Predictive Modeling"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst636",
    "code": "PECST636",
    "dept": "cse",
    "sem": 6,
    "name": "Digital Image Processing",
    "shortName": "Digital Image Processing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "The image, its representation and properties - Image representations, Image digitization, Sampling, Quantization, Digital image properties, Metric and topological properties of digital images, Histograms, Entropy, Visual perception of the image, Image quality, Noise in images; Color images - Physics of color, Color perceived by humans, Color spaces, Color constancy; Data structures for image analysis - Levels of image data representation, Traditional image data structures - matrices, Chains, Topological data structures - Relational structures, Hierarchical Data Structures, Pyramids, Quadtrees, Other pyramidal structures."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Image pre-processing - Pixel brightness transformations-, Position-dependent brightness correction, Gray-scale transformation, Geometric Transformations - Pixel coordinate transformations, Brightness interpolation. Local pre-processing, Image Smoothing, Edge detectors, Zero-crossings the second derivative,Scale in Image Processing, Canny Edge Detection, Parametric Edge Models, Edges Multi-spectral images,, Line detection by local pre-processing operators, Detection of corners(interest points), Image Restoration - Degradations that are easy to restore, Inverse Filtering, Wiener Filtering"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Segmentation - Thresholding, Threshold Detection Methods- Optimal thresholding, Multi-spectral thresholding, Edge-based segmentation, Edge Image Thresholding, Edge Relaxation, Border Tracing, Border Detection As Graph Searching, Border Detection As Dynamic Programming, Hough Transforms, Border Detection Using Border location information, Region construction from borders, Region-based segmentation - Region merging, Region Splitting - Splitting And Merging, Watershed segmentation Matching, Template Matching, Control Strategies Templating, Evaluation Issues In Segmentation"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Image Transforms - Discrete Cosine Transform, Wavelet transform, Eigen- analysis, Singular value decomposition, Principal component analysis Radon Transform; Image Compression - Image data Properties, Discrete Image Transforms In Image data compression, Predictive compression methods, Vector quantization, Hierarchical and Progressive Compression methods, Comparison Of Compression Methods, JPEG and MPEG image compression JPEG still image compression, JPEG–2000 compression, MPEG full-motion video compression."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst637",
    "code": "PECST637",
    "dept": "cse",
    "sem": 6,
    "name": "Fundamentals of Cryptography",
    "shortName": "Fundamentals of Cryptography",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Number Theory - Divisibility and The Division Algorithm, The Euclidean Algorithm, Modular Arithmetic : The Modulus, Properties of Congruences, Modular Arithmetic Operations, The Extended Euclidean Algorithm, Primitive Roots, Existence of Primitive Roots for Primes, Fermat’s Theorem, Euler’s Totient Function, Euler’s Theorem, Testing for Primality : Miller–Rabin Algorithm, A Deterministic Primality Algorithm, Discrete Logarithms, Chinese Remainder Theorem."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Security Attacks; Security Services; Security Mechanisms; Fundamental Security Design Principles; Cryptography - Symmetric Cipher Model, Substitution Techniques, Transposition techniques; Traditional Block Cipher Structure."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "The Data Encryption Standard - DES Encryption & Decryption, Avalanche Effect, Strength of DES; Advanced Encryption Standard - AES Structure; Stream Ciphers; RC4; Principles of Public-Key Cryptosystems - Public- Key Cryptosystems, Applications for Public-Key Cryptosystems, Requirements for Public-Key Cryptography, The RSA Algorithm, Description of the Algorithm; Diffie–Hellman Key Exchange.."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Cryptographic Hash Functions - Applications of Cryptographic Hash Functions, Secure Hash Algorithm (SHA), SHA-3; MAC; MD5; Digital Signatures.; Key Management and Distribution - Symmetric Key Distribution; X.509 certificates; PKI."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst638",
    "code": "PECST638",
    "dept": "cse",
    "sem": 6,
    "name": "Quantum Computing",
    "shortName": "Quantum Computing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Review of Basics Concepts Review of linear algebra, Principles of quantum mechanics, Review of Information theory, Review of Theory of Computation. [Text 1 - Ch 1, 2; Text 2, Ch 11.1, 11.2]"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Quantum Information Qubit – Bloch sphere representation, Multiple qubit states, Quantum logic gates – single qubit and multi-qubit, Quantum circuits, Density matrix, Quantum entanglement. [Text 1 - Ch 3, 4; Text 2 - Ch 4]"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Quantum Algorithms: - Simple Quantum Algorithms, Quantum Integral Transforms, Grover’s Search Algorithm and Shor’s Factorization Algorithm. [Text 1 - Ch 5,6,7,8]"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Quantum Communication: - Von Neumann entropy, Holevo Bound, Data compression, Classical information over noisy quantum channels, Quantum information over noisy quantum channels, Quantum Key Distribution, Quantum Communication protocols [Text 2 - Ch 11.3, Ch 12.1 - 12.5 ]"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst639",
    "code": "PECST639",
    "dept": "cse",
    "sem": 6,
    "name": "Randomized Algorithms",
    "shortName": "Randomized Algorithms",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Basics of Randomization - Introduction to randomized algorithms, Probabilistic analysis and expectations, Benefits and applications of randomization. (Text 1 - Chapter 1) Probability Review - Basic probability theory, Random variables and distributions, Linearity of expectation. (Text 2 - Chapters 1, 2) Basic Randomized Algorithms - Randomized quicksort, Randomized selection, Randomized data structures. (Text 3 - Sections 5.3, 9.2)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Randomized Graph Algorithms - Randomized algorithms for graph problems, Minimum cut problems, Randomized algorithms for network flows. (Text 1 - Chapters 5, 6) Hashing and Randomized Data Structures - Universal and perfect hashing, Skip lists, Bloom filters. (Text 3 - Chapter 11) Markov Chains and Random Walks - Introduction to Markov chains, Random walks on graphs, Applications in randomized algorithms. (Text 2 - Chapters 6, 7)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "The Probabilistic Method - Basics of the probabilistic method, Linearity of expectation, First and second-moment methods. (Text 4 - Chapters 1, 2) Chernoff Bounds and Concentration Inequalities - Markov's inequality, Chebyshev's inequality, Chernoff bounds, Applications of concentration inequalities. (Text 1 - Chapter 4)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Randomized Rounding and Martingales - Randomized rounding techniques, Applications in approximation algorithms, Introduction to martingales, Azuma's inequality. (Text 5 - Chapter 14) Randomized Complexity Classes - RP, ZPP, and BPP, Relationships between complexity classes, Amplification and derandomization techniques (Text 6 - Chapter 7)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst635",
    "code": "PECST635",
    "dept": "cse",
    "sem": 6,
    "name": "Cloud Computing",
    "shortName": "Cloud Computing",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Introduction - Limitations of Traditional Computing & solution, Three Layers of Computing, Factors behind Cloud Service Adoption; Evolution and Enabling Technologies of Cloud; Benefits and Challenges; [Text 2] Fundamental Concepts and Models - Roles and Boundaries, Cloud Characteristics, Cloud Delivery Models, Cloud Deployment Models; [Text 1] Introduction to Cloud Providers (AWS, Azure, Google Cloud). Handson - Cloud Account Setup and Virtual Machine Deployment - Create accounts on a cloud provider and deploy virtual machine instances, and document the process and inferences."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Cloud-Enabling Technology - Networks and Internet Architecture, Cloud Data Center Technology, Modern Virtualization, Multitenant Technology, Service Technology and Service APIs; Understanding Containerization - Influencers, Fundamental Virtualization and Containerization, Understanding Containers, Understanding Container Images, Multi- Container Types.[Text 1] Handson - Hypervisor and Containers installation - Install hypervisors and deploy VMs on local machines. Install any container platform and deploy applications."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Resource Management - Resource Pooling, Sharing, Provisioning; Scaling in Cloud and the Strategies; Capacity Planning in Cloud Computing; Storage and File System - Challenges; Cloud Native File System, Deployment models, Storage Types, Popular Cloud Storages. High performance Computing Models.[Text 2] Handson - Use Map-reduce to implement basic big data applications such as word count."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "7 contact hours",
        "pdf": "",
        "topics": [
          "Understanding Cloud Security - Basic Security Terminology, Basic Threat Terminology, Threat Agents, Common Threats; Other Considerations - Flawed Implementations, Security Policy Disparity, Contracts, Risk Management.[Text 1] Handson : Identify possible attacks of any selected cloud applications and suggest/implement solutions/policies for mitigation."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pecst695",
    "code": "PECST695",
    "dept": "cse",
    "sem": 6,
    "name": "Mobile Application Development",
    "shortName": "Mobile Application Development",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Fundamentals of Mobile Application Development: Introduction to Mobile Application Development, Overview of Mobile Platforms: iOS and Android, Introduction to Flutter: History, Features, and Benefits, Setting Up the Flutter Development Environment, Mobile App Architectures (MVC, MVVM, and BLoC), Basics of Dart Programming Language, Introduction to Git and Version Control Assignments/Projects: Set up the Flutter environment and create a simple \"Hello World\" application. (Use Git: cloning, committing, pushing, and pulling) Milestone 1: Develop a basic app with a simple UI and basic functionality."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "User Interface Design and User Experience: Principles of Mobile UI/UX Design, Designing Responsive UIs with Flutter, Using Flutter Widgets: StatelessWidget and StatefulWidget, Layouts in Flutter: Container, Column, Row, Stack, Navigation and Routing in Flutter, Customizing UI with Themes and Styles, Introduction to Material Design and Cupertino Widgets Assignments/Projects: Design and implement a user interface using Flutter widgets. Milestone 2: Enhance the project from Module 1 with a multi-screen UI, navigation, and customized themes."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Advanced Flutter Development: State Management in Flutter: Provider, Riverpod, and BLoC Networking in Flutter: HTTP Requests, JSON Parsing, RESTful APIs Data Persistence: SQLite, SharedPreferences, Hive Asynchronous Programming with Dart: Futures, async/await, and Streams Integrating Device Features: Camera, GPS, Sensors Working with Firebase: Authentication, Firestore, Cloud Functions Assignments/Projects: Develop an app with state management and data persistence. Milestone 3: Enhance the project with state management, data persistence, and integration with a RESTful API or Firebase."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Industry Practices and App Deployment: Advanced UI Components and Animations, App Security Best Practices, Testing and Debugging Flutter Applications, Continuous Integration/Continuous Deployment (CI/CD) with Flutter, Publishing Apps to Google Play Store and Apple App Store, Industry Trends and Future of Mobile Development with Flutter Assignments/Projects: Add advanced UI components and animations to the project, Implement security measures in the Flutter application, Conduct thorough testing and debugging of the developed app. Milestone 4: Complete the project, integrating all features and preparing it for deployment."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbcst604",
    "code": "PBCST604",
    "dept": "cse",
    "sem": 6,
    "name": "Fundamentals of Cyber Security",
    "shortName": "Fundamentals of Cyber Security",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Information Security Introduction, Threats to Information Systems, Cyber Security and Security risk analysis, Information Gathering- Reconnaissance, Reco-ng, Software Vulnerabilities- Buffer Overflow, Stack Overflow, Format String, Vulnerability Assessment and Penetration Testing- Burpsuite, Metasploit."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Web Security Web Attacks- SQL Injection Attacks, Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF), Domain Name System- Security Issues with DNS, DNS attacks, DNSSEC, OWASP ZAP, WebGoat, Damn Vulnerable Web Application (DVWA), Website Mirroring, HTTRACK, Email Security- Email risks, Protocols, Operating safely when using email."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Network Security: Network Security Terminologies, DoS, DDoS, ARP Spoofing and Session Hijacking, Capturing the Network Traffic- Promiscuous Mode, Flooding, DHCP Redirection, Redirection and Interception with ICMP. Port Scanning- TCP and UDP, Port Scanning Tools- Nmap, SuperScan, Wireshark- Analysing and Filtering Traffic"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "System Security: Windows Security: Attacks against windows system, Installing applications, Authentication and access control, Upgrades and Patches, Operating Windows safely, Windows Defender Firewall. Linux Security- Attacks in Linux system, Physical security, Controlling the configuration, Authentication and access control, Upgrades and Patches, Operating Linux safely, SELinux."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oecst611",
    "code": "OECST611",
    "dept": "cse",
    "sem": 6,
    "name": "Data Structures",
    "shortName": "Data Structures",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Basic Concepts of Data Structures Definitions; Data Abstraction; Performance Analysis - Time & Space Complexity, Asymptotic Notations; Polynomial representation using Arrays, Sparse matrix (Tuple representation); Stacks and Queues - Stacks, Multi- Stacks, Queues, Circular Queues;"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Linked List and Memory Management Singly Linked List - Operations on Linked List, Stacks and Queues using Linked List, Polynomial representation using Linked List; Doubly Linked List."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Trees and Graphs Trees :- Representation Of Trees; Binary Trees - Types and Properties, Binary Tree Representation, Tree Operations, Tree Traversals; Binary Search Trees - Binary Search Tree Operations; Graphs :- Definitions; Representation of Graphs; Depth First Search and Breadth First Search."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Sorting and Searching Sorting Techniques :- Selection Sort, Insertion Sort, Quick Sort, Merge Sort; Searching Techniques - Linear Search, Binary Search, Hashing - Hashing functions : Division; Collision Resolution : Linear probing, Open hashing."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oecst612",
    "code": "OECST612",
    "dept": "cse",
    "sem": 6,
    "name": "Data Communication",
    "shortName": "Data Communication",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Communication model - Simplex, Half duplex, Full duplex transmission. Periodic analog signals - Sine wave, Amplitude, Phase, Wavelength, Time and frequency domain, Bandwidth. Analog & digital data and signals. Transmission impairments - Attenuation, Delay distortion, Noise. Data rate limits - Noiseless channel, Nyquist bandwidth, Noisy channel, Shannon's capacity formula. Guided transmission media - Twisted pair, Coaxial cable, Optical fiber. Unguided media - Radio waves, Terrestrial microwave, Satellite microwave, Infrared. Wireless propagation - Ground wave propagation, Sky wave propagation, Line-of-Sight (LoS) propagation."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Digital data to digital signal – Non-Return-to-Zero (NRZ), Return-to-Zero (RZ), Multilevel binary, Biphase. Analog data to digital signal - Sampling theorem, Pulse Code Modulation (PCM), Delta Modulation (DM). Digital data to analog signal - Amplitude Shift Keying (ASK), Frequency Shift Keying (FSK), Phase Shift Keying (PSK). Analog data to analog signal - Amplitude Modulation (AM), Frequency Modulation (FM), Phase Modulation (PM)."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Multiplexing - Frequency Division Multiplexing (FDM), Wavelength Division Multiplexing (WDM), Time Division Multiplexing (TDM), Characteristics, Synchronous TDM, Statistical TDM. Spread spectrum techniques - Direct Sequence Spread Spectrum (DSSS), Frequency Hopping Spread Spectrum (FHSS), Code Division Multiplexing, Code Division Multiple Access (CDMA)."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Digital data communication techniques - Asynchronous transmission, Synchronous transmission. Detecting and correcting errors - Types of errors, Parity check, Checksum, Cyclic Redundancy Check (CRC), Forward Error Correction (FEC), Hamming distance, Hamming code. Basic principles of switching - Circuit switching, Packet switching, Message switching."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oecst613",
    "code": "OECST613",
    "dept": "cse",
    "sem": 6,
    "name": "Foundations of Cryptography",
    "shortName": "Foundations of Cryptography",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Integer Arithmetic – Divisibility, Greatest Common Divisor Euclid’s and Extended Euclid’s Algorithm for GCD; Modular Arithmetic – Operations, Properties, Polynomial Arithmetic; Algebraic Structures – Group Ring Field."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Prime numbers and Prime Factorisation - Primitive Roots, Existence of Primitive Roots for Primes, Fermat’s Theorem, Primality Testing, Euler’s Theorem, Euler’s Totient Function, Discrete Logarithms, Modular Arithmetic, Chinese Remainder Theorem."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Principles of security - Types of Security attacks, Security services, Security Mechanisms; Cryptography - Introduction, cryptographic notations, substitution techniques, Transposition Techniques, limitations of classical cryptography."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Symmetric key Ciphers - Block Cipher principles & Algorithms- DES, AES, Differential and Linear Cryptanalysis; Asymmetric Key Ciphers- RSA, ECC; Hash Functions - MD5, SHA-1."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oecst614",
    "code": "OECST614",
    "dept": "cse",
    "sem": 6,
    "name": "Machine Learning for Engineers",
    "shortName": "Machine Learning for Engineers",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to ML Machine Learning vs. Traditional Programming, Machine learning paradigms - supervised, semi-supervised, unsupervised, reinforcement learning. Basics of parameter estimation - maximum likelihood estimation (MLE) and maximum aposteriori estimation (MAP), Bayesian formulation. Supervised Learning Feature Representation and Problem Formulation, Role of loss functions and optimization Regression - Linear regression with one variable, Linear regression with multiple variables - solution using gradient descent algorithm and matrix method."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Classification - Naïve Bayes, KNN Generalisation and Overfitting - Idea of overfitting, LASSO and RIDGE regularization, Idea of Training, Testing, Validation Evaluation measures – Classification - Precision, Recall, Accuracy, F- Measure, Receiver Operating Characteristic Curve(ROC), Area Under Curve (AUC). Regression - Mean Absolute Error (MAE), Root Mean Squared Error (RMSE), R Squared/Coefficient of Determination."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Neural Networks (NN) - Perceptron, Neural Network - Multilayer feed- forward network, Activation functions (Sigmoid, ReLU, Tanh), Back propagation algorithm. Decision Trees – Information Gain, Gain Ratio, ID3 algorithm"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Unsupervised Learning Clustering - Similarity measures, Hierarchical Clustering - Agglomerative Clustering, partitional clustering, K-means clustering Dimensionality reduction - Principal Component Analysis, Multidimensional scaling Ensemble methods - bagging, boosting Resampling methods - Bootstrapping, Cross Validation. Practical aspects - Bias-Variance trade-off"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oecst615",
    "code": "OECST615",
    "dept": "cse",
    "sem": 6,
    "name": "Object Oriented Programming",
    "shortName": "Object Oriented Programming",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Java - Java programming Environment and Runtime Environment (Command Line & IDE); Java compiler; Java Virtual Machine; Primitive Data types and Wrapper Types; Casting and Autoboxing; Arrays; Strings; Vector class; Operators - Arithmetic, Bitwise, Relational, Boolean Logical, Assignment, Conditional (Ternary); Operator Precedence; Control Statements - Selection Statements, Iteration Statements and Jump Statements; Functions; Command Line Arguments; Variable Length Arguments; Classes; Abstract Classes; Interfaces; OOP Concepts - Data abstraction, encapsulation, inheritance, polymorphism, Procedural and object oriented programming paradigm; Microservices; Object Oriented Programming in Java - Declaring Objects; Object Reference; Introduction to Methods; Constructors; Access Modifiers; this keyword."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Polymorphism - Method Overloading, Using Objects as Parameters, Returning Objects, Recursion; Static Members, Final Variables, Inner Classes. Inheritance - Super Class, Sub Class, Types of Inheritance, The super keyword, protected Members, Calling Order of Constructors; Method Overriding, Dynamic Method Dispatch, Using final with Inheritance."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Packages and Interfaces – Packages - Defining a Package, CLASSPATH, Access Protection, Importing Packages; Interfaces - Interfaces v/s Abstract classes, defining an interface, implementing interfaces, accessing implementations through interface references, extending interface(s); Exception Handling - Checked Exceptions, Unchecked Exceptions, try Block and catch Clause, Multiple catch Clauses, Nested try Statements, throw, throws and finally, Java Built-in Exceptions, Custom Exceptions."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Swings fundamentals – Overview of AWT, Swing v/s AWT, Swing Key Features, Swing Controls, Components and Containers, Swing Packages, Event Handling in Swings, Swing Layout Managers, Exploring Swings– JFrame, JLabel, The Swing Buttons, JTextField; Event handling – Event Handling Mechanisms, Delegation Event Model, Event Classes, Sources of Events, Event Listener Interfaces, Using the Delegation Event Model; Developing Database Applications using JDBC – JDBC overview, Types, Steps, Common JDBC Components, Connection Establishment."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pccsl607",
    "code": "PCCSL607",
    "dept": "cse",
    "sem": 6,
    "name": "Systems Lab",
    "shortName": "Systems Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "1 Design and implement a lexical analyzer using C language to recognize all valid tokens in the input program. The lexical analyzer should ignore redundant spaces, tabs and newlines. It should also ignore comments.",
      "2 Write a lex program to display the number of lines, words and characters in an input text.",
      "3 Generate a YACC specification to recognize a valid arithmetic expression that uses operators +, – , *,/ and parenthesis.",
      "4 Implementation of Calculator using LEX and YACC",
      "5 Convert the BNF rules into YACC form and write code to generate abstract syntax tree.",
      "6 Write a program to find First and Follow of any given grammar.",
      "7 Design and implement a recursive descent parser for a given grammar.",
      "8 Construct a Shift Reduce Parser for a given language.",
      "9 Write a program to perform constant propagation.",
      "10 Implement Intermediate code generation for simple expressions.",
      "11 Implement the back end of the compiler which takes the three address code and produces assembly language instructions that can be assembled and run using a corresponding assembler. The target assembly instructions can be simple move, add, sub, jump etc.",
      "12 Instantiation of VMs with image file using open-source hypervisors / public cloud platforms.",
      "13 Virtual machine Cluster set up using open-source hypervisors / public cloud platforms.",
      "14 Setting host name for virtual machine nodes in cluster and ssh set up for remote login.",
      "15 Copy a file from one virtual machine to another virtual machine."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "gymat301",
    "code": "GYMAT301",
    "dept": "ece",
    "sem": 3,
    "name": "Mathematics for Electrical Science and Physical Science – 3",
    "shortName": "Mathematics for Electrical Science and Physical Science – 3",
    "type": "Common course",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Fourier Integral, From Fourier series to Fourier Integral, Fourier Cosine and Sine integrals, Fourier Cosine and Sine Transform, Linearity, Transforms of Derivatives, Fourier Transform and its inverse, Linearity, Transforms of Derivative. (Text 1: Relevant topics from sections 11.7, 11.8, 11.9)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Complex Function, Limit, Continuity, Derivative, Analytic functions, Cauchy-Riemann Equations (without proof), Laplace’s Equations, Harmonic functions, Finding harmonic conjugate, Conformal mapping, Mappings of w = z², w = e^z, w = 1/z, w = sin z. (Text 1: Relevant topics from sections 13.3, 13.4, 17.1, 17.2, 17.4)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Complex Integration: Line integrals in the complex plane (Definition & Basic properties), First evaluation method, Second evaluation method, Cauchy’s integral theorem (without proof) on simply connected domain, Independence of path, Cauchy integral theorem on multiply connected domain (without proof), Cauchy Integral formula (without proof). (Text 1: Relevant topics from sections 14.1, 14.2, 14.3)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Taylor series and Maclaurin series, Laurent series (without proof), Singularities and Zeros – Isolated Singularity, Poles, Essential Singularities, Removable singularities, Zeros of Analytic functions – Poles and Zeros, Formulas for Residues, Residue theorem (without proof), Residue Integration- Integral of Rational Functions of cosθ and sinθ. (Text 1: Relevant topics from sections 15.4, 16.1, 16.2, 16.3, 16.4)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect302",
    "code": "PCECT302",
    "dept": "ece",
    "sem": 3,
    "name": "Solid State Devices",
    "shortName": "Solid State Devices",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "13 contact hours",
        "pdf": "",
        "topics": [
          "Review of Semiconductor physics: Equilibrium and steady state conditions, Concept of effective mass and Fermi level, Density of states & Effective density of states, Equilibrium concentration of electrons and holes. Excess carriers in semiconductors: Generation and recombination mechanisms of excess carriers, quasi-Fermi levels. Carrier transport in semiconductors: Drift, conductivity and mobility, variation of mobility with temperature and doping, Hall Effect. Diffusion, Einstein relations, Poisson equations, Continuity equations, Current flow equations, Diffusion length, Gradient of quasi-Fermi level."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "PN junctions: Contact potential, Electrical Field, Potential and Charge distribution at the junction, Biasing and Energy band diagrams, Ideal diode equation. Bipolar junction transistor: Transistor action, Base width modulation, Current components in a BJT, Derivation of current components."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Metal Semiconductor contacts: Electron affinity and work function, Ohmic and Rectifying Contacts, current voltage characteristics. Ideal MOS capacitor: band diagrams at equilibrium, accumulation, depletion and inversion, surface potential, CV characteristics, effects of real surfaces, threshold voltage, body effect. MOSFET- Drain current equation of enhancement type MOSFET (derivation)- linear and saturation region, Drain characteristics, transfer characteristics."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "MOSFET scaling: Need for scaling, constant voltage scaling and constant field scaling. Sub- threshold conduction in MOS. Short channel effects in MOSFETs: Channel length modulation, Drain Induced Barrier Lowering, Velocity Saturation, Threshold Voltage Variations and Hot Carrier Effects. MESFET and FinFET: Structure, operation and advantages."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect303",
    "code": "PCECT303",
    "dept": "ece",
    "sem": 3,
    "name": "Analog Circuits",
    "shortName": "Analog Circuits",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Wave Shaping Circuits: RC differentiating and integrating circuits, Analysis of First order RC low pass and high pass filter for step input -rise time, band width. Diode Clipping and clamping circuits. BJT/MOSFET Biasing: Need for biasing, DC load line, operating point, BJT biasing (CE configuration)– fixed bias & voltage divider bias (Design & analysis). MOSFET biasing,"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "BJT Amplifiers: Design of RC coupled CE amplifier - Small signal analysis of CE amplifier using hybrid- π model (low and mid frequency`). The high- frequency hybrid-π model of BJT, Miller effect, High frequency response f of single stage CE amplifier, short circuit current gain, cut-off frequency β & unity gain bandwidth f . T MOSFET Amplifiers: Design of CS amplifier, Small signal analysis using hybrid- π model (mid frequency only), Small signal voltage gain, input & output impedance, CS stage with current source load and diode connected load. Multistage BJT Amplifiers: Types of multistage amplifiers, Effect of cascading on gain and bandwidth. Small signal voltage gain, input & output impedance of BJT cascode amplifier using hybrid-π model."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Feedback amplifiers: The general feedback structure, Effect of negative feedback on gain, bandwidth, noise reduction and distortion. The four basic feedback topologies, Analysis of discrete BJT circuits in voltage-series and voltage-shunt feedback topologies - voltage gain, input and output impedance. Oscillators: Classification, criterion for oscillation, Wien bridge oscillator, Hartley and Crystal oscillator. (working principle and design equations of the circuits; analysis of Wien bridge oscillator only required)."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Power amplifiers: Classification, Transformer coupled class A power amplifier, push pull class B and class AB power amplifiers, complementary- symmetry class B and Class AB power amplifiers, class C and D power amplifier - efficiency and distortion (no analysis required) Linear Voltage Regulators: Types of voltage regulators- series and shunt - working and design, load & line regulation, short circuit protection and fold back protection."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbect304",
    "code": "PBECT304",
    "dept": "ece",
    "sem": 3,
    "name": "Logic Circuit Design",
    "shortName": "Logic Circuit Design",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to digital circuits: Review of number systems representation- conversions, Arithmetic of Binary number systems, Signed and unsigned numbers, BCD. Boolean algebra: Theorems, sum of product and product of sum - simplification, canonical forms- min term and max term, Simplification of Boolean expressions - Karnaugh map (upto 4 variables), Implementation of Boolean expressions using universal gates."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Combinational logic circuits- Half adder and Full adders, Subtractors, BCD adder, Ripple carry and carry look ahead adders, Decoders, Encoders, Code converters, Comparators, Parity generator, Multiplexers, De-multiplexers, Implementation of Boolean algebra using MUX. Introduction to Verilog HDL – Basic language elements, Basic implementation of logic gates and combinational circuits."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Sequential Circuits: SR Latch, Flip flops - SR, JK, Master-Slave JK, D and T Flip flops. Conversion of Flip flops, Excitation table and characteristic equation. Shift registers-SIPO, SISO, PISO, PIPO and Universal shift registers. Ring and Johnsons counters. Design of Asynchronous, Synchronous and Mod N counters."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Finite state machines - Mealy and Moore models, State graphs, State assignment, State table, State reduction. Logic Families: -Electrical characteristics of logic gates (Noise margin, Fan- in, Fan-out, Propagation delay, Transition time, Power -delay product) -TTL, ECL, CMOS. Circuit description and working of TTL and CMOS inverter, CMOS NAND and CMOS NOR gates."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "gnest305",
    "code": "GNEST305",
    "dept": "ece",
    "sem": 3,
    "name": "Introduction to Artificial Intelligence and Data Science",
    "shortName": "Introduction to Artificial Intelligence and Data Science",
    "type": "Common course",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to AI and Machine Learning: Basics of Machine Learning - types of Machine Learning systems-challenges in ML- Supervised learning model example- regression models- Classification model example- Logistic regression-unsupervised model example- K-means clustering. Artificial Neural Network- Perceptron- Universal Approximation Theorem (statement only)- Multi-Layer Perceptron- Deep Neural Network- demonstration of regression and classification problems using MLP.(Text-2)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Mathematical Foundations of AI and Data science: Role of linear algebra in Data representation and analysis – Matrix decomposition- Singular Value Decomposition (SVD)- Spectral decomposition- Dimensionality reduction technique-Principal Component Analysis (PCA). (Text-1)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Applied Probability and Statistics for AI and Data Science: Basics of probability-random variables and statistical measures - rules in probability- Bayes theorem and its applications- statistical estimation-Maximum Likelihood Estimator (MLE) - statistical summaries- Correlation analysis- linear correlation (direct problems only)- regression analysis- linear regression (using least square method) (Text book 4 )"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Basics of Data Science: Benefits of data science-use of statistics and Machine Learning in Data Science- data science process - applications of Machine Learning in Data Science- modelling process- demonstration of ML applications in data science- Big Data and Data Science. (For visualization the software tools like Tableau, PowerBI, R or Python can be used. For Machine Learning implementation, Python, MATLAB or R can be used.)(Text book-5)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut346",
    "code": "UCHUT346",
    "dept": "ece",
    "sem": 3,
    "name": "Engineering Economics",
    "shortName": "Engineering Economics",
    "type": "Common course",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Basic Economics Concepts - Basic economic problems – Production Possibility Curve – Utility – Law of diminishing marginal utility – Law of Demand - Law of supply – Elasticity - measurement of elasticity and its applications – Equilibrium- Changes in demand and supply and its effects Production function - Law of variable proportion – Economies of Scale – Internal and External Economies – Cobb-Douglas Production Function"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Cost concepts – Social cost, private cost – Explicit and implicit cost – Sunk cost - Opportunity cost - short run cost curves - Revenue concepts Firms and their objectives – Types of firms – Markets - Perfect Competition – Monopoly - Monopolistic Competition - Oligopoly (features and equilibrium of a firm)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Monetary System – Money – Functions - Central Banking –Inflation - Causes and Effects – Measures to Control Inflation - Monetary and Fiscal policies – Deflation Taxation – Direct and Indirect taxes (merits and demerits) - GST National income – Concepts - Circular Flow – Methods of Estimation and Difficulties - Stock Market – Functions- Problems faced by the Indian stock market-Demat Account and Trading Account – Stock market Indicators- SENSEX and NIFTY"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Value Analysis and value Engineering - Cost Value, Exchange Value, Use Value, Esteem Value - Aims, Advantages and Application areas of Value Engineering - Value Engineering Procedure - Break-even Analysis - Cost- Benefit Analysis - Capital Budgeting - Process planning"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut347",
    "code": "UCHUT347",
    "dept": "ece",
    "sem": 3,
    "name": "Engineering Ethics and Sustainable Development",
    "shortName": "Engineering Ethics and Sustainable Development",
    "type": "Common course",
    "credits": null,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Fundamentals of ethics - Personal vs. professional ethics, Civic Virtue, Respect for others, Profession and Professionalism, Ingenuity, diligence and responsibility, Integrity in design, development, and research domains, Plagiarism, a balanced outlook on law - challenges - case studies, Technology and digital revolution-Data, information, and knowledge, Cybertrust and cybersecurity, Data collection & management, High technologies: connecting people and places-accessibility and social impacts, Managing conflict, Collective bargaining, Confidentiality, Role of confidentiality in moral integrity, Codes of Ethics. Basic concepts in Gender Studies - sex, gender, sexuality, gender spectrum: beyond the binary, gender identity, gender expression, gender stereotypes, Gender disparity and discrimination in education, employment and everyday life, History of women in Science & Technology, Gendered technologies & innovations, Ethical values and practices in connection with gender - equity, diversity & gender justice, Gender policy and women/transgender empowerment initiatives."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Environmental Ethics: Definition, importance and historical development of environmental ethics, key philosophical theories (anthropocentrism, biocentrism, ecocentrism). Sustainable Engineering Principles: Definition and scope, triple bottom line (economic, social and environmental sustainability), life cycle analysis and sustainability metrics. Ecosystems and Biodiversity: Basics of ecosystems and their functions, Importance of biodiversity and its conservation, Human impact on ecosystems and biodiversity loss, An overview of various ecosystems in Kerala/India, and its significance. Landscape and Urban Ecology: Principles of landscape ecology, Urbanization and its environmental impact, Sustainable urban planning and green infrastructure."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Hydrology and Water Management: Basics of hydrology and water cycle, Water scarcity and pollution issues, Sustainable water management practices, Environmental flow, disruptions and disasters. Zero Waste Concepts and Practices: Definition of zero waste and its principles, Strategies for waste reduction, reuse, reduce and recycling, Case studies of successful zero waste initiatives. Circular Economy and Degrowth: Introduction to the circular economy model, Differences between linear and circular economies, degrowth principles, Strategies for implementing circular economy practices and degrowth principles in engineering. Mobility and Sustainable Transportation: Impacts of transportation on the environment and climate, Basic tenets of a Sustainable Transportation design, Sustainable urban mobility solutions, Integrated mobility systems, E-Mobility, Existing and upcoming models of sustainable mobility solutions."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Renewable Energy and Sustainable Technologies: Overview of renewable energy sources (solar, wind, hydro, biomass), Sustainable technologies in energy production and consumption, Challenges and opportunities in renewable energy adoption. Climate Change and Engineering Solutions: Basics of climate change science, Impact of climate change on natural and human systems, Kerala/India and the Climate crisis, Engineering solutions to mitigate, adapt and build resilience to climate change. Environmental Policies and Regulations: Overview of key environmental policies and regulations (national and international), Role of engineers in policy implementation and compliance, Ethical considerations in environmental policy-making. Case Studies and Future Directions: Analysis of real-world case studies, Emerging trends and future directions in environmental ethics and sustainability, Discussion on the role of engineers in promoting a sustainable future. Sl. No. Item Particulars Group/I ndividua l (G/I) Marks 1 Reflective Journal Weekly entries reflecting on what was learned, personal insights, and how it can be applied to local contexts. I 5 2 Micro project (Detailed documentation of the project, including methodologies, findings, and reflections) 1 a) Perform an Engineering Ethics Case Study analysis and prepare a report 1 b) Conduct a literature survey on ‘Code of Ethics for Engineers’ and prepare a sample code of ethics G 8 2. Listen to a TED talk on a Gender-related topic, do a literature survey on that topic and make a report citing the relevant papers with a specific analysis of the Kerala context G 5 3. Undertake a project study based on the concepts of sustainable development* - Module II, Module III & Module IV G 12 3 Activities 2. One activity* each from Module II, Module III & Module IV G 15 4 Final Presentation A comprehensive presentation summarising the key takeaways from the course, personal reflections, and proposed future actions based on the learnings. G 5 Total Marks 50"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcecl307",
    "code": "PCECL307",
    "dept": "ece",
    "sem": 3,
    "name": "Analog Circuits Lab",
    "shortName": "Analog Circuits Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "Part A – List of Experiments using discrete components (Any Six experiments mandatory)",
      "1 RC Integrating and Differentiating Circuits – (Transient analysis with different inputs and frequency response)",
      "2 Diode Clipping and Clamping Circuits (Transient and transfer characteristics)",
      "3 CE amplifier – Design for a specific voltage gain and plot frequency response characteristics",
      "4 CS MOSFET amplifier - Design for a specific voltage gain and plot frequency response characteristics",
      "5 Cascaded amplifier (CE – CE) - Design for a specific voltage gain and plot frequency response characteristics",
      "6 Cascode amplifier - Design for a specific voltage gain and plot frequency response characteristics",
      "7 Feedback amplifiers (current series & voltage series) - Design for a specific voltage gain and plot frequency response characteristics",
      "8 RC oscillators – RC phase shift or wien bridge oscillator",
      "9 Power amplifiers (Transformer less) – Class B & Class AB",
      "10 Transistor series voltage regulator – Design for a specific output voltage with & without short circuit protection (plot load & line regulation characteristics).",
      "Part B – Simulation Experiments (Any Six experiments mandatory) The experiments shall be conducted using Open-Source Tools such as QUCS, KiCad, LT SPICE, or variants of SPICE tools.",
      "1 RC Integrating and Differentiating Circuits – (Transient analysis with different inputs and frequency response)",
      "2 Diode Clipping and Clamping Circuits (Transient and transfer characteristics)",
      "3 CE amplifier – Design for a specific voltage gain and plot frequency response characteristics",
      "4 CS MOSFET amplifier - Design for a specific voltage gain and plot frequency response characteristics",
      "5 Cascaded amplifier (CE – CE) - Design for a specific voltage gain and plot frequency response characteristics",
      "6 Cascode amplifier - Design for a specific voltage gain and plot frequency response characteristics",
      "7 Feedback amplifiers (current series & voltage series) - Design for a specific voltage gain and plot frequency response characteristics",
      "8 RC oscillators – RC phase shift or wien bridge oscillator",
      "9 Power amplifiers (Transformer less) – Class B & Class AB",
      "10 Transistor series voltage regulator – Design for a specific output voltage with & without short circuit protection (plot load & line regulation characteristics)."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcecl308",
    "code": "PCECL308",
    "dept": "ece",
    "sem": 3,
    "name": "Logic Circuit Design Laboratory",
    "shortName": "Logic Circuit Design Laboratory",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "Part A – List of Experiments using digital components (Any Six experiments mandatory)",
      "1 Realization of functions using basic and universal gates (SOP and POS forms).",
      "2 Design and Realization of half/full adder and subtractor using basic gates and universal gates.",
      "3 4 bit adder/subtractor and BCD adder using 7483",
      "4 Study of Flip Flops : S-R, D, T, JK and Master slave JK FF using NAND gates",
      "5 Asynchronous Counter : 3 bit up/down counter, Realization of Mod N Counter",
      "6 Synchronous Counter: Realization of 4-bit up/down counter, Realization of Mod-N counters",
      "7 Ring counter and Johnson Counter.",
      "8 Realization of counters using IC’s (7490, 7492, 7493).",
      "9 Realization of combinational circuits using MUX & DEMUX, using ICs (74150, 74154)",
      "10 Sequence Generator / Detector",
      "Part B – Simulation Experiments (Any Six experiments mandatory) The experiments shall be conducted using Verilog and implementation using small FPGA",
      "1 Experiment 1: Realization of Logic Gates and Familiarization of FPGAs",
      "(a) Familiarization of a small FPGA board and its ports and interface. (b) Create the .pcf files for your FPGA board. (c) Familiarization of the basic syntax of verilog Development of verilog modules for basic gates, synthesis and implementation in the above FPGA to verify the truth tables. (e) Verify the universality and non associativity of NAND and NOR gates by uploading the corresponding verilog files to the FPGA boards.",
      "2 Experiment 2: Adders in Verilog (a) Development of verilog modules for half adder in any of the 3 modeling styles (b) Development of verilog modules for full adder in structural modeling using half adder.",
      "3 Experiment 3: Mux and Demux in Verilog (a) Development of verilog modules for a 4x1 MUX. (b) Development of verilog modules for a 1x4 DEMUX.",
      "4 Experiment 4: Flipflops and counters (a) Development of verilog modules for SR, JK and D flipflops. (b) Development of verilog modules for a binary decade/Johnson/Ring counters",
      "5 Experiment 5. Multiplexer and Logic Implementation in FPGA (a) Make a gate level design of an 8 : 1 multiplexer, write to FPGA and test its functionality. (b) Use the above module to realize any logic function",
      "6 Experiment 6. Flip-Flops and their Conversion in FPGA (a) Make gate level designs of J-K, J-K master-slave, T and D flip-flops, implement and test them on the FPGA board. (b) Implement and test the conversions such as T to D, D to T, J-K to T and J-K to D",
      "7 Experiment 7: Asynchronous and Synchronous Counters in FPGA (a) Make a design of a 4-bit up down ripple counter using T-flip-flops in the previous experiment, implement and test them on the FPGA board. (b) Make a design of a 4-bit up down synchronous counter using T-flip-lops in the previous experiment, implement and test them on the FPGA board.",
      "8 Experiment 8: Universal Shift Register in FPGA (a) Make a design of a 4-bit universal shift register using D-flip-flops in the previous experiment, implement and test them on the FPGA board. (b) Implement ring and Johnson counters with it.",
      "9 Experiment 9. BCD to Seven Segment Decoder in FPGA (a) Make a gate level design of a seven segment decoder, write to FPGA and test its functionality. (b) Test it with switches and seven segment display. Use ouput ports for connection to the display.",
      "Preparation/Pre-Lab Work experiments, Viva and Timely completion of Lab Reports / Record (Continuous Assessment) Internal Examination Total",
      "25 20 50",
      "Procedure/ Preparatory work/Design/ Algorithm Conduct of experiment/ Execution of work/ troubleshooting/ Programming Result with valid inference/ Quality of Output Viva voce Record Total",
      "10 15 10 10 5 50"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "gbmat401",
    "code": "GBMAT401",
    "dept": "ece",
    "sem": 4,
    "name": "Mathematics for Electrical Science – 4",
    "shortName": "Mathematics for Electrical Science – 4",
    "type": "Common course",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Random variables, Discrete random variables and their probability distributions, Cumulative distribution function, Expectation, Mean and variance, Binomial distribution, Poisson distribution, Poisson distribution as a limit of the binomial distribution, Joint pmf of two discrete random variables, Marginal pmf, Independent random variables, Expected value of a function of two discrete variables. [Text 1: Relevant topics from sections 3.1 to 3.4, 3.6, 5.1, 5.2]"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Continuous random variables and their probability distributions, Cumulative distribution function, Expectation, Mean and variance, Uniform, Normal and Exponential distributions, Joint pdf of two Continuous random variables, Marginal pdf, Independent random variables, Expectation value of a function of two continuous variables. [Text 1: Relevant topics from sections 3.1, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2]"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Confidence Intervals, Confidence Level, Confidence Intervals and One-side confidence intervals for a Population Mean for large and small samples (normal distribution and t-distribution), Hypotheses and Test Procedures, Type I and Type II error, z Tests for Hypotheses about a Population Mean (for large sample), t Test for Hypotheses about a Population Mean (for small sample), Tests concerning a population proportion for large and small samples. [Text 1: Relevant topics from 7.1, 7.2, 7.3, 8.1, 8.2, 8.3, 8.4]"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Random process concept, classification of process, Methods of Description of Random process, Special classes, Average Values of Random Process, Stationarity- SSS, WSS, Autocorrelation functions and its properties, Ergodicity, Mean-Ergodic Process, Mean-Ergodic Theorem, Correlation Ergodic Process, Distribution Ergodic Process. [Text 2: Relevant topics from Chapter 6]"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect402",
    "code": "PCECT402",
    "dept": "ece",
    "sem": 4,
    "name": "Signals and Systems",
    "shortName": "Signals and Systems",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to signals and systems: Continuous time and discrete time signals - Elementary signals, Classification of signals, Basic signal operations. Continuous time and discrete time systems – Representation and Classification (memory, causal, stable, linear, time-invariant, invertible) Convolution integral and convolution sum operations. Continuous time and discrete time LTI systems-Stability and causality of LTI systems."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Frequency domain representation of continuous time signals: Continuous time Fourier series - Exponential Fourier series representation of periodic signals. Continuous time Fourier transform - Convergence and Gibbs phenomenon, Continuous time Fourier transform of standard signals, Properties of Continuous time Fourier transform, Inverse Transform. Bilateral Laplace Transform, Concept of ROC, Relation of Laplace transform to Fourier Transform."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Sampling of continuous time signals to discrete signals and frequency domain representation of discrete time signals: Conversion of continuous time signal to discrete time signal, Sampling theorem for low pass signals, Nyquist criteria, Aliasing. Discrete time Fourier series for discrete periodic signals. Discrete time Fourier transform (DTFT)-Convergence condition, DTFT of standard signals, Properties of DTFT, Inverse transform. Z transform- ROC, Properties (Proof not needed), Inverse transform, Relation between DTFT and Z-Transform."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Analysis of LTI systems using Transforms Concept of transfer function-Frequency response, Magnitude response and phase response. Analysis of Continuous time LTI systems using Laplace and Fourier transforms. Analysis of discrete time LTI systems using DTFT and Z transforms, Stability and causality using Z transform."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect403",
    "code": "PCECT403",
    "dept": "ece",
    "sem": 4,
    "name": "Linear Integrated Circuits",
    "shortName": "Linear Integrated Circuits",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Differential Amplifiers: Differential amplifier configurations using BJT, DC Analysis - transfer characteristics; AC analysis - differential and common mode gains, CMRR, input and output resistance, voltage gain, constant current bias, constant current source. Concept of current mirror: two-transistor current mirror, Wilson and Widlar current mirrors. Operational amplifiers (Op Amps): The 741 Op Amp, Block diagram, Ideal Op Amp parameters, typical parameter values for 741, equivalent circuit, open loop configurations, voltage transfer curve, frequency response curve."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Op Amp with negative feedback: General concept of Voltage Series, Voltage Shunt, Current Series and Current Shunt negative feedback, Op Amp circuits with Voltage Series and Voltage Shunt feedback, Virtual ground concept. Analysis of inverting and non-inverting amplifier for closed loop gain, Input Resistance and Output Resistance. Op Amp applications: Summer, Voltage Follower, Differential and Instrumentation Amplifiers, Voltage to Current and Current to Voltage converters, Integrator, Differentiator, Precision Rectifiers, Comparators, Schmitt Triggers, Log and Antilog amplifiers. Differential Amplifiers: Differential amplifier configurations using BJT, DC Analysis - transfer characteristics; AC analysis - differential and common mode gains, CMRR, input and output resistance, voltage gain, constant current bias, constant current source. Concept of current mirror: two-transistor current mirror, Wilson and Widlar current mirrors."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Oscillators and Multivibrators: Phase Shift and Wien-bridge Oscillators, Triangular and Sawtooth waveform generators, Astable and Monostable multivibrators. Active filters: Comparison with passive filters, First and Second order Low pass, High pass, Band pass and Band Reject active filters, State Variable filters. Voltage Regulators: Fixed and Adjustable voltage regulators, IC 723 – Low voltage and High voltage configurations, Current boosting, Current limiting, Short circuit and Fold-back protection."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Timer and VCO: Timer IC 555 - Functional diagram, Astable and monostable operations, Basic concepts of Voltage Controlled Oscillator and application of VCO IC LM566. Phase Locked Loop: Basic building block, Operation, Closed loop analysis, Lock and capture range, Applications of PLL, PLL IC565. Data Converters: Digital to Analog converters, Specifications, Weighted resistor type and R-2R Ladder type. Analog to Digital Converters: Specifications, Flash type and Successive approximation type."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbect404",
    "code": "PBECT404",
    "dept": "ece",
    "sem": 4,
    "name": "Microcontrollers",
    "shortName": "Microcontrollers",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Microcontroller Architecture – General internal architecture, Address bus, Data bus, control bus. The Microcontroller 8051: Features of 8051 microcontroller, Block diagram of 8051- program status word (PSW), accumulator, program counter. Memory organization – RAM & ROM, register banks and stack, Special Function Registers (SFRs), I/O port organization, Interrupts."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Instruction Set of 8051 & Addressing modes: Classification of instruction set - Data transfer group, arithmetic group, logical group, branching group. Addressing modes - Types. Accessing the data from internal and external memory."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Programming 8051 Using Assembly Language: Introduction to 8051 assembly language programming. Data types & directives, Concept of subroutine. Software delay programming. Programming 8051 Using Embedded C Language: Introduction to embedded C – advantages."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Timer / Counter in 8051: Timer registers - Timer0, Timer1. Configuration of timer registers. Timer mode programming. Counter mode. Serial Communication in 8051: Serial communication – modes and protocols, RS-232 pin configuration and connection. Serial port programming – transmitting and receiving. Programming the interrupts: Use external, timer and serial port interrupts. Interrupt priority settings."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect411",
    "code": "PEECT411",
    "dept": "ece",
    "sem": 4,
    "name": "Instrumentation",
    "shortName": "Instrumentation",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to measuring instruments Generalized Configurations and Functional elements of Instrumentation systems, Need for Measurement Systems, Classification of Types of Measuring instruments. Static and Dynamic characteristics of measuring instruments."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Sensors and Transducers Classification and selection criteria of Transducers Principles of operation, construction, theory, advantages and disadvantages, applications of Resistive Transducers: Potentiometers, strain gauges, (metallic and semi-conductor type), Resistance Thermometer, Thermistors. Inductive Transducers: LVDT (Linear variable differential transformer). Capacitive Transducers: various capacitive transducers based upon familiar equation of capacitance (capacitive microphone)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Electronic Measuring Instruments Digital storage oscilloscope, Working principle and applications of waveform analyser, digital frequency meter, harmonic distortion meter, harmonic analyser, spectrum analyser and logic state analyser IEEE - 488 General Purpose Interface Bus (GPIB) Instruments with application. EMI, Grounding and Shielding"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "PLC Programming Basic PLC Programming: Programming ON/OFF Inputs, Creating Ladder diagrams, Register Basics, PLC Timers and Counters, PLC Arithmetic functions, Number comparison functions, Data handling Functions: Skip function and applications; master control relay function and applications; jump with non-return and return; data table, register and other move functions, PLC functions with BITS."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect412",
    "code": "PEECT412",
    "dept": "ece",
    "sem": 4,
    "name": "Power Electronics",
    "shortName": "Power Electronics",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction: Scope and applications of Power Electronics, Properties of ideal switch. Structure and static characteristics: Power diodes, Power BJT, Power MOSFET & IGBT – comparison. Basic principles of wide band gap devices – SiC & GaN. Safe Operating Area: Power BJT, Power MOSFET & IGBT. Drive Circuits: Power BJT and Power MOSFET (any two example circuits – no analysis)."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "SCR: Structure, two transistor analogy, static characteristics. Rectifiers: Three phase diode bridge rectifiers, Single phase half- controlled rectifier with R load – Single phase fully controlled bridge rectifier (continuous conduction) – output voltage equation. Principle of three phase half wave controlled rectifier– (average output voltage equation for continuous load current) – related simple problems (1-phase & 3-phase)."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "DC – DC Switch Mode Converters: Buck, Boost and Buck-boost DC- DC converters. Waveforms and expression of DC-DC converters for output voltage, voltage and current ripple under continuous conduction mode. Isolated converters: Flyback, Forward, Push Pull, Half bridge and Full bridge converters – Waveforms and governing equations."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "DC-AC Switch Mode Inverters: Inverter topologies, Driven Inverters: Push-Pull, Half bridge and Full bridge configurations, Single phase PWM inverters (Single pulse width and sinusoidal pulse width modulation) – rms output voltage equation and output voltage waveforms."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect413",
    "code": "PEECT413",
    "dept": "ece",
    "sem": 4,
    "name": "Machine Learning",
    "shortName": "Machine Learning",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Review: supervised, unsupervised machine learning techniques, dimensionality reduction techniques-PCA, SVD Instance-Based vs Model-Based Learning, Machine Learning models, Hyper parameters, regularization, Training - Batch and Online Learning, Challenges of Machine Learning: Data Issues-Quality, Relevancy, Over fitting, under fitting. Bias, variance, Performance metrics: Accuracy Recall, Precision, ROC curve"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Regression: linear regression, logistic regression error functions in regression, MSE, L1, L2, Cross entropy multivariate regression. Classification: Naive Bayes classifier, Support Vector machines, Decision trees -random forests, Ensemble methods: boosting, bagging."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "7 contact hours",
        "pdf": "",
        "topics": [
          "Unsupervised learning: Clustering-K-means, High, Hierarchical clustering, criterion functions for clustering, proximity measures, Euclidean, Manhattan, Minkowski Distances, Cosine Similarity. Reinforcement Learning: Agent based learning, Q-learning, Introduction to HMM models"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Artificial Neural Networks: Biological Neuron, Perceptron, Training, limitations, XOR problem, Multilayer perceptron, Gradient based learning, stochastic gradient descent, Activation Functions-Sigmoid, ReLU, tanh. Back propagation- Chain rule, Regularization- L1, L2,"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect414",
    "code": "PEECT414",
    "dept": "ece",
    "sem": 4,
    "name": "Object Oriented Programming",
    "shortName": "Object Oriented Programming",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "7 contact hours",
        "pdf": "",
        "topics": [
          "Introduction: Approaches to Software Design - Functional Oriented Design, Object Oriented Design, Case Study of Automated Fire Alarm System. Introduction to Java - Java Buzzwords, Java program structure, Java compiler, Bytecode, Java Virtual Machine (JVM), Comments, Lexical Issues."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Core Java Fundamentals: Primitive Data types - Integers, Floating Point Types, Characters, Boolean. Literals, Variables, Type Conversion and Casting, Arrays, Strings- String Handling functions. Operators - Arithmetic Operators, Bitwise Operators, Relational Operators, Boolean Logical Operators, Assignment Operator, Conditional (Ternary) Operator, Operator Precedence. Control Statements - Selection Statements, Iteration Statements and Jump Statements. Object Oriented Programming in Java - Class Fundamentals, Declaring Objects, Object Reference, Access Control, Introduction to Methods, Constructors, this Keyword, Method Overloading. Inheritance - Super Class, Sub Class, The Keyword super, protected Members, Method Overriding."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "More features of Java: Packages - Defining Package, CLASSPATH, Importing Packages. Exception Handling - Checked Exceptions, Unchecked Exceptions, try Block and catch Clause, Multiple catch Clauses, Nested try Statements, throw, throws and finally. Input/output - I/O Basics, Reading Console Input, Writing Console Output, Print Writer Class, Working with Files."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Advanced features of Java: Swings fundamentals - Swing Key Features, Model View Controller (MVC), Swing Controls, Components and Containers, Swing Packages, Event Handling in Swings, Swing Layout Managers, Exploring Swings –JFrame, JLabel, The Swing Buttons, JtextField.. Java DataBase Connectivity (JDBC) - JDBC overview, Creating and Executing Queries – create table, delete, insert, select."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect416",
    "code": "PEECT416",
    "dept": "ece",
    "sem": 4,
    "name": "Digital System Design",
    "shortName": "Digital System Design",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Clocked Synchronous Networks, Analysis of Clocked Synchronous Sequential Networks (CSSN), Modeling of CSSN, State assignment and reduction, Design of CSSN."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "ASM Chart and its realization. Asynchronous Sequential Circuits, Analysis of Asynchronous Sequential Circuits (ASC), Flow table reduction, Races in ASC, State assignment problem and the transition table."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Hazards – static and dynamic hazards in combinational networks, Essential Hazards, Design of Hazard free circuits, Data synchronizers, Mixed operating mode asynchronous circuits, Practical issues- clock skew and jitter, Synchronous and asynchronous inputs. Faults: Fault table method – path sensitization method – Boolean difference method."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "VLSI Design flow: Design entry: Schematic, Data types and objects, different modelling styles in VHDL - Dataflow, Behavioural and Structural Modelling. VHDL constructs and codes for combinational and sequential circuits."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect415",
    "code": "PEECT415",
    "dept": "ece",
    "sem": 4,
    "name": "Digital Systems and VLSI Design",
    "shortName": "Digital Systems and VLSI Design",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Clocked Synchronous Networks, Analysis of Clocked Synchronous Sequential Networks (CSSN), Mealy machine, Moore machine, Modelling of CSSN, State assignment and reduction, Design of CSSN, ASM Chart and its realization."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Asynchronous Sequential Circuits, Analysis of Asynchronous Sequential Circuits (ASC), Flow table reduction, Races in ASC, State assignment problem and the transition table, Design of Asynchronous Sequential Circuits, Design of ALU."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Hazards – static and dynamic hazards in combinational networks, Essential Hazards, Design of Hazard free circuits, Data synchronizers, Mixed operating mode asynchronous circuits, Practical issues- clock skew and jitter, Synchronous and asynchronous inputs, Flip-Flops and Simple Flip- Flop Applications, switch debouncer. Faults, Fault table method – path sensitization method – Boolean difference method, Kohavi algorithm, Automatic test pattern generation – Built in Self-Test (BIST)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "VLSI Design flow: Design entry: Schematic, FSM & HDL, VHDL Hardware Description Language, VHDL Modules, VHDL Processes, Different modeling styles in VHDL, Data types and operators, Objects, Dataflow, Behavioral and Structural Modeling, Synthesis, Simulation. VHDL constructs and codes for combinational and sequential circuits."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut346",
    "code": "UCHUT346",
    "dept": "ece",
    "sem": 4,
    "name": "Economics for Engineers",
    "shortName": "Economics for Engineers",
    "type": "Common course",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Basic Economics Concepts - Basic economic problems – Production Possibility Curve – Utility – Law of diminishing marginal utility – Law of Demand - Law of supply – Elasticity - measurement of elasticity and its applications – Equilibrium- Changes in demand and supply and its effects Production function - Law of variable proportion – Economies of Scale – Internal and External Economies – Cobb-Douglas Production Function"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Cost concepts – Social cost, private cost – Explicit and implicit cost – Sunk cost - Opportunity cost - short run cost curves - Revenue concepts Firms and their objectives – Types of firms – Markets - Perfect Competition – Monopoly - Monopolistic Competition - Oligopoly (features and equilibrium of a firm)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Monetary System – Money – Functions - Central Banking –Inflation - Causes and Effects – Measures to Control Inflation - Monetary and Fiscal policies – Deflation Taxation – Direct and Indirect taxes (merits and demerits) - GST National income – Concepts - Circular Flow – Methods of Estimation and Difficulties - Stock Market – Functions- Problems faced by the Indian stock market-Demat Account and Trading Account – Stock market Indicators- SENSEX and NIFTY"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Value Analysis and value Engineering - Cost Value, Exchange Value, Use Value, Esteem Value - Aims, Advantages and Application areas of Value Engineering - Value Engineering Procedure - Break-even Analysis - Cost-Benefit Analysis - Capital Budgeting - Process planning"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "uchut347",
    "code": "UCHUT347",
    "dept": "ece",
    "sem": 4,
    "name": "Engineering Ethics and Sustainable Development",
    "shortName": "Engineering Ethics and Sustainable Development",
    "type": "Common course",
    "credits": null,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Fundamentals of ethics - Personal vs. professional ethics, Civic Virtue, Respect for others, Profession and Professionalism, Ingenuity, diligence and responsibility, Integrity in design, development, and research domains, Plagiarism, a balanced outlook on law - challenges - case studies, Technology and digital revolution-Data, information, and knowledge, Cybertrust and cybersecurity, Data collection & management, High technologies: connecting people and places-accessibility and social impacts, Managing conflict, Collective bargaining, Confidentiality, Role of confidentiality in moral integrity, Codes of Ethics. Basic concepts in Gender Studies - sex, gender, sexuality, gender spectrum: beyond the binary, gender identity, gender expression, gender stereotypes, Gender disparity and discrimination in education, employment and everyday life, History of women in Science & Technology, Gendered technologies & innovations, Ethical values and practices in connection with gender - equity, diversity & gender justice, Gender policy and women/transgender empowerment initiatives."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Environmental Ethics: Definition, importance and historical development of environmental ethics, key philosophical theories (anthropocentrism, biocentrism, ecocentrism). Sustainable Engineering Principles: Definition and scope, triple bottom line (economic, social and environmental sustainability), life cycle analysis and sustainability metrics. Ecosystems and Biodiversity: Basics of ecosystems and their functions, Importance of biodiversity and its conservation, Human impact on ecosystems and biodiversity loss, An overview of various ecosystems in Kerala/India, and its significance. Landscape and Urban Ecology: Principles of landscape ecology, Urbanization and its environmental impact, Sustainable urban planning and green infrastructure."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Hydrology and Water Management: Basics of hydrology and water cycle, Water scarcity and pollution issues, Sustainable water management practices, Environmental flow, disruptions and disasters. Zero Waste Concepts and Practices: Definition of zero waste and its principles, Strategies for waste reduction, reuse, reduce and recycling, Case studies of successful zero waste initiatives. Circular Economy and Degrowth: Introduction to the circular economy model, Differences between linear and circular economies, degrowth principles, Strategies for implementing circular economy practices and degrowth principles in engineering. Mobility and Sustainable Transportation: Impacts of transportation on the environment and climate, Basic tenets of a Sustainable Transportation design, Sustainable urban mobility solutions, Integrated mobility systems, E-Mobility, Existing and upcoming models of sustainable mobility solutions."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "Renewable Energy and Sustainable Technologies: Overview of renewable energy sources (solar, wind, hydro, biomass), Sustainable technologies in energy production and consumption, Challenges and opportunities in renewable energy adoption. Climate Change and Engineering Solutions: Basics of climate change science, Impact of climate change on natural and human systems, Kerala/India and the Climate crisis, Engineering solutions to mitigate, adapt and build resilience to climate change. Environmental Policies and Regulations: Overview of key environmental policies and regulations (national and international), Role of engineers in policy implementation and compliance, Ethical considerations in environmental policy-making. Case Studies and Future Directions: Analysis of real-world case studies, Emerging trends and future directions in environmental ethics and sustainability, Discussion on the role of engineers in promoting a sustainable future. Sl. No. Item Particulars Group/I ndividua l (G/I) Marks 1 Reflective Journal Weekly entries reflecting on what was learned, personal insights, and how it can be applied to local contexts. I 5 2 Micro project (Detailed documentation of the project, including methodologies, findings, and reflections) 1 a) Perform an Engineering Ethics Case Study analysis and prepare a report 1 b) Conduct a literature survey on ‘Code of Ethics for Engineers’ and prepare a sample code of ethics G 8 2. Listen to a TED talk on a Gender-related topic, do a literature survey on that topic and make a report citing the relevant papers with a specific analysis of the Kerala context G 5 3. Undertake a project study based on the concepts of sustainable development* - Module II, Module III & Module IV G 12 3 Activities 2. One activity* each from Module II, Module III & Module IV G 15 4 Final Presentation A comprehensive presentation summarising the key takeaways from the course, personal reflections, and proposed future actions based on the learnings. G 5 Total Marks 50"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcecl407",
    "code": "PCECL407",
    "dept": "ece",
    "sem": 4,
    "name": "Linear Integrated Circuits Lab",
    "shortName": "Linear Integrated Circuits Lab",
    "type": "Lab",
    "credits": null,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "1 Familiarization of Operational amplifiers - Inverting and Non inverting amplifiers, Integrator, Differentiator - frequency response, Adder, Comparators",
      "2 Measurement of Op-Amp parameters",
      "3 Difference Amplifier and Instrumentation amplifier",
      "4 Schmitt trigger circuit",
      "5 Astable and Monostable multivibrators",
      "6 Waveform generators using Op Amps - Triangular and Sawtooth",
      "7 Wien bridge oscillator - without & with amplitude stabilization",
      "8 RC Phase shift Oscillator",
      "9 Active first and second order filters (LPF, HPF, BPF and BRF)",
      "10 Active Notch filter to eliminate the 50Hz power line frequency",
      "11 Precision rectifiers",
      "1 Astable and Monostable multivibrator using Timer IC NE555",
      "2 DC power supply using IC 723: Low voltage and high voltage configurations, Short circuit and Fold-back protection.",
      "3 A/D converters- counter ramp and flash type.",
      "4 D/A Converters - R-2R ladder circuit",
      "5 Study of PLL IC: free running, frequency lock range and capture range",
      "1 Simulation of any three circuits from experiments 3, 5, 6, 7, 8, 9, 10 and 11 of section I",
      "2 Simulation of experiments 3 or 4 from section II"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcecl408",
    "code": "PCECL408",
    "dept": "ece",
    "sem": 4,
    "name": "Microcontroller Lab",
    "shortName": "Microcontroller Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "PART A – Data manipulation experiments using Assembly language(Min 4 has to be completed)",
      "1 Multiplication of two 16-bit numbers.",
      "2 Largest/smallest from a series.",
      "3 Sorting (Ascending/Descending) of data.",
      "4 Matrix addition.",
      "5 LCM and HCF of two 8-bit numbers.",
      "6 Code conversion – Hex to Decimal/ASCII to Decimal and vice versa.",
      "PART B - Interface to Microcontroller Assembly/C language (Min 3 has to be completed)",
      "1 Time delay generation and relay interface.",
      "2 Display (LED/Seven segments/LCD) and keyboard interface.",
      "3 ADC interface.",
      "4 DAC interface with waveform generation.",
      "5 Stepper motor and DC motor interface.",
      "PART C - Interface with Advanced Microcontroller using C language (Min 3 has to be completed)",
      "1 PWM generation for DC motor control.",
      "2 Object/Visitor Counter.",
      "3 UART interface to Bluetooth.",
      "4 SPI/I2C interface to display.",
      "5 Real-time clock."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect501",
    "code": "PCECT501",
    "dept": "ece",
    "sem": 5,
    "name": "Electromagnetics",
    "shortName": "Electromagnetics",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Review of coordinate system-Rectangular, cylindrical and spherical coordinate systems. Review of vector calculus- curl, divergence gradient. Review of Coulomb’s law, Gauss’s law and Ampere’s current law. Derivation of capacitance and inductance of two wire transmission line and coaxial cable. Magnetic scalar and vector potential. Poisson and Laplace equations, Determination of voltage and electric field using Laplace and Poisson’s equation."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Maxwell’s equation from fundamental laws. Boundary condition of electric field and magnetic field from Maxwell’s equations. Solution to wave equation Propagation of plane EM wave in perfect dielectric, lossy medium, good conductor, skin depth. Polarization of waves."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Reflection and refraction of plane electromagnetic waves at boundaries for normal & oblique incidence (parallel and perpendicular polarization), Snell’s law of refraction, Brewster angle. Power density of EM wave, Poynting vector theorem."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Transmission line as circuit elements (L and C). Transmission line equations and characteristic impedance. Reflection coefficient and VSWR. Derivation of input impedance of transmission line. Calculation of line impedance and VSWR using smith chart. The hollow rectangular waveguide –TE and TM wave-dominant mode, group velocity and phase velocity –derivation and simple problems only."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect502",
    "code": "PCECT502",
    "dept": "ece",
    "sem": 5,
    "name": "Analog and Digital Communication",
    "shortName": "Analog and Digital Communication",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Block diagram of a communication system. Need for modulation. Amplitude modulation, Equation and spectrum of AM signal, DSB-SC, SSB -pilot carrier and Vestigial sideband systems. Angle modulation: Narrow and wide band FM and their spectra, relationship between FM and PM, Carson’s rule, pre-emphasis and de-emphasis filtering. Comparison of AM and FM, Block diagram of FM receiver. Superheterodyne receivers- Characteristics of receivers –image frequency. Noise: external, internal, White noise."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Sampling and Quantization, SQNR for uniform quantization, Companding Pulse code modulation, Transmitter and receiver. DPCM transmitter and receiver. Delta modulation, Slope overload, Line codes."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Baseband data transmission of digital data through AWGN channel, Mathematical model of ISI, Nyquist criterion for zero ISI, Signal modelling for ISI, Raised cosine spectrum, Equalization,Zero forcing Equaliser. Geometric representation of Signals-Gram-Schmitt procedure, Signal space. Vector model of AWGN channel. Matched filter and correlation receivers, MAP receiver, Maximum likelihood receiver."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Digital band pass modulation schemes-BPSK system and signal constellation. BPSK transmitter and receiver. QPSK system and Signal constellations. BER analysis of BPSK and QPSK in erfc. Plots of BER Vs SNR. QPSK transmitter and receiver. Quadrature amplitude modulation and signal constellation."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect503",
    "code": "PCECT503",
    "dept": "ece",
    "sem": 5,
    "name": "Control Systems",
    "shortName": "Control Systems",
    "type": "Core",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Introduction: Basic Components of Control Systems, Open-Loop and Closed-Loop Control Systems with examples. Mathematical modelling of control systems: Electrical Systems and Mechanical translational systems. Transfer Function: Block diagram reduction techniques, Signal flow graph, Mason’s gain formula."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Time Domain Analysis of Control Systems: Standard Test signals, Time response of first order systems (unit impulse, step and ramp inputs) and second order systems (step input only). Time response of undamped, under damped, critically damped second order system to unit step signal, Time domain specifications for a second order underdamped system, Steady state error and static error coefficients."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "12 contact hours",
        "pdf": "",
        "topics": [
          "Stability of linear control systems: Concept of BIBO stability, absolute stability, Routh Hurwitz Criterion. Root Locus Techniques: Introduction, properties and its construction. Frequency domain analysis: Frequency domain specifications Relative stability: gain margin and phase margin. Stability analysis using Bode plot and Nyquist stability criterion. P, PI & PID controllers: Introduction. Design of Compensators: Need for compensators, lag and lead compensators using Bode plots(only design steps)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "State Variable Analysis of Linear Systems: State variables, state equations, state variable representation of electrical systems. Transfer function from State equation, Solutions of the state equations, state transition matrix, Controllability and observability - Kalman’s Test."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbect504",
    "code": "PBECT504",
    "dept": "ece",
    "sem": 5,
    "name": "Digital Signal Processing",
    "shortName": "Digital Signal Processing",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Review of sampling, Z-Transform and DTFT The Discrete Fourier Transform: DFT as a linear transformation (Matrix Relation), IDFT, Properties of DFT and examples (proof not necessary). Circular convolution, linear convolution using circular convolution, Filtering of long data sequences, overlap save and overlap add methods. Frequency Analysis of Signals using the DFT (concept only required)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Design of FIR Filters - Symmetric and Anti-symmetric FIR Filters, Design of linear phase FIR filters using Window methods, (rectangular, Hamming and Hanning). Design of IIR Digital Filters from Analog Filters (Butterworth), IIR Filter Design by Impulse Invariance, and Bilinear Transformation, Frequency Transformations in the Analog Domain."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Structures for the realization of Discrete-Time Systems - Block diagram and signal flow graph representations of filters. FIR Filter Structures: Linear structures, Direct Form. IIR Filter Structures: Direct Form, Transposed Form, Cascade Form and Parallel Form. Multi-rate Digital Signal Processing: Decimation and Interpolation (Time domain and Frequency Domain Interpretation ), Anti- aliasing and anti-imaging filter."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Efficient Computation of DFT: Fast Fourier Transform and computational advantage over DFT, Radix-2 Decimation in Time FFT Algorithm. Computer architecture for signal processing: Harvard Architecture, pipelining, MAC, Introduction to TMS320C67xx digital signal processor, Functional Block Diagram. Finite word length effects in DSP systems: Introduction, fixed-point and floating-point DSP arithmetic, ADC quantization noise."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect521",
    "code": "PEECT521",
    "dept": "ece",
    "sem": 5,
    "name": "Biomedical Engineering",
    "shortName": "Biomedical Engineering",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to bio-medical engineering, Sources of bio-electric potential: Resting and action potential, propagation of action potentials. Various bioelectric potentials (ECG, EEG, EMG, ERG, EOG, EGG concept only.) Electrode theory: Nernst equation, Electrode skin interface Bio-potential electrodes: Microelectrodes, skin surface electrodes, needle electrodes Bio-potential amplifiers: instrumentation amplifiers, carrier amplifiers, isolation amplifiers, chopper amplifiers"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Heart and cardiovascular system: electro conduction system of the heart, ECG lead configurations, Einthoven triangle, Electrocardiography, ECG machine - block diagram, ECG recording system. The human nervous system: Neurons, action potential of brain, brain waves, placement of electrodes, EEG recording, evoked potential, Electrical activity of muscles: EMG signal acquisition and analysis. Myoelectric control system. Electrical stimulation of the muscle and nerve, Applications of EMG"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Instruments for clinical laboratory: Oxymeters, blood cell counter, flame photometer, Spectrophotometer Therapeutic Equipments: Principles, block schematic diagram, working and applications of pacemakers, cardiac defibrillators, heart–lung machine, dialyzers, surgical diathermy equipment, ventilators Biomedical Telemetry system: Components of biotelemetry system, application of telemetry in medicine, single channel telemetry system for ECG."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Medical Imaging systems (Basic Principle only): X-ray imaging - X-ray machine, applications of X-rays in medicine. Computed Tomograpy: Principle, image reconstruction, scanning system and applications Ultrasonic imaging systems: Basic pulse echo system, Different types of Ultrasonics systems:, A-Scan, B-Scan, M-Scan, applications, real-time ultrasonic imaging systems and probes. Magnetic Resonance Imaging – Basic NMR components, Biological effects and advantages of NMR imaging"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect522",
    "code": "PEECT522",
    "dept": "ece",
    "sem": 5,
    "name": "Data Structures",
    "shortName": "Data Structures",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Basic Concepts of Data Structures: Algorithms, Performance Analysis, Space Complexity, Time Complexity, Asymptotic Notations Arrays: Linear Search and Binary Search, Stacks, Queues-Circular Queues, Priority Queues, Double Ended Queues, Evaluation of Expressions"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Linked List: Self-Referential Structures, Dynamic Memory Allocation, Singly Linked List- Operations on Linked List. Doubly Linked List, Circular Linked List, Stacks and Queues using Linked List, Polynomial representation using Linked List"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Trees and Graphs: Trees, Binary Trees-Tree Operations, Binary Tree Representation, Tree Traversals, Binary Search Trees- Binary Search Tree Operations Graphs, Representation of Graphs, Depth First Search and Breadth First Search on Graphs, Applications of Graphs"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Sorting and Hashing: Sorting Techniques – Selection Sort, Insertion Sort, Quick Sort, Merge Sort and Heap Sort Hashing- Hashing Techniques, Collision Resolution, Overflow handling, Hashing functions – Mid square, Division, Folding, Digit Analysis"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect523",
    "code": "PEECT523",
    "dept": "ece",
    "sem": 5,
    "name": "Sensors and Actuators",
    "shortName": "Sensors and Actuators",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Sensors and actuators: Block diagram of a closed loop control System, Sensors and Transducers, Sensors Classification, Sensor Characteristics - Transfer Function, Calibration, Span (Full Scale Input), Full-Scale Output, Accuracy, Precision, Hysteresis, Nonlinearity, Saturation, Repeatability, Dead Band, Sensitivity, Resolution."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Position and Displacement Sensors - Potentiometric Sensors, Capacitive Sensors, LVDT, Hall Effect Sensors Pressure Sensors -Mercury Pressure Sensor, Bellows, Membranes, and Thin plates, Piezoresistive Sensors, Capacitive Sensors. Force, Strain, and Tactile Sensors - Strain Gauges, Tactile Sensors - Switch Sensors, Piezoelectric Sensors, Piezoresistive Sensors, Capacitive Touch Sensors, Acoustic Touch Sensors, Optical Touch Sensors, Piezoelectric Force Sensors."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Flow Sensors - Ultrasonic Flow Sensors, Electromagnetic Flow Sensors. Temperature Sensors - Resistance Temperature Detectors, Thermistors, Thermocouple. Proximity Sensors - PIR sensors. Ultrasonic proximity sensors. Smart Sensors - Block Diagram, Difference between Normal Sensor & Smart Sensor, Advantages, Disadvantages and Applications."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Actuators: - Definition- classification-Electric, Hydraulic, Pneumatic actuators. Hydraulic System - Physical Components and typical circuit. Hydraulic actuators - Linear actuators, Rotary actuators - Gear motor, vane motor. Pneumatic System - Components and typical circuit. Pneumatic Actuators - Bellows actuator, Flapper-nozzle, Diaphragm actuators for industrial control valves. Electric actuators- Solenoids, Stepper motors, DC motors, DC servo motors. Electro-Pneumatic actuator; rotary output actuators, Linear output actuators."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect524",
    "code": "PEECT524",
    "dept": "ece",
    "sem": 5,
    "name": "Arm Architecture and Programming",
    "shortName": "Arm Architecture and Programming",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Embedded C: Fixed-width integer data types in C99, boolean type, mixing types, manipulating bits in memory and IO ports, accessing memory mapped IO using pointers, structures, packed structures, bit fields, casting address of an object, unions. [1] Ch. 4 Review of computer organization: Memory, CPU, IO, Introduction to Arm cortex M architecture: Internal organization-general purpose and special registers, instruction pipelining, memory model, bit banding, Arm assembly language instruction format and operands [1] Ch. 5"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Arm assembly language programming: Loading constants into registers, loading memory data into registers, storing data from registers to memory, converting C assignment statements to assembly, memory address calculations, Memory addressing examples: translating C pointer expressions to assembly, translating C subscript expressions to assembly, translating structure references to assembly, Stack instructions, data processing instructions: updating flags in APSR, arithmetic instructions, bit manipulation instructions, shift instructions, bit field manipulation instructions [1] Ch. 6"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Control structures in assembly language: instruction sequencing, conditional branch instructions, translating if-then and if-then-else statements to assembly, compound conditionals, implementing loops, speeding up array access, Implementing functions: function call and return, register usage, parameter passing, return values, temporary variables, preserving registers [1] Ch. 7."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "IO programming in assembly: Interrupts and exceptions, thread and handler modes, entering the exception handler, returning from exception handler, latency reduction techniques, priorities and nested exceptions, synchronization, transfer rate and latency, buffers and queues, double buffering, polled waiting loops, interrupt driven IO, DMA [1] Ch. 8. System initialization: Memory layout, cpu and vector table, C run-time environment, System Timer [1] Ch. 13"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect526",
    "code": "PEECT526",
    "dept": "ece",
    "sem": 5,
    "name": "High Speed Digital Design",
    "shortName": "High Speed Digital Design",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "High Speed Digital Design: Fundamentals: Frequency and time, Time and distance, Lumped versus distributed systems, four kinds of reactance- ordinary capacitance and inductance, mutual capacitance and inductance, Relation of mutual capacitance and mutual inductance to cross talk."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "High Speed properties of Logic gates: Power, Quiescent vs active dissipation, Active power driving a capacitive load, Active power due to overlapping bias currents, Input power, Speed, Packaging (Power dissipation analysis of only CMOS logic gates are required) Measurement Techniques: Rise time and bandwidth of oscilloscope probes, self inductance of probe ground loop, spurious signal pick up from probe ground loops, special probing fixtures, Avoiding pickup from probe shield currents, slowing down of a system clock, observing metastable states."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Transmission Lines: Problems of point to point wiring, signal distortion, EMI, cross talk. Infinite Uniform transmission line; ideal distortion less lossless transmission line, RC transmission line, Skin effect, Proximity effect, Dielectric loss. Effects of source and load impedance. Termination: End terminator, Source terminators, middle terminators, AC biasing for end terminators, Resistor selection, Cross talk in terminators."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Power system: Stable voltage reference, Uniform voltage distribution, distribution problems, choosing a bypass capacitor. Clock Distribution: Timing margin, Clock skew, Using low impedance drivers, using low impedance distribution lines, delay adjustments, Differential distribution, Clock signal duty cycle, Decoupling clock receivers from the clock bus. Clock Oscillators, Canned clock oscillator, Clock Jitter."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect527",
    "code": "PEECT527",
    "dept": "ece",
    "sem": 5,
    "name": "Estimation and Detection",
    "shortName": "Estimation and Detection",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Statistical Estimation Theory I Fundamentals of estimation theory, the mathematical estimation problem, Minimum variance unbiased estimation, basics of Cramer-Rao Lower Bound, linear models, best linear unbiased estimation, application examples."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Statistical Estimation Theory II Maximum likelihood estimation, least squares, Bayesian philosophy, minimum mean square error estimation, application examples."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Statistical Detection Theory I Fundamentals of detection theory, the mathematical detection problem, Hypothesis testing, classical approach, Neyman-Pearson theorem, likelihood ratio test, receiver operating characteristics, Bayesian approach, minimum probability of error, Bayes risk, multiple hypothesis testing."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Statistical Detection Theory II Detection of deterministic signals, matched filters, detection of random signals, estimator-correlator, linear model, application examples."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect525",
    "code": "PEECT525",
    "dept": "ece",
    "sem": 5,
    "name": "Arm Architecture, Programming and Interfacing",
    "shortName": "Arm Architecture, Programming and Interfacing",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Embedded C: Fixed-width integer data types in C99, boolean type, mixing types, manipulating bits in memory and IO ports, accessing memory mapped IO using pointers, structures, packed structures, bit fields, casting address of an object, unions. [1] Ch. 4 Review of computer organization: Memory, CPU, IO, Introduction to Arm cortex M architecture: Internal organization-general purpose and special registers, instruction pipelining, memory model, bit banding, Arm assembly language instruction format and operands [1] Ch. 5"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Arm assembly language programming: Loading constants into registers, loading memory data into registers, storing data from registers to memory, converting C assignment statements to assembly, memory address calculations, Memory addressing examples: translating C pointer expressions to assembly, translating C subscript expressions to assembly, translating structure references to assembly, Stack instructions, data processing instructions: updating flags in APSR, arithmetic instructions, bit manipulation instructions, shift instructions, bit field manipulation instructions [1] Ch. 6"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Control structures in assembly language: instruction sequencing, conditional branch instructions, translating if-then and if-then-else statements to assembly, compound conditionals, implementing loops, speeding up array access, Implementing functions: function call and return, register usage, parameter passing, return values, temporary variables, preserving registers [1] Ch. 7."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "IO programming in assembly: Interrupts and exceptions, thread and handler modes, entering the exception handler, returning from exception handler, latency reduction techniques, priorities and nested exceptions, synchronization, transfer rate and latency, buffers and queues, double buffering, polled waiting loops, interrupt driven IO, DMA [1] Ch. 8. System initialization: Memory layout, cpu and vector table, C run-time environment, System Timer [1] Ch. 13"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbecl507",
    "code": "PBECL507",
    "dept": "ece",
    "sem": 5,
    "name": "Digital Signal Processing Lab",
    "shortName": "Digital Signal Processing Lab",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "No 1 Simulation of Signals Simulate the following signals using Python/ Scilab/MATLAB. 1. Unit impulse signal 2. Unit pulse signal 3. Unit ramp signal 4. Bipolar pulse 5. Triangular signal",
      "2 Verification of the Properties of DFT 1. Generate a DFT matrix and apply it to an example sequence. 2. Write a function that returns the N point DFT matrix VN for a given N. 3. Plot its real and imaginary parts of VN as images using matshow or imshow commands (in Python) for N = 16, N = 64 and N = 1024 4. Compute the DFTs of 16 point, 64 point and 1024 point random sequences using the above matrices. 5. Observe the time of computations for N = 2σ for different values of σ. (You may use the time module in Python). 6. Use some iterations to plot the times of computation against x. Plot and understand this curve. Plot the computation times for the FFT function over this curve and observe the computational advantage of FFT. Circular Convolution. 1. Write a python function circcon.py that returns the circular convolution of an N1 point",
      "sequence and an N2 point sequence given at the input. The easiest way is to convert a linear convolution into circular convolution with N = max(N1, N2). Parseval’s Theorem Take two complex random sequences x1[n] and x2[n], and verify Parseval’s Theorem.",
      "3 Familarization of DSP Hardware 1. Familiarization of the code composer studio (in the case of TI hard- ware) or Visual DSP (in the case of Analog Devices hardware) or any equivalent cross-compiler for DSP programming. 2. Familiarization of the analog and digital input and output ports of the DSP board. 3. Generation and cross compilation and execution of the C code to connect the input digital switches to the output LEDs. 4. Generation and cross compilation and execution of the C code to connect the input analog port to the output. Connect a microphone, speak into it and observe the output electrical signal on a DSO and store it.",
      "4 Linear convolution 1. Write a C function for the linear convolution of two arrays. 2. The arrays may be kept in different files and downloaded to the DSP hardware. 3. Store the result as a file and observe the output.",
      "5 FFT of signals 1. Write a C function for N - point FFT. 2. Connect a precision signal generator and apply 1 mV , 1 kHz sinusoid at the analog port. 3. Apply the FFT on the input signal with appropriate window size and observe the result. 4. Connect microphone to the analog port and read in real time speech. 5. Observe and store the FFT values.",
      "6 IFFT with FFT 1. Use the FFT function in the previous experiment to compute the IFFT of the input signal. 2. Apply IFFT on the stored FFT values from the previous experiments and observe the reconstruction.",
      "7 FIR low pass filter 1. Use Python/scilab to implement the FIR filter response h[n] = for a filter size N = 50, ωc = 0.1π and ωc = 0.3π. 2. Realize the hamming (wH [n]) and kaiser (wK[n]) windows. 3. Compute h[n]w[n] in both cases and store as file. 4. Observe the low pass response in the simulator. 5. Download the filter on to the DSP target board and test with 1 mV sinusoid from a signal generator connected to the analog port.",
      "6. Test the operation of the filters with speech signals.",
      "8 Overlap Save Block Convolution 1. Use the file of filter coefficients from the previous experiment. 2. Realize the system shown below for the input speech signal x[n]. 3. Segment the signal values into blocks of length N = 2000. Pad the last block with zeros, if necessary. 4. Implement the overlap save block convolution method",
      "9 9. Overlap Add Block Convolution 1. Use the file of filter coefficients from the previous experiment. 2. Realize the system shown in the previous experiment for the input speech signal x[n]. 3. Segment the signal values into blocks of length N = 2000. Pad the last block with zeros, if necessary. 4. Implement the overlap add block convolution method."
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcecl508",
    "code": "PCECL508",
    "dept": "ece",
    "sem": 5,
    "name": "Communication Lab I",
    "shortName": "Communication Lab I",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "PART A: Hardware Experiments",
      "1 Any one from the following Analog modulation schemes ● AM modulation and detection using Transistors or ICS ● FM modulation and detection",
      "2 Hardware Experiment: Any one from the following Digital modulation & Waveform coding Schemes ● Generation and Detection of PCM signals ● Generation and Detection of Delta modulated signals ● Generation and Detection of BPSK ● Generation and Detection of QPSK",
      "PART B: Simulation Experiments",
      "1. Performance of Waveform Coding Using PCM",
      "2. Pulse Shaping and Matched Filtering",
      "3. Eye diagram",
      "4. Error Performance of BPSK",
      "5. Error Performance of QPSK",
      "PART C: Software Defined Radio",
      "1. Familiarization with Software Defined Radio (Hardware and Control Software)",
      "2. FM reception or FM transmission using SDR"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect601",
    "code": "PCECT601",
    "dept": "ece",
    "sem": 6,
    "name": "Advanced Communication Theory",
    "shortName": "Advanced Communication Theory",
    "type": "Core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Entropy: Entropy, Properties of Entropy, Joint and Conditional Entropy, Mutual Information, Properties of Mutual Information Discrete memoryless sources, Source code, Average length of source code, Bounds on average length, uniquely decodable and prefix-free source codes. Kraft Inequality (with proof) Shannon’s source coding theorem (both achievability and converse), Huffman code, operational meaning of entropy. Channel capacity, Capacity of discrete memoryless channels, Binary symmetric channels (BSC), Binary Erasure channels (BEC). Capacity of BSC and BEC, Shannon’s channel coding theorem"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Channel Capacity of AWGN Channel: Differential entropy, Differential Entropy of Gaussian random variable, Shannon-Hartley theorem (with proof), Shannon limit Block codes: Error detecting and correcting capability. Linear block codes. Generator and parity-check matrix. (Systematic form only). Encoding circuit, Maximum likelihood decoding of linear block codes. Bounded distance decoding. Syndrome, Standard array decoding. Convolutional Codes. State diagram. Trellis diagram. Maximum likelihood decoding. Viterbi algorithm."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Wireless Communication: - Introduction, Evolution, Paging. Wireless LAN, Bluetooth, Zig-Bee and Personal Area networks. Broadband Wireless Access-WiMax Technology. Wireless Spectrum allocation, Standards. Cellular System Design Fundamentals: Frequency Reuse, channel assignment strategies, Handoff strategies, Interference and system capacity, trunking and grade off service, improving coverage and capacity – cell splitting, sectoring, microcells Introduction to Multiple Access techniques: FDMA, TDMA, Code- Division Multiple Access (CDMA), Orthogonal Frequency-Division Multiple Access (OFDMA)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Path loss and shadowing: Free space path loss, Two-Ray model, Shadowing Statistical Multipath Channel Models: Time-varying channel impulse response (Analysis not required) , Narrowband fading, Wideband fading models, Delay spread and Coherence bandwidth, Doppler spread and Coherence time, Flat fading versus frequency selective fading, Slow fading versus fast fading Multi-carrier Modulation: Data transmission using multicarrier modulation for frequency-selective fading channels, overlapping subchannels, Mitigation of Subcarrier Fading, Discrete Implementation of multicarrier – OFDM Diversity: Receiver diversity – selection combining and maximal ratio combining. Transmitter diversity – Alamouti scheme for 2x2 MIMO. Equalization: Equalization – Linear and non-linear equalization, MMSE equalizers."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect602",
    "code": "PCECT602",
    "dept": "ece",
    "sem": 6,
    "name": "Microwaves & Antennas",
    "shortName": "Microwaves & Antennas",
    "type": "Core",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Microwaves: Electromagnetic spectrum, Frequency Bands, Features of microwaves, advantages & disadvantages, Applications, Atmospheric propagation effects. Cavity Resonator: TE and TM modes in waveguides (Review only)- Rectangular Cavity Resonator- Resonance frequency, Q factor, Excitation and Tuning, Re-entrant cavity. Microwave Hybrid Circuits: E plane Tee, H plane Tee, Hybrid Tee, Hybrid Ring, Two-hole directional coupler, Isolator, Circulator, Phase shifter, Attenuator Scattering parameters: Properties of S matrix, S matrix formulation of E plane Tee, H plane Tee, Magic Tee, Directional coupler. Microwave Semiconductor Devices: Principle of operation of Tunnel diode, Gunn diode- Different modes."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Microwave tubes: Types, Structure and Principles of operation of Two Cavity Klystron- Velocity Modulation, Bunching Reflex Klystron- Velocity Modulation, Power output and efficiency Traveling Wave Tube Amplifier- Slow wave structures, Helix TWT amplification process. Magnetron Oscillator- Cylindrical magnetron, Cyclotron angular frequency, Microwave measurements: Measurement of Power, VSWR, frequency, wavelength, insertion loss, impedance and attenuation; Basic concept of Network Analyzer and Anechoic chamber"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Antennas: Definition, Radiation mechanism, Polarisation, Types, Applications Basic antenna parameters: Radiation Pattern, Radiation Power Density, Radiation Intensity, Radiation resistance, Beamwidth, Directivity, Antenna Efficiency, Gain, Beam Efficiency, Bandwidth, Input Impedance, Antenna Radiation Efficiency, Effective aperture area, Effective height, Antenna noise temperature Reciprocity theorem, Helmholtz theorem, Duality Theorem (No proof required) Field, directivity and radiation resistance of a short dipole and half wave dipole (far field derivation)."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Antenna arrays: Field of two isotropic point sources, Principle of pattern multiplication, Array factor, Linear arrays of ‘n’ isotropic point sources with equal amplitude, Grating lobes, Design of Broadside and End fire arrays, Phased array principle, Adaptive antenna array principle. Broad band antennas: Log periodic antenna array – Principle and design equations Helical antenna: Design equations, modes Micro strip Rectangular Patch Antennas -Design equations, important feeding methods. Horn antenna- Types, principles, expressions for E, H and gain (no derivation required) Parabolic dish antenna –Principle, Cassegrain feed, expression for E, H and Gain without derivation, Mobile phone antenna – Inverted F antenna."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect631",
    "code": "PEECT631",
    "dept": "ece",
    "sem": 6,
    "name": "Computer Networks",
    "shortName": "Computer Networks",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Computer Networks Components of computer networks. Transmission modes in computer communication. Switching: circuit switching and packet switching. Performance analysis of packet switched network: Throughput analysis, Delay and loss in packet- switched networks, Types of delay, Packet loss. Introduction to Queueing models in computer networks. Littles theorem. Networks: Network criteria, physical structures, network models, categories of networks, Interconnection of Networks. Layered Architecture: Protocol layering, Internet protocol stack. TCP/IP protocol suite."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Application Layer: Communication between processes, Web application: HTTP, Message format, Email application: SMTP, Message format, MIME, POP3, Domain Name System (DNS). Transport Layer connectionless and connection-oriented protocols. UDP- Protocols for reliable data transfer: ARQ protocols, stop-and-wait protocol, alternating-bit protocol, Go-back- N, Selective Repeat. TCP Connection, segment structure, RTT estimate, Flow control. Congestion Control General approaches. TCP congestion control. Congestion control mechanisms and Quality of service."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Network Layer: Datagram versus virtual-circuit network service, Router architecture, Routing and Forwarding, Static routing and Dynamic routing. Address Resolution protocols (ARP, RARP) Subnetting, Classless Routing(CIDR), ICMP. IPv4: Datagram format, Fragmentation and reassembly, addressing, address assignment – manual and DHCP. IPv6- Datagram format, Transitioning from IPv4 to IPv6, IP security. Routing Algorithms Link-State (Dijkstra’s) Algorithm, Distance vector algorithm. Routing in Internet – RIP, OSPF, BGP."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Link Layer Services of link layer, Error detection and correction – checksum, CRC. Multiple access protocols – Channel partitioning, random access. ALOHA – pure and slotted, efficiency, CSMA, CSMA/CA, CSMA/CD. Link layer addressing: MAC address, Ethernet. Wireless Networks IEEE 802.11 wireless LAN. Physical Layer: Guided and unguided transmission media (Co-axial cable, UTP, STP, Fiber optic cable)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect632",
    "code": "PEECT632",
    "dept": "ece",
    "sem": 6,
    "name": "Digital Image Processing",
    "shortName": "Digital Image Processing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Digital Image Fundamentals: Image representation, Types of images, Elements of DIP system, Basic relationship between pixels, Distance Measures, Simple image formation model. Brightness, contrast, hue, saturation, Mach band effect. Colour image fundamentals-RGB, CMY, HIS models, 2D sampling and quantization."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "2D Image transforms: DFT, Properties, Walsh transform, Hadamard transform, Haar transform, DCT, KL transform and Singular Value Decomposition. Image Compression: Image compression model, Lossy, lossless compression, Concept of transform coding, JPEG Image compression standard."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Enhancement: Spatial domain methods: Basic Gray Level Transformations, Histogram Processing, Enhancement Using Arithmetic/Logic Operations, Basics of Spatial Filtering, Smoothing spatial Filters, Sharpening spatial Filters. Frequency domain methods: low pass filtering, high pass filtering, homomorphic filtering."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Restoration: Degradation model, Inverse filtering- removal of blur caused by uniform linear motion, Minimum Mean Square Error (Wiener) Filtering. Image segmentation: Region based approach, clustering , Segmentation based on thresholding, edge based segmentation, Hough Transform."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect633",
    "code": "PEECT633",
    "dept": "ece",
    "sem": 6,
    "name": "Secure Communication",
    "shortName": "Secure Communication",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction and Classic Encryption Techniques:-OSI security architecture, Security attacks – Passive attacks, Active attacks, Security services- Authentication, Access Control, Data Confidentiality, Data integrity, Nonrepudiation, Availability service. Model for network security. Symmetric cipher model, Cryptography, Substitution techniques- Hill Cipher, Transposition Techniques. Finite Fields: -Groups, Rings and Fields, Modular arithmetic, Euclidian algorithm, Finite Fields of the form GF(p), Polynomial arithmetic"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Block Ciphers: - Data Encryption Standard, Block Cipher Principles – Stream Ciphers and Block Ciphers, Feistel Cipher, Feistel Decryption algorithm, The Data encryption standard, DES Decryption, The AES Cipher, substitute bytes transformation, Shift row transformation, Mix Column transformation."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "",
        "pdf": "",
        "topics": [
          "Public Key Cryptography: -RSA and Key Management, Principles of public key cryptosystems-Public key cryptosystems, Application for Public key cryptosystem requirements, Fermat’s theorem, Euler’s Totient Function, Euler’s theorem, RSA algorithm, Key management, Distribution of public keys, Publicly available directory, Public key authority, public key certificates, Distribution of secret keys using public key cryptography. 9"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Message Authentication and Hash Function: - Authentication requirements, Authentication functions- Message Encryption, Public Key Encryption, Message Authentication Code, Hash function"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect634",
    "code": "PEECT634",
    "dept": "ece",
    "sem": 6,
    "name": "Nanoelectronics",
    "shortName": "Nanoelectronics",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Nano electronics-Review of MOSFETs- Band diagram- operation-threshold voltage- current-MOSFET parameters. Challenges going to sub-100 nm MOSFETs- Technological and physical limits of Nano electronic systems, characteristic lengths Scaling and short channel effects-Channel length, Oxide layer thickness, tunneling, power density, non-uniform dopant concentration, threshold voltage scaling, hot electron effects, sub threshold current, velocity saturation, DIBL, channel length modulation. High-K gate dielectrics- Effective oxide thickness, Effects of high-K gate dielectrics on MOSFET performance (Text books 1,2,3)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "",
        "pdf": "",
        "topics": [
          "Novel MOS Devices and Performance Optimization Silicon-on-insulator devices--FD SOI, PD SOI Multiple gate MOSFETs--Double gate MOSFETs, FinFETs, Nanowires- Multi gate MOSFET physics-natural length and short channel effects. Multi Gate MOSFET performance optimization: Fins, Fin Width, Fin Height and Fin Pitch, Fin Surface Crystal Orientation, Fins on Bulk Silicon, Nano-wires. Gate Stack, Gate Patterning, Threshold Voltage and Gate Work function requirements, Poly silicon Gate, Metal Gate, Tunable Work function metal gate, Mobility and Strain Engineering, Nitride Stress Liners, Embedded SiGe and SiC Source and Drain, Local Strain from Gate Electrode, Substrate Strain, Strained Silicon on Insulator. (Text books 1,4) 9"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Quantum Transport Atomistic view of electrical Resistance-Energy level diagram- What makes electrons flow- The quantum of conductance - Potential profile- Coulomb blockade - Towards Ohm’s law Schrodinger equation- Method of finite differences – Examples (particle in a box only) Band structure- 1-D examples- General result with basis- 2-D example Sub bands- Quantum wells, wires, dots, graphene and “carbon nanotubes” -- Density of states-Minimum resistance of a wire Ballistic to Diffusive Transport-Landauer formula, Landauer-Buttiker formula. Ballistic and Diffusive transport – transmission. (Text books 3,5,6. Use MATLAB codes in the text book “Quantum transport atom to transistor” to illustrate the concepts)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Applications of Quantum mechanics and Quantum devices Tunneling and applications of quantum mechanics- solution of Schrodinger equation: Free space, Potential well, tunneling through a potential barrier. Potential energy profiles for material interfaces, Applications of tunneling. Hetero junctions -Modulation-doped hetero junctions- SiGe strained hetero structures- MODFET- Resonant tunnelling-Resonant tunnelling transistor Single electron devices –Coulomb blockade in a Nano capacitor, tunnel junctions, Double tunnel junction--Coulomb staircase, Single electron transistor. Spintronics-Transport of spin, GMR-TMR,applications, Spin Transistor (Text books 3,6)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect636",
    "code": "PEECT636",
    "dept": "ece",
    "sem": 6,
    "name": "Optical Communication",
    "shortName": "Optical Communication",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optical fiber Communications: Structure of Optical fiber, materials, General block diagram of optical communication system, Advantages. Optical fiber waveguides: Principle of light guidance, Numerical Aperture, V number, Step and Graded index fibers, Single and Multi mode fibers. Transmission Characteristics: Attenuation, Absorption losses, Linear and Non linear scattering losses, bend losses. Dispersion- Intermodal dispersion, Chromatic dispersion, Dispersion modified fibers, Photonic crystal fibers, Polarization mode dispersion, Nonlinear effects, Solitons."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optical fibers and Cables – Fabrication Techniques- Double crucible method, Outside Vapour phase oxidation, Modified Chemical Vapour Deposition. Optical Fiber Cables- Single and Multi fiber cables. Optical Fiber Connections: splices, connectors & couplers. Optical Fiber Measurements:- Attenuation and dispersion measurements, MZ interferometer, Optical Time Domain Reflectometer – Applications"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optical sources: LEDs and LDs, general structures, characteristics, modulators using LEDs and LDs. coupling with fibres, Optical detectors: Quantum efficiency and Responsivity, Structure and working of PIN and APD Optical Receivers: - Direct detection- noise in detectors, SNR, BER analysis Coherent detection principles. Optical Amplifiers: EDFA - Principle, structure and working, Raman amplifiers"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Multiplexing Strategies: OTDM, SCM, OFDM, WDM and Optical CDMA: concepts, components - couplers, splitters, Add/ Drop multiplexers, Fiber grating filters, tunable filters. Optical networks – General description of SONET/SDH Free space optics: Principle of LiFi technology. Visible Light Communication Other applications of optical fibers: Entertainment, Sensors – Types & principles"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect637",
    "code": "PEECT637",
    "dept": "ece",
    "sem": 6,
    "name": "Optimization Techniques",
    "shortName": "Optimization Techniques",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Engineering application of Optimization – Statement of an Optimization problem–Classification, Review of basic calculus concepts –Stationary points; Functions of single and two variables; Convexity and concavity of functions –Definition of Global and Local optima – Optimality criteria, Linear programming methods for optimum design – Standard form of linear programming (LP) problem; Canonical form of LP problem; Simplex Method, Duality, Application of LPP models in engineering"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optimization algorithms for solving unconstrained nonlinear optimization problems – Search based techniques: Direct search: Fibonacci and golden section search , Hookes and Jeeves , Gradient based method: Newton’s method"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optimization algorithms for solving constrained optimization problems– direct methods – penalty function methods, barrier method -Optimization of function of multiple variables subject to equality constraints; Lagrangian function– Inequality constrained techniques-KKT conditions-constrained steepest descent method"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Modern methods of Optimization– Metaheuristic techniques: Genetic Algorithms – Simulated Annealing – Particle Swarm optimization –Ant colony optimization– : Use of Matlab/Scilab to solve optimization problem"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect635",
    "code": "PEECT635",
    "dept": "ece",
    "sem": 6,
    "name": "Image Processing Applications",
    "shortName": "Image Processing Applications",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Digital Image Fundamentals: Image representation, Types of images, Elements of DIP system, Basic relationship between pixels, Distance Measures, Simple image formation model. Brightness, contrast, hue, saturation, Mach band effect. Colour image fundamentals-RGB, CMY, HIS models, 2D sampling and quantization."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "2D Image transforms: DFT, Properties, Walsh transform, Hadamard transform, Haar transform, DCT, KL transform and Singular Value Decomposition. Image Compression: Image compression model, Lossy, lossless compression, Concept of transform coding, JPEG Image compression standard."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Enhancement: Spatial domain methods: Basic Gray Level Transformations, Histogram Processing, Enhancement Using Arithmetic/Logic Operations, Basics of Spatial Filtering, Smoothing spatial Filters, Sharpening spatial Filters. Frequency domain methods: low pass filtering, high pass filtering, homomorphic filtering."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Restoration: Degradation model, Inverse filtering- removal of blur caused by uniform linear motion, Minimum Mean Square Error (Wiener) Filtering. Constrained Least square filtering, geometric mean filtering. Image segmentation: Region based approach, clustering, Segmentation based on thresholding, edge based segmentation, Hough Transform."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pbect604",
    "code": "PBECT604",
    "dept": "ece",
    "sem": 6,
    "name": "VLSI Circuit Design",
    "shortName": "VLSI Circuit Design",
    "type": "Project-based core",
    "credits": 4,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "6 contact hours",
        "pdf": "",
        "topics": [
          "VLSI Design Methodologies: Introduction, Moore’s law, ASIC design, Full custom ASICs, Standard cell based ASICs, Gate array based ASICs, SoCs, FPGA devices, ASIC and FPGA Design flows, Top-Down and Bottom-Up design methodologies, Logical and Physical design."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Fabrication techniques: Material Preparation Purification and Crystal growth (CZ process), Wafer preparation, Epitaxy - molecular beam epitaxy, Thermal Oxidation- Dry and Wet oxidation, Diffusion and ion implantation techniques, Lithography- Photo lithographic sequence, Electron Beam Lithography, Etching, Chemical Vapor Deposition and Physical Vapor Deposition. MOSFET Fabrication techniques: Twin-Tub fabrication sequence, Fabrication process flow."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Static CMOS Logic Design: MOSFET Logic Design - NMOS Inverter (Static analysis only), basic logic gates, CMOS logic, Static and transient analysis of CMOS inverter, Static and dynamic power dissipation (detailed analysis not required), Propagation delays. Realization of logic functions with static CMOS logic. Layout Design and Design rules: Stick Diagram and Design rules-micron rules and Lambda rules. (definitions only). Layout of CMOS Inverter, two input NAND and NOR gates."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Pass transistors and Transmission gate logic: Basic concepts, Realisation of logic gates using pass transistors and complementary pass transistors. Dynamic logic Design: Pre charge, Logic evaluation, Issues in dynamic logic, Domino Logic, NP domino logic, Realisation of logic gates circuits using dynamic logic (NAND and NOR). Sequential Logic and Memory design: Behaviour of bistable elements, CMOS D latch and edge triggered flip flop, Read Only Memory- 4x4 MOS ROM Cell Arrays (NOR, NAND), Random Access Memory- SRAM-Six transistor CMOS SRAM cell, DRAM-Three transistor and One transistor Dynamic Memory Cell."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oeect611",
    "code": "OEECT611",
    "dept": "ece",
    "sem": 6,
    "name": "Entertainment Electronics",
    "shortName": "Entertainment Electronics",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Review of Analog Television: Scanning, Horizontal and Vertical Synchronization, Color information, Transmission methods. NTSC and PAL standards. Digital media streaming: Packetized elementary stream of audio- video data, MPEG data stream, MPEG-2 transport stream packet, Accessing a program, scrambled programs, program synchronization. PSI, Additional (Network information and service description) information in data streams for set-top boxes."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Digital Video Broadcasting (DVB): Satellite TV broadcasting – DVB-S Parameters, DVB-S Modulator, DVB-S set-top box, DVB-S2. Cable TV broadcasting – DVB-C Standard, DVB-C Modulator, DVB- C set-top box. Terrestrial TV broadcasting – DVB-T Standard, DVB-T Modulator, DVB-T Carriers and System Parameters, DVB-T receiver. Broadcasting for Handheld devices – DVB-H Standard DVB tele-text, DVB subtitling system. Digital Audio Broadcasting (DAB): Comparison of DAB with DVB. Physical layer of DAB. DAB Modulator, DAB Data Structure, DAB single frequency networks, Data broad casting using DAB."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "High Definition Video and Audio: Pixel resolution, Comparison with Standard Definition TV, Review of Discrete Cosine Transforms (DCT), Video Compression - Quantization levels, Horizontal/Vertical blanking interval, Vertical Color resolution, DPCM of moving pictures, DCT, Run- length coding. MPEG-4 Video coding."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Display Technology: Block diagram of video reproduction system in a TV, Cathode Ray tubes, Basic principle of Plasma displays, LC displays, Light- emitting diode displays, Field emission displays, Organic light emitting device displays. Television of future: Holographic TV, Virtual Reality, Augmented Reality."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oeect612",
    "code": "OEECT612",
    "dept": "ece",
    "sem": 6,
    "name": "Computer Networks",
    "shortName": "Computer Networks",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Computer Networks Components of computer networks. Transmission modes - serial and parallel transmission, asynchronous, synchronous, simplex, half duplex, full duplex communication. Switching: circuit switching and packet switching. Networks: Network criteria, physical structures, network models, categories of networks, Interconnection of Networks. Delay and loss in packet-switched networks, Types of delay, Packet loss. Layered Architecture: OSI model"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "TCP/IP protocol suite: Introduction Application Layer: Communication between processes, Web application: HTTP, Message format, Email application: SMTP, Message format, MIME, POP3, Domain Name System (DNS). Transport Layer connectionless and connection-oriented protocols. UDP- Protocols for reliable data transfer: ARQ protocols, stop-and-wait protocol, alternating-bit protocol, Go-back- N, Selective Repeat. TCP Connection, segment structure, RTT estimate, Flow control. Congestion Control General approaches. TCP congestion control."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Network Layer: Datagram versus virtual-circuit network service, Router architecture, Routing and Forwarding, Static routing and Dynamic routing. Address Resolution protocols (ARP, RARP) Subnetting, Classless Routing(CIDR), ICMP. IPv4: Datagram format, Fragmentation and reassembly, addressing, address assignment – manual and DHCP. IPv6- Datagram format, Transitioning from IPv4 to IPv6, IP security. Routing Algorithms Link-State (Dijkstra’s) Algorithm, Distance vector algorithm. Routing in Internet – RIP, OSPF, BGP."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Link Layer Services of link layer, Error detection and correction – checksum, CRC. Multiple access protocols – Channel partitioning, random access. ALOHA – pure and slotted, efficiency, CSMA, CSMA/CA, CSMA/CD. Link layer addressing: MAC address, Ethernet. Wireless Networks IEEE 802.11 wireless LAN. Physical Layer: Guided and unguided transmission media (Co-axial cable, UTP,STP, Fiber optic cable)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oeect613",
    "code": "OEECT613",
    "dept": "ece",
    "sem": 6,
    "name": "Biomedical Engineering",
    "shortName": "Biomedical Engineering",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to bio-medical engineering, Sources of bio-electric potential: Resting and action potential, propagation of action potentials. Various bioelectric potentials (ECG, EEG, EMG, ERG, EOG, EGG concept only.) Electrode theory: Nernst equation, Electrode skin interface Bio-potential electrodes: Microelectrodes, skin surface electrodes, needle electrodes Bio-potential amplifiers: instrumentation amplifiers, carrier amplifiers, isolation amplifiers, chopper amplifiers"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Heart and cardiovascular system: electro conduction system of the heart, ECG lead configurations, Einthoven triangle, Electrocardiography, ECG machine - block diagram, ECG recording system.. The human nervous system: Neurons, action potential of brain, brain waves, placement of electrodes, EEG recording, evoked potential, Electrical activity of muscles: EMG signal acquisition and analysis.Myoelectric control system. Electrical stimulation of the muscle and nerve, Applications of EMG"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Instruments for clinical laboratory: Oxymeters, blood cell counter, flame photometer, Spectrophotometer Therapeutic Equipments: Principles, block schematic diagram, working and applications of pacemakers, cardiac defibrillators, heart–lung machine, dialyzers, surgical diathermy equipment, ventilators Biomedical Telemetry system: Components of biotelemetry system, application of telemetry in medicine, single channel telemetry system for ECG."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Medical Imaging systems (Basic Principle only): X-ray imaging - X-ray machine, applications of X-rays in medicine. Computed Tomograpy: Principle, image reconstruction, scanning system and applications Ultrasonic imaging systems: Basic pulse echo system, Different types of Ultrasonics systems:, A-Scan, B-Scan, M-Scan, applications, real-time ultrasonic imaging systems and probes. Magnetic Resonance Imaging – Basic NMR components, Biological effects and advantages of NMR imaging"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcecl607",
    "code": "PCECL607",
    "dept": "ece",
    "sem": 6,
    "name": "Communication Lab II",
    "shortName": "Communication Lab II",
    "type": "Lab",
    "credits": 2,
    "isSample": false,
    "description": "",
    "modules": [],
    "experiments": [
      "MICROWAVE EXPERIMENTS (Minimum four experiments are mandatory)",
      "1 Reflex Klystron Mode Characteristics.",
      "2 GUNN diode characteristics.",
      "3 VSWR and Frequency measurement.",
      "4 Verify the relation between Guide wave length, free space wave length and cut off wave length for rectangular wave guide.",
      "5 Unknown load impedance measurement using smith chart and verification using transmission line equation.",
      "6 Measurement of Magic Tee characteristics.",
      "7 Directional Coupler Characteristics.",
      "OPTICAL EXPERIMENTS (Minimum three experiments are mandatory)",
      "1 Setting up of Fiber optic Digital link.",
      "2 Measurement of Numerical Aperture of an Optical fiber",
      "3 Study of losses in Optical fiber",
      "4 Voltage vs. Current (V-I) characteristics of Laser Diode.",
      "5 Voltage vs. Current (V-I) characteristics of LED.",
      "6 Characteristics of Photodiode",
      "ANTENNA EXPERIMENTS (Minimum three experiments are mandatory)",
      "1 Familiarization of any antenna simulation software",
      "2 Simulation of Dipole Antenna",
      "3 Simulation of Patch Antenna",
      "4 Simulation of Antenna Array.",
      "5 Study of Vector Network Analyzer.",
      "6 Antenna Pattern Measurement"
    ],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect741",
    "code": "PEECT741",
    "dept": "ece",
    "sem": 7,
    "name": "Advanced Mobile Communication",
    "shortName": "Advanced Mobile Communication",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Evolution from 1G to 5G. Analog voice systems in 1G; digital radio systems in 2G, voice and messaging services, TDMA based GSM, CDMA, 2.5G (GPRS), 2.75G (EDGE); IMT2000: 3G UMTS, W-CDMA, HSPA, HSPA+, 3G services and data rates; IMT Advanced: 4G, LTE, VoLTE, OFDM, MIMO, LTE Advanced Pro (3GPP Release 13+); IMT2020: 5G, enhancements in comparison to IMT Advanced. Evolution of LTE Technology to 5G Roadmap."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Basics of 5G. 5G potential and applications; Usage scenarios: enhanced mobile broadband (eMBB), ultra reliable low latency communications (URLLC), massive machine type communications (MMTC), D2D communications, V2X communications; Spectrum for 5G, spectrum access/sharing; millimeter Wave communication, channels and signals/waveforms in 5G, carrier aggregation, small cells, dual connectivity."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "5G Network. New Radio (NR), Standalone and non-standalone mode; non- orthogonal multiple access (NOMA); massive MIMO, beam formation, FAPI: PHY API Specification, flexible frame structure, Service Data Adaptation Protocol (SDAP); centralized RAN, open RAN; multi-access edge computing (MEC); software defined networking (SDN), network function virtualization (NFV); network slicing; restful API for service-based interface; private networks."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Current state and Challenges ahead. 5G penetration in developed countries; deployment challenges in low-middle income countries, stronger backhaul requirements, dynamic spectrum access and usage of unlicensed spectrum, contrasting radio resource requirements; large cell usage: LMLC; possible solutions for connectivity in rural areas (BharatNet, TVWS, Long-range WiFi, FSO); non-terrestrial fronthaul/backhaul solutions: LEOs, HAP/UAV."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect742",
    "code": "PEECT742",
    "dept": "ece",
    "sem": 7,
    "name": "Deep Learning",
    "shortName": "Deep Learning",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "7 contact hours",
        "pdf": "",
        "topics": [
          "Review of ANN: Perceptrons Convolutional Neural Networks: Convolution operation , CNN Architecture kernels, padding- Convolutional layers-, Pooling Layers, fully connected layers. Feature and weight visualization, t-SNE"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Loss functions-Mean Squared Error, Cross Entropy Activation functions, Sigmoid Relu , Softmax Training CNNs:-Initialization Back-propagation Optimization algorithms:-SGD, Momentum, Adagrad, RMS Prop, Adam, Hyper parameter optimization-Learning rate Regularization methods: L1, L2 regularizaton dropout, Data Augmentation, Early stopping batch normalization Introduction to Transfer learning, feature extraction , fine tuning. Case study: CNN architectures*: AlexNet, VGG, ResNet,Google net *(Case study only for practical assignments/microprojects)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Sequence models, Recurrent Neural Networks (RNN): cell structure and architecture, Training RNN, back propagation through time. Vanishing and exploding gradients. Long Short-Term Memory (LSTM), architecture and training. Gated Recurrent Units (GRU), architectture and training."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Generative models: parameter estimation, Maximum Likelyhood Estimation Auto encoders, latent space variational auto encoders. GANs : adversarial training. Discriminator , Generator, up sampling, Transformer models, architecture Word embedding, position encoding , attention , training transformer models Large language models BERT,GPT ( Detailed mathematical treatment not required for this module)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect743",
    "code": "PEECT743",
    "dept": "ece",
    "sem": 7,
    "name": "Robotics and Automation",
    "shortName": "Robotics and Automation",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Fundamentals of Robotics Automation and Robotics: Definition and history of robotics. Differences between automation and robotics. Applications of robotics in industry and service sectors. Robot Anatomy: Basic components: Links, joints, and end effectors. Structural configurations: Cartesian, cylindrical, spherical, SCARA, articulated. Degrees of Freedom (DOF) and their significance. Configurations of Robots: Cartesian, Cylindrical, Spherical, Articulated, SCARA. Work Volume and Workspace Analysis: Definition and importance. Factors affecting workspace. Manipulator Kinematics: Position representation. Introduction to forward and inverse kinematics. Homogeneous transformations and their application in robot kinematics. D-H Notations: Formulating and solving kinematic equations."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Control Systems for Robots Basic Control System Models: Open-loop and closed-loop control. Block diagrams and transfer functions. Robot Motions: Types of motions: Slew motion, joint-interpolated motion, and straight- line motion. Path planning and trajectory generation. Controllers: On/off control. Proportional (P) control. Integral (I) control. Proportional plus integral (PI) control. Proportional plus derivative (PD) control. Proportional plus integral plus derivative (PID) control."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Actuation and Feedback Mechanisms Sensors: Types of sensors: Position and velocity sensors. Working principles of encoders and resolvers. Potentiometers and tachometers. Actuators: Electric actuators: DC motors, stepper motors, and servomotors. Hydraulic actuators. Pneumatic actuators. Power Transmission Devices: Gears, belts, chains. Leadscrews and ball screws. End Effectors: Types of grippers: Mechanical, vacuum, magnetic. Design considerations for grippers. Methods of Power and Control Signal Transmission: Electrical, hydraulic, pneumatic transmission."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Industrial Applications and Work Cell Design Material Handling: General considerations for material handling with robots, Material transfer applications. Pick and Place Operations: Techniques and applications, Integration with production lines. Palletizing and Related Operations: Methods and case studies. Manufacturing Processes: Die casting, plastic molding, forging. Machining operations, stamping press operations. Role of robots in automation of these processes. Robot Cell Layouts: Design considerations for multiple robots and machine interfaces. Examples of typical robot cell layouts. Work Cell Control: Interlocks and safety mechanisms. Error detection and recovery strategies. Work Cell Controllers: Types and functions of work cell controllers. Integration with other control systems. Cycle Time Analysis: Techniques for analyzing and optimizing robot cycle times. Factors affecting cycle time and productivity."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect744",
    "code": "PEECT744",
    "dept": "ece",
    "sem": 7,
    "name": "Coding Theory",
    "shortName": "Coding Theory",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Algebra-Overview of Groups, Rings , Finite Fields -Binary field arithmetic, Primitive elements (3hrs) Irreducible and Primitive Polynomials, Conjugate elements and Minimal Polynomials- Field extension-Construction of Finite Fields from Polynomial rings (3hrs) Vector spaces – Subspace and Dual spaces-matrices(3hrs)"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Error Control Coding – Relevance of error control codes in Communication System, concepts of Code rate, Hamming Distance, Minimum Distance, Error detecting and correcting capability. (3hrs) Review on LBC-Generator matrix, Parity Check Matrix. Maximum Likelihood Decoding-syndrome decoding (3hrs) Simple bounds on block codes - Singleton bound, Hamming Bound, Gilbert- Varshamov bound. Maximum-distance-separable (MDS) codes. (3hrs)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Basic concepts of cyclic codes – Polynomial and matrix description. Interrelation between polynomial and matrix view point (2 hrs) Encoding: Non-systematic and systematic encoding, syndrome decoding- complete decoding of cyclic codes(4hrs) Hamming Codes-properties-Examples (1 hr) BCH codes, Reed-Solomon Codes (Properties and encoding only) (2hrs)"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Review on Convolution Codes- Systematic Encoders, Decoding of Convolution Codes –Viterbi algorithm, Turbo Codes, Encoding parallel concatenated codes. (3hrs) Low Density Parity Codes, Construction, Tanner Graphs, Message passing decoding. Example of message passing decoding over binary erasure channels. Message passing of LLR and decoding over AWGN channels. (3hrs) Polar Codes – Introduction, polarization of BEC channels, Polar transform and frozen bits. LDPC and Polar codes in 5G. (3hrs)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect746",
    "code": "PEECT746",
    "dept": "ece",
    "sem": 7,
    "name": "Advanced Digital Signal Processing",
    "shortName": "Advanced Digital Signal Processing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Multi-rate system and filter banks : Basic multi-rate operations: up sampling and down sampling , time domain and frequency domain analysis, Need for anti aliasing and anti imaging filters. Noble identities. Type 1 and Type 2 polyphase decomposition, Efficient structures for decimation and interpolation filters. Uniform filter banks and its implementation using polyphase decomposition. QMF Filter Bank- conditions for perfect reconstruction, polyphase implementation. Design of perfect reconstruction M- channel Filter Banks. Applications of multirate systems."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Wavelet transform: Time Frequency Trade off in signal analysis, Heisenberg's uncertainty principle. Short Time Fourier transform-Filter Bank representation. Continuous Wavelet Transform- Admissibility condition. Time-frequency diagrams for the STFT and the wavelet transform Discrete Wavelet Transform- Haar Scaling and Wavelet Functions, Haar analysis of signals, concept of nested space. Orthonormal Wavelet Analysis- Filter bank interpretation. Applications of wavelet transform."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Power spectrum estimation- Rational power spectra representation, Relationships Between the Filter Parameters and the Autocorrelation Sequence, Parametric method of power spectrum estimation-Yule Walker equations, Non parametric method of power spectrum estimation- Periodogram, Averaging periodogram."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Linear prediction filters- Forward and backward predictors, lattice filter structure, relationship between linear filter coefficients and reflection coefficients, Normal equations for optimum filter design. Adaptive filters- Weiner filter design, Adaptive filters for adaptive channel equalization, adaptive noise cancellation and Linear Predictive Coding of Speech Signals, Steepest descent algorithm, LMS algorithm."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect747",
    "code": "PEECT747",
    "dept": "ece",
    "sem": 7,
    "name": "Cryptography",
    "shortName": "Cryptography",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to cryptology: Stream and block ciphers- secret and public key cryptography. Introduction to Complexity of Algorithm- P, NP, NP-Complete classes. Number theory: Primes, divisibility, linear diaphantine equations, congruences, system of linear congruences, Wilson theorem, Fermat‘s little theorem, Euler's theorem. Multiplicative functions, Primitive roots, Quadratic congruences- quadratic residues, Legrende symbol."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Review of algebraic structures: groups, rings, finite fields, polynomial rings over finite field. Symmetric Ciphers: Affine cipher, Hill cipher, Enciphering matrices. Data Encryption standard (DES), Advanced Encryption standard (AES)."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Public key cryptography: One-way functions, RSA, Discrete Log, Diffie- Helman Key Exchange system, Digital signature standards. Knapsack Crypto system, Zero-knowledge protocols. Elliptic curves and elliptic curve cryptosystems"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Cryptanalysis: Primality testing- pseudo primes- the rho method. Cryptanalysis methods: linear, differential, higher order differential, quadratic. Factoring Algorithms- Trial Division, Dixon's Algorithm, Quadratic Sieve."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect745",
    "code": "PEECT745",
    "dept": "ece",
    "sem": 7,
    "name": "Deep Learning Techniques",
    "shortName": "Deep Learning Techniques",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "7 contact hours",
        "pdf": "",
        "topics": [
          "Review of ANN: Perceptrons Convolutional Neural Networks: Convolution operation , CNN Architecture kernels, padding- Convolutional layers-, Pooling Layers, fully connected layers. Feature and weight visualization, t-SNE"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Loss functions-Mean Squared Error, Cross Entropy Activation functions, Sigmoid Relu , Softmax Training CNNs:-Initialization Back-propagation Optimization algorithms:-SGD, Momentum, Adagrad, RMS Prop, Adam, Hyper parameter optimization-Learning rate Regularization methods: L1, L2 regularizaton dropout, Data Augmentation, Early stopping batch normalization Introduction to Transfer learning, feature extraction , fine tuning. Case study: CNN architectures*: AlexNet, VGG, ResNet,Google net *(Case study only for practical assignments/microprojects)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Sequence models, Recurrent Neural Networks (RNN): cell structure and architecture, Training RNN, back propagation through time. Vanishing and exploding gradients. Long Short-Term Memory (LSTM), architecture and training. Gated Recurrent Units (GRU), architectture and training."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "10 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Generative models: parameter estimation, Maximum Likelyhood Estimation Auto encoders, latent space variational auto encoders. GANs : adversarial training. Discriminator , Generator, up sampling, Transformer models, architecture Word embedding, position encoding , attention , training transformer models Large language models BERT,GPT ( Detailed mathematical treatment not required for this module)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "pcect751",
    "code": "PCECT751",
    "dept": "ece",
    "sem": 7,
    "name": "Satellite and Radar Communication",
    "shortName": "Satellite and Radar Communication",
    "type": "Core",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Satellite orbit and orbital equations, Kepler‟s laws of planetary motion, locating satellite in the orbit, locating satellite with respect to earth, Look angle calculation, coverage angle and slant range, orbital perturbations, satellite launching, orbital effects in communication subsystem performance. Satellite subsystems, Attitude and orbit control system, Telemetry tracking command and monitoring, power system, communication subsystem, satellite antennas."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Satellite link design- Basic link analysis, Interference analysis, terrestrial interference, Intermodulation interference, inter-symbol interference and rain induced attenuation, uplink power control, system availability, system design for link without frequency reuse and system design for link with frequency reuse."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Basics of Radar: Introduction, Range, Radar Waveforms, Simple form of Radar Equation, Radar Block Diagram and Operation, Radar Frequencies and Applications, Prediction of Range Performance, Minimum Detectable Signal, Receiver Noise, Modified Radar Range Equation"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CW and Frequency Modulated Radar: Doppler Effect, CW Radar – Block Diagram, Applications of CW radar. FM-CW Radar: FM-CW Radar, Range and Doppler Measurement, Block Diagram and Characteristics (Approaching/ Receding Targets), FM-CW altimeter, Multiple Frequency CW Radar. MTI and Pulse Doppler Radar: Introduction, Principle. MTI versus Pulse Doppler Radar. Tracking Radar: various techniques of Tracking with Radar"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect752",
    "code": "PEECT752",
    "dept": "ece",
    "sem": 7,
    "name": "Internet of Things",
    "shortName": "Internet of Things",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to IoT technology: Definitions of IoT, Characteristics of IoT devices – power, computational constraints, IoT Architectural view – Middleware based architecture, Service oriented architecture, M2M Communication and IoT, Typical application areas of IoT technology (case studies of at least four domains) - Energy management and Smart grid, IoT for Home, Cities, Environment monitoring, Agriculture, Supply chain and customer monitoring"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Components of IoT technology: Identification/Addressing - Electronic Product Codes, RFID, ubiquitous code, IPv4, IPv6. Sensors and Actuators*. IoT Hardware**, IoT Software – overview of Operating systems, Firmware, Middle ware, Application software used in IoT. Connectivity for IoT devices – characteristics."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Communication technologies for IoT : Zigbee - key features, architecture, limitations, Bluetooth technology - bluetooth stack, piconet, scatternet, limitations, Bluetooth Low Energy (key features, architecture, limitations), Wifi (IEEE 802.11) technology – key features, limitations, Cellular technology – GSM, 3G, 4GLTE (overview), features, limitations, LoRa technology – features, LoRaWAN architecture, 6LoWPAN – features, protocol stack, Narrow Band (NB- IoT) – features, applications, Sigfox – features, applications"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "IoT Data Management : Storage technologies for IoT hardware – Volatile, Non-volatile, Embedded (MTP/OTP), external flash (NAND/NOR), DRAM, eflash, UFS, eMMC (overview of technologies). Cloud and IoT, Cloud computing – architecture, advantages of cloud computing, Software as a Service (SaaS), Platform as a Service (PaaS), Infrastructure as a Service (IaaS). Case study of commercial cloud computing platforms like - Microsoft Azure IoT Suite, Google Cloud's IoT Platform, IBM Watson IoT Platform. IoT analytics"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect753",
    "code": "PEECT753",
    "dept": "ece",
    "sem": 7,
    "name": "Real Time Operating System",
    "shortName": "Real Time Operating System",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Real-Time Systems Overview of Real-Time Systems: Definition and types of real-time systems, Hard vs. soft real-time systems. Basic Concepts: Real-time tasks and their characteristics, Task scheduling, Timing constraints and requirements. RTOS Architectures: Monolithic kernels vs. microkernels. RTOS examples: commercial vs Open RTOS and their comparison, examples. Inter-Process Communication (IPC): Shared memory, Message passing. RTOS Environment Setup: Installation and setup of an RTOS on a microcontroller (e.g., ARM Cortex-M), Task Creation and Management: Writing simple tasks, Task states and transitions, Scheduling and Context Switching: Implementing basic scheduling algorithms, Demonstrating context switching with example tasks"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Real-Time Scheduling and Synchronization Real-Time Scheduling Algorithms: Fixed-priority scheduling (Rate- Monotonic, Deadline-Monotonic), Dynamic priority scheduling (Earliest Deadline First), Priority based preemption, Round Robin, Task Synchronization: Mutual exclusion, Priority inversion and inheritance Inter-Task Communication: Semaphores, Mutexes, Event flags Implementing Scheduling Algorithms: Practical implementation of scheduling, Synchronization Mechanisms: Practical implementation of semaphores and mutexes in task synchronization, Demonstrating priority inversion and its mitigation: Real-Time Task Communication: Implementing inter-task communication using queues and mailboxes"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Real-Time System Design and Analysis System Design Principles: Modular design, Time-triggered vs. event- triggered systems, Worst-Case Execution Time (WCET) Analysis: Techniques for WCET estimation, Timing analysis, Reliability and Fault Tolerance: Redundancy, Error detection and recovery. Designing a Real-Time System: Case study: Designing a real-time control system, WCET Analysis Tools: Using tools for WCET analysis and timing verification, Implementing Fault Tolerance: Practical implementation of redundancy and error recovery mechanism"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Real-Time Operating System Services and Applications Real-Time Operating System Services: Memory management, I/O management. Real-Time Middleware: Middleware services for real-time systems, Case Studies and Applications: Automotive systems, Aerospace and defense, Medical devices Memory Management in RTOS: Implementing dynamic memory allocation, Real-Time Middleware Implementation: Developing middleware components for a real-time application Case Study Implementation: Implementing a real-time system for a specific application (e.g., real-time data acquisition)"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect754",
    "code": "PEECT754",
    "dept": "ece",
    "sem": 7,
    "name": "Mixed Signal Circuits",
    "shortName": "Mixed Signal Circuits",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Amplifiers MOS small signal model: CMOS Amplifiers: Common source amplifier with resistive and active loads, Common source amplifier with source degeneration, Common gate and Common drain amplifier (only voltage gain and input and output impedances of the circuits). Cascode Amplifier: Cascoded amplifier with cascade loads Folded cascode Amplifier."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Differential Amplifiers MOS Current Mirror: Basic circuit, PMOS and NMOS current mirrors Simple and Cascode current mirror circuits. CMOS Differential Amplifier: Differential Amplifier with resistive, current source and current mirror loads, MOS telescopic cascode amplifier (only voltage gain and input and output impedance of the circuits)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Operational Amplifier Two Stage Operational Amplifiers Frequency compensation of OPAMPS Miller compensation. Band gap References- Supply Independent Biasing, Temperature independent references –band gap reference"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Data Converters: DAC specifications, ADC specifications DAC Architecture - Resistor String, R-2R Ladder Networks, Current Steering, Charge Scaling, cyclic and Pipeline types. ADC Architecture- Flash type, The Successive approximation type and oversampling ADCs."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect756",
    "code": "PEECT756",
    "dept": "ece",
    "sem": 7,
    "name": "Speech and Audio Processing",
    "shortName": "Speech and Audio Processing",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Speech Production: - Acoustic theory of speech production- -Source/Filter model - Pitch, Formant, Spectrogram-- Discrete model for speech production, Articulatory Phonetics -Acoustic Phonetics- Basic speech units and their classification."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Short-Time Speech Analysis, Windowing, STFT, spectra of windows- Wide and narrow band spectrogram -Time domain parameters (Short time energy, short time zero crossing Rate, ACF). Frequency domain parameters-Filter bank analysis. STFT Analysis. Prosody of speech. MFCC-computation, LPC Model, Pitch and Formant Estimation."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Speech Enhancement: Spectral subtraction and Filtering, Harmonic filtering, parametric resynthesis. Speaker Recognition: Speaker verification and speaker identification- log-likelihood. Machine learning models in Speaker Recognition. Language identification: implicit and explicit models."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Signal Processing models of audio perception: Basic anatomy of hearing System: Basilar membrane behaviour. Sound perception: Auditory Filter Banks, Critical Band Structure, Absolute Threshold of Hearing, Masking- Simultaneous Masking, Temporal Masking. Models of speech perception"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect757",
    "code": "PEECT757",
    "dept": "ece",
    "sem": 7,
    "name": "Microwave Devices & Circuits",
    "shortName": "Microwave Devices & Circuits",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Limitation of conventional solid state devices at Microwave. Microwave generation and amplification. Structure, Operation, Power output and efficiency of IMPATT and TRAPATT diodes Bipolar transistors – biasing, FET – biasing, MESFET – Structure, Operation. Microwave amplifiers and oscillators – Amplifiers – Gain and stability, Single stage transistor amplifier design. Oscillator design – One port negative resistance oscillators."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Microwave Network Analysis – Equivalent voltages and currents, Impedance and Admittance matrices, Scattering matrix, The transmission matrix. Signal flow graphs. Impedance matching and tuning – Matching with lumped elements, Single stub tuning, Double stub tuning. Quarter wave transformer, Theory of small reflections."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Microwave filters – Periodic structures – Analysis of infinite periodic structures and terminated periodic structures Filter design by image parameter method – Constant k, m-derived and composite. Filter design by insertion loss method. Filter transformation and implementation"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to MICSs:-Technology of hybrid MICs, monolithic MICs. Comparison of both MICs. Planar transmission lines such as strip line, microstripline, and slot line. Distributed and lumped elements of integrated circuits -capacitors, inductors, resistors, terminations, attenuators, resonators and discontinuities."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect755",
    "code": "PEECT755",
    "dept": "ece",
    "sem": 7,
    "name": "Mixed Signal Circuit Design",
    "shortName": "Mixed Signal Circuit Design",
    "type": "Program elective",
    "credits": 5,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Amplifiers MOS small signal model: CMOS Amplifiers: Common source amplifier with resistive and active loads, Common source amplifier with source degeneration, Common gate and Common drain amplifier (only voltage gain and input and output impedances of the circuits). Cascode Amplifier: Cascoded amplifier with cascade loads Folded cascode Amplifier."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Differential Amplifiers MOS Current Mirror: Basic circuit, PMOS and NMOS current mirrors Simple and Cascode current mirror circuits. CMOS Differential Amplifier: Differential Amplifier with resistive, current source and current mirror loads, MOS telescopic cascode amplifier (only voltage gain and input and output impedance of the circuits)"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "CMOS Operational Amplifier Two Stage Operational Amplifiers Frequency compensation of OPAMPS Miller compensation. Band gap References- Supply Independent Biasing, Temperature independent references –band gap reference"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Data Converters: DAC specifications, ADC specifications DAC Architecture - Resistor String, R-2R Ladder Networks, Current Steering, Charge Scaling, cyclic and Pipeline types. ADC Architecture- Flash type, The Successive approximation type and oversampling ADCs."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oeect721",
    "code": "OEECT721",
    "dept": "ece",
    "sem": 7,
    "name": "Optical Communication",
    "shortName": "Optical Communication",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optical fiber Communications: Structure of Optical fiber, materials, General block diagram of optical communication system, Advantages. Optical fiber waveguides: Principle of light guidance, Numerical Aperture, V number, Step and Graded index fibers, Single and Multi mode fibers. Transmission Characteristics: Attenuation, Absorption losses, Linear and Non linear scattering losses, bend losses. Dispersion- Intermodal dispersion, Chromatic dispersion, Dispersion modified fibers, Photonic crystal fibers, Polarization mode dispersion, Nonlinear effects, Solitons."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optical fibers and Cables – Fabrication Techniques- Double crucible method, Outside Vapour phase oxidation, Modified Chemical Vapour Deposition. Optical Fiber Cables- Single and Multi fiber cables. Optical Fiber Connections: splices, connectors & couplers. Optical Fiber Measurements:- Attenuation and dispersion measurements, MZ interferometer, Optical Time Domain Reflectometer – Applications"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optical sources: LEDs and LDs, general structures, characteristics, modulators using LEDs and LDs. coupling with fibres, Optical detectors: Quantum efficiency and Responsivity, Structure and working of PIN and APD Optical Receivers: - Direct detection- noise in detectors, SNR, BER analysis Coherent detection principles. Optical Amplifiers: EDFA - Principle, structure and working, Raman amplifiers"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Multiplexing Strategies: OTDM, SCM, OFDM, WDM and Optical CDMA: concepts, components - couplers, splitters, Add/ Drop multiplexers, Fiber grating filters, tunable filters. Optical networks – General description of SONET/SDH Free space optics: Principle of LiFi technology. Visible Light Communication Other applications of optical fibers: Entertainment, Sensors – Types & principles"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oeect722",
    "code": "OEECT722",
    "dept": "ece",
    "sem": 7,
    "name": "Digital Image Processing",
    "shortName": "Digital Image Processing",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Digital Image Fundamentals: Image representation, Types of images, Elements of DIP system, Basic relationship between pixels, Distance Measures, Simple image formation model. Brightness, contrast, hue, saturation, Mach band effect. Colour image fundamentals-RGB, CMY, HIS models, 2D sampling and quantization."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "2D Image transforms: DFT, Properties, Walsh transform, Hadamard transform, Haar transform, DCT, KL transform and Singular Value Decomposition. Image Compression: Image compression model, Lossy, lossless compression, Concept of transform coding, JPEG Image compression standard."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Enhancement: Spatial domain methods: Basic Gray Level Transformations, Histogram Processing, Enhancement Using Arithmetic/Logic Operations, Basics of Spatial Filtering, Smoothing spatial Filters, Sharpening spatial Filters. Frequency domain methods: low pass filtering, high pass filtering, homomorphic filtering."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Image Restoration: Degradation model, Inverse filtering- removal of blur caused by uniform linear motion, Minimum Mean Square Error (Wiener) Filtering. Image segmentation: Region based approach, clustering , Segmentation based on thresholding, edge based segmentation, Hough Transform."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "oeect723",
    "code": "OEECT723",
    "dept": "ece",
    "sem": 7,
    "name": "Optimization Techniques",
    "shortName": "Optimization Techniques",
    "type": "Open elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Engineering application of Optimization – Statement of an Optimization problem–Classification, Review of basic calculus concepts –Stationary points; Functions of single and two variables; Convexity and concavity of functions –Definition of Global and Local optima – Optimality criteria, Linear programming methods for optimum design – Standard form of linear programming (LP) problem; Canonical form of LP problem; Simplex Method, Duality, Application of LPP models in engineering"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optimization algorithms for solving unconstrained nonlinear optimization problems – Search based techniques: Direct search: Fibonacci and golden section search , Hookes and Jeeves , Gradient based method: Newton’s method Engineering application of Optimization – Statement of an Optimization problem–Classification, Review of basic calculus concepts –Stationary points; Functions of single and two variables; Convexity and concavity of functions –Definition of Global and Local optima – Optimality criteria, Linear programming methods for optimum design – Standard form of linear programming (LP) problem; Canonical form of LP problem; Simplex Method, Duality, Application of LPP models in engineering Optimization algorithms for solving unconstrained nonlinear optimization problems – Search based techniques: Direct search: Fibonacci and golden section search , Hookes and Jeeves , Gradient based method: Newton’s method"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Optimization algorithms for solving constrained optimization problems– direct methods – penalty function methods, barrier method -Optimization of function of multiple variables subject to equality constraints; Lagrangian function– Inequality constrained techniques-KKT conditions-constrained steepest descent method"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Modern methods of Optimization– Metaheuristic techniques: Genetic Algorithms – Simulated Annealing – Particle Swarm optimization –Ant colony optimization– : Use of Matlab/Scilab to solve optimization problem"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect861",
    "code": "PEECT861",
    "dept": "ece",
    "sem": 8,
    "name": "Wireless Sensor Networks",
    "shortName": "Wireless Sensor Networks",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction, application, and challenges of wireless sensor networks (WSN). Wireless LANS and PANS: Introduction, Fundamentals of WLANs, IEEE 802.11 standard, HIPERLAN standard, Bluetooth, Wireless WANs and MANs : Cellular architecture, 2G/3G/4G/5G Cellular Networks, WLL, IEEE 802.15 Standard: Physical layer, Data link layer, MAC protocols Wireless Internet"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Network architecture: Sensor network scenarios, Optimization goals and figures of merit, Design principles of WSNs, Service interfaces of WSNs. Communication Protocols: Physical layer: Wireless channel and communication fundamentals, Physical layer and transceiver design considerations in WSNs."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Mobile ad hoc networks and wireless sensor networks, Field buses and wireless sensor networks, Enabling technologies for wireless sensor networks. Mobile IP, TCP in wireless domain, TCP-BUS and Ad Hoc TCP, Split TCP, WAP, optimising Web over wireless."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "WSN architecture: Single node architecture: Hardware components, Energy consumption of sensor nodes, Low power wireless sensor networks, Routing protocols-LEACH, PEGASIS and RPL, Operating systems and execution environments, Case Study: TinyOS and nesC 50 Other examples."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect862",
    "code": "PEECT862",
    "dept": "ece",
    "sem": 8,
    "name": "RF Engineering",
    "shortName": "RF Engineering",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "RF circuit introduction - Importance of radio frequency design, RF behaviour of resistors inductors and capacitors Planar Transmission Lines – Micro strip lines and Strip lines – Constructional Features Impedance Matching Networks-Design of Matching Circuits using Lumped Elements, Single Stub tuning, Quarter-Wave Transformers, Multi-Section Transformer – Binomial Transformer"
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "11 contact hours",
        "pdf": "",
        "topics": [
          "RF Filter Design- Filter Design using insertion loss technique –Active RF components- Bipolar Junction Transistor – Construction-Functionality- Power Frequency Limitations of High Frequency transistors. GaAs devices - Familiarization of RF Field Effect Transistors and High Electron Mobility Transistors–Constructional details RF circuit measurements and characterization- Using Vector Network analyser – S parameter, Reflection Coefficient and Insertion Loss Measurement Modelling and Simulation of RF circuits using – Open source or Commercial EM Simulation Software"
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Amplifier design using S-parameters - Characteristics of Amplifier Power Relations, Stability Considerations – Stability Circles, Tests for Unconditional Stability High frequency amplifier design – Single stage amplifier Design – Design for maximum gain, Low noise amplifier design"
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "8 contact hours",
        "pdf": "",
        "topics": [
          "Basic oscillator model -Feedback oscillator design—Negative Resistance Oscillator- Dielectric Resonator Oscillator - YIG Tuned Oscillator Mixer - Basic characteristics – Single-Ended Mixer Design, Single-balanced and double-balanced mixers"
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },
  {
    "id": "peect863",
    "code": "PEECT863",
    "dept": "ece",
    "sem": 8,
    "name": "Renewable Energy Systems",
    "shortName": "Renewable Energy Systems",
    "type": "Program elective",
    "credits": 3,
    "isSample": false,
    "description": "",
    "modules": [
      {
        "no": 1,
        "title": "Module 1",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Introduction to Renewable Energy (RE)Sources: World energy scenario, Over view of conventional energy sources, their limitation, need of renewable energy, potential & development of renewable energy sources, Renewable energy in India, An overview of types of renewable energy systems - Wind power, Hydropower (micro and mini), Solar energy, Biomass, Bio-fuel, Geothermal Heat energy, Pros and cons; Applications."
        ],
        "isSample": false
      },
      {
        "no": 2,
        "title": "Module 2",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Solar Energy: Introduction to photovoltaic (PV) systems - Principle of PV conversion; Commercial solar cell, Thin film PV device fabrication - LPCVD, APCVD, PECVD; Tandem Solar cell fabrication; Solar power extraction using PV-Cells, I-V Characteristics, PV-Inverters without D.C. to D.C. converters, stand alone and grid collected PV systems, Grid interfacing- with isolation, without isolation, Maximum power point tracking- Methods(MPPT), PV-Inverters with D.C. to D.C. converters-on low frequency side and high frequency side with isolation, without isolation."
        ],
        "isSample": false
      },
      {
        "no": 3,
        "title": "Module 3",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Wind Energy: Sources and potentials, of Wind Intensity, Topography, General Classification of Wind Turbines-Rotor Turbines, Multiple-Blade Turbines, Drag Turbines, Lifting Turbines, System Toroidal Rotor Amplifier Platform (TARP)–Wind amplified rotor platform (WARP), Generators and speed control used in wind power energy: Fixed speed with capacitor bank, Rotor resistance control, SCIG and DFIG, Synchronous Generator-external magnetized, Synchronous Generator-permanent magnets."
        ],
        "isSample": false
      },
      {
        "no": 4,
        "title": "Module 4",
        "description": "9 contact hours",
        "pdf": "",
        "topics": [
          "Electronic conversion systems application to renewable energy generation systems: Basic schemes and functional advantages, Power control and management systems for grid integration, island detection systems, synchronizing with the grid; Issues in integration of converter based sources; Network voltage management; Power quality management and Frequency management; Influence of PV/WECS on system transient response. Introduction to grid connectivity of RE systems, smart grid and emerging technologies, operating principles and models of smart gird components."
        ],
        "isSample": false
      }
    ],
    "experiments": [],
    "pyq": [],
    "model": [],
    "series": [],
    "videos": [],
    "important": [],
    "revision": []
  },

  /* ---------- CSE · Other Semesters (Sample placeholders until full syllabus is provided) ---------- */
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

  /* ---------- Other Departments (Sample placeholders until full syllabus is provided) ---------- */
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

/* Official KTU Academic Calendar Metadata (B.Tech Even Semester 2026–27) */
const CALENDAR_META = {
  university: "APJ Abdul Kalam Technological University",
  orderNo: "U.O.No. 3194/2026/KTU",
  fileRef: "KTU/ASST3(ACADEMIC)/5074/2023",
  orderDate: "2026-12-19",
  orderDateLabel: "19.12.2026",
  signatory: "Dr. Suneesh S S, Dean (Academic)",
  coverage: "Even Semester 2026–27 · B.Tech S2, S4, S6 & S8 (Dec 2026 – Jun 2027)",
  defaultYear: 2026,
  defaultMonth: 11,
  months: [
    { year: 2026, month: 11, label: "Dec 26" },
    { year: 2027, month: 0, label: "Jan 27" },
    { year: 2027, month: 1, label: "Feb 27" },
    { year: 2027, month: 2, label: "Mar 27" },
    { year: 2027, month: 3, label: "Apr 27" },
    { year: 2027, month: 4, label: "May 27" },
    { year: 2027, month: 5, label: "Jun 27" }
  ],
  instructionalDays: {
    S8: 88,
    S6: 83,
    S4: 83,
    S2: 70
  },
  officialNote: "In the event that holidays are declared by the district collector or the state government, the institutions are required to reschedule the lost instructional days within the same semester, including Saturdays, to ensure the timely completion of the syllabus.",
  pdfNotes: [
    "B.Tech S2 End Semester Examinations: the Apr 30, 2027 grid cell in the PDF erroneously repeats the exam line under Class End; May 12, 2027 (confirmed in both the May 2027 grid and summary table #22) is used here.",
    "B.Tech S4 & S6 Internal Marks: the order summary table lists both Apr 16 (#31) and Apr 21 (#34), 2027; both entries are included as published."
  ]
};

/* Academic Calendar Events (Official B.Tech S2, S4, S6 & S8 — AY 2026–27 Even Sem) */
const EVENTS = [
  /* Shared Holidays & Non-Instructional Spans */
  { date: "2026-12-19", endDate: "2026-12-27", type: "holiday", title: "Christmas Vacation", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-01-02", type: "holiday", title: "Mannam Jayanthi", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-01-25", endDate: "2027-01-29", type: "academic", title: "CV Camp (Non-instructional days, excl. Jan 26)", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-01-26", type: "holiday", title: "Republic Day", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-03-06", type: "holiday", title: "Maha Shivaratri", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-03-10", type: "holiday", title: "Id-ul-Fitr (Ramzan)*", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-03-25", type: "holiday", title: "Maundy Thursday", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-03-26", type: "holiday", title: "Good Friday", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-04-14", type: "holiday", title: "Dr. B.R. Ambedkar Jayanti", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-04-15", type: "holiday", title: "Vishu", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-05-01", type: "holiday", title: "May Day", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-05-17", type: "holiday", title: "Bakrid", sems: ["S2", "S4", "S6", "S8"], isSample: false },
  { date: "2027-06-15", type: "holiday", title: "Muharam", sems: ["S2", "S4", "S6", "S8"], isSample: false },

  /* B.Tech S4, S6 & S8 (Pages 2–4) */
  { date: "2026-12-07", type: "academic", title: "Commencement of B.Tech S8 classes", sems: ["S8"], milestone: "start", isSample: false },
  { date: "2026-12-14", type: "academic", title: "Commencement of B.Tech S4 & S6 classes", sems: ["S4", "S6"], milestone: "start", isSample: false },
  { date: "2026-12-16", type: "academic", title: "Semester Enrollment begins (S4, S6 & S8)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2026-12-28", type: "academic", title: "Reopening of colleges after Christmas vacation", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2026-12-29", type: "academic", title: "Semester Enrollment ends (S4, S6 & S8)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2026-12-30", type: "academic", title: "Course Selection and Mapping begins (R, H & M)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-01-01", type: "academic", title: "Last date for First Advisory Meeting", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-01-05", type: "academic", title: "Course Selection and Mapping ends (R, H & M)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-01-08", type: "academic", title: "Last date for corrections related to Course Selection & Mapping", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-01-11", type: "academic", title: "Exam Registration begins (R, H & M)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-01-18", type: "academic", title: "Exam Registration ends (R, H & M)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-02-02", type: "exam", title: "First Series Test to be completed (S8 · R, H & M)", sems: ["S8"], milestone: "series1", isSample: false },
  { date: "2027-02-09", type: "exam", title: "First Series Test to be completed (S4 & S6 · R, H & M)", sems: ["S4", "S6"], milestone: "series1", isSample: false },
  { date: "2027-02-12", type: "academic", title: "Last date for First Internal Audit (College-level IQAC)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-02-15", type: "academic", title: "Last date for Second Advisory Meeting", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-02-23", type: "academic", title: "KTU Midterm Survey — Syllabus Coverage", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-02-25", type: "academic", title: "Exam Registration — Last date for College-level submission", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-03-16", type: "exam", title: "Second Series Test to be completed (S8)", sems: ["S8"], milestone: "series2", isSample: false },
  { date: "2027-03-23", type: "exam", title: "Second Series Test to be completed (S4 & S6 · R, H & M)", sems: ["S4", "S6"], milestone: "series2", isSample: false },
  { date: "2027-03-29", type: "academic", title: "Honours & Minor Mini Project Evaluation to be completed (S8)", sems: ["S8"], isSample: false },
  { date: "2027-03-30", type: "academic", title: "KTU Survey 2 — Syllabus Coverage", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-03-31", type: "academic", title: "End Semester Students Feedback (Mandatory)", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-04-02", type: "academic", title: "Class Ends & Publish Attendance / IA Marks (S8)", sems: ["S8"], milestone: "classEnd", isSample: false },
  { date: "2027-04-05", type: "academic", title: "Last date for Entering Attendance (S8 · R, H & M)", sems: ["S8"], isSample: false },
  { date: "2027-04-07", type: "academic", title: "S6 Mini Project Evaluation to be completed", sems: ["S6"], isSample: false },
  { date: "2027-04-08", type: "academic", title: "Last date for Entering Internals (S8)", sems: ["S8"], isSample: false },
  { date: "2027-04-09", type: "academic", title: "Class Ends & Publish Attendance / IA Marks (S4 & S6)", sems: ["S4", "S6"], milestone: "classEnd", isSample: false },
  { date: "2027-04-12", type: "academic", title: "Last date for Entering Attendance on KTU Portal (S4 & S6)", sems: ["S4", "S6"], isSample: false },
  { date: "2027-04-16", type: "academic", title: "Last date for Entering Internals on KTU Portal (S4 & S6)", sems: ["S4", "S6"], isSample: false },
  { date: "2027-04-19", type: "exam", title: "Commencement of End Semester Examinations (B.Tech S8)", sems: ["S8"], milestone: "ese", isSample: false },
  { date: "2027-04-19", type: "exam", title: "Commencement of Lab Examinations (B.Tech S4 & S6)", sems: ["S4", "S6"], isSample: false },
  { date: "2027-04-21", type: "academic", title: "Last date for Entering Internal Marks on KTU Portal (S4 & S6 · per table #34)", sems: ["S4", "S6"], isSample: false },
  { date: "2027-04-29", type: "academic", title: "Commencement of University Valuation Camp", sems: ["S4", "S6", "S8"], isSample: false },
  { date: "2027-05-03", type: "exam", title: "Commencement of End Semester Examinations (B.Tech S6)", sems: ["S6"], milestone: "ese", isSample: false },
  { date: "2027-05-04", type: "exam", title: "Commencement of End Semester Examinations (B.Tech S4)", sems: ["S4"], milestone: "ese", isSample: false },

  /* B.Tech S2 (Pages 5–7) */
  { date: "2027-01-11", type: "academic", title: "Commencement of B.Tech S2 Classes", sems: ["S2"], milestone: "start", isSample: false },
  { date: "2027-01-12", type: "academic", title: "Semester Enrollment begins (S2)", sems: ["S2"], isSample: false },
  { date: "2027-01-18", type: "academic", title: "Semester Enrollment ends (S2)", sems: ["S2"], isSample: false },
  { date: "2027-01-19", type: "academic", title: "Course Selection and Mapping begins (S2)", sems: ["S2"], isSample: false },
  { date: "2027-02-01", type: "academic", title: "Last date for First Advisory Meeting (S2)", sems: ["S2"], isSample: false },
  { date: "2027-02-02", type: "academic", title: "Course Selection and Mapping ends (S2)", sems: ["S2"], isSample: false },
  { date: "2027-02-08", type: "academic", title: "Last date for corrections related to Course Selection & Mapping (S2)", sems: ["S2"], isSample: false },
  { date: "2027-03-03", type: "exam", title: "First Series Test to be completed (S2)", sems: ["S2"], milestone: "series1", isSample: false },
  { date: "2027-03-05", type: "academic", title: "Exam Registration begins (S2)", sems: ["S2"], isSample: false },
  { date: "2027-03-16", type: "academic", title: "Last date for Second Advisory Meeting (S2)", sems: ["S2"], isSample: false },
  { date: "2027-03-18", type: "academic", title: "Exam Registration ends (S2)", sems: ["S2"], isSample: false },
  { date: "2027-03-19", type: "academic", title: "KTU Midterm Survey — Syllabus Coverage (S2)", sems: ["S2"], isSample: false },
  { date: "2027-03-23", type: "academic", title: "B.Tech S2 Exam Registration — Last date for College-level Submission", sems: ["S2"], isSample: false },
  { date: "2027-04-07", type: "academic", title: "KTU Survey 2 — Syllabus Coverage (S2)", sems: ["S2"], isSample: false },
  { date: "2027-04-19", type: "exam", title: "Second Series Test to be completed (S2)", sems: ["S2"], milestone: "series2", isSample: false },
  { date: "2027-04-20", type: "academic", title: "End Semester Students Feedback (Mandatory · S2)", sems: ["S2"], isSample: false },
  { date: "2027-04-30", type: "academic", title: "Class Ends & Publish Attendance / IA Marks (S2)", sems: ["S2"], milestone: "classEnd", isSample: false },
  { date: "2027-05-03", type: "academic", title: "Last date for Entering Attendance on KTU Portal (S2)", sems: ["S2"], isSample: false },
  { date: "2027-05-06", type: "academic", title: "Last date for Entering Internal Marks on KTU Portal (S2)", sems: ["S2"], isSample: false },
  { date: "2027-05-10", type: "academic", title: "Last date for Entering Attendance & Internal Marks without Fine (S2)", sems: ["S2"], isSample: false },
  { date: "2027-05-12", type: "exam", title: "Commencement of End Semester Examinations (B.Tech S2)", sems: ["S2"], milestone: "ese", isSample: false }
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
        body: "Your theme preference and intro-seen flag are stored only in your browser (localStorage / sessionStorage)."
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
