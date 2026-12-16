export interface JavaScriptCheck {
  name: string;
  args: unknown[];
  expected: unknown;
}
export type BrowserLessonExercise =
  | { language: 'javascript'; prompt: string; starter: string; entry: string; cases: JavaScriptCheck[] }
  | { language: 'sql'; prompt: string; starter: string; solution: string };

export const BROWSER_LESSONS: Record<string, BrowserLessonExercise> = {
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
