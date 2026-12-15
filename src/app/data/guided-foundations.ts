export interface GuidedExample { code: string; output: string; why: string; }
export interface GuidedLesson { track: string; title: string; level: string; intro: string; analogy: string; rules: string[]; examples: GuidedExample[]; mistake: string; task: string; solution: string; question: string; answer: string; choices: string[]; correct: number; }
export const GUIDED_LESSONS: GuidedLesson[] = [
  {
    "track": "Python",
    "title": "Run your first Python program",
    "level": "Start here",
    "intro": "A program is a set of instructions. Python reads your file from top to bottom and performs each instruction. A .py file is a plain text file containing Python code.",
    "analogy": "Think of a recipe. Each line tells the cook what to do next. The interpreter is the cook that follows the instructions.",
    "rules": [
      "Install Python 3 from python.org. In a terminal, check python --version or python3 --version.",
      "Save code in hello.py. Run python hello.py on Windows or python3 hello.py on macOS/Linux.",
      "print(...) displays a value. Text needs quotes. A # begins a comment outside a string."
    ],
    "examples": [
      {
        "code": "print(\"Hello, Utkarsh\")\nprint(\"Application tracker\")",
        "output": "Hello, Utkarsh\nApplication tracker",
        "why": "The first print displays the greeting. The second starts on a new line."
      },
      {
        "code": "# A simple calculation\nprint(3 + 4)\nprint(\"3 + 4\")",
        "output": "7\n3 + 4",
        "why": "Python adds numbers without quotes. Inside quotes, the same characters are text."
      }
    ],
    "mistake": "print(Hello) asks Python to find a variable named Hello. Use print(\"Hello\") for text.",
    "task": "Print the lines \"Job tracker\" and \"Ready\" in that order.",
    "solution": "print(\"Job tracker\")\nprint(\"Ready\")",
    "question": "What does the Python interpreter do?",
    "answer": "It runs Python code. When you run a script, it evaluates the instructions in the file and reports errors if it cannot execute them.",
    "choices": [
      "Runs the instructions in a Python program",
      "Turns every string into a number",
      "Stores all your files"
    ],
    "correct": 0
  },
  {
    "track": "Python",
    "title": "Variables, types and input",
    "level": "Foundation",
    "intro": "A variable is a name that refers to a value. Numbers, text and true/false values behave differently. input() always returns text, even when you type digits.",
    "analogy": "A label on a storage box tells you which box to pick up. In Python, labels can be moved to refer to different objects.",
    "rules": [
      "Use = to assign a value. Use descriptive names such as applications.",
      "int values are whole numbers, str values are text, and bool values are True or False.",
      "Convert valid numeric text with int(). Invalid text raises ValueError."
    ],
    "examples": [
      {
        "code": "company = \"Acme\"\napplications = 3\nprint(company, applications + 1)",
        "output": "Acme 4",
        "why": "company refers to text. applications refers to 3. Adding 1 produces 4 without changing the original variable."
      },
      {
        "code": "days = int(input())\nprint(days * 2)",
        "output": "Input: 5\nOutput: 10",
        "why": "input reads the text 5. int converts it to a number before multiplication."
      }
    ],
    "mistake": "\"5\" * 2 produces \"55\". Convert with int(\"5\") if you want numeric multiplication.",
    "task": "Read a number of applications and print that number plus one.",
    "solution": "count = int(input())\nprint(count + 1)",
    "question": "Why convert input() before adding numbers?",
    "answer": "input() returns a string. Convert it to int when you need integer arithmetic and handle invalid input when appropriate.",
    "choices": [
      "input() always returns an integer",
      "input() returns text",
      "int() prints the value"
    ],
    "correct": 1
  },
  {
    "track": "Python",
    "title": "Decisions with if and else",
    "level": "Foundation",
    "intro": "A condition is a question that evaluates to True or False. An if statement runs its indented block only when the condition is true. else handles the other case.",
    "analogy": "A traffic light changes what you do next. Your program checks a condition before choosing a path.",
    "rules": [
      "Use == to compare values and = to assign.",
      "A colon starts a block. Indent its lines consistently, normally four spaces.",
      "elif checks another condition if earlier conditions were false. and requires both conditions to be true."
    ],
    "examples": [
      {
        "code": "status = \"Offer\"\nif status == \"Offer\":\n    print(\"Celebrate\")\nelse:\n    print(\"Keep tracking\")",
        "output": "Celebrate",
        "why": "The comparison is true, so the first indented print runs. The else block is skipped."
      },
      {
        "code": "score = 72\nif score >= 80:\n    print(\"Strong\")\nelif score >= 60:\n    print(\"Developing\")\nelse:\n    print(\"Review\")",
        "output": "Developing",
        "why": "72 is below 80 but at least 60. Python runs the elif block and skips else."
      }
    ],
    "mistake": "A missing colon or inconsistent indentation causes a syntax error. Check the line and the block beneath it.",
    "task": "Print Shortlisted if score is at least 60, otherwise print Review.",
    "solution": "score = 65\nif score >= 60:\n    print(\"Shortlisted\")\nelse:\n    print(\"Review\")",
    "question": "How do = and == differ?",
    "answer": "= assigns a value to a name. == compares values and returns a boolean.",
    "choices": [
      "Both assign",
      "= assigns; == compares",
      "== assigns; = compares"
    ],
    "correct": 1
  },
  {
    "track": "Python",
    "title": "Loops and collections",
    "level": "Foundation",
    "intro": "A list holds items in order. A for loop visits each item. A dictionary connects keys to values, such as a company name to an application status.",
    "analogy": "A list is a row of seats. A dictionary is a contact book where you look up a name to find a number.",
    "rules": [
      "for item in items visits each item once in order.",
      "range(3) produces 0, 1, 2. The stop value is excluded.",
      "A dictionary uses keys such as record[\"status\"]. Use .get() when a key may be missing."
    ],
    "examples": [
      {
        "code": "companies = [\"Acme\", \"Orbit\"]\nfor company in companies:\n    print(company)",
        "output": "Acme\nOrbit",
        "why": "The loop assigns each list item to company, then prints it. The block runs twice."
      },
      {
        "code": "applications = [{\"status\": \"Offer\"}, {\"status\": \"Applied\"}]\ncount = 0\nfor app in applications:\n    if app[\"status\"] == \"Offer\":\n        count += 1\nprint(count)",
        "output": "1",
        "why": "count starts at zero. The first record matches and increases it. The second does not match."
      }
    ],
    "mistake": "Changing a list while looping over it can skip items. Build a new list for filtered results.",
    "task": "Count the \"Applied\" statuses in a list of status strings.",
    "solution": "statuses = [\"Applied\", \"Offer\", \"Applied\"]\ncount = 0\nfor status in statuses:\n    if status == \"Applied\":\n        count += 1\nprint(count)",
    "question": "When would you choose a dictionary over a list?",
    "answer": "Use a dictionary when you need to look up values by key. Use a list when ordered items and positional access are the main needs.",
    "choices": [
      "When looking up a value by a named key",
      "When all items must be text",
      "When indexing by position only"
    ],
    "correct": 0
  },
  {
    "track": "Python",
    "title": "Functions and return values",
    "level": "Foundation",
    "intro": "A function groups instructions under a name so you can reuse them. Parameters are names for inputs. return sends a result back to the caller.",
    "analogy": "A calculator takes numbers, performs an operation and gives you a result. A function follows the same pattern.",
    "rules": [
      "Define a function with def name(parameters): and indent its body.",
      "Calling name(value) supplies an argument to a parameter.",
      "print displays a value. return passes a value back so other code can use it."
    ],
    "examples": [
      {
        "code": "def total(applied, offers):\n    return applied + offers\n\nprint(total(3, 2))",
        "output": "5",
        "why": "def creates the function. The call supplies 3 and 2, return adds them, and print displays the result."
      },
      {
        "code": "def is_offer(status):\n    return status == \"Offer\"\n\nprint(is_offer(\"Applied\"))",
        "output": "False",
        "why": "The comparison returns False because Applied differs from Offer. The caller prints that value."
      }
    ],
    "mistake": "A function with no return statement returns None. Printing inside the function does not return the printed value.",
    "task": "Write a function remaining(total, done) that returns total minus done.",
    "solution": "def remaining(total, done):\n    return total - done\n\nprint(remaining(10, 4))",
    "question": "What is the difference between print and return?",
    "answer": "print displays text to an output stream. return ends the function call and gives its value to the caller.",
    "choices": [
      "They are identical",
      "return gives a value to the caller",
      "print always ends a function"
    ],
    "correct": 1
  },
  {
    "track": "Python",
    "title": "Errors, files and a small tracker",
    "level": "Project",
    "intro": "Files let data survive after a program stops. JSON stores lists, dictionaries, strings and numbers as text. Exceptions let you handle problems such as missing files deliberately.",
    "analogy": "A notebook keeps your records after you close it. Opening a missing notebook needs a plan for what to do next.",
    "rules": [
      "Use with open(path, encoding=\"utf-8\") as file to close the file automatically.",
      "json.load reads JSON from a file. json.dump writes a Python value to a file.",
      "Catch specific errors you can handle. A missing file raises FileNotFoundError."
    ],
    "examples": [
      {
        "code": "import json\nwith open(\"jobs.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump([{\"company\": \"Acme\"}], file)\nwith open(\"jobs.json\", encoding=\"utf-8\") as file:\n    jobs = json.load(file)\nprint(jobs[0][\"company\"])",
        "output": "Acme",
        "why": "The first with block writes a JSON list. The second reads it back. Index 0 selects the first record."
      },
      {
        "code": "import json\ntry:\n    with open(\"missing.json\", encoding=\"utf-8\") as file:\n        jobs = json.load(file)\nexcept FileNotFoundError:\n    jobs = []\nprint(len(jobs))",
        "output": "0 if missing.json does not exist",
        "why": "If the file is missing, the except block creates an empty list. Invalid JSON is a different error and needs separate handling."
      }
    ],
    "mistake": "Opening a file in w mode replaces its contents. Read and validate existing records before saving.",
    "task": "Build a tracker that adds a company and status, saves the list to jobs.json, then reads it back. Test with an empty list and a missing file.",
    "solution": "import json\njobs = [{\"company\": \"Acme\", \"status\": \"Applied\"}]\nwith open(\"jobs.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(jobs, file, indent=2)\nwith open(\"jobs.json\", encoding=\"utf-8\") as file:\n    saved = json.load(file)\nprint(saved[0][\"company\"])",
    "question": "Why use with open?",
    "answer": "The context manager closes the file when the block exits, including when an exception occurs.",
    "choices": [
      "It closes the file after the block",
      "It makes invalid JSON valid",
      "It prevents all file errors"
    ],
    "correct": 0
  },
  {
    "track": "SQL",
    "title": "Read rows with SELECT and WHERE",
    "level": "Start here",
    "intro": "A relational table stores rows of related facts. SELECT chooses columns to display. WHERE filters rows according to a condition.",
    "analogy": "Imagine a spreadsheet of applications. You can show only the company column and only rows marked Applied.",
    "rules": [
      "SELECT column FROM table chooses what to show.",
      "WHERE status = 'Applied' keeps matching rows. Text literals use single quotes.",
      "ORDER BY sorts results. NULL means missing or unknown and is tested with IS NULL."
    ],
    "examples": [
      {
        "code": "SELECT company FROM applications WHERE status = 'Applied';",
        "output": "Companies whose status is Applied",
        "why": "FROM identifies the table, WHERE filters its rows and SELECT returns company values."
      },
      {
        "code": "SELECT company FROM applications ORDER BY company;",
        "output": "Company names in ascending order",
        "why": "ORDER BY sorts the output alphabetically. It does not permanently reorder the table."
      }
    ],
    "mistake": "WHERE status = NULL does not match missing values. Use WHERE status IS NULL.",
    "task": "Use SQL Lab to practise a filter. Write a query selecting company names for offers from your own applications table.",
    "solution": "SELECT company FROM applications WHERE status = 'Offer';",
    "question": "What does WHERE do?",
    "answer": "It filters individual rows before grouping or returning results.",
    "choices": [
      "Filters rows",
      "Creates a table",
      "Sorts rows"
    ],
    "correct": 0
  },
  {
    "track": "SQL",
    "title": "Join tables without losing rows",
    "level": "Foundation",
    "intro": "A join combines rows from related tables. A primary key identifies a row. A foreign key references a row in another table.",
    "analogy": "A customer list and an orders list can be connected using customer IDs, even when two customers share a name.",
    "rules": [
      "INNER JOIN returns matching rows from both sides.",
      "LEFT JOIN keeps every row on the left, filling unmatched right columns with NULL.",
      "Put the matching condition in ON. Use aliases to make table names shorter."
    ],
    "examples": [
      {
        "code": "SELECT a.company, n.note FROM applications a JOIN notes n ON n.application_id = a.id;",
        "output": "One row per matching application-note pair",
        "why": "a and n are aliases. ON compares the note's application ID with the application ID."
      },
      {
        "code": "SELECT a.company, n.note FROM applications a LEFT JOIN notes n ON n.application_id = a.id;",
        "output": "All applications, including those with no note",
        "why": "The left table is applications. When no note matches, n.note is NULL."
      }
    ],
    "mistake": "A WHERE condition on the right table can remove the NULL rows from a LEFT JOIN. Consider whether the condition belongs in ON.",
    "task": "Write a query showing all applications and any matching notes, including applications with no notes.",
    "solution": "SELECT a.id, a.company, n.note\nFROM applications AS a\nLEFT JOIN notes AS n ON n.application_id = a.id;",
    "question": "How does a LEFT JOIN differ from an INNER JOIN?",
    "answer": "A LEFT JOIN retains unmatched rows from the left table with NULLs on the right. An INNER JOIN returns only matches.",
    "choices": [
      "LEFT JOIN keeps unmatched left rows",
      "LEFT JOIN removes all matches",
      "They always return identical rows"
    ],
    "correct": 0
  },
  {
    "track": "Java",
    "title": "Compile and run a Java program",
    "level": "Start here",
    "intro": "Java source code is compiled into bytecode. The JVM runs that bytecode. The JDK includes the compiler and tools needed to develop Java programs.",
    "analogy": "A compiler translates a recipe into a common set of instructions. The JVM follows those instructions on your computer.",
    "rules": [
      "Install a JDK and check java -version and javac -version.",
      "Save public class Main in Main.java. Compile with javac Main.java, then run java Main.",
      "The main method is the entry point in this example. Statements end with semicolons."
    ],
    "examples": [
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello\");\n    }\n}",
        "output": "Hello",
        "why": "The class contains main. The JVM invokes main and println writes the text."
      },
      {
        "code": "public class Main {\n    public static void main(String[] args) {\n        int items = 3;\n        System.out.println(items + 1);\n    }\n}",
        "output": "4",
        "why": "int declares a whole-number variable. The expression adds one before println displays it."
      }
    ],
    "mistake": "A public class name must match the filename. Main.java and public class Main match.",
    "task": "Create Main.java and print the number of inventory items after adding one to 5.",
    "solution": "public class Main {\n    public static void main(String[] args) {\n        int items = 5;\n        System.out.println(items + 1);\n    }\n}",
    "question": "What is the difference between JDK and JVM?",
    "answer": "The JDK supplies development tools such as javac. The JVM executes Java bytecode.",
    "choices": [
      "The JVM runs bytecode",
      "The JDK is a database",
      "Both are Java keywords"
    ],
    "correct": 0
  },
  {
    "track": "Java",
    "title": "Classes, objects and constructors",
    "level": "Foundation",
    "intro": "A class describes a kind of object. An object is one instance of that class. A constructor initializes a new object when you use new.",
    "analogy": "A class is a form for inventory items. Each filled-in form is a separate item with its own name.",
    "rules": [
      "Fields store an object's state. Methods define actions.",
      "A constructor has the class name and no return type.",
      "this refers to the current object. private fields can be accessed through methods in the class."
    ],
    "examples": [
      {
        "code": "class Item {\n    private String name;\n    Item(String name) { this.name = name; }\n    String getName() { return name; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Item item = new Item(\"Book\");\n        System.out.println(item.getName());\n    }\n}",
        "output": "Book",
        "why": "new Item calls the constructor. this.name stores Book in the object's field. getName returns it."
      },
      {
        "code": "class Counter {\n    private int count = 0;\n    void add() { count++; }\n    int get() { return count; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Counter c = new Counter();\n        c.add();\n        System.out.println(c.get());\n    }\n}",
        "output": "1",
        "why": "A new Counter starts at zero. add increases the field, and get returns the current value."
      }
    ],
    "mistake": "A local variable and a field can share a name. this.name identifies the field in the current object.",
    "task": "Write an Item class with a quantity field and a method that returns its quantity.",
    "solution": "class Item {\n    private int quantity;\n    Item(int quantity) { this.quantity = quantity; }\n    int getQuantity() { return quantity; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Item(4).getQuantity());\n    }\n}",
    "question": "What does a constructor do?",
    "answer": "It initializes a new object. Its name matches the class and it has no return type.",
    "choices": [
      "Initializes a new object",
      "Deletes a class",
      "Runs every method"
    ],
    "correct": 0
  }
];

