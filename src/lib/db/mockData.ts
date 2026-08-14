import { Branch, Semester, Subject, Unit, Topic, Resource, QuizQuestion, AppSettings, SyllabusVersion, ChangeLogItem, ReportItem } from '../types';

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: 'cse-aids',
    code: 'CSE (AI & DS)',
    name: 'Computer Science & Engineering (Artificial Intelligence & Data Science)',
    isPrimary: true,
    description: 'Official JNTUK R23 B.Tech curriculum for Artificial Intelligence and Data Science specialization.',
  },
  {
    id: 'cse',
    code: 'CSE',
    name: 'Computer Science & Engineering',
    isPrimary: false,
    description: 'General Computer Science & Engineering curriculum.',
  },
  {
    id: 'ece',
    code: 'ECE',
    name: 'Electronics & Communication Engineering',
    isPrimary: false,
    description: 'Electronics & Communication Engineering curriculum.',
  },
];

export const INITIAL_SEMESTERS: Semester[] = [
  { id: 'sem-1-1', year: 1, semNumber: 1, label: '1-1', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-1-2', year: 1, semNumber: 2, label: '1-2', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-2-1', year: 2, semNumber: 1, label: '2-1', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-2-2', year: 2, semNumber: 2, label: '2-2', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-3-1', year: 3, semNumber: 1, label: '3-1', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-3-2', year: 3, semNumber: 2, label: '3-2', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-4-1', year: 4, semNumber: 1, label: '4-1', isAvailable: true, branchId: 'cse-aids' },
  { id: 'sem-4-2', year: 4, semNumber: 2, label: '4-2', isAvailable: true, branchId: 'cse-aids' },
];

export const INITIAL_SUBJECTS: Subject[] = [
  // Semester 2-1
  {
    id: 'sub-dbms',
    code: 'R2321051',
    name: 'Database Management Systems',
    credits: 3,
    category: 'Professional Core',
    description: 'Comprehensive study of relational models, SQL, normalization, transaction processing, indexing, and concurrency control.',
    year: 2,
    semNumber: 1,
    semesterId: 'sem-2-1',
    branchId: 'cse-aids',
    displayOrder: 1,
    status: 'Published',
  },
  {
    id: 'sub-java',
    code: 'R2321052',
    name: 'Object Oriented Programming through Java',
    credits: 3,
    category: 'Professional Core',
    description: 'OOP concepts, inheritance, polymorphism, exception handling, multithreading, stream API, and collection framework in Java.',
    year: 2,
    semNumber: 1,
    semesterId: 'sem-2-1',
    branchId: 'cse-aids',
    displayOrder: 2,
    status: 'Published',
  },
  {
    id: 'sub-mfcs',
    code: 'R2321053',
    name: 'Mathematical Foundations of Computer Science',
    credits: 3,
    category: 'Basic Sciences',
    description: 'Mathematical logic, set theory, algebraic structures, recurrence relations, graph theory, and trees.',
    year: 2,
    semNumber: 1,
    semesterId: 'sem-2-1',
    branchId: 'cse-aids',
    displayOrder: 3,
    status: 'Published',
  },
  {
    id: 'sub-python-ds',
    code: 'R2321054',
    name: 'Python Programming for Data Science',
    credits: 3,
    category: 'Professional Core',
    description: 'Data analysis, NumPy array manipulation, Pandas dataframes, Matplotlib visualization, and Scikit-Learn basics.',
    year: 2,
    semNumber: 1,
    semesterId: 'sem-2-1',
    branchId: 'cse-aids',
    displayOrder: 4,
    status: 'Published',
  },
  // Semester 2-2
  {
    id: 'sub-os',
    code: 'R2322051',
    name: 'Operating Systems',
    credits: 3,
    category: 'Professional Core',
    description: 'Process management, CPU scheduling, synchronization, deadlocks, memory virtualization, and file systems.',
    year: 2,
    semNumber: 2,
    semesterId: 'sem-2-2',
    branchId: 'cse-aids',
    displayOrder: 1,
    status: 'Published',
  },
  {
    id: 'sub-aiml',
    code: 'R2322052',
    name: 'Introduction to AI & Machine Learning',
    credits: 3,
    category: 'Professional Core',
    description: 'Foundations of intelligent agents, search algorithms, supervised learning, unsupervised clustering, and neural networks.',
    year: 2,
    semNumber: 2,
    semesterId: 'sem-2-2',
    branchId: 'cse-aids',
    displayOrder: 2,
    status: 'Published',
  },
  // Semester 1-1
  {
    id: 'sub-c-prog',
    code: 'R2311051',
    name: 'Introduction to Programming (C & Problem Solving)',
    credits: 3,
    category: 'Basic Engineering',
    description: 'Algorithmic thinking, control structures, functions, arrays, pointers, structures, and file I/O in C.',
    year: 1,
    semNumber: 1,
    semesterId: 'sem-1-1',
    branchId: 'cse-aids',
    displayOrder: 1,
    status: 'Published',
  },
  {
    id: 'sub-m1',
    code: 'R2311001',
    name: 'Engineering Mathematics I (Linear Algebra & Calculus)',
    credits: 3,
    category: 'Basic Sciences',
    description: 'Matrices, Eigenvalues, Cayley-Hamilton Theorem, Mean Value Theorems, Partial Differentiation, and Maxima/Minima.',
    year: 1,
    semNumber: 1,
    semesterId: 'sem-1-1',
    branchId: 'cse-aids',
    displayOrder: 2,
    status: 'Published',
  },
  // Semester 1-2
  {
    id: 'sub-ds',
    code: 'R2312051',
    name: 'Data Structures',
    credits: 3,
    category: 'Professional Core',
    description: 'Linear & non-linear structures: Arrays, Stacks, Queues, Linked Lists, Trees, Graphs, Hashing, and Sorting algorithms.',
    year: 1,
    semNumber: 2,
    semesterId: 'sem-1-2',
    branchId: 'cse-aids',
    displayOrder: 1,
    status: 'Published',
  },
];

