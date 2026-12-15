import { SqlChallenge, SqlTablePreview } from '../core/models';

export const SQL_LAB_SCHEMA_SQL = `
CREATE TABLE departments (
  dept_id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL,
  location TEXT NOT NULL,
  budget INTEGER NOT NULL
);

CREATE TABLE employees (
  emp_id INTEGER PRIMARY KEY,
  emp_name TEXT NOT NULL,
  email TEXT NOT NULL,
  dept_id INTEGER NOT NULL,
  manager_id INTEGER,
  salary INTEGER NOT NULL,
  bonus INTEGER,
  hire_date TEXT NOT NULL,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE customers (
  cust_id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  city TEXT NOT NULL,
  signup_date TEXT NOT NULL
);

CREATE TABLE orders (
  order_id INTEGER PRIMARY KEY,
  cust_id INTEGER NOT NULL,
  order_date TEXT NOT NULL,
  category TEXT NOT NULL,
  amount REAL NOT NULL,
  status TEXT NOT NULL,
  FOREIGN KEY (cust_id) REFERENCES customers(cust_id)
);

INSERT INTO departments (dept_id, dept_name, location, budget) VALUES
  (10, 'Engineering', 'Bengaluru', 1200000),
  (20, 'Product', 'Bengaluru', 650000),
  (30, 'Data & AI', 'Hyderabad', 900000),
  (40, 'Security', 'Pune', 540000),
  (50, 'Legal', 'Mumbai', 300000);

INSERT INTO employees (emp_id, emp_name, email, dept_id, manager_id, salary, bonus, hire_date) VALUES
  (1,  'Ananya Sharma',   'ananya.sharma@storebook.in', 10, NULL, 140000, 20000, '2021-03-10'),
  (2,  'Rohan Kulkarni',  'rohan.k@storebook.in',       10, 1,    110000, 15000, '2022-01-15'),
  (3,  'Priya Nair',      'priya.nair@storebook.in',    10, 2,    120000, 10000, '2022-06-01'),
  (4,  'Arjun Mehta',     'arjun.mehta@storebook.in',   10, 2,     95000, NULL,  '2023-02-20'),
  (5,  'Kavya Iyer',      'kavya.iyer@storebook.in',    10, 2,     95000, 5000,  '2023-07-11'),
  (6,  'Vikram Desai',    'vikram.desai@storebook.in',  20, 1,    105000, 12000, '2021-11-05'),
  (7,  'Neha Verma',      'neha.verma@storebook.in',    20, 6,     82000, NULL,  '2023-04-18'),
  (8,  'Siddharth Rao',   'sid.rao@storebook.in',       20, 6,     68000, 4000,  '2024-01-09'),
  (9,  'Meera Krishnan',  'meera.k@storebook.in',       30, 1,    115000, 14000, '2022-03-22'),
  (10, 'Devansh Patel',   'devansh.p@storebook.in',     30, 9,     88000, NULL,  '2023-05-14'),
  (11, 'Riya Banerjee',   'riya.b@storebook.in',        30, 9,     88000, 6000,  '2023-09-01'),
  (12, 'Kabir Malhotra',  'kabir.m@storebook.in',       40, 1,     92000, 8000,  '2022-08-19'),
  (13, 'Sneha Joshi',     'sneha.joshi@storebook.in',   40, 12,    98000, NULL,  '2024-02-01'),
  (14, 'Arjun Mehta Jr',  'arjun.mehta@storebook.in',   10, 2,     62000, NULL,  '2024-08-12');

INSERT INTO customers (cust_id, full_name, city, signup_date) VALUES
  (1, 'Aarav Singh',    'Bengaluru', '2024-11-02'),
  (2, 'Ishita Kapoor',  'Delhi',     '2024-11-18'),
  (3, 'Karan Bhatia',   'Mumbai',    '2024-12-05'),
  (4, 'Diya Menon',     'Bengaluru', '2024-12-19'),
  (5, 'Nikhil Agarwal', 'Hyderabad', '2025-01-04'),
  (6, 'Tanya Saxena',   'Delhi',     '2025-01-12'),
  (7, 'Pranav Gokhale', 'Pune',      '2025-01-25'),
  (8, 'Sanya Chawla',   'Mumbai',    '2025-02-03');

INSERT INTO orders (order_id, cust_id, order_date, category, amount, status) VALUES
  (101, 1, '2025-01-05', 'System Design', 1200.00, 'PAID'),
  (102, 2, '2025-01-08', 'DSA',            800.00, 'PAID'),
  (103, 3, '2025-01-12', 'Backend',       1500.00, 'CANCELLED'),
  (104, 1, '2025-01-20', 'Backend',       1800.00, 'PAID'),
  (105, 4, '2025-01-24', 'Cloud',         1100.00, 'PAID'),
  (106, 2, '2025-02-02', 'System Design', 1400.00, 'PAID'),
  (107, 5, '2025-02-06', 'DSA',            950.00, 'PAID'),
  (108, 1, '2025-02-10', 'Backend',       1499.00, 'PAID'),
  (109, 1, '2025-02-10', 'Backend',       1499.00, 'PAID'),
  (110, 3, '2025-02-14', 'Cloud',         1300.00, 'PAID'),
  (111, 6, '2025-02-19', 'DSA',            750.00, 'REFUNDED'),
  (112, 4, '2025-02-26', 'System Design', 1600.00, 'PAID'),
  (113, 2, '2025-03-03', 'Backend',       2100.00, 'PAID'),
  (114, 5, '2025-03-09', 'Cloud',         1250.00, 'PAID'),
  (115, 1, '2025-03-15', 'System Design', 2200.00, 'PAID'),
  (116, 3, '2025-03-21', 'DSA',            900.00, 'CANCELLED'),
  (117, 6, '2025-03-27', 'Backend',       1700.00, 'PAID'),
  (118, 4, '2025-04-02', 'Cloud',         1350.00, 'PAID');
`;

