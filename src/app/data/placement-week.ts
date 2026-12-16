export interface WeekDay {
  title: string;
  goal: string;
  lessons: [string, string][];
  practice: [string, number, string | null, string][];
}

export const PLACEMENT_WEEK: WeekDay[] = [
  {
    "title": "Python and problem solving",
    "goal": "Write functions, trace loops and explain the cost of a simple solution.",
    "lessons": [
      [
        "foundation-python-oop",
        "python-first-program"
      ],
      [
        "foundation-python-oop",
        "python-variables-input"
      ],
      [
        "foundation-python-oop",
        "python-decisions"
      ],
      [
        "foundation-python-oop",
        "python-loops-collections"
      ],
      [
        "foundation-python-oop",
        "python-functions"
      ],
      [
        "foundation-python-oop",
        "dsa-first-complexity"
      ]
    ],
    "practice": [
      [
        "Python fundamentals lab",
        45,
        "/book/foundation-python-oop/python-loops-collections",
        "Write a counting function. Trace it with an empty list and a repeated value."
      ],
      [
        "Must-75 starter problems",
        75,
        "/practice",
        "Try Two Sum, Contains Duplicate and Valid Anagram. Explain a brute-force approach before optimizing."
      ],
      [
        "Explain and review",
        25,
        null,
        "Explain what O(n) means and identify the cost of a nested loop."
      ]
    ]
  },
  {
    "title": "SQL and databases",
    "goal": "Query data, explain joins and model a small database.",
    "lessons": [
      [
        "foundation-dbms-os",
        "sql-select-where"
      ],
      [
        "foundation-dbms-os",
        "sql-first-joins"
      ],
      [
        "foundation-dbms-os",
        "sql-first-grouping"
      ],
      [
        "foundation-dbms-os",
        "dbms-normalization-acid"
      ]
    ],
    "practice": [
      [
        "SQL Lab",
        90,
        "/sql-lab",
        "Write filtering, join and aggregation queries without copying the reference."
      ],
      [
        "Design a schema",
        35,
        null,
        "Sketch Customers and Orders, mark both keys and explain what should happen when an order fails."
      ]
    ]
  },
  {
    "title": "Frontend and HTTP",
    "goal": "Follow a browser request and build a small component that displays data.",
    "lessons": [
      [
        "fullstack-js",
        "html-css-first-page"
      ],
      [
        "fullstack-js",
        "js-values-loops"
      ],
      [
        "fullstack-js",
        "js-array-methods"
      ],
      [
        "fullstack-js",
        "react-first-state"
      ],
      [
        "branch-python-backend",
        "http-first-request"
      ]
    ],
    "practice": [
      [
        "Build a small UI",
        90,
        null,
        "Make a labelled form and render a list. Add loading, empty and error states to your sketch."
      ],
      [
        "HTTP review",
        55,
        null,
        "Sketch GET and POST requests. Explain 200, 201, 400, 404 and 500, and which failures a client should handle."
      ]
    ]
  },
  {
    "title": "Python backend and testing",
    "goal": "Build basic Flask and FastAPI routes and explain how you would test them.",
    "lessons": [
      [
        "branch-python-backend",
        "fastapi-first-route"
      ],
      [
        "branch-python-backend",
        "flask-first-route"
      ],
      [
        "foundation-python-oop",
        "python-first-tests"
      ],
      [
        "branch-python-backend",
        "fastapi-pydantic-async-di"
      ]
    ],
    "practice": [
      [
        "Implement and test routes",
        85,
        null,
        "Build a read endpoint in each framework. Test an existing ID, an invalid ID and a missing ID."
      ],
      [
        "Explain your projects",
        35,
        "/mocks",
        "Trace a request in TerraVault and myMentor using the linked source files."
      ]
    ]
  },
  {
    "title": "Java, OOP and Spring Boot",
    "goal": "Write a small Java class and trace a Spring request from controller to service.",
    "lessons": [
      [
        "fullstack-java",
        "java-first-program"
      ],
      [
        "fullstack-java",
        "java-conditions-arrays"
      ],
      [
        "fullstack-java",
        "java-first-classes"
      ],
      [
        "fullstack-java",
        "java-methods-strings"
      ],
      [
        "fullstack-java",
        "java-first-collections"
      ],
      [
        "fullstack-java",
        "spring-boot-architecture"
      ]
    ],
    "practice": [
      [
        "Practise Java and REST",
        100,
        null,
        "Build a Book class and a tiny service. Explain where validation, business logic and persistence belong."
      ],
      [
        "StoreBook interview rehearsal",
        25,
        "/mocks",
        "Prepare an answer based on the code you can show. Explain one design choice and one improvement."
      ]
    ]
  },
  {
    "title": "Systems, networking and Git",
    "goal": "Explain processes, follow a network request and use Git safely.",
    "lessons": [
      [
        "foundation-dbms-os",
        "os-process-thread-basics"
      ],
      [
        "network-security",
        "network-first-connection"
      ],
      [
        "foundation-dbms-os",
        "cn-http-dns-tcp-cors"
      ],
      [
        "foundation-python-oop",
        "git-workflows-debugging"
      ],
      [
        "cloud-devops",
        "docker-first-container"
      ]
    ],
    "practice": [
      [
        "Systems practice",
        65,
        null,
        "Sketch DNS to HTTP and explain what changes when two programs share a CPU."
      ],
      [
        "Git and Docker practice",
        55,
        null,
        "Create a branch, inspect a diff and describe how you would run the same service in a container."
      ]
    ]
  },
  {
    "title": "Mock interview and revision",
    "goal": "Practise a timed round and turn weak answers into a follow-up plan.",
    "lessons": [
      [
        "hr-behavioral",
        "hr-first-project-story"
      ],
      [
        "system-design",
        "design-first-bottleneck"
      ]
    ],
    "practice": [
      [
        "Timed coding",
        75,
        "/practice",
        "Solve two unfamiliar problems. Narrate the approach, complexity and edge cases."
      ],
      [
        "Timed SQL",
        45,
        "/sql-lab",
        "Solve two problems, then check joins, NULL handling and result order."
      ],
      [
        "Mock and project defence",
        60,
        "/mocks",
        "Take a technical mock and explain one project without notes."
      ],
      [
        "Review weak spots",
        30,
        "/library",
        "Choose the three concepts you missed and schedule them for the next study week."
      ]
    ]
  }
];