export const INITIAL_UNITS: Unit[] = [
  // DBMS Units
  {
    id: 'unit-dbms-1',
    subjectId: 'sub-dbms',
    unitNumber: 1,
    title: 'Introduction & Database System Architecture',
    description: 'Overview of Database Systems, Data Abstraction, Data Independence, Database Languages, ER Model, Entity Sets, Attributes, Relationships, and ER Diagram Design.',
    displayOrder: 1,
  },
  {
    id: 'unit-dbms-2',
    subjectId: 'sub-dbms',
    unitNumber: 2,
    title: 'Relational Model & Structured Query Language (SQL)',
    description: 'Relational Algebra, Tuple Relational Calculus, Basic SQL Queries, Nested Queries, Aggregates, Joins, Triggers, Views, and Integrity Constraints.',
    displayOrder: 2,
  },
  {
    id: 'unit-dbms-3',
    subjectId: 'sub-dbms',
    unitNumber: 3,
    title: 'Normalization & Database Design',
    description: 'Functional Dependencies, Decomposition, Normal Forms: 1NF, 2NF, 3NF, BCNF, Multi-valued Dependencies, and 4NF.',
    displayOrder: 3,
  },
  {
    id: 'unit-dbms-4',
    subjectId: 'sub-dbms',
    unitNumber: 4,
    title: 'Transaction Processing & Concurrency Control',
    description: 'Transaction Concept, ACID Properties, Serializability, Two-Phase Locking (2PL), Deadlock Handling, and Concurrency Protocols.',
    displayOrder: 4,
  },

  // Operating Systems Units
  {
    id: 'unit-os-1',
    subjectId: 'sub-os',
    unitNumber: 1,
    title: 'Overview of Operating Systems & Process Management',
    description: 'OS Services, System Calls, Process Concept, Process States, Process Control Block (PCB), Context Switching, and CPU Scheduling Algorithms.',
    displayOrder: 1,
  },
  {
    id: 'unit-os-2',
    subjectId: 'sub-os',
    unitNumber: 2,
    title: 'Process Synchronization & Deadlocks',
    description: 'Critical Section Problem, Peterson Solution, Semaphores, Monitors, Classic Synchronization Problems, Banker Algorithm, and Deadlock Prevention.',
    displayOrder: 2,
  },
];

