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
      "print(...) displays a value. Text needs quotes. A # begins a comment outside a string.",
      "Predict the result at each line. Assign a string to a name, print the name, then print the same text directly. Both print the value, but only the assignment gives you a reusable name.",
      "A syntax error means Python could not understand the code. Check spelling, quotes and parentheses."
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
    "task": "Use print twice to display Job tracker and Ready on separate lines.",
    "solution": "print('Job tracker')\nprint('Ready')",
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
      "Convert valid numeric text with int(). Invalid text raises ValueError.",
      "Trace raw='12': before int it is text, after int it is the integer 12, and adding 1 makes 13.",
      "Interview follow-up: compare int('12') with int('12.5'). The second raises ValueError."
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
    "task": "The text '12' represents your application count. Convert it to an integer, add one, and store the answer in next_count.",
    "solution": "raw = '12'\nnext_count = int(raw) + 1",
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
      "elif checks another condition if earlier conditions were false. and requires both conditions to be true.",
      "Test the boundary: 59 fails the comparison, 60 satisfies it, and 78 remains in the same branch.",
      "Interview follow-up: explain how an elif chain differs from multiple independent if statements."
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
    "task": "Given score = 60, set status to 'Shortlisted' when the score is at least 60; otherwise set it to 'Review'. Try changing score to 59 and 78 too.",
    "solution": "score = 60\nif score >= 60:\n    status = 'Shortlisted'\nelse:\n    status = 'Review'",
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
      "A dictionary uses keys such as record[\"status\"]. Use .get() when a key may be missing.",
      "Dry run [Applied, Offer, Applied]: count starts at 0, then becomes 1, stays 1, and becomes 2. Move return outside the loop so every value is visited.",
      "Interview follow-up: explain why the loop is O(n) time and O(1) extra space."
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
    "task": "Count the 'Applied' entries in the given statuses list and store the result in count. Then try an empty list.",
    "solution": "statuses = ['Applied', 'Offer', 'Applied']\ncount = 0\nfor status in statuses:\n    if status == 'Applied':\n        count += 1",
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
      "print displays a value. return passes a value back so other code can use it.",
      "When remaining(10, 4) runs, total and done are local names bound to 10 and 4. return sends 6 to the caller. Printing 6 and falling off the function would return None.",
      "Interview follow-up: explain why returning makes the function easier to reuse and test."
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
    "task": "Define remaining(total, done). Return the difference. The caller should decide how to display it.",
    "solution": "def remaining(total, done):\n    return total - done",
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
      "Catch specific errors you can handle. A missing file raises FileNotFoundError.",
      "Use json.dump to write to an open file and json.load to read from one. Handle a missing file separately when designing a load-only function.",
      "Interview follow-up: distinguish FileNotFoundError from malformed JSON and explain why a with block helps."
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
    "task": "Define save_and_load(path, jobs). Write jobs as JSON at path, then read and return the decoded list.",
    "solution": "import json\n\ndef save_and_load(path, jobs):\n    with open(path, 'w', encoding='utf-8') as output:\n        json.dump(jobs, output)\n    with open(path, encoding='utf-8') as source:\n        return json.load(source)",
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
        "code": "SELECT emp_name FROM employees WHERE emp_id = 1;",
        "output": "Ananya Sharma",
        "why": "FROM opens the employees table. WHERE keeps employee ID 1. SELECT returns only the name."
      },
      {
        "code": "SELECT dept_name FROM departments ORDER BY dept_name LIMIT 2;",
        "output": "Data & AI\nEngineering",
        "why": "ORDER BY sorts department names alphabetically before LIMIT keeps two rows."
      }
    ],
    "mistake": "WHERE status = NULL does not match missing values. Use WHERE status IS NULL.",
    "task": "In the SQL Lab scratchpad, select the names of employees with IDs 1 and 2. Order them by emp_id.",
    "solution": "SELECT emp_name FROM employees WHERE emp_id IN (1, 2) ORDER BY emp_id;",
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
        "code": "SELECT e.emp_name, d.dept_name\nFROM employees e JOIN departments d ON e.dept_id = d.dept_id\nWHERE e.emp_id = 1;",
        "output": "Ananya Sharma | Engineering",
        "why": "The aliases e and d shorten the table names. ON connects the employee’s department ID to the lookup table."
      },
      {
        "code": "SELECT e.emp_name, m.emp_name AS manager\nFROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id\nWHERE e.emp_id IN (1, 2)\nORDER BY e.emp_id;",
        "output": "Ananya Sharma | NULL\nRohan Kulkarni | Ananya Sharma",
        "why": "Both sides use employees. The second alias provides the manager row. LEFT JOIN keeps Ananya even when her manager ID is NULL."
      }
    ],
    "mistake": "A WHERE condition on the right table can remove the NULL rows from a LEFT JOIN. Consider whether the condition belongs in ON.",
    "task": "In SQL Lab, list everyone’s name and manager. Keep employees with no manager and order by employee ID.",
    "solution": "SELECT e.emp_name, m.emp_name AS manager\nFROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id\nORDER BY e.emp_id;",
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
    "title": "Java conditions, loops and arrays",
    "level": "Foundation",
    "intro": "Conditions choose which block to run. An array stores a fixed number of values of one type. A loop lets you process those values one at a time.",
    "analogy": "Treat the array as a numbered tray. The loop visits one compartment at a time.",
    "rules": [
      "Array indices start at 0 and end at length minus 1.",
      "A for-each loop visits the values in order.",
      "Use an indexed loop when you need the position or want to replace elements."
    ],
    "examples": [
      {
        "code": "class Main {\n    public static void main(String[] args) {\n        int[] marks = {50, 65, 90};\n        int passed = 0;\n        for (int mark : marks) {\n            if (mark >= 60) passed++;\n        }\n        System.out.println(passed);\n    }\n}",
        "output": "2",
        "why": "The loop visits 50, 65 and 90. Only the last two meet the condition."
      },
      {
        "code": "class Main {\n    public static void main(String[] args) {\n        int[] marks = {50, 65, 90};\n        for (int i = 0; i < marks.length; i++) {\n            System.out.println(i + \": \" + marks[i]);\n        }\n    }\n}",
        "output": "0: 50\n1: 65\n2: 90",
        "why": "The loop prints the index and the value stored at that position."
      }
    ],
    "mistake": "With i <= marks.length, the loop attempts an invalid final index.",
    "task": "Write a loop that prints the total of {2, 5, 9}.",
    "solution": "class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int value : new int[]{2, 5, 9}) sum += value;\n        System.out.println(sum);\n    }\n}",
    "question": "What happens when Java reads array[array.length]?",
    "answer": "It throws ArrayIndexOutOfBoundsException.",
    "choices": [
      "It reads the last element.",
      "It throws ArrayIndexOutOfBoundsException.",
      "It safely returns null."
    ],
    "correct": 1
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
  },
  {
    "track": "Java",
    "title": "Java methods, strings and exceptions",
    "level": "Foundation",
    "intro": "A method names a reusable operation. It can take values as parameters and return a result. Java checks the declared types before running. An exception represents a problem a method cannot handle normally.",
    "analogy": "A method is a labeled task. Its signature tells callers what to give it and what result to expect.",
    "rules": [
      "A method signature includes its name and parameter types. The declaration also specifies the return type.",
      "Compare string contents with equals. The == operator compares object references when both operands are references.",
      "Handle a predictable invalid input near the boundary. Catch exceptions when you can respond meaningfully."
    ],
    "examples": [
      {
        "code": "static boolean isOpen(String status) {\n    return \"OPEN\".equals(status);\n}",
        "output": "isOpen(\"OPEN\") → true, isOpen(null) → false",
        "why": "Calling equals on the known, non-null constant avoids a NullPointerException."
      },
      {
        "code": "static int parseCount(String raw) {\n    try {\n        return Integer.parseInt(raw);\n    } catch (NumberFormatException ex) {\n        return 0;\n    }\n}",
        "output": "parseCount(\"3\") → 3, parseCount(\"three\") → 0",
        "why": "parseInt converts decimal strings and throws for invalid text. Returning zero deliberately makes invalid input indistinguishable from an actual zero."
      }
    ],
    "mistake": "Avoid comparing two strings with == when you want to compare their characters.",
    "task": "Implement isOpen(String status) and check an open status, a closed status and null.",
    "solution": "static boolean isOpen(String status) {\n    return \"OPEN\".equals(status);\n}",
    "question": "Why should you call equals to compare String contents?",
    "answer": "String.equals compares character contents. Reference equality with == checks whether both operands point to the same object.",
    "choices": [
      "It checks whether both references point to the same object.",
      "It compares characters rather than object identity.",
      "It compares string lengths only."
    ],
    "correct": 1
  },
  {
    "track": "Java",
    "title": "Java collections: List, Set and Map",
    "level": "Foundation",
    "intro": "Collections help you express what your data needs. A list preserves order, a set represents unique elements, and a map associates keys with values.",
    "analogy": "A reading list keeps order, a guest register can keep unique names, and a phone book associates each name with a number.",
    "rules": [
      "List<String> is an ordered sequence of strings. ArrayList is a common resizable implementation.",
      "Set removes duplicates. HashSet does not guarantee iteration order.",
      "A map holds key–value pairs. HashMap commonly provides constant-time average lookups under good hash distribution."
    ],
    "examples": [
      {
        "code": "var names = java.util.List.of(\"Ana\", \"Bo\", \"Ana\");\nvar unique = new java.util.HashSet<>(names);\nSystem.out.println(unique.size());",
        "output": "2",
        "why": "Adding the same string twice leaves one set member."
      },
      {
        "code": "var counts = new java.util.HashMap<String, Integer>();\nfor (String title : java.util.List.of(\"Dune\", \"Dune\", \"Emma\")) {\n    counts.merge(title, 1, Integer::sum);\n}\nSystem.out.println(counts.get(\"Dune\"));",
        "output": "2",
        "why": "merge inserts 1 the first time it sees a title, then adds 1 to the existing count."
      }
    ],
    "mistake": "Avoid relying on HashMap iteration order. Use LinkedHashMap if insertion order is part of the requirement.",
    "task": "Create a frequency map for an array of book titles and test repeated values and an empty array.",
    "solution": "static java.util.Map<String, Integer> counts(String[] titles) {\n    var frequencies = new java.util.HashMap<String, Integer>();\n    for (String title : titles) frequencies.merge(title, 1, Integer::sum);\n    return frequencies;\n}",
    "question": "Which collection fits counting occurrences grouped by a key?",
    "answer": "A map stores each distinct key with its count.",
    "choices": [
      "A map",
      "A set",
      "An array without keys"
    ],
    "correct": 0
  },
  {
    "track": "Web",
    "title": "JavaScript values, conditions and loops",
    "level": "Foundation",
    "intro": "JavaScript runs instructions in a browser or a runtime such as Node.js. Start with values and decisions before studying the event loop.",
    "analogy": "A condition decides which line of a recipe to follow. A loop repeats a step for a whole list of ingredients.",
    "rules": [
      "const declares a name you cannot reassign. let allows reassignment.",
      "=== compares values without converting their types.",
      "for...of visits the values in an array."
    ],
    "examples": [
      {
        "code": "const count = 3;\nconsole.log(count === \"3\");",
        "output": "false",
        "why": "3 is a number. The quoted value is a string."
      },
      {
        "code": "let total = 0;\nfor (const sales of [2, 4, 1]) {\n  total += sales;\n}\nconsole.log(total);",
        "output": "7",
        "why": "The running total becomes 2, then 6, then 7."
      }
    ],
    "mistake": "Use for...of for array values. for...in visits property names.",
    "task": "Count how many scores are at least 60.",
    "solution": "let passed = 0;\nfor (const score of [57, 65, 60]) {\n  if (score >= 60) passed++;\n}\nconsole.log(passed);",
    "question": "What does === compare?",
    "answer": "It compares without converting operand types.",
    "choices": [
      "It always converts numbers to strings.",
      "It compares without converting operand types.",
      "It assigns a value."
    ],
    "correct": 1
  },
  {
    "track": "Web",
    "title": "What HTML and CSS do",
    "level": "Foundation",
    "intro": "HTML labels the parts of a document. CSS describes their presentation. The browser builds the page from both.",
    "analogy": "HTML is the content and room layout. CSS specifies how those rooms look.",
    "rules": [
      "Use headings and paragraphs to give the document structure.",
      "A CSS selector chooses matching elements. A declaration sets a property value.",
      "Give a form input a label whose for attribute matches its id."
    ],
    "examples": [
      {
        "code": "<main>\n  <h1>Job tracker</h1>\n  <p>Save your applications.</p>\n</main>",
        "output": "A heading followed by a paragraph",
        "why": "main identifies the main content. h1 labels the page heading."
      },
      {
        "code": "<label for=\"company\">Company</label>\n<input id=\"company\" name=\"company\">\n<style>input { padding: 8px; }</style>",
        "output": "A labelled field with padding",
        "why": "The label connects to the input. The CSS selector applies spacing inside the field."
      }
    ],
    "mistake": "A placeholder disappears when you type and does not replace a persistent label.",
    "task": "Create a labelled role field and add a visible border.",
    "solution": "<label for=\"role\">Role</label>\n<input id=\"role\" name=\"role\">\n<style>input { border: 2px solid #334155; }</style>",
    "question": "Why should an input have an explicit label?",
    "answer": "It gives assistive technologies a name and makes the field easier to identify.",
    "choices": [
      "It turns text into a number.",
      "It gives assistive technologies a name and makes the field easier to identify.",
      "It automatically validates the input."
    ],
    "correct": 1
  },
  {
    "track": "Networks",
    "title": "Connect two computers and follow a request",
    "level": "Foundation",
    "intro": "A network lets devices exchange data. Ethernet and Wi-Fi are ways to attach locally. IP addresses and routes help deliver data between networks.",
    "analogy": "Each office room has a local name. The building address and roads tell you how to reach an office in another building.",
    "rules": [
      "Two computers can connect through a switch or a direct Ethernet link with compatible Ethernet hardware.",
      "Devices on the same subnet can typically communicate locally. A router forwards traffic to other networks.",
      "DNS resolves names into records such as IP addresses. HTTP describes the request and response."
    ],
    "examples": [
      {
        "code": "PC A: 192.168.10.10/24\nPC B: 192.168.10.11/24\nBoth connect to the same switch.",
        "output": "Both are on the 192.168.10.0/24 subnet.",
        "why": "Their first 24 address bits match. Local forwarding can work without a router if host settings allow it."
      },
      {
        "code": "Browser requests a page at example.com",
        "output": "DNS resolution may be followed by a connection and an HTTP request.",
        "why": "Name resolution finds an address. A connection lets the browser send a request. The server returns a response."
      }
    ],
    "mistake": "A successful DNS lookup only shows name resolution. It does not establish that the server responds.",
    "task": "Explain how two laptops could share data without a Wi-Fi access point.",
    "solution": "Connect both by Ethernet, assign distinct addresses on the same subnet if DHCP is unavailable, and verify both hosts allow the traffic.",
    "question": "What forwards traffic between different IP networks?",
    "answer": "A router forwards packets between IP networks.",
    "choices": [
      "A DNS record forwards packets.",
      "A router forwards packets between IP networks.",
      "A text editor forwards packets."
    ],
    "correct": 1
  },
  {
    "track": "SQL",
    "title": "Summarize data with GROUP BY",
    "level": "Foundation",
    "intro": "An aggregate calculates something over rows. GROUP BY first sorts rows into logical groups by a key, and lets each group return one aggregate result.",
    "analogy": "Imagine taking attendance for each team. You count the people in each team separately.",
    "rules": [
      "COUNT(*) counts rows. COUNT(column) skips NULL values in that column.",
      "WHERE filters rows before grouping. HAVING filters the groups that remain.",
      "ORDER BY is still required when the display order matters."
    ],
    "examples": [
      {
        "code": "SELECT dept_id, COUNT(*) AS employees\nFROM employees\nWHERE emp_id IN (1,2,6)\nGROUP BY dept_id\nORDER BY dept_id;",
        "output": "10 | 2\n20 | 1",
        "why": "WHERE selects three employees. Group 10 gets two rows and group 20 gets one."
      },
      {
        "code": "SELECT dept_id, COUNT(*) AS employees\nFROM employees\nWHERE emp_id IN (1,2,6)\nGROUP BY dept_id\nHAVING COUNT(*) >= 2;",
        "output": "10 | 2",
        "why": "HAVING looks at group totals. Department 20 is dropped because its total is one."
      }
    ],
    "mistake": "You cannot use COUNT(*) as a WHERE condition to filter groups. Put the aggregate condition in HAVING.",
    "task": "In the SQL Lab, group all employees by department and show departments with at least two employees.",
    "solution": "SELECT dept_id, COUNT(*) AS staff\nFROM employees\nGROUP BY dept_id\nHAVING COUNT(*) >= 2\nORDER BY dept_id;",
    "question": "What is the order of WHERE and HAVING in a grouped query?",
    "answer": "WHERE filters input rows first. HAVING filters grouped results.",
    "choices": [
      "HAVING filters the input rows before WHERE.",
      "WHERE filters input rows first. HAVING filters grouped results.",
      "Both filters require an aggregate."
    ],
    "correct": 1
  },
  {
    "track": "SQL",
    "title": "Processes, threads and waiting",
    "level": "Foundation",
    "intro": "When the OS runs a program, it creates a process. Threads are paths of execution inside a process. A thread can wait while another runs.",
    "analogy": "A process is a kitchen with its supplies. Threads are cooks sharing that kitchen.",
    "rules": [
      "Processes normally have separate virtual address spaces.",
      "Threads in one process share resources such as its address space.",
      "The scheduler picks runnable work. Waiting for a disk does not consume a CPU core for the blocked thread."
    ],
    "examples": [
      {
        "code": "One browser tab requests data while another handles input.",
        "output": "The browser can remain responsive while waiting for data.",
        "why": "Execution can continue elsewhere while one task waits."
      },
      {
        "code": "Shared count starts at 0.\nA reads 0. B reads 0.\nA writes 1. B writes 1.",
        "output": "Final count is 1, despite two attempted increments.",
        "why": "Read, add and write can interleave. Both workers calculated the same new value."
      }
    ],
    "mistake": "A thread can share data with another thread. That convenience creates the need to coordinate writes.",
    "task": "Describe one reason to use separate processes and one reason to use threads.",
    "solution": "Processes provide stronger isolation. Threads can share memory and can be useful for concurrent work in one program.",
    "question": "Why can threads have race conditions?",
    "answer": "They can access shared data in an order that changes the result.",
    "choices": [
      "Threads never share memory.",
      "They can access shared data in an order that changes the result.",
      "The compiler adds one thread for every variable."
    ],
    "correct": 1
  },
  {
    "track": "Backend",
    "title": "HTTP requests, responses and JSON",
    "level": "Foundation",
    "intro": "A client asks a server for something. HTTP describes the method, path, headers and optional body of a request. The response contains a status and may include data.",
    "analogy": "Ordering from a menu is a request. The kitchen sends your order or tells you why it cannot fulfil it.",
    "rules": [
      "GET asks for a representation. POST usually submits data for processing.",
      "A JSON object has string keys and values such as strings, numbers, arrays or null.",
      "200 is a successful response. 404 means the resource was not found or the server chose not to disclose it."
    ],
    "examples": [
      {
        "code": "GET /applications/7\nAccept: application/json",
        "output": "200 OK with a JSON representation, if available",
        "why": "The path identifies a resource. Accept expresses the format the client prefers."
      },
      {
        "code": "POST /applications\nContent-Type: application/json\n\n{\"company\":\"Acme\"}",
        "output": "201 Created if the server creates a resource",
        "why": "Content-Type tells the server how to read the body. The JSON object provides a company."
      }
    ],
    "mistake": "Content-Type describes the body being sent. Accept describes preferred response formats.",
    "task": "Write a request to read application 42 and describe two possible results.",
    "solution": "GET /applications/42. An existing accessible entry may return 200 and JSON. A missing entry can return 404.",
    "question": "What does the HTTP status code tell the client?",
    "answer": "It describes the outcome of the request.",
    "choices": [
      "It states the server programming language.",
      "It describes the outcome of the request.",
      "It contains the entire database row."
    ],
    "correct": 1
  },
  {
    "track": "Containers",
    "title": "Images, containers and ports",
    "level": "Foundation",
    "intro": "An image packages an application and its dependencies. A container is a running or stopped instance of an image. Port publishing makes a container service reachable from the host.",
    "analogy": "An image is a saved recipe. Each container is a copy of the setup you can start independently.",
    "rules": [
      "docker pull retrieves an image.",
      "docker run creates and starts a container from an image.",
      "With -p 127.0.0.1:8080:80, port 8080 on the host loopback forwards to container port 80."
    ],
    "examples": [
      {
        "code": "docker run --rm hello-world",
        "output": "A confirmation message, if Docker is running and can fetch the image",
        "why": "The image runs one program and exits. --rm removes the exited container."
      },
      {
        "code": "docker run --rm -p 127.0.0.1:8080:80 nginx",
        "output": "A local web server at http://127.0.0.1:8080",
        "why": "Nginx listens on port 80 inside the container. The host exposes it locally on port 8080."
      }
    ],
    "mistake": "Restarting an image makes no sense because an image is a package. Start or restart a container.",
    "task": "Start a local test server on host port 8081 and explain the two numbers.",
    "solution": "docker run --rm -p 127.0.0.1:8081:80 nginx\n8081 belongs to the host. 80 belongs to the container.",
    "question": "What is the difference between an image and a container?",
    "answer": "An image is the package. A container is an instance created from it.",
    "choices": [
      "An image is a host port.",
      "An image is the package. A container is an instance created from it.",
      "A container is always a virtual machine."
    ],
    "correct": 1
  },
  {
    "track": "AI",
    "title": "Labels, predictions and evaluation",
    "intro": "A model learns a pattern from examples. A label is the answer attached to a training example. A prediction is the answer the model gives for a new example.",
    "analogy": "An examiner lets you study practice questions and uses different questions in the final test.",
    "rules": [
      "Train with one set of examples and evaluate on a separate set.",
      "Accuracy is correct predictions divided by total predictions.",
      "Data leakage happens when a model gets information during training that would be unavailable at prediction time."
    ],
    "examples": [
      {
        "code": "Truth: spam, normal, spam, normal\nPredicted: spam, normal, normal, normal",
        "output": "3 out of 4 correct",
        "why": "The model misses the third message, so accuracy is 75%."
      },
      {
        "code": "99 normal messages and 1 spam message\nModel always predicts normal",
        "output": "99% accuracy and zero spam caught",
        "why": "Accuracy alone hides the complete failure on spam."
      }
    ],
    "level": "Foundation",
    "mistake": "Do not choose a model by looking repeatedly at the final test answers. Use a separate validation set.",
    "task": "Explain why a new set of messages is needed to estimate performance.",
    "solution": "Use an unseen test set to measure how well the model generalizes.",
    "question": "What problem does a separate test set catch?",
    "answer": "It helps measure how the model handles unseen examples.",
    "choices": [
      "It helps measure how the model handles unseen examples.",
      "It depends only on the number of users.",
      "It can be decided without checking the facts."
    ],
    "correct": 0
  },
  {
    "track": "Security",
    "title": "Identity, permissions and least privilege",
    "intro": "Authentication establishes who made a request. Authorization decides what that identity may do. A login alone gives the app a user identity.",
    "analogy": "A building badge identifies you. Your clearance determines which doors open.",
    "rules": [
      "Check permission on the server for every protected action.",
      "Prefer granting only the permissions needed for the task.",
      "Use separate roles when ordinary users and administrators have different duties."
    ],
    "examples": [
      {
        "code": "Signed-in contributor requests Edit own draft",
        "output": "Allow if the policy grants editing rights for that draft",
        "why": "The server checks identity, action and ownership."
      },
      {
        "code": "Signed-in reader requests Delete published article",
        "output": "Deny if readers lack delete permission",
        "why": "A valid login is insufficient for an administrator action."
      }
    ],
    "level": "Foundation",
    "mistake": "Hiding an action in the UI does not enforce authorization. The server must check the policy.",
    "task": "Write three permission rules for a knowledge platform with reader, contributor and administrator roles.",
    "solution": "Reader: view public articles. Contributor: edit own drafts. Administrator: approve submissions.",
    "question": "What is the difference between authentication and authorization?",
    "answer": "Authentication establishes identity. Authorization checks permissions.",
    "choices": [
      "Authentication establishes identity. Authorization checks permissions.",
      "It depends only on the number of users.",
      "It can be decided without checking the facts."
    ],
    "correct": 0
  },
  {
    "track": "Design",
    "title": "Latency, throughput and the first bottleneck",
    "intro": "Latency is how long one operation takes. Throughput is how many operations finish per unit of time. A bottleneck is the stage that limits progress.",
    "analogy": "At a cafe, your wait is latency. The number of orders served per minute is throughput.",
    "rules": [
      "Measure latency with a clock or report a percentile across requests.",
      "Measure throughput in a unit such as requests per second.",
      "Measure each stage before deciding what to optimize."
    ],
    "examples": [
      {
        "code": "Request: app 20 ms + database 80 ms + response 20 ms",
        "output": "120 ms total in this sequential example",
        "why": "The database accounts for most of the elapsed time."
      },
      {
        "code": "App can process 200 requests/s. Database can process 50 requests/s.",
        "output": "At most 50 requests/s if each request needs one database operation",
        "why": "The database limits the shared pipeline under these assumptions."
      }
    ],
    "level": "Foundation",
    "mistake": "A faster frontend alone may leave server throughput unchanged when the database limits it.",
    "task": "A 100 ms endpoint spends 70 ms reading data. Name one measurement to collect before adding a cache.",
    "solution": "Collect query times and how often the same data is requested. Use them to judge whether caching would help.",
    "question": "What does p95 latency describe?",
    "answer": "About 95% of measured requests finished at or below that latency.",
    "choices": [
      "About 95% of measured requests finished at or below that latency.",
      "It depends only on the number of users.",
      "It can be decided without checking the facts."
    ],
    "correct": 0
  },
  {
    "track": "Data",
    "title": "Records, batches and streams",
    "intro": "A record describes one item or event. A batch is a group processed together. A stream is a sequence of events handled as they arrive.",
    "analogy": "A weekly bank statement groups a week's activity. A payment alert arrives after an individual event.",
    "rules": [
      "A batch is suitable when delayed results are acceptable.",
      "A stream is useful when the result must reflect events quickly.",
      "Give repeated events identifiers so downstream code can distinguish retries from new events."
    ],
    "examples": [
      {
        "code": "Orders at 09:00 and 10:00\nDaily report runs at midnight",
        "output": "Both orders are included in one daily batch",
        "why": "The report reads a bounded period together."
      },
      {
        "code": "Order A arrives twice with the same event ID",
        "output": "One logical order after deduplication",
        "why": "The event ID identifies a repeated delivery."
      }
    ],
    "level": "Foundation",
    "mistake": "Arrival order can differ from event time. Use event timestamps when that distinction matters.",
    "task": "Choose batch or streaming for a daily sales reconciliation and for urgent checkout alerts.",
    "solution": "Daily reconciliation can use a batch. Urgent alerts benefit from streaming.",
    "question": "What is a useful advantage of batch processing?",
    "answer": "It can process a bounded group together when immediate results are unnecessary.",
    "choices": [
      "It can process a bounded group together when immediate results are unnecessary.",
      "It depends only on the number of users.",
      "It can be decided without checking the facts."
    ],
    "correct": 0
  },
  {
    "track": "HR",
    "title": "Tell a truthful project story",
    "intro": "A project answer should give the interviewer enough detail to understand your own work. Describe the situation, task, actions and result using evidence you can show.",
    "analogy": "A before-and-after photo answers more questions when you identify what actually changed.",
    "rules": [
      "Describe your role before describing the team's accomplishments.",
      "Give one specific action and explain why you chose it.",
      "Use a result you can explain or show, such as a commit, test or review."
    ],
    "examples": [
      {
        "code": "Prompt: Tell me about a project challenge.",
        "output": "Describe a real defect, your diagnosis, the patch and how you verified it.",
        "why": "The interviewer can ask about each stage and see the evidence."
      },
      {
        "code": "Prompt: What would you improve?",
        "output": "Name a limitation and describe a realistic next change.",
        "why": "Separate an implemented contribution from an improvement you would propose."
      }
    ],
    "level": "Foundation",
    "mistake": "Avoid memorizing exact metrics from a draft if you cannot explain where the numbers came from.",
    "task": "Pick a change you personally made. Write four sentences covering situation, task, action and result.",
    "solution": "For each sentence, point to one detail you can verify in a commit, test or work record.",
    "question": "What makes a project answer credible?",
    "answer": "A clear personal contribution backed by a result you can explain.",
    "choices": [
      "A clear personal contribution backed by a result you can explain.",
      "It depends only on the number of users.",
      "It can be decided without checking the facts."
    ],
    "correct": 0
  },
  {
    "track": "Support",
    "title": "Triage a support ticket",
    "intro": "Triage means collecting enough information to route and prioritize a report. An incident is an interruption. A service request is a request for a standard service.",
    "analogy": "At a clinic, the first assessment determines who needs attention and who should handle it.",
    "rules": [
      "Ask what changed, who is affected and when the issue started.",
      "Impact asks how many or how much is affected. Urgency asks how fast action is needed.",
      "Escalate with clear observations, actions already tried and the expected next update."
    ],
    "examples": [
      {
        "code": "Ten staff members cannot sign in after a deployment.",
        "output": "Treat it as a potentially broad incident.",
        "why": "Confirm scope and timing before assigning priority."
      },
      {
        "code": "A staff member requests access to a shared folder.",
        "output": "Treat it as a standard access request.",
        "why": "Follow the approval workflow before granting access."
      }
    ],
    "level": "Foundation",
    "mistake": "A caller's urgency is one input. Verify business impact and follow the team's priority matrix.",
    "task": "Draft a handoff for a single user who cannot access the VPN.",
    "solution": "Include device and error, time it started, whether others are affected, what you checked and who owns the next step.",
    "question": "How does an incident differ from a service request?",
    "answer": "An incident disrupts a service. A service request asks for a standard action.",
    "choices": [
      "An incident disrupts a service. A service request asks for a standard action.",
      "It depends only on the number of users.",
      "It can be decided without checking the facts."
    ],
    "correct": 0
  },
  {
    "track": "Python",
    "title": "Classes, instances and methods",
    "level": "Foundation",
    "intro": "A class groups data and behavior under one name. An instance is one individual object created from that class. A method is a function that acts on the instance it receives.",
    "analogy": "Predict each example before running it. Then change one input and compare the new output with your prediction.",
    "rules": [
      "Python passes the current instance as self in a normal instance method call.",
      "__init__ initializes fields when a new instance is created.",
      "An assignment such as self.status = status gives that particular instance its own field.",
      "Create two objects and mark one done. Each instance stores its own attributes. A mutable list defined on a class can instead be shared across instances.",
      "Interview follow-up: explain the difference between an instance variable and a class variable."
    ],
    "examples": [
      {
        "code": "class Application:\n    def __init__(self, company):\n        self.company = company\n\nfirst = Application(\"Acme\")\nsecond = Application(\"Orbit\")\nprint(first.company, second.company)",
        "output": "Acme Orbit",
        "why": "The constructor runs once for each object. The company field belongs to its own object."
      },
      {
        "code": "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\ncounter = Counter()\ncounter.add()\ncounter.add()\nprint(counter.count)",
        "output": "2",
        "why": "Each add call changes count on the same object."
      }
    ],
    "mistake": "Writing count = 0 inside __init__ creates a local name. Use self.count to keep it on the object.",
    "task": "Implement Task(title) with a title, a done field initially False, and a complete() method that marks it done.",
    "solution": "class Task:\n    def __init__(self, title):\n        self.title = title\n        self.done = False\n\n    def complete(self):\n        self.done = True",
    "question": "What does self refer to in an instance method?",
    "answer": "It refers to the instance on which the method is called.",
    "choices": [
      "It refers to a second instance created automatically.",
      "It refers to the instance on which the method is called.",
      "It always refers to the name of the class."
    ],
    "correct": 1
  },
  {
    "track": "Web",
    "title": "Transform and filter JavaScript arrays",
    "level": "Foundation",
    "intro": "Array methods let you describe a common loop in one place. map builds a result for each item. filter keeps the items satisfying a condition.",
    "analogy": "Predict each example before running it. Then change one input and compare the new output with your prediction.",
    "rules": [
      "A callback is a function passed to another function.",
      "map keeps one result for every input element.",
      "filter keeps an item when its callback returns a truthy value."
    ],
    "examples": [
      {
        "code": "const salaries = [20, 30, 40];\nconsole.log(salaries.map(salary => salary * 2));",
        "output": "[40, 60, 80]",
        "why": "The callback runs on 20, 30 and 40. Each returned number goes into a new array."
      },
      {
        "code": "const jobs = [{name: \"A\", open: true}, {name: \"B\", open: false}];\nconst names = jobs.filter(job => job.open).map(job => job.name);\nconsole.log(names);",
        "output": "[\"A\"]",
        "why": "filter drops B. map takes the name from the remaining object."
      }
    ],
    "mistake": "An arrow function with braces needs an explicit return to send a result.",
    "task": "Take [12, 37, 45, 10], keep values 30 and above, and double them.",
    "solution": "const answer = [12, 37, 45, 10].filter(n => n >= 30).map(n => n * 2);\nconsole.log(answer);",
    "question": "Why can filter produce fewer items than map?",
    "answer": "Filter excludes items whose callback result is falsy.",
    "choices": [
      "Map always removes duplicates.",
      "Filter excludes items whose callback result is falsy.",
      "Filter sorts the original array."
    ],
    "correct": 1
  },
  {
    "track": "Web",
    "title": "React components, props and state",
    "level": "Foundation",
    "intro": "A component is a function that describes a piece of interface. Props are values supplied by its parent. State is a component's memory between renders.",
    "analogy": "Predict each example before running it. Then change one input and compare the new output with your prediction.",
    "rules": [
      "Use uppercase names for your own JSX components.",
      "Read props as input values and update local state through a setter.",
      "With a state update based on its previous value, pass a function to the setter."
    ],
    "examples": [
      {
        "code": "function JobCard({ company }) {\n  return <h2>{company}</h2>;\n}\nexport default function App() {\n  return <JobCard company=\"Acme\" />;\n}",
        "output": "A heading reading Acme",
        "why": "The parent passes company. The child reads it and renders it inside the heading."
      },
      {
        "code": "import { useState } from \"react\";\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(n => n + 1)}>{count}</button>;\n}",
        "output": "A button that reads 0, then 1 after a click",
        "why": "useState holds the number across renders. The event handler asks React to update it."
      }
    ],
    "mistake": "onClick={setCount(count + 1)} calls the setter while rendering. Give onClick a function.",
    "task": "In a React app, build a toggle that displays “Open” or “Closed” on a button.",
    "solution": "import { useState } from \"react\";\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return <button onClick={() => setOpen(value => !value)}>{open ? \"Open\" : \"Closed\"}</button>;\n}",
    "question": "When would you use state instead of a regular local variable?",
    "answer": "Use state for a value that should persist across renders and affect the display.",
    "choices": [
      "Use state for every constant.",
      "Use state for a value that should persist across renders and affect the display.",
      "A regular variable always triggers a render when assigned."
    ],
    "correct": 1
  },
  {
    "track": "Backend",
    "title": "Build your first FastAPI endpoint",
    "level": "Foundation",
    "intro": "An endpoint connects an HTTP path and method to code. FastAPI reads a Python function’s parameters and can validate incoming values against their type annotations.",
    "analogy": "Predict each example before running it. Then change one input and compare the new output with your prediction.",
    "rules": [
      "Install fastapi and uvicorn in a virtual environment, then save an example as main.py.",
      "Run python -m uvicorn main:app and open http://127.0.0.1:8000/docs locally.",
      "A path variable in braces must match a function parameter name."
    ],
    "examples": [
      {
        "code": "from fastapi import FastAPI\napp = FastAPI()\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\"}",
        "output": "GET /health → 200, {\"status\":\"ok\"}",
        "why": "The decorator maps GET /health to the function. FastAPI serializes the returned dictionary."
      },
      {
        "code": "from fastapi import FastAPI\napp = FastAPI()\n\n@app.get(\"/applications/{application_id}\")\ndef application(application_id: int):\n    return {\"id\": application_id}",
        "output": "GET /applications/3 → 200. GET /applications/abc → 422.",
        "why": "FastAPI converts 3 to an integer and rejects abc before your handler runs."
      }
    ],
    "mistake": "The example echoes an ID. Add a database lookup and return a 404 for a missing record in a real application.",
    "task": "Add GET /applications that responds with an empty items list.",
    "solution": "from fastapi import FastAPI\napp = FastAPI()\n\n@app.get(\"/applications\")\ndef applications():\n    return {\"items\": []}",
    "question": "What happens if a path parameter declared as int cannot be converted?",
    "answer": "FastAPI returns a validation error before calling the handler.",
    "choices": [
      "The server silently replaces it with zero.",
      "FastAPI returns a validation error before calling the handler.",
      "The request always returns an HTTP redirect."
    ],
    "correct": 1
  },
  {
    "track": "Backend",
    "title": "Build your first Flask route",
    "level": "Foundation",
    "intro": "Flask connects HTTP requests to Python functions. A route tells Flask how to match the URL. A view function returns the response for that route.",
    "analogy": "Predict each example before running it. Then change one input and compare the new output with your prediction.",
    "rules": [
      "Install Flask in a virtual environment and save the code as app.py.",
      "Run python -m flask --app app run for local practice.",
      "In a Flask route such as /items/<int:item_id>, the converter matches integer segments and passes them into the function."
    ],
    "examples": [
      {
        "code": "from flask import Flask\napp = Flask(__name__)\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\"}",
        "output": "GET /health → 200, {\"status\":\"ok\"}",
        "why": "The app object holds the route registrations. Returning a dictionary creates a JSON response."
      },
      {
        "code": "from flask import Flask\napp = Flask(__name__)\n\n@app.get(\"/items/<int:item_id>\")\ndef item(item_id):\n    return {\"id\": item_id}",
        "output": "GET /items/7 → 200. GET /items/abc → 404.",
        "why": "The integer converter matches 7. The path with abc does not match this route."
      }
    ],
    "mistake": "Flask's development server is for local testing. Use a production server when deploying.",
    "task": "Write a GET /ready route returning a JSON object with ready set to true.",
    "solution": "from flask import Flask\napp = Flask(__name__)\n\n@app.get(\"/ready\")\ndef ready():\n    return {\"ready\": True}",
    "question": "How does a Flask route connect a URL to Python?",
    "answer": "It registers a view function for a URL pattern and one or more HTTP methods.",
    "choices": [
      "It creates a separate process for every URL.",
      "It registers a view function for a URL pattern and one or more HTTP methods.",
      "It converts every request into a database query."
    ],
    "correct": 1
  },
  {
    "track": "Python",
    "title": "Write tests before changing a function",
    "level": "Foundation",
    "intro": "A test checks observable behaviour. Give your function a known input and compare the returned result with the expected result.",
    "analogy": "Treat a test as a small agreement. If the implementation changes but the agreement stays true, your callers still get the result they expect.",
    "rules": [
      "Test a typical input and at least one boundary case.",
      "Use returning functions so tests can compare the result directly.",
      "An assertion that fails raises AssertionError. Keep production input validation explicit.",
      "Run one case below the limit and one above. A constant answer fails the first case, while an uncapped implementation fails the second.",
      "Interview follow-up: if the limit is 100, test 99, 100 and 101 to catch off-by-one mistakes."
    ],
    "examples": [
      {
        "code": "def count_open(statuses):\n    return statuses.count('Open')\n\nassert count_open(['Closed', 'Open', 'Open']) == 2\nprint('pass')",
        "output": "pass",
        "why": "The assertion checks the result before the program prints pass."
      },
      {
        "code": "def count_open(statuses):\n    return statuses.count('Open')\n\nassert count_open([]) == 0\nprint('empty case passed')",
        "output": "empty case passed",
        "why": "The empty list has no matches. This catches implementations that assume an item exists."
      }
    ],
    "mistake": "If you only test one example, a function with a hard-coded answer can pass.",
    "task": "Define check_cap(cap_mark). Assert that cap_mark(85) is 85 and cap_mark(130) is 100.",
    "solution": "def check_cap(cap_mark):\n    assert cap_mark(85) == 85\n    assert cap_mark(130) == 100",
    "question": "What is a boundary test?",
    "answer": "It checks behaviour at or near a limit where the result may change.",
    "choices": [
      "It checks only the most common input.",
      "It checks behaviour at or near a limit where the result may change.",
      "It checks the visual layout of the program."
    ],
    "correct": 1
  },
  {
    "track": "Python",
    "title": "DSA foundations: search, hashing and Big-O",
    "level": "Foundation",
    "intro": "An algorithm is a sequence of steps that solves a problem. Big-O describes how the work or extra memory grows when the input grows. It helps you compare approaches before you run them.",
    "analogy": "Checking a guest list from the top takes more time as you add names. A lookup table gives you a faster way to check whether a name has appeared.",
    "rules": [
      "O(1) means the amount of work stays bounded as input grows. Python list indexing is a common example.",
      "A loop over n items is O(n). Checking every distinct pair does n(n−1)/2 comparisons in the worst case, which grows as O(n²).",
      "A set can answer membership in O(1) average time. Keeping the seen values uses up to O(n) extra space.",
      "Think aloud in interviews: state the brute force, show its cost, explain the better data structure, and test duplicates and empty inputs."
    ],
    "examples": [
      {
        "code": "def contains_duplicate_slow(values):\n    for i in range(len(values)):\n        for j in range(i + 1, len(values)):\n            if values[i] == values[j]:\n                return True\n    return False\n\nprint(contains_duplicate_slow([4, 2, 4]))",
        "output": "True",
        "why": "The algorithm compares each item with every later item until a match. For a list of distinct values it checks every pair."
      },
      {
        "code": "def contains_duplicate(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False\n\nprint(contains_duplicate([4, 2, 4]))",
        "output": "True",
        "why": "Read 4 and store it, read 2 and store it, then find the second 4 already in the set. This algorithm uses O(n) average time and O(n) extra space."
      }
    ],
    "mistake": "Use a set for membership. A list of seen elements would require a scan at each step and can bring back quadratic work.",
    "task": "Define has_duplicate(values). Return a boolean, using a set to track the values already seen.",
    "solution": "def has_duplicate(values):\n    seen = set()\n    for value in values:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False",
    "question": "Why is the set-based duplicate check faster on average?",
    "answer": "Set membership is O(1) on average, so n checks take O(n) average time.",
    "choices": [
      "It sorts the list automatically.",
      "Set membership avoids scanning the seen values on every step.",
      "It skips half of the input values."
    ],
    "correct": 1
  },
  {
    "track": "AI",
    "title": "Read a confusion matrix before choosing a metric",
    "level": "Foundation",
    "intro": "A binary classifier predicts a positive or negative label. A confusion matrix compares those predictions with the real labels. Start by counting the four possible outcomes before choosing a metric.",
    "analogy": "Imagine sorting incoming messages and auditing the result. You need to know which unwanted messages were caught and which legitimate messages were flagged.",
    "rules": [
      "True positive means a positive prediction was correct. False positive means an actual negative was flagged.",
      "Precision answers: of the items flagged, how many were really positive? Use TP / (TP + FP).",
      "Recall answers: of all actual positives, how many were caught? Use TP / (TP + FN).",
      "When positives are rare, high accuracy can hide a model that catches very few positives. Pick a metric based on the cost of misses and false alarms."
    ],
    "examples": [
      {
        "code": "tp, fp, fn = 8, 2, 4\nprint(round(tp / (tp + fp), 2))\nprint(round(tp / (tp + fn), 2))",
        "output": "0.8\n0.67",
        "why": "Ten items were flagged and eight were correct. Twelve positives actually existed and eight were caught."
      },
      {
        "code": "all_cases, actual_positives = 100, 5\nprint((all_cases - actual_positives) / all_cases)\nprint(0 / actual_positives)",
        "output": "0.95\n0.0",
        "why": "A classifier that predicts negative every time gets 95% accuracy while missing all five positives."
      }
    ],
    "mistake": "Precision and recall use different denominators. Write down which group is being counted before dividing.",
    "task": "Define precision(tp, fp). Return the ratio of correct flags to all flags, or 0.0 if there are no flags.",
    "solution": "def precision(tp, fp):\n    flagged = tp + fp\n    return tp / flagged if flagged else 0.0",
    "question": "Which metric reflects the fraction of actual positives that were caught?",
    "answer": "Recall uses actual positives in the denominator.",
    "choices": [
      "Precision",
      "Recall",
      "Overall accuracy"
    ],
    "correct": 1
  },
  {
    "track": "Security",
    "title": "Test resource ownership on the server",
    "level": "Foundation",
    "intro": "Authentication establishes who you are. Authorization decides whether your identity can perform this action on this resource. Ownership checks belong on the server wherever a request reads or changes personal records.",
    "analogy": "Showing an ID proves your identity at a library. A librarian still needs to check whether a particular borrowing record belongs to you.",
    "rules": [
      "Use the authenticated identity supplied by the server-side session or token verification.",
      "Check ownership or an explicitly allowed role before returning or changing the record.",
      "Test an owner, an unrelated authenticated user, and an unauthenticated user. Include missing records in service tests.",
      "Describe what your endpoint returns for unauthenticated and unauthorized requests. Avoid disclosing private record details unnecessarily."
    ],
    "examples": [
      {
        "code": "def can_read(user_id, owner_id):\n    return user_id is not None and user_id == owner_id\n\nprint(can_read(3, 3))\nprint(can_read(4, 3))",
        "output": "True\nFalse",
        "why": "The same record is accessible to its owner but denied to another authenticated identity."
      },
      {
        "code": "print(can_read(None, 3))\nprint(can_read(None, None))",
        "output": "False\nFalse",
        "why": "The explicit authentication check rejects a missing identity before comparing IDs."
      }
    ],
    "mistake": "Hiding an edit button affects the interface. The server still needs to check permission for the request.",
    "task": "Implement can_read(user_id, owner_id). Allow access only for an authenticated owner.",
    "solution": "def can_read(user_id, owner_id):\n    return user_id is not None and user_id == owner_id",
    "question": "Where should a backend verify permission to read a private record?",
    "answer": "The server must authorize access for the specific record before sending it.",
    "choices": [
      "Only in the UI",
      "On the server before returning the record",
      "Only during account creation"
    ],
    "correct": 1
  },
  {
    "track": "Networks",
    "title": "IP addresses and ports identify different things",
    "level": "Foundation",
    "intro": "An IP address identifies a network interface for routing. A transport port helps a machine deliver traffic to the service that listens for it. You can reach a host while a specific service on it remains unavailable.",
    "analogy": "An IP address gets a parcel to a building. The port is the desk where a particular service receives it.",
    "rules": [
      "On one host, two services can often listen on different ports at the same time.",
      "HTTP defaults to port 80 and HTTPS to port 443 when the URL omits the port.",
      "A port in a URL overrides the scheme default. localhost is the local host, so a local Flask server usually uses a separate development port.",
      "In an interview, trace the URL, name resolution, connection to the destination, then the app request."
    ],
    "examples": [
      {
        "code": "from urllib.parse import urlsplit\nu = urlsplit('https://example.org:8443/books')\nprint(u.hostname, u.port, u.path)",
        "output": "example.org 8443 /books",
        "why": "The URL parser reads the hostname, explicit port and path. Parsing alone does not open a network connection."
      },
      {
        "code": "from urllib.parse import urlsplit\nu = urlsplit('http://127.0.0.1/jobs')\nprint(u.port if u.port is not None else 80)",
        "output": "80",
        "why": "The URL omits the port, so the conventional HTTP port is used."
      }
    ],
    "mistake": "Avoid assuming that success on one service means all ports on a host are available.",
    "task": "Implement target_port(url). Use an explicit port when present. Otherwise use 443 for HTTPS and 80 for HTTP.",
    "solution": "from urllib.parse import urlsplit\n\ndef target_port(url):\n    parts = urlsplit(url)\n    if parts.port is not None:\n        return parts.port\n    return 443 if parts.scheme == 'https' else 80",
    "question": "What does port 8443 in an HTTPS URL indicate?",
    "answer": "The client should connect to port 8443 instead of using the default port.",
    "choices": [
      "The host is on a different subnet.",
      "The URL explicitly selects destination port 8443.",
      "DNS changes the port to 443."
    ],
    "correct": 1
  }
];
