export interface JavaScriptCheck {
  name: string;
  args: unknown[];
  expected: unknown;
}
export type BrowserLessonExercise =
  | { language: 'javascript'; prompt: string; starter: string; entry: string; cases: JavaScriptCheck[] }
  | { language: 'sql'; prompt: string; starter: string; solution: string };

export const BROWSER_LESSONS: Record<string, BrowserLessonExercise> = {
  'web-typescript-boundaries': {
    language: 'javascript',
    prompt: 'Test the runtime guard in JavaScript. Return true only for an object with a positive safe integer id and an Applied or Interview status. TypeScript can call the same checks at runtime.',
    starter: 'function isApplication(value) {\n  // Validate the shape and both fields.\n}',
    entry: 'isApplication',
    cases: [
      { name: 'Valid record', args: [{ id: 3, status: 'Interview' }], expected: true },
      { name: 'Null response', args: [null], expected: false },
      { name: 'Wrong ID type', args: [{ id: '3', status: 'Applied' }], expected: false },
      { name: 'Invalid status', args: [{ id: 1, status: 'Unknown' }], expected: false },
      { name: 'Fractions are not IDs', args: [{ id: 1.5, status: 'Applied' }], expected: false }
    ]
  },
  'web-rest-fetch': {
    language: 'javascript',
    prompt: 'Write responseState(status). Return loaded for 200, empty for 204, sign-in for 401, missing for 404, and error otherwise.',
    starter: 'function responseState(status) {\n  // Map the response to the UI state.\n}',
    entry: 'responseState',
    cases: [
      { name: 'Success with data', args: [200], expected: 'loaded' },
      { name: 'Success without content', args: [204], expected: 'empty' },
      { name: 'Sign-in required', args: [401], expected: 'sign-in' },
      { name: 'Missing record', args: [404], expected: 'missing' },
      { name: 'Server failure', args: [500], expected: 'error' }
    ]
  },
  "js-values-loops": {
    "language": "javascript",
    "prompt": "Write countPassing(scores) to return how many scores are 60 or above.",
    "starter": "function countPassing(scores) {\n  // Add your loop here.\n}",
    "cases": [
      {
        "name": "Mixed scores",
        "args": [
          [
            57,
            65,
            60
          ]
        ],
        "expected": 2
      },
      {
        "name": "Empty list",
        "args": [
          []
        ],
        "expected": 0
      },
      {
        "name": "Below the cutoff",
        "args": [
          [
            20,
            59
          ]
        ],
        "expected": 0
      }
    ],
    "entry": "countPassing"
  },
  "js-array-methods": {
    "language": "javascript",
    "prompt": "Write doublePassing(values) with filter and map. Keep values of 30 or above, in their original order, and double them.",
    "starter": "function doublePassing(values) {\n  // Filter, then map.\n}",
    "cases": [
      {
        "name": "Mixed input",
        "args": [
          [
            12,
            37,
            45,
            10
          ]
        ],
        "expected": [
          74,
          90
        ]
      },
      {
        "name": "Boundary values",
        "args": [
          [
            30,
            29,
            30
          ]
        ],
        "expected": [
          60,
          60
        ]
      },
      {
        "name": "Empty array",
        "args": [
          []
        ],
        "expected": []
      }
    ],
    "entry": "doublePassing"
  },
  "sql-select-where": {
    "language": "sql",
    "prompt": "Select emp_name for employees with IDs 1 and 2. Order by emp_id.",
    "starter": "SELECT emp_name\nFROM employees\n-- Filter rows and order the results",
    "solution": "SELECT emp_name FROM employees WHERE emp_id IN (1,2) ORDER BY emp_id"
  },
  "sql-first-joins": {
    "language": "sql",
    "prompt": "Show each employee's name followed by their manager's name. Keep employees without a manager. Order by the employee’s ID.",
    "starter": "SELECT e.emp_name, m.emp_name AS manager\nFROM employees e\n-- Join the employees table to itself\nORDER BY e.emp_id",
    "solution": "SELECT e.emp_name, m.emp_name AS manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id ORDER BY e.emp_id"
  },
  "sql-first-grouping": {
    "language": "sql",
    "prompt": "Return the department ID and number of employees for departments with at least two employees. Order by department ID.",
    "starter": "SELECT dept_id, COUNT(*) AS staff\nFROM employees\n-- Group, filter and order",
    "solution": "SELECT dept_id, COUNT(*) AS staff FROM employees GROUP BY dept_id HAVING COUNT(*) >= 2 ORDER BY dept_id"
  }
};