export const SQL_LAB_TABLE_PREVIEWS: SqlTablePreview[] = [
  {
    name: 'departments',
    description: '5 company departments (note: Legal has 0 employees to test LEFT JOIN anti-joins).',
    columns: [
      { name: 'dept_id', type: 'INT', keyNote: 'PK' },
      { name: 'dept_name', type: 'TEXT' },
      { name: 'location', type: 'TEXT' },
      { name: 'budget', type: 'INT' },
    ],
    sampleRows: [
      [10, 'Engineering', 'Bengaluru', 1200000],
      [20, 'Product', 'Bengaluru', 650000],
      [30, 'Data & AI', 'Hyderabad', 900000],
      [40, 'Security', 'Pune', 540000],
      [50, 'Legal', 'Mumbai', 300000],
    ],
  },
  {
    name: 'employees',
    description:
      '14 staff rows with NULL bonuses, tied salaries (95k, 88k), a duplicate email, and reports earning above their manager.',
    columns: [
      { name: 'emp_id', type: 'INT', keyNote: 'PK' },
      { name: 'emp_name', type: 'TEXT' },
      { name: 'email', type: 'TEXT' },
      { name: 'dept_id', type: 'INT', keyNote: 'FK -> departments' },
      { name: 'manager_id', type: 'INT', keyNote: 'Self-FK -> emp_id' },
      { name: 'salary', type: 'INT' },
      { name: 'bonus', type: 'INT', keyNote: 'Nullable' },
      { name: 'hire_date', type: 'DATE' },
    ],
    sampleRows: [
      [1, 'Ananya Sharma', 'ananya.sharma@storebook.in', 10, null, 140000, 20000, '2021-03-10'],
      [2, 'Rohan Kulkarni', 'rohan.k@storebook.in', 10, 1, 110000, 15000, '2022-01-15'],
      [3, 'Priya Nair', 'priya.nair@storebook.in', 10, 2, 120000, 10000, '2022-06-01'],
      [4, 'Arjun Mehta', 'arjun.mehta@storebook.in', 10, 2, 95000, null, '2023-02-20'],
      [13, 'Sneha Joshi', 'sneha.joshi@storebook.in', 40, 12, 98000, null, '2024-02-01'],
    ],
  },
  {
    name: 'customers',
    description: '8 StoreBook buyers across 5 Indian cities (customers 7 & 8 have placed 0 orders).',
    columns: [
      { name: 'cust_id', type: 'INT', keyNote: 'PK' },
      { name: 'full_name', type: 'TEXT' },
      { name: 'city', type: 'TEXT' },
      { name: 'signup_date', type: 'DATE' },
    ],
    sampleRows: [
      [1, 'Aarav Singh', 'Bengaluru', '2024-11-02'],
      [2, 'Ishita Kapoor', 'Delhi', '2024-11-18'],
      [4, 'Diya Menon', 'Bengaluru', '2024-12-19'],
      [7, 'Pranav Gokhale', 'Pune', '2025-01-25'],
      [8, 'Sanya Chawla', 'Mumbai', '2025-02-03'],
    ],
  },
  {
    name: 'orders',
    description:
      '18 StoreBook e-commerce orders (PAID, CANCELLED, REFUNDED) spanning Jan–Apr 2025, including one duplicate charge on 2025-02-10.',
    columns: [
      { name: 'order_id', type: 'INT', keyNote: 'PK' },
      { name: 'cust_id', type: 'INT', keyNote: 'FK -> customers' },
      { name: 'order_date', type: 'DATE' },
      { name: 'category', type: 'TEXT' },
      { name: 'amount', type: 'DECIMAL' },
      { name: 'status', type: 'TEXT' },
    ],
    sampleRows: [
      [101, 1, '2025-01-05', 'System Design', 1200, 'PAID'],
      [103, 3, '2025-01-12', 'Backend', 1500, 'CANCELLED'],
      [108, 1, '2025-02-10', 'Backend', 1499, 'PAID'],
      [109, 1, '2025-02-10', 'Backend', 1499, 'PAID'],
      [111, 6, '2025-02-19', 'DSA', 750, 'REFUNDED'],
    ],
  },
];