export const INITIAL_TOPICS: Topic[] = [
  // DBMS Unit 1 Topics
  {
    id: 'topic-er-model',
    unitId: 'unit-dbms-1',
    subjectId: 'sub-dbms',
    title: 'Entity-Relationship (ER) Modeling',
    simpleExplanation: 'An ER model represents the logical structure of a database visually using Entities (things/objects), Attributes (properties), and Relationships (connections between entities). Think of it like a blueprint before building a house.',
    keyConcepts: [
      'Entity: A real-world object (e.g., Student, Course)',
      'Attribute: Characteristic of an entity (e.g., RollNo, Name)',
      'Key Attribute: Uniquely identifies an entity (e.g., Student ID)',
      'Relationship: Association between two or more entities (e.g., Student ENROLLS IN Course)'
    ],
    example: 'A University Database has "Student" and "Department" entities. The relationship "BELONGS_TO" connects a Student entity to their Department.',
    importantPoints: [
      'Rectangles denote Entity Sets',
      'Ellipses denote Attributes (underlined for Key attributes)',
      'Diamonds denote Relationship Sets',
      'Lines connect attributes to entity sets and entity sets to relationship sets'
    ],
    difficulty: 'Easy',
    displayOrder: 1,
    status: 'Published',
    relatedTopicIds: ['topic-relational-algebra', 'topic-normalization-3nf']
  },
  {
    id: 'topic-relational-algebra',
    unitId: 'unit-dbms-2',
    subjectId: 'sub-dbms',
    title: 'Relational Algebra Operations',
    simpleExplanation: 'Relational algebra is a procedural query language that works on relational tables. It takes one or two tables as input and produces a new table as the output using operators like Select, Project, Join, and Union.',
    keyConcepts: [
      'Selection (σ): Filters rows based on a given condition',
      'Projection (π): Selects specific columns from a table',
      'Cartesian Product (×): Combines every row of one table with every row of another',
      'Natural Join (⋈): Combines rows from two tables based on matching common column values'
    ],
    example: 'To find names of students in CSE branch: π_Name (σ_Branch="CSE" (Student))',
    importantPoints: [
      'Selection operates on rows (horizontal filtering)',
      'Projection operates on columns (vertical filtering)',
      'Relational algebra forms the theoretical foundation for SQL query optimization'
    ],
    difficulty: 'Medium',
    displayOrder: 2,
    status: 'Published',
    relatedTopicIds: ['topic-er-model', 'topic-sql-joins']
  },
  {
    id: 'topic-sql-joins',
    unitId: 'unit-dbms-2',
    subjectId: 'sub-dbms',
    title: 'SQL Joins & Complex Queries',
    simpleExplanation: 'SQL Joins allow you to combine records from two or more tables in a relational database based on a related column between them (like primary key and foreign key).',
    keyConcepts: [
      'INNER JOIN: Returns rows when there is a match in both tables',
      'LEFT JOIN: Returns all rows from left table and matching rows from right table',
      'RIGHT JOIN: Returns all rows from right table and matching rows from left table',
      'FULL OUTER JOIN: Returns rows when there is a match in either left or right table'
    ],
    example: 'SELECT S.Name, C.CourseName FROM Students S INNER JOIN Enrollments E ON S.Id = E.StudentId INNER JOIN Courses C ON E.CourseId = C.Id;',
    importantPoints: [
      'Primary Keys uniquely identify a record in a table',
      'Foreign Keys enforce referential integrity between tables',
      'Always index foreign key columns to improve join performance'
    ],
    difficulty: 'Medium',
    displayOrder: 3,
    status: 'Published',
    relatedTopicIds: ['topic-relational-algebra', 'topic-normalization-3nf']
  },
  {
    id: 'topic-normalization-3nf',
    unitId: 'unit-dbms-3',
    subjectId: 'sub-dbms',
    title: 'Database Normalization (1NF, 2NF, 3NF, BCNF)',
    simpleExplanation: 'Normalization is the process of organizing database tables to reduce data redundancy and eliminate insert, update, and delete anomalies.',
    keyConcepts: [
      '1NF (First Normal Form): All column values must be atomic (no arrays or multi-values)',
      '2NF: Must be in 1NF and no partial dependency (non-prime attribute dependent on part of candidate key)',
      '3NF: Must be in 2NF and no transitive dependency (non-prime attribute depending on another non-prime attribute)',
      'BCNF (Boyce-Codd Normal Form): Strict version of 3NF where for X -> Y, X must be a super key'
    ],
    example: 'Converting an unnormalized student record with multiple phone numbers into separate rows (1NF), and moving address details to a ZIP lookup table (3NF).',
    importantPoints: [
      'Redundancy causes insertion, update, and deletion anomalies',
      'Lossless-join decomposition ensures data integrity during normalization',
      'BCNF is stronger than 3NF'
    ],
    difficulty: 'Hard',
    displayOrder: 1,
    status: 'Published',
    relatedTopicIds: ['topic-acid-properties']
  },
  {
    id: 'topic-acid-properties',
    unitId: 'unit-dbms-4',
    subjectId: 'sub-dbms',
    title: 'ACID Properties & Transaction Control',
    simpleExplanation: 'ACID properties guarantee that database transactions are processed reliably even in cases of system crashes, power failures, or concurrent user requests.',
    keyConcepts: [
      'Atomicity: "All or Nothing" - Either the entire transaction completes or none of it is executed',
      'Consistency: The database transitions from one valid state to another valid state',
      'Isolation: Concurrent transactions run independently without interfering with each other',
      'Durability: Once committed, changes survive any subsequent crash permanently'
    ],
    example: 'Bank Money Transfer: Debiting \$500 from Account A and crediting \$500 to Account B must occur together atomically.',
    importantPoints: [
      'DBMS recovery managers enforce Atomicity and Durability using write-ahead logging (WAL)',
      'Concurrency control modules enforce Isolation using locking protocols (2PL)',
      'COMMIT permanently saves changes, ROLLBACK reverts changes'
    ],
    difficulty: 'Medium',
    displayOrder: 1,
    status: 'Published',
    relatedTopicIds: ['topic-normalization-3nf']
  },

  // OS Unit 1 Topics
  {
    id: 'topic-process-states',
    unitId: 'unit-os-1',
    subjectId: 'sub-os',
    title: 'Process Concept & State Transitions',
    simpleExplanation: 'A process is a program in execution. As a process executes, it changes state between New, Ready, Running, Waiting (Blocked), and Terminated.',
    keyConcepts: [
      'New: The process is being created',
      'Ready: The process is waiting to be assigned to a CPU core',
      'Running: Instructions are currently being executed by the CPU',
      'Waiting: The process is waiting for an I/O event or signal',
      'Terminated: The process has finished execution'
    ],
    example: 'When you open a web browser, the OS loads the binary into memory (New -> Ready), assigns CPU time (Running), and waits for network packets (Waiting).',
    importantPoints: [
      'Process Control Block (PCB) stores PID, Program Counter, CPU registers, and state',
      'Context switching saves the current process state and restores another process state'
    ],
    difficulty: 'Easy',
    displayOrder: 1,
    status: 'Published',
    relatedTopicIds: ['topic-cpu-scheduling']
  },
  {
    id: 'topic-cpu-scheduling',
    unitId: 'unit-os-1',
    subjectId: 'sub-os',
    title: 'CPU Scheduling Algorithms (FCFS, SJF, Round Robin)',
    simpleExplanation: 'CPU scheduling algorithms determine which process in the ready queue gets the CPU next, balancing throughput, turnaround time, response time, and CPU utilization.',
    keyConcepts: [
      'First-Come First-Served (FCFS): Non-preemptive, suffers from Convoy Effect',
      'Shortest Job First (SJF): Selects process with smallest CPU burst length (optimal average wait time)',
      'Round Robin (RR): Preemptive scheduling with a fixed Time Quantum / Time Slice'
    ],
    example: 'In Round Robin with 2ms quantum: P1 (burst 5ms) executes 2ms, gets preempted, P2 executes, then P1 resumes.',
    importantPoints: [
      'Preemptive scheduling can interrupt running processes',
      'Gantt charts are used to visualize scheduling timelines and calculate average waiting time'
    ],
    difficulty: 'Medium',
    displayOrder: 2,
    status: 'Published',
    relatedTopicIds: ['topic-process-states']
  }
];

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'res-yt-dbms-1',
    title: 'Complete ER Diagram Tutorial for JNTUK DBMS',
    description: 'Detailed explanation of Entities, Attributes, Relationships, and ER Diagram creation with real university exam problems.',
    type: 'YouTube',
    url: 'https://www.youtube.com/watch?v=QpdhBUYk7Kk',
    channelOrSource: 'Gate Smashers',
    subjectId: 'sub-dbms',
    unitId: 'unit-dbms-1',
    topicId: 'topic-er-model',
    displayOrder: 1,
    status: 'Active',
    createdDate: '2026-01-15',
  },
  {
    id: 'res-pdf-dbms-official',
    title: 'JNTUK B.Tech R23 CSE (AI&DS) Official Syllabus Copy',
    description: 'Official university curriculum document for 1st, 2nd, 3rd, and 4th year AI & Data Science regulation R23.',
    type: 'OfficialSyllabus',
    url: '/documents/JNTUK_R23_CSE_AIDS_Syllabus.pdf',
    fileSize: '2.4 MB',
    channelOrSource: 'JNTU Kakinada Academic Council',
    subjectId: 'sub-dbms',
    isOfficialSyllabus: true,
    effectiveDate: '2023-2027',
    displayOrder: 1,
    status: 'Active',
    createdDate: '2026-01-10',
  },
  {
    id: 'res-pdf-dbms-notes',
    title: 'DBMS Unit-1 Comprehensive Revision Notes',
    description: 'Handwritten and structured notes covering ER models, Relational Algebra, and Key Constraints.',
    type: 'PDF',
    url: '/documents/DBMS_Unit_1_Notes.pdf',
    fileSize: '1.8 MB',
    channelOrSource: 'TECH MATE Faculty Panel',
    subjectId: 'sub-dbms',
    unitId: 'unit-dbms-1',
    displayOrder: 2,
    status: 'Active',
    createdDate: '2026-01-20',
  }
];

