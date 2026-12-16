import { SYSTEM_DESIGN_MODULES } from './system-design-lessons';

export interface LearningModule { title: string; ids: string[]; }

export const LEARNING_SEQUENCES: Record<string, LearningModule[]> = {
  "foundation-python-oop": [
    {
      "title": "Write small programs",
      "ids": [
        "python-first-program",
        "python-variables-input",
        "python-decisions",
        "python-loops-collections",
        "python-functions"
      ]
    },
    {
      "title": "Build a program you can change",
      "ids": [
        "python-first-class",
        "python-files-tracker",
        "python-first-tests",
        "git-workflows-debugging"
      ]
    },
    {
      "title": "Explain costs and design decisions",
      "ids": [
        "dsa-first-complexity",
        "python-collections-exceptions-pytest",
        "python-internals-generators",
        "oop-solid-patterns"
      ]
    }
  ],
  "foundation-dbms-os": [
    {
      "title": "Query and model data",
      "ids": [
        "sql-select-where",
        "sql-first-joins",
        "sql-first-grouping",
        "dbms-normalization-acid",
        "sql-joins-ctes-windows"
      ]
    },
    {
      "title": "Follow a running program",
      "ids": [
        "os-process-thread-basics",
        "os-processes-deadlocks-memory",
        "cn-http-dns-tcp-cors"
      ]
    }
  ],
  "fullstack-js": [
    { title: 'Build accessible pages and model data', ids: [
      'html-css-first-page', 'js-values-loops', 'js-array-methods', 'web-typescript-boundaries'
    ] },
    { title: 'Connect the browser to a REST service', ids: [
      'js-event-loop', 'web-rest-fetch', 'react-first-state', 'web-react-effects'
    ] },
    { title: 'Build, test and operate the backend', ids: [
      'web-node-backend', 'apis-database-indexing', 'web-fullstack-testing', 'frontend-ssr-performance'
    ] }
  ],
  "branch-python-backend": [
    {
      "title": "Serve your first request",
      "ids": [
        "http-first-request",
        "fastapi-first-route",
        "flask-first-route"
      ]
    },
    {
      "title": "Build a service you can test",
      "ids": [
        "fastapi-pydantic-async-di",
        "flask-factory-blueprints-wsgi",
        "sqlalchemy-alembic-pytest"
      ]
    },
    {
      "title": "Protect requests and records",
      "ids": [
        "python-auth-jwt-rbac"
      ]
    }
  ],
  "fullstack-java": [
    {
      "title": "Write and model a Java program",
      "ids": [
        "java-first-program",
        "java-conditions-arrays",
        "java-methods-strings",
        "java-first-classes",
        "java-first-collections"
      ]
    },
    {
      "title": "Develop a Java service",
      "ids": [
        "java-collections-streams-exceptions",
        "spring-boot-architecture",
        "hibernate-jpa-performance"
      ]
    },
    {
      "title": "Reason about production behavior",
      "ids": [
        "jvm-concurrency",
        "spring-cloud-jwt-storebook"
      ]
    }
  ],
  "ai-ml": [
    {
      "title": "Evaluate a prediction",
      "ids": [
        "ml-first-evaluation",
        "ml-confusion-matrix-basics",
        "supervised-optimization",
        "evaluation-mlops"
      ]
    },
    {
      "title": "Work with language models",
      "ids": [
        "neural-transformers",
        "genai-rag-llmops"
      ]
    }
  ],
  "cybersecurity": [
    {
      "title": "Protect identities and records",
      "ids": [
        "security-first-permissions",
        "security-test-record-ownership",
        "applied-cryptography",
        "iam-oauth-jwt"
      ]
    },
    {
      "title": "Review and monitor an application",
      "ids": [
        "owasp-top-10",
        "soc-siem-linux-ir"
      ]
    }
  ],
  "cloud-devops": [
    {
      "title": "Package and run an application",
      "ids": [
        "docker-first-container",
        "docker-deep-dive-compose"
      ]
    },
    {
      "title": "Release and operate services",
      "ids": [
        "cloud-vpc-observability",
        "docker-kubernetes",
        "cicd-canary-iac"
      ]
    }
  ],
  "system-design": [
    ...SYSTEM_DESIGN_MODULES.map(module => ({ title: module.title, ids: [...module.ids] })),
    { title: 'Apply the fundamentals to a real design', ids: [
      'design-first-bottleneck', 'mysql-internals-indexing-tuning', 'caching-load-balancing',
      'databases-cap-sharding', 'rate-limiting-async-ha', 'project-system-design-case-studies'
    ] }
  ],
  "big-data": [
    {
      "title": "Move and process data",
      "ids": [
        "data-batch-stream",
        "storage-lambda-kappa",
        "apache-spark-internals"
      ]
    },
    {
      "title": "Consume events safely",
      "ids": [
        "kafka-event-streaming"
      ]
    }
  ],
  "network-security": [
    {
      "title": "Trace a local and remote connection",
      "ids": [
        "network-first-connection",
        "network-ip-ports",
        "subnetting-routing-troubleshooting",
        "osi-tcp-tls13"
      ]
    },
    {
      "title": "Control and monitor traffic",
      "ids": [
        "firewalls-zero-trust",
        "ddos-bgp-packet-defense"
      ]
    }
  ],
  "hr-behavioral": [
    {
      "title": "Build and defend your story",
      "ids": [
        "hr-first-project-story",
        "star-method-behavioral",
        "resume-project-deep-dive"
      ]
    },
    {
      "title": "Discuss the role and offer",
      "ids": [
        "salary-offer-company-fit"
      ]
    }
  ],
  "service-desk-itsm": [
    {
      "title": "Triage and record incidents",
      "ids": [
        "itsm-first-triage",
        "itil-incident-problem-change",
        "servicenow-platform-basics"
      ]
    },
    {
      "title": "Troubleshoot enterprise access",
      "ids": [
        "enterprise-troubleshooting-active-directory"
      ]
    }
  ]
};