export const SQL_LAB_CHALLENGES: SqlChallenge[] = [
  // =========================================================================
  // TIER 1 · Filtering, NULLs & GROUP BY (01–05)
  // =========================================================================
  {
    id: 'sql-01',
    number: '01',
    title: 'High-Earning Engineering Staff',
    tier: 'Tier 1 · Filtering & NULLs',
    difficulty: 'Easy',
    companySignal: 'Capgemini · TCS · Infosys',
    prompt:
      'Return emp_name and salary for all employees in department 10 (Engineering) who earn at least 95000, sorted by salary descending and then emp_name ascending.',
    whyInterviewersAsk:
      'Checks basic WHERE filtering, inclusive boundaries (>=), and deterministic multi-column tie-breaking in ORDER BY.',
    expectedColumns: ['emp_name', 'salary'],
    orderMatters: true,
    starterSql: `SELECT emp_name, salary\nFROM employees\nWHERE dept_id = 10\nORDER BY salary DESC;`,
    hint: 'Add AND salary >= 95000 in WHERE, and add emp_name ASC as the second sort key in ORDER BY.',
    solutionSql: `SELECT emp_name, salary
FROM employees
WHERE dept_id = 10
  AND salary >= 95000
ORDER BY salary DESC, emp_name ASC;`,
    explanation:
      'When two employees tie at 95000 (Arjun Mehta and Kavya Iyer), adding emp_name ASC guarantees a deterministic row order across MySQL versions.',
  },
  {
    id: 'sql-02',
    number: '02',
    title: 'NULL-Safe Total Compensation',
    tier: 'Tier 1 · Filtering & NULLs',
    difficulty: 'Easy',
    companySignal: 'Cognizant · Wipro · Accenture',
    prompt:
      'Calculate total_comp (salary + bonus, treating NULL bonus as 0) for every employee whose bonus IS NULL. Return emp_name and total_comp, ordered by total_comp descending and emp_name ascending.',
    whyInterviewersAsk:
      'In SQL, 95000 + NULL evaluates to NULL—not 95000. Interviewers love testing IFNULL/COALESCE and IS NULL vs = NULL.',
    expectedColumns: ['emp_name', 'total_comp'],
    orderMatters: true,
    starterSql: `SELECT emp_name, salary + COALESCE(bonus, 0) AS total_comp\nFROM employees\n-- Filter only rows with NULL bonus\nORDER BY total_comp DESC, emp_name ASC;`,
    hint: 'Never write bonus = NULL (that is always UNKNOWN). Use WHERE bonus IS NULL.',
    solutionSql: `SELECT emp_name, salary + COALESCE(bonus, 0) AS total_comp
FROM employees
WHERE bonus IS NULL
ORDER BY total_comp DESC, emp_name ASC;`,
    explanation:
      'COALESCE(bonus, 0) (or MySQL IFNULL(bonus, 0)) converts NULL to 0 before addition. Always check NULLs with IS NULL or IS NOT NULL.',
  },
  {
    id: 'sql-03',
    number: '03',
    title: 'Find Duplicate Employee Emails',
    tier: 'Tier 1 · Filtering & NULLs',
    difficulty: 'Easy',
    companySignal: 'LeetCode 182 · Top Fresher Classic',
    prompt:
      'Find all duplicate email addresses in the employees table along with their occurrence count (alias email_count). Return email and email_count.',
    whyInterviewersAsk:
      'Tests the #1 SQL execution-order rule: WHERE filters rows BEFORE grouping, while HAVING filters groups AFTER COUNT(*) is computed.',
    expectedColumns: ['email', 'email_count'],
    orderMatters: false,
    starterSql: `SELECT email, COUNT(*) AS email_count\nFROM employees\nGROUP BY email;`,
    hint: 'Add HAVING COUNT(*) > 1 after GROUP BY email.',
    solutionSql: `SELECT email, COUNT(*) AS email_count
FROM employees
GROUP BY email
HAVING COUNT(*) > 1;`,
    explanation:
      'SQL evaluates FROM -> WHERE -> GROUP BY -> HAVING -> SELECT. Because COUNT(*) is an aggregate over each email group, it belongs in HAVING, never WHERE.',
  },
  {
    id: 'sql-04',
    number: '04',
    title: 'Departments With High Average Pay',
    tier: 'Tier 1 · Filtering & NULLs',
    difficulty: 'Easy',
    companySignal: 'Capgemini · Deloitte · Razorpay',
    prompt:
      'For each department that has at least 2 employees and an average salary strictly greater than 90000, return dept_id, headcount, and avg_salary (rounded to 2 decimals). Order by avg_salary descending.',
    whyInterviewersAsk:
      'Verifies combining multiple aggregate conditions inside HAVING and formatting numbers cleanly with ROUND().',
    expectedColumns: ['dept_id', 'headcount', 'avg_salary'],
    orderMatters: true,
    starterSql: `SELECT dept_id,\n       COUNT(*) AS headcount,\n       ROUND(AVG(salary), 2) AS avg_salary\nFROM employees\nGROUP BY dept_id;`,
    hint: 'Use HAVING COUNT(*) >= 2 AND AVG(salary) > 90000, then ORDER BY avg_salary DESC.',
    solutionSql: `SELECT dept_id,
       COUNT(*) AS headcount,
       ROUND(AVG(salary), 2) AS avg_salary
FROM employees
GROUP BY dept_id
HAVING COUNT(*) >= 2
   AND AVG(salary) > 90000
ORDER BY avg_salary DESC;`,
    explanation:
      'Grouping by dept_id calculates headcount and average pay per team; HAVING filters out Product (avg 85,000) while keeping Engineering, Data & AI, and Security.',
  },
  {
    id: 'sql-05',
    number: '05',
    title: 'Salary Band Bucketing With CASE WHEN',
    tier: 'Tier 1 · Filtering & NULLs',
    difficulty: 'Easy',
    companySignal: 'Zoho · Freshworks · Swiggy',
    prompt:
      'Classify every employee into a salary_band: "Senior" if salary >= 110000, "Mid" if salary >= 85000, else "Junior". Return salary_band and emp_count, ordered by emp_count descending and salary_band ascending.',
    whyInterviewersAsk:
      'CASE WHEN inside GROUP BY is used constantly in backend analytics dashboards and HR compensation reports.',
    expectedColumns: ['salary_band', 'emp_count'],
    orderMatters: true,
    starterSql: `SELECT\n  CASE\n    WHEN salary >= 110000 THEN 'Senior'\n    WHEN salary >= 85000 THEN 'Mid'\n    ELSE 'Junior'\n  END AS salary_band,\n  COUNT(*) AS emp_count\nFROM employees\n-- Group by the band and sort`,
    hint: 'Group by salary_band (or repeat the CASE expression in GROUP BY) and order by emp_count DESC, salary_band ASC.',
    solutionSql: `SELECT
  CASE
    WHEN salary >= 110000 THEN 'Senior'
    WHEN salary >= 85000 THEN 'Mid'
    ELSE 'Junior'
  END AS salary_band,
  COUNT(*) AS emp_count
FROM employees
GROUP BY salary_band
ORDER BY emp_count DESC, salary_band ASC;`,
    explanation:
      'CASE WHEN evaluates top-to-bottom and stops at the first true branch, so an employee earning 120000 matches "Senior" and never falls into "Mid".',
  },

  // =========================================================================
  // TIER 2 · JOINs, Self-Joins & Anti-Joins (06–10)
  // =========================================================================
  {
    id: 'sql-06',
    number: '06',
    title: 'Departments With Zero Employees',
    tier: 'Tier 2 · JOINs & Anti-Joins',
    difficulty: 'Easy',
    companySignal: 'Capgemini · Oracle · PayPal',
    prompt:
      'Find all departments that currently have zero employees assigned to them. Return dept_id and dept_name.',
    whyInterviewersAsk:
      'The classic LEFT JOIN + IS NULL anti-join pattern. Using INNER JOIN here silently drops the very department you are trying to find!',
    expectedColumns: ['dept_id', 'dept_name'],
    orderMatters: false,
    starterSql: `SELECT d.dept_id, d.dept_name\nFROM departments d\nLEFT JOIN employees e ON d.dept_id = e.dept_id;`,
    hint: 'Keep only unmatched rows by adding WHERE e.emp_id IS NULL.',
    solutionSql: `SELECT d.dept_id, d.dept_name
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;`,
    explanation:
      'LEFT JOIN preserves every department—even Legal (dept_id 50)—filling employee columns with NULL. Filtering WHERE e.emp_id IS NULL isolates empty departments.',
  },
  {
    id: 'sql-07',
    number: '07',
    title: 'Employees Earning More Than Their Manager',
    tier: 'Tier 2 · JOINs & Anti-Joins',
    difficulty: 'Easy',
    companySignal: 'LeetCode 181 · Asked Everywhere',
    prompt:
      'Find every employee whose salary is strictly higher than their direct manager’s salary. Return emp_name, emp_salary, manager_name, and manager_salary, ordered by emp_name ascending.',
    whyInterviewersAsk:
      'Tests self-join aliasing (joining employees e to employees m on e.manager_id = m.emp_id).',
    expectedColumns: ['emp_name', 'emp_salary', 'manager_name', 'manager_salary'],
    orderMatters: true,
    starterSql: `SELECT e.emp_name,\n       e.salary AS emp_salary,\n       m.emp_name AS manager_name,\n       m.salary AS manager_salary\nFROM employees e\nJOIN employees m ON e.manager_id = m.emp_id;`,
    hint: 'Add WHERE e.salary > m.salary and ORDER BY e.emp_name ASC.',
    solutionSql: `SELECT e.emp_name,
       e.salary AS emp_salary,
       m.emp_name AS manager_name,
       m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary
ORDER BY e.emp_name ASC;`,
    explanation:
      'An INNER JOIN naturally excludes the CEO (manager_id IS NULL) and pairs each employee with their manager row so salaries can be compared directly.',
  },
  {
    id: 'sql-08',
    number: '08',
    title: 'Customers Who Never Ordered',
    tier: 'Tier 2 · JOINs & Anti-Joins',
    difficulty: 'Easy',
    companySignal: 'LeetCode 183 · E-Commerce Staple',
    prompt:
      'List every customer who has never placed any order (of any status) on StoreBook. Return cust_id, full_name, and city, ordered by cust_id ascending.',
    whyInterviewersAsk:
      'Tests anti-join performance awareness: LEFT JOIN ... IS NULL or NOT EXISTS avoids the dangerous NULL-trap of NOT IN.',
    expectedColumns: ['cust_id', 'full_name', 'city'],
    orderMatters: true,
    starterSql: `SELECT c.cust_id, c.full_name, c.city\nFROM customers c\n-- LEFT JOIN orders and keep rows with no match`,
    hint: 'Ensure you order by c.cust_id ASC and check o.order_id IS NULL.',
    solutionSql: `SELECT c.cust_id, c.full_name, c.city
FROM customers c
LEFT JOIN orders o ON c.cust_id = o.cust_id
WHERE o.order_id IS NULL
ORDER BY c.cust_id ASC;`,
    explanation:
      'Pranav Gokhale (7) and Sanya Chawla (8) have no matching rows in orders. Prefer NOT EXISTS or LEFT JOIN ... IS NULL over NOT IN because a single NULL in a NOT IN subquery empties the entire result!',
  },
  {
    id: 'sql-09',
    number: '09',
    title: 'Employee Roster With Department & Manager',
    tier: 'Tier 2 · JOINs & Anti-Joins',
    difficulty: 'Medium',
    companySignal: 'Spring Boot / Hibernate Backend Rounds',
    prompt:
      'Return emp_name, dept_name, and manager_name for all employees in Bengaluru departments. Display "No Manager" when manager_id is NULL. Order by emp_id ascending.',
    whyInterviewersAsk:
      'Tests chaining INNER JOIN + LEFT JOIN together without accidentally dropping the CEO row who has NULL manager_id.',
    expectedColumns: ['emp_name', 'dept_name', 'manager_name'],
    orderMatters: true,
    starterSql: `SELECT e.emp_name,\n       d.dept_name,\n       COALESCE(m.emp_name, 'No Manager') AS manager_name\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\nLEFT JOIN employees m ON e.manager_id = m.emp_id;`,
    hint: 'Filter WHERE d.location = \'Bengaluru\' and ORDER BY e.emp_id ASC.',
    solutionSql: `SELECT e.emp_name,
       d.dept_name,
       COALESCE(m.emp_name, 'No Manager') AS manager_name
FROM employees e
JOIN departments d ON e.dept_id = d.dept_id
LEFT JOIN employees m ON e.manager_id = m.emp_id
WHERE d.location = 'Bengaluru'
ORDER BY e.emp_id ASC;`,
    explanation:
      'Because Ananya Sharma has manager_id = NULL, using LEFT JOIN for managers preserves her row while COALESCE prints a clean fallback label.',
  },
  {
    id: 'sql-10',
    number: '10',
    title: 'Paid Revenue Per Customer (The LEFT JOIN ON Trap)',
    tier: 'Tier 2 · JOINs & Anti-Joins',
    difficulty: 'Medium',
    companySignal: 'Amazon · Flipkart · Razorpay',
    prompt:
      'For EVERY customer (including those with 0 paid orders), return cust_id, full_name, paid_orders (count of PAID orders), and total_paid (sum of PAID amounts, 0 if none). Order by total_paid descending, cust_id ascending.',
    whyInterviewersAsk:
      'Huge fresher trap! Putting o.status = \'PAID\' inside WHERE secretly turns your LEFT JOIN into an INNER JOIN and drops zero-order customers.',
    expectedColumns: ['cust_id', 'full_name', 'paid_orders', 'total_paid'],
    orderMatters: true,
    starterSql: `SELECT c.cust_id,\n       c.full_name,\n       COUNT(o.order_id) AS paid_orders,\n       COALESCE(SUM(o.amount), 0) AS total_paid\nFROM customers c\nLEFT JOIN orders o\n  ON c.cust_id = o.cust_id\n-- Put the status filter in the RIGHT clause!\nGROUP BY c.cust_id, c.full_name\nORDER BY total_paid DESC, c.cust_id ASC;`,
    hint: 'Put AND o.status = \'PAID\' inside the LEFT JOIN ON clause (not WHERE!), and count COUNT(o.order_id) rather than COUNT(*).',
    solutionSql: `SELECT c.cust_id,
       c.full_name,
       COUNT(o.order_id) AS paid_orders,
       COALESCE(SUM(o.amount), 0) AS total_paid
FROM customers c
LEFT JOIN orders o
  ON c.cust_id = o.cust_id
 AND o.status = 'PAID'
GROUP BY c.cust_id, c.full_name
ORDER BY total_paid DESC, c.cust_id ASC;`,
    explanation:
      'Two critical rules in one query: (1) Filter the right-hand table inside ON so unmatched left rows stay with NULLs, and (2) use COUNT(o.order_id) instead of COUNT(*), which would wrongly count 1 for zero-order customers!',
  },

  // =========================================================================
  // TIER 3 · Subqueries, CTEs & Set Operations (11–15)
  // =========================================================================
  {
    id: 'sql-11',
    number: '11',
    title: 'Second Highest Distinct Salary',
    tier: 'Tier 3 · Subqueries & Sets',
    difficulty: 'Medium',
    companySignal: 'LeetCode 176 · #1 SQL Interview Question',
    prompt:
      'Return a single column second_highest_salary containing the 2nd highest DISTINCT salary in the entire company.',
    whyInterviewersAsk:
      'Tests handling ties (DISTINCT) and avoiding naive LIMIT 1 OFFSET 1 bugs when duplicates exist or fewer than 2 rows exist.',
    expectedColumns: ['second_highest_salary'],
    orderMatters: false,
    starterSql: `SELECT MAX(salary) AS second_highest_salary\nFROM employees\n-- Exclude the maximum salary using a subquery`,
    hint: 'SELECT MAX(salary) WHERE salary < (SELECT MAX(salary) FROM employees) works on every SQL engine and naturally returns NULL if there is no 2nd salary!',
    solutionSql: `SELECT MAX(salary) AS second_highest_salary
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);`,
    explanation:
      'The inner query finds 140000; the outer query finds the highest salary strictly below 140000 (120000). Bonus interview point: this handles ties automatically AND returns NULL instead of 0 rows when all salaries are identical.',
  },
  {
    id: 'sql-12',
    number: '12',
    title: 'Earning Above Own Department Average',
    tier: 'Tier 3 · Subqueries & Sets',
    difficulty: 'Medium',
    companySignal: 'Oracle · SAP · Cisco',
    prompt:
      'Find all employees whose salary is strictly greater than the average salary of their OWN department. Return emp_name, dept_id, and salary, ordered by dept_id ascending, salary descending.',
    whyInterviewersAsk:
      'Tests correlated subqueries vs. cleaner CTE/JOIN rewrites (which avoid re-scanning the table per employee row).',
    expectedColumns: ['emp_name', 'dept_id', 'salary'],
    orderMatters: true,
    starterSql: `WITH dept_avg AS (\n  SELECT dept_id, AVG(salary) AS avg_sal\n  FROM employees\n  GROUP BY dept_id\n)\nSELECT e.emp_name, e.dept_id, e.salary\nFROM employees e\nJOIN dept_avg d ON e.dept_id = d.dept_id\n-- Compare salary against avg_sal`,
    hint: 'Add WHERE e.salary > d.avg_sal ORDER BY e.dept_id ASC, e.salary DESC.',
    solutionSql: `WITH dept_avg AS (
  SELECT dept_id, AVG(salary) AS avg_sal
  FROM employees
  GROUP BY dept_id
)
SELECT e.emp_name, e.dept_id, e.salary
FROM employees e
JOIN dept_avg d ON e.dept_id = d.dept_id
WHERE e.salary > d.avg_sal
ORDER BY e.dept_id ASC, e.salary DESC;`,
    explanation:
      'Pre-aggregating department averages in a CTE computes each department average once, then joins in O(N) instead of running a correlated subquery per employee.',
  },
  {
    id: 'sql-13',
    number: '13',
    title: 'Highest-Paid Employee(s) in Every Department',
    tier: 'Tier 3 · Subqueries & Sets',
    difficulty: 'Medium',
    companySignal: 'LeetCode 184 · Product Companies',
    prompt:
      'Return dept_name, emp_name, and salary for the highest-paid employee(s) in each department (include all ties if two employees share the top salary). Order by dept_name ascending, emp_name ascending.',
    whyInterviewersAsk:
      'Tests why you CANNOT just write SELECT dept_id, emp_name, MAX(salary) GROUP BY dept_id (invalid in MySQL ONLY_FULL_GROUP_BY!).',
    expectedColumns: ['dept_name', 'emp_name', 'salary'],
    orderMatters: true,
    starterSql: `WITH max_per_dept AS (\n  SELECT dept_id, MAX(salary) AS max_sal\n  FROM employees\n  GROUP BY dept_id\n)\nSELECT d.dept_name, e.emp_name, e.salary\nFROM employees e\n-- Join max_per_dept on dept_id & salary, plus departments`,
    hint: 'Join employees back to the per-department MAX(salary) CTE on both dept_id and salary, then join departments for dept_name.',
    solutionSql: `WITH max_per_dept AS (
  SELECT dept_id, MAX(salary) AS max_sal
  FROM employees
  GROUP BY dept_id
)
SELECT d.dept_name, e.emp_name, e.salary
FROM employees e
JOIN max_per_dept m
  ON e.dept_id = m.dept_id
 AND e.salary = m.max_sal
JOIN departments d ON e.dept_id = d.dept_id
ORDER BY d.dept_name ASC, e.emp_name ASC;`,
    explanation:
      'Matching on BOTH dept_id and max_sal returns the exact top earner(s) in every department and safely handles ties without violating ONLY_FULL_GROUP_BY.',
  },
  {
    id: 'sql-14',
    number: '14',
    title: 'Customers Active in Both January and February',
    tier: 'Tier 3 · Subqueries & Sets',
    difficulty: 'Medium',
    companySignal: 'Swiggy · Zomato · Retention Analytics',
    prompt:
      'Find customers who placed at least one PAID order in January 2025 AND at least one PAID order in February 2025. Return cust_id and full_name, ordered by cust_id ascending.',
    whyInterviewersAsk:
      'Tests cohort intersection logic using INTERSECT, EXISTS, or conditional HAVING COUNT(DISTINCT month) = 2.',
    expectedColumns: ['cust_id', 'full_name'],
    orderMatters: true,
    starterSql: `SELECT c.cust_id, c.full_name\nFROM customers c\nWHERE c.cust_id IN (\n  -- PAID orders in Jan 2025 INTERSECT PAID orders in Feb 2025\n)\nORDER BY c.cust_id ASC;`,
    hint: 'Use INTERSECT (or two EXISTS clauses) filtering status = \'PAID\' for 2025-01 and 2025-02.',
    solutionSql: `SELECT c.cust_id, c.full_name
FROM customers c
WHERE c.cust_id IN (
  SELECT cust_id FROM orders
  WHERE status = 'PAID'
    AND order_date BETWEEN '2025-01-01' AND '2025-01-31'
  INTERSECT
  SELECT cust_id FROM orders
  WHERE status = 'PAID'
    AND order_date BETWEEN '2025-02-01' AND '2025-02-28'
)
ORDER BY c.cust_id ASC;`,
    explanation:
      'Aarav (1), Ishita (2), and Diya (4) bought PAID items in both months. Using ISO date ranges (BETWEEN \'2025-01-01\' AND \'2025-01-31\') is also sargable so MySQL can use an index on order_date!',
  },
  {
    id: 'sql-15',
    number: '15',
    title: 'Deduplicate Employees Keeping Lowest emp_id',
    tier: 'Tier 3 · Subqueries & Sets',
    difficulty: 'Medium',
    companySignal: 'LeetCode 196 · Data Hygiene Classic',
    prompt:
      'Write a SELECT query that returns the clean, deduplicated employee list keeping ONLY the row with the smallest emp_id for each unique email. Return emp_id, emp_name, and email, ordered by emp_id ascending.',
    whyInterviewersAsk:
      'In production databases, deduplicating records cleanly before adding a UNIQUE constraint on email is a real-world migration task.',
    expectedColumns: ['emp_id', 'emp_name', 'email'],
    orderMatters: true,
    starterSql: `SELECT emp_id, emp_name, email\nFROM employees\n-- Keep only the smallest emp_id per email\nORDER BY emp_id ASC;`,
    hint: 'Group by email and select MIN(emp_id) inside a subquery or CTE, then keep only matching emp_ids.',
    solutionSql: `SELECT emp_id, emp_name, email
FROM employees
WHERE emp_id IN (
  SELECT MIN(emp_id)
  FROM employees
  GROUP BY email
)
ORDER BY emp_id ASC;`,
    explanation:
      'Emp 4 (Arjun Mehta) and Emp 14 (Arjun Mehta Jr) share arjun.mehta@storebook.in. Keeping MIN(emp_id) per email retains row 4 and drops duplicate row 14.',
  },

  // =========================================================================
  // TIER 4 · Window Functions (16–20)
  // =========================================================================
  {
    id: 'sql-16',
    number: '16',
    title: 'Top 2 Distinct Salaries Per Department',
    tier: 'Tier 4 · Window Functions',
    difficulty: 'Hard',
    companySignal: 'LeetCode 185 · FAANG & 6+ LPA Gatekeeper',
    prompt:
      'Find all employees who earn one of the top 2 DISTINCT salaries in their department. Return dept_name, emp_name, salary, and salary_rank, ordered by dept_name ascending, salary descending, emp_name ascending.',
    whyInterviewersAsk:
      'Separates memorizers from real SQL engineers: knowing why DENSE_RANK() (1, 2, 2, 3) beats RANK() (1, 2, 2, 4) and ROW_NUMBER() (1, 2, 3, 4) on ties!',
    expectedColumns: ['dept_name', 'emp_name', 'salary', 'salary_rank'],
    orderMatters: true,
    starterSql: `WITH ranked AS (\n  SELECT d.dept_name,\n         e.emp_name,\n         e.salary,\n         -- Add DENSE_RANK() partitioned by dept_id ordered by salary DESC\n         1 AS salary_rank\n  FROM employees e\n  JOIN departments d ON e.dept_id = d.dept_id\n)\nSELECT dept_name, emp_name, salary, salary_rank\nFROM ranked\nWHERE salary_rank <= 2\nORDER BY dept_name ASC, salary DESC, emp_name ASC;`,
    hint: 'Compute DENSE_RANK() inside a CTE first (you cannot filter a window function directly inside WHERE), then filter WHERE salary_rank <= 2.',
    solutionSql: `WITH ranked AS (
  SELECT d.dept_name,
         e.emp_name,
         e.salary,
         DENSE_RANK() OVER (
           PARTITION BY e.dept_id
           ORDER BY e.salary DESC
         ) AS salary_rank
  FROM employees e
  JOIN departments d ON e.dept_id = d.dept_id
)
SELECT dept_name, emp_name, salary, salary_rank
FROM ranked
WHERE salary_rank <= 2
ORDER BY dept_name ASC, salary DESC, emp_name ASC;`,
    explanation:
      'In Data & AI, both Devansh and Riya earn 88000 (the 2nd highest distinct salary). DENSE_RANK() assigns both rank 2 so neither employee is wrongly dropped.',
  },
  {
    id: 'sql-17',
    number: '17',
    title: 'Running Cumulative Paid Revenue by Date',
    tier: 'Tier 4 · Window Functions',
    difficulty: 'Medium',
    companySignal: 'Razorpay · Paytm · FinTech Analytics',
    prompt:
      'Compute daily_revenue for every date that has PAID orders, plus running_total (cumulative PAID revenue up to that date). Return order_date, daily_revenue, and running_total, ordered by order_date ascending.',
    whyInterviewersAsk:
      'Tests combining GROUP BY daily aggregation with a window frame SUM() OVER (ORDER BY order_date).',
    expectedColumns: ['order_date', 'daily_revenue', 'running_total'],
    orderMatters: true,
    starterSql: `WITH daily AS (\n  SELECT order_date, ROUND(SUM(amount), 2) AS daily_revenue\n  FROM orders\n  WHERE status = 'PAID'\n  GROUP BY order_date\n)\nSELECT order_date,\n       daily_revenue\n       -- Add running_total using SUM() OVER (ORDER BY order_date)\nFROM daily\nORDER BY order_date ASC;`,
    hint: 'Aggregate per day in a CTE first so duplicate dates like 2025-02-10 sum cleanly before applying SUM(daily_revenue) OVER (ORDER BY order_date).',
    solutionSql: `WITH daily AS (
  SELECT order_date,
         ROUND(SUM(amount), 2) AS daily_revenue
  FROM orders
  WHERE status = 'PAID'
  GROUP BY order_date
)
SELECT order_date,
       daily_revenue,
       ROUND(SUM(daily_revenue) OVER (ORDER BY order_date), 2) AS running_total
FROM daily
ORDER BY order_date ASC;`,
    explanation:
      'Aggregating to one row per order_date first prevents duplicate-date peer rows from producing repeated running totals on 2025-02-10.',
  },
  {
    id: 'sql-18',
    number: '18',
    title: 'Month-over-Month (MoM) Paid Revenue Growth',
    tier: 'Tier 4 · Window Functions',
    difficulty: 'Hard',
    companySignal: 'Amazon · Flipkart · BI & Backend',
    prompt:
      'Aggregate PAID order revenue by order_month (format "YYYY-MM") and compute prev_month_revenue and revenue_delta (monthly_revenue - prev_month_revenue) using LAG(). Order by order_month ascending.',
    whyInterviewersAsk:
      'LAG() is the #1 window function for time-series analytics—comparing this period against the previous period without a slow self-join.',
    expectedColumns: ['order_month', 'monthly_revenue', 'prev_month_revenue', 'revenue_delta'],
    orderMatters: true,
    starterSql: `WITH monthly AS (\n  SELECT SUBSTR(order_date, 1, 7) AS order_month,\n         ROUND(SUM(amount), 2) AS monthly_revenue\n  FROM orders\n  WHERE status = 'PAID'\n  GROUP BY SUBSTR(order_date, 1, 7)\n)\nSELECT order_month,\n       monthly_revenue\n       -- Add prev_month_revenue and revenue_delta using LAG()\nFROM monthly\nORDER BY order_month ASC;`,
    hint: 'Use SUBSTR(order_date, 1, 7) to extract YYYY-MM (works in both MySQL and SQLite), then LAG(monthly_revenue) OVER (ORDER BY order_month).',
    solutionSql: `WITH monthly AS (
  SELECT SUBSTR(order_date, 1, 7) AS order_month,
         ROUND(SUM(amount), 2) AS monthly_revenue
  FROM orders
  WHERE status = 'PAID'
  GROUP BY SUBSTR(order_date, 1, 7)
)
SELECT order_month,
       monthly_revenue,
       LAG(monthly_revenue) OVER (ORDER BY order_month) AS prev_month_revenue,
       ROUND(monthly_revenue - LAG(monthly_revenue) OVER (ORDER BY order_month), 2) AS revenue_delta
FROM monthly
ORDER BY order_month ASC;`,
    explanation:
      'The first month (2025-01) naturally has NULL for prev_month_revenue and revenue_delta. In interviews, note that LAG(col, 1, 0) can substitute 0 if business stakeholders dislike NULLs.',
  },
  {
    id: 'sql-19',
    number: '19',
    title: 'Each Customer’s First Paid Order',
    tier: 'Tier 4 · Window Functions',
    difficulty: 'Medium',
    companySignal: 'Uber · Meesho · Product SDE',
    prompt:
      'For every customer who has at least one PAID order, return cust_id, first_order_id, first_order_date, and first_amount corresponding to their earliest PAID order (tie-break by smallest order_id). Order by cust_id ascending.',
    whyInterviewersAsk:
      'Tests ROW_NUMBER() OVER (PARTITION BY cust_id ORDER BY order_date ASC, order_id ASC) = 1—the cleanest way to fetch full details of a first/latest event.',
    expectedColumns: ['cust_id', 'first_order_id', 'first_order_date', 'first_amount'],
    orderMatters: true,
    starterSql: `WITH numbered AS (\n  SELECT cust_id, order_id, order_date, amount\n         -- Add ROW_NUMBER() OVER (PARTITION BY cust_id ORDER BY order_date ASC, order_id ASC) AS rn\n  FROM orders\n  WHERE status = 'PAID'\n)\nSELECT cust_id,\n       order_id AS first_order_id,\n       order_date AS first_order_date,\n       amount AS first_amount\nFROM numbered\n-- Filter rn = 1 and sort by cust_id ASC`,
    hint: 'Filter WHERE status = \'PAID\' inside the CTE, assign ROW_NUMBER() per cust_id ordered by order_date ASC, order_id ASC, and keep rn = 1.',
    solutionSql: `WITH numbered AS (
  SELECT cust_id,
         order_id,
         order_date,
         amount,
         ROW_NUMBER() OVER (
           PARTITION BY cust_id
           ORDER BY order_date ASC, order_id ASC
         ) AS rn
  FROM orders
  WHERE status = 'PAID'
)
SELECT cust_id,
       order_id AS first_order_id,
       order_date AS first_order_date,
       amount AS first_amount
FROM numbered
WHERE rn = 1
ORDER BY cust_id ASC;`,
    explanation:
      'Unlike MIN(order_date), ROW_NUMBER() lets you carry along the exact order_id and amount of that earliest order without a second join.',
  },
  {
    id: 'sql-20',
    number: '20',
    title: 'Category Share of Total Paid Revenue (%)',
    tier: 'Tier 4 · Window Functions',
    difficulty: 'Medium',
    companySignal: 'PhonePe · Myntra · Analytics',
    prompt:
      'For each book category, return category, category_revenue (PAID only), and revenue_pct (percentage of total PAID revenue rounded to 2 decimal places). Order by category_revenue descending.',
    whyInterviewersAsk:
      'Tests grand-total window syntax SUM(category_revenue) OVER () to compute percentage-of-total in a single readable pass.',
    expectedColumns: ['category', 'category_revenue', 'revenue_pct'],
    orderMatters: true,
    starterSql: `WITH cat_totals AS (\n  SELECT category, ROUND(SUM(amount), 2) AS category_revenue\n  FROM orders\n  WHERE status = 'PAID'\n  GROUP BY category\n)\nSELECT category,\n       category_revenue\n       -- Add revenue_pct using SUM(category_revenue) OVER ()\nFROM cat_totals\nORDER BY category_revenue DESC;`,
    hint: 'Multiply by 100.0 (float, not integer 100) so SQL performs floating-point division before ROUND(..., 2).',
    solutionSql: `WITH cat_totals AS (
  SELECT category,
         ROUND(SUM(amount), 2) AS category_revenue
  FROM orders
  WHERE status = 'PAID'
  GROUP BY category
)
SELECT category,
       category_revenue,
       ROUND(100.0 * category_revenue / SUM(category_revenue) OVER (), 2) AS revenue_pct
FROM cat_totals
ORDER BY category_revenue DESC;`,
    explanation:
      'An empty OVER () clause aggregates across all rows of the CTE, giving the grand total right next to every category row without a subquery.',
  },

  // =========================================================================
  // TIER 5 · Production Analytics & StoreBook Scenarios (21–25)
  // =========================================================================
  {
    id: 'sql-21',
    number: '21',
    title: 'City-Level Order Status Pivot Report',
    tier: 'Tier 5 · Analytics & StoreBook',
    difficulty: 'Medium',
    companySignal: 'MySQL Pivot Pattern · Backend Dashboards',
    prompt:
      'For every city that has placed at least one order, return city, paid_count, cancelled_count, and refunded_count using conditional aggregation (SUM(CASE WHEN ...)). Order by city ascending.',
    whyInterviewersAsk:
      'MySQL has no native PIVOT keyword, so SUM(CASE WHEN status = ... THEN 1 ELSE 0 END) is the standard production pattern for multi-metric dashboards.',
    expectedColumns: ['city', 'paid_count', 'cancelled_count', 'refunded_count'],
    orderMatters: true,
    starterSql: `SELECT c.city,\n       SUM(CASE WHEN o.status = 'PAID' THEN 1 ELSE 0 END) AS paid_count\n       -- Add cancelled_count and refunded_count\nFROM customers c\nJOIN orders o ON c.cust_id = o.cust_id\nGROUP BY c.city\nORDER BY c.city ASC;`,
    hint: 'Join customers and orders, group by c.city, and use three SUM(CASE WHEN o.status = ... THEN 1 ELSE 0 END) columns.',
    solutionSql: `SELECT c.city,
       SUM(CASE WHEN o.status = 'PAID' THEN 1 ELSE 0 END) AS paid_count,
       SUM(CASE WHEN o.status = 'CANCELLED' THEN 1 ELSE 0 END) AS cancelled_count,
       SUM(CASE WHEN o.status = 'REFUNDED' THEN 1 ELSE 0 END) AS refunded_count
FROM customers c
JOIN orders o ON c.cust_id = o.cust_id
GROUP BY c.city
ORDER BY c.city ASC;`,
    explanation:
      'Conditional aggregation scans the joined rows once and pivots three status counters simultaneously—far faster than three separate queries.',
  },
  {
    id: 'sql-22',
    number: '22',
    title: 'StoreBook Audit: Detect Double-Charged Orders',
    tier: 'Tier 5 · Analytics & StoreBook',
    difficulty: 'Medium',
    companySignal: 'StoreBook Resume Defense · Payments',
    prompt:
      'A retry bug may have double-charged a StoreBook buyer! Find any (cust_id, order_date, category, amount) combination with status = "PAID" that appears more than once. Return cust_id, order_date, category, amount, and dup_count.',
    whyInterviewersAsk:
      'Directly mirrors production payment idempotency audits: detecting duplicate transactions before refunding and adding a UNIQUE idempotency_key.',
    expectedColumns: ['cust_id', 'order_date', 'category', 'amount', 'dup_count'],
    orderMatters: false,
    starterSql: `SELECT cust_id, order_date, category, amount, COUNT(*) AS dup_count\nFROM orders\nWHERE status = 'PAID'\n-- Group by business columns and filter duplicates with HAVING`,
    hint: 'Group by all four business-key columns (cust_id, order_date, category, amount) on PAID orders and filter HAVING COUNT(*) > 1.',
    solutionSql: `SELECT cust_id,
       order_date,
       category,
       amount,
       COUNT(*) AS dup_count
FROM orders
WHERE status = 'PAID'
GROUP BY cust_id, order_date, category, amount
HAVING COUNT(*) > 1;`,
    explanation:
      'Spots orders 108 & 109 (Aarav Singh charged 1499.00 twice on 2025-02-10). In your StoreBook interview, mention preventing this at the schema layer with a UNIQUE(idempotency_key) index!',
  },
  {
    id: 'sql-23',
    number: '23',
    title: 'Repeat vs. One-Time Paid Buyers',
    tier: 'Tier 5 · Analytics & StoreBook',
    difficulty: 'Hard',
    companySignal: 'Meesho · Swiggy · Product Analytics',
    prompt:
      'Count how many customers are "Repeat Buyer" (2 or more PAID orders) vs. "One-Time Buyer" (exactly 1 PAID order). Return buyer_type and customer_count, ordered by customer_count descending.',
    whyInterviewersAsk:
      'Tests two-level aggregation (aggregating orders per customer first in a CTE, then counting customers per cohort bucket).',
    expectedColumns: ['buyer_type', 'customer_count'],
    orderMatters: true,
    starterSql: `WITH per_customer AS (\n  SELECT cust_id, COUNT(*) AS paid_cnt\n  FROM orders\n  WHERE status = 'PAID'\n  GROUP BY cust_id\n)\n-- Bucket into 'Repeat Buyer' vs 'One-Time Buyer' and count customers`,
    hint: 'First compute paid order count per cust_id in a CTE, then bucket with CASE WHEN paid_cnt >= 2 and COUNT(*) customers per bucket.',
    solutionSql: `WITH per_customer AS (
  SELECT cust_id, COUNT(*) AS paid_cnt
  FROM orders
  WHERE status = 'PAID'
  GROUP BY cust_id
)
SELECT
  CASE
    WHEN paid_cnt >= 2 THEN 'Repeat Buyer'
    ELSE 'One-Time Buyer'
  END AS buyer_type,
  COUNT(*) AS customer_count
FROM per_customer
GROUP BY buyer_type
ORDER BY customer_count DESC;`,
    explanation:
      'SQL forbids nesting aggregates like COUNT(COUNT(*)). A CTE cleanly breaks the grain: first 1 row per customer, then 1 row per buyer segment.',
  },
  {
    id: 'sql-24',
    number: '24',
    title: 'Days Between Consecutive Paid Orders',
    tier: 'Tier 5 · Analytics & StoreBook',
    difficulty: 'Hard',
    companySignal: 'MySQL DATEDIFF + LAG() · Growth SDE',
    prompt:
      'For every customer’s PAID orders (skipping their very first paid order), calculate days_since_prev_order using DATEDIFF(order_date, prev_order_date). Return cust_id, order_id, order_date, and days_since_prev_order, ordered by cust_id ascending, order_date ascending, order_id ascending.',
    whyInterviewersAsk:
      'Combines window partitioning (LAG per customer) with MySQL date arithmetic (DATEDIFF) to measure purchase cadence.',
    expectedColumns: ['cust_id', 'order_id', 'order_date', 'days_since_prev_order'],
    orderMatters: true,
    starterSql: `WITH with_prev AS (\n  SELECT cust_id, order_id, order_date,\n         LAG(order_date) OVER (\n           PARTITION BY cust_id\n           ORDER BY order_date ASC, order_id ASC\n         ) AS prev_order_date\n  FROM orders\n  WHERE status = 'PAID'\n)\nSELECT cust_id, order_id, order_date\n       -- Add DATEDIFF(order_date, prev_order_date) AS days_since_prev_order\nFROM with_prev\nWHERE prev_order_date IS NOT NULL\nORDER BY cust_id ASC, order_date ASC, order_id ASC;`,
    hint: 'Use LAG(order_date) OVER (PARTITION BY cust_id ORDER BY order_date ASC, order_id ASC), filter WHERE prev_order_date IS NOT NULL, and compute DATEDIFF(order_date, prev_order_date).',
    solutionSql: `WITH with_prev AS (
  SELECT cust_id,
         order_id,
         order_date,
         LAG(order_date) OVER (
           PARTITION BY cust_id
           ORDER BY order_date ASC, order_id ASC
         ) AS prev_order_date
  FROM orders
  WHERE status = 'PAID'
)
SELECT cust_id,
       order_id,
       order_date,
       DATEDIFF(order_date, prev_order_date) AS days_since_prev_order
FROM with_prev
WHERE prev_order_date IS NOT NULL
ORDER BY cust_id ASC, order_date ASC, order_id ASC;`,
    explanation:
      'Notice how order 109 shows days_since_prev_order = 0 right after order 108—another instant way to catch duplicate same-day charges in real time!',
  },
  {
    id: 'sql-25',
    number: '25',
    title: 'StoreBook VIP: Top-Spending Customer Per City',
    tier: 'Tier 5 · Analytics & StoreBook',
    difficulty: 'Hard',
    companySignal: 'Full-Stack Capstone · Multi-CTE + RANK()',
    prompt:
      'Find the top-spending customer (by total PAID order amount) in every city that has PAID orders. Return city, full_name, and total_paid, ordered by total_paid descending and city ascending.',
    whyInterviewersAsk:
      'Capstone interview query combining JOIN + GROUP BY + CTE + RANK() window function—proves full SQL fluency in one shot.',
    expectedColumns: ['city', 'full_name', 'total_paid'],
    orderMatters: true,
    starterSql: `WITH customer_spend AS (\n  SELECT c.city,\n         c.full_name,\n         ROUND(SUM(o.amount), 2) AS total_paid\n  FROM customers c\n  JOIN orders o ON c.cust_id = o.cust_id\n  WHERE o.status = 'PAID'\n  GROUP BY c.city, c.cust_id, c.full_name\n)\n-- Rank customers within each city by total_paid DESC and return rank 1`,
    hint: 'Step 1 CTE: sum PAID spend per customer & city. Step 2 CTE: RANK() OVER (PARTITION BY city ORDER BY total_paid DESC). Step 3: filter rnk = 1.',
    solutionSql: `WITH customer_spend AS (
  SELECT c.city,
         c.full_name,
         ROUND(SUM(o.amount), 2) AS total_paid
  FROM customers c
  JOIN orders o ON c.cust_id = o.cust_id
  WHERE o.status = 'PAID'
  GROUP BY c.city, c.cust_id, c.full_name
),
ranked AS (
  SELECT city,
         full_name,
         total_paid,
         RANK() OVER (PARTITION BY city ORDER BY total_paid DESC) AS rnk
  FROM customer_spend
)
SELECT city, full_name, total_paid
FROM ranked
WHERE rnk = 1
ORDER BY total_paid DESC, city ASC;`,
    explanation:
      'Breaking complex SQL into named CTE stages (customer_spend -> ranked -> final SELECT) is what senior engineers do on whiteboards so interviewers can follow every step effortlessly.',
  },
];