export const INITIAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-dbms-1',
    topicId: 'topic-er-model',
    unitId: 'unit-dbms-1',
    subjectId: 'sub-dbms',
    question: 'In an ER Diagram, which symbol represents an Attribute?',
    options: ['Rectangle', 'Ellipse / Oval', 'Diamond', 'Double Rectangle'],
    correctAnswer: 1,
    explanation: 'Ellipses (Ovals) represent Attributes in standard Entity-Relationship diagrams. Rectangles represent Entities, and Diamonds represent Relationships.',
    difficulty: 'Easy',
  },
  {
    id: 'q-dbms-2',
    topicId: 'topic-relational-algebra',
    unitId: 'unit-dbms-2',
    subjectId: 'sub-dbms',
    question: 'Which Relational Algebra operation is used to select specific columns from a relation table?',
    options: ['Selection (σ)', 'Projection (π)', 'Union (∪)', 'Cartesian Product (×)'],
    correctAnswer: 1,
    explanation: 'Projection (π) performs vertical filtering by selecting specific columns, whereas Selection (σ) performs horizontal filtering of rows based on conditions.',
    difficulty: 'Medium',
  },
  {
    id: 'q-dbms-3',
    topicId: 'topic-normalization-3nf',
    unitId: 'unit-dbms-3',
    subjectId: 'sub-dbms',
    question: 'A relation is in 3NF if it is in 2NF and there is no ________ dependency.',
    options: ['Partial', 'Transitive', 'Multi-valued', 'Join'],
    correctAnswer: 1,
    explanation: 'Third Normal Form (3NF) eliminates transitive dependencies where a non-key attribute depends on another non-key attribute.',
    difficulty: 'Medium',
  },
  {
    id: 'q-dbms-4',
    topicId: 'topic-acid-properties',
    unitId: 'unit-dbms-4',
    subjectId: 'sub-dbms',
    question: 'Which ACID property ensures that either all operations of a transaction execute completely or none of them do?',
    options: ['Consistency', 'Isolation', 'Atomicity', 'Durability'],
    correctAnswer: 2,
    explanation: 'Atomicity is the "all-or-nothing" rule. If any part of the transaction fails, the entire transaction is aborted and rolled back.',
    difficulty: 'Easy',
  }
];

export const INITIAL_SETTINGS: AppSettings = {
  instagramHandle: '@Akxshzz.exe',
  supportEmail: 'chaitraakashguthula@gmail.com',
  supportDescription: 'For syllabus corrections, missing materials, technical queries, or feedback regarding TECH MATE platform.',
  currentSyllabusVersion: 'R23 v1.0',
  aiEnabled: true,
};

export const INITIAL_VERSIONS: SyllabusVersion[] = [
  {
    id: 'ver-r23-1.0',
    versionName: 'R23 v1.0',
    regulation: 'JNTUK R23',
    branchId: 'cse-aids',
    effectiveDate: '2023-08-01',
    status: 'Published',
    notes: 'Initial official published syllabus release for JNTUK R23 B.Tech CSE (AI & DS).',
    createdAt: '2026-01-01',
    publishedAt: '2026-01-05',
  },
  {
    id: 'ver-r23-1.1-draft',
    versionName: 'R23 v1.1 (Draft)',
    regulation: 'JNTUK R23',
    branchId: 'cse-aids',
    effectiveDate: '2026-09-01',
    status: 'Draft',
    notes: 'Draft update adding emerging GenAI & MLOps topics to 4th year curriculum.',
    createdAt: '2026-02-10',
  }
];

export const INITIAL_CHANGELOG: ChangeLogItem[] = [
  {
    id: 'cl-1',
    adminUsername: 'akash@69',
    action: 'PUBLISH',
    entityType: 'Version',
    entityId: 'ver-r23-1.0',
    entityName: 'R23 v1.0 Syllabus Baseline',
    details: 'Published initial baseline curriculum for JNTUK R23 CSE (AI & DS).',
    timestamp: '2026-01-05 10:30 AM',
  },
  {
    id: 'cl-2',
    adminUsername: 'akash@69',
    action: 'ADD',
    entityType: 'Resource',
    entityId: 'res-pdf-dbms-official',
    entityName: 'Official Syllabus Copy PDF',
    details: 'Uploaded verified official university curriculum document.',
    timestamp: '2026-01-10 02:15 PM',
  }
];

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: 'rep-1',
    studentName: 'Rahul V.',
    category: 'Incorrect topic',
    subjectId: 'sub-dbms',
    topicId: 'topic-normalization-3nf',
    description: 'Subtopic for 4NF could use an additional example on multi-valued dependencies.',
    status: 'In Review',
    createdAt: '2026-02-12 11:45 AM',
  }
];
