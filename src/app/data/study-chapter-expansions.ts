export interface StudyChapterExpansion {
  title: string;
  sections: { heading: string; body: string }[];
  example?: { code: string; output: string };
  question: string;
  answer: string;
}

export const STUDY_CHAPTER_EXPANSIONS: Record<string, StudyChapterExpansion> = {
  "python-first-program": {
    "title": "Your first Python program",
    "sections": [
      {
        "heading": "What is a program?",
        "body": "A program is a list of instructions for a computer. Python is a programming language; its interpreter reads your Python code and carries out its instructions. You can write code in a plain-text file ending in `.py`, or use the practice box in this lesson. Saving a file and running it are different actions."
      },
      {
        "heading": "Read the example, one line at a time",
        "body": "On the first line, `print` asks Python to display a value. Parentheses hold what you want to display; quotes tell Python that `Job tracker` is text. The second print displays `Ready` on a new line. Python runs these instructions in order. The quotes are part of the code, so they do not appear in the result."
      },
      {
        "heading": "Numbers and text behave differently",
        "body": "Try `print(2 + 3)`: Python adds the two numbers and prints 5. Now try `print(\"2 + 3\")`: the quotes make the entire expression text, so Python prints its characters instead of adding them. Before running code, predict the result; then compare it with the actual result."
      },
      {
        "heading": "Write and run a file",
        "body": "Create a file named `hello.py` and add the two print lines. In a terminal opened in the same folder, run `python hello.py` on Windows or `python3 hello.py` on many macOS and Linux systems. If the command cannot find Python, check its installation. If it cannot find the file, check the filename and current folder."
      },
      {
        "heading": "Read an error without panicking",
        "body": "`print(Ready)` asks Python to find a name called Ready. If no such name exists, Python reports a NameError. To display the word itself, write `print(\"Ready\")`. Missing a closing quote or parenthesis can instead cause a SyntaxError: Python could not understand the structure of the code."
      },
      {
        "heading": "Explain what you learned",
        "body": "The interpreter runs Python code. `print` displays values; it does not save them for later. A string is text written between quotes. In the next lesson you will learn how names store references to values, so a program can use the same value again."
      }
    ],
    "example": {
      "code": "print('Job tracker')\nprint('Ready')",
      "output": "Job tracker\nReady"
    },
    "question": "What will `print(3 + 4)` and `print(\"3 + 4\")` display?",
    "answer": "The first line displays 7. The second displays the characters 3 + 4 because they are inside quotes."
  },
  "python-variables-input": {
    "title": "Variables, types and input",
    "sections": [
      {
        "heading": "Why use a variable?",
        "body": "Suppose a job tracker needs to remember how many applications you sent. A variable is a name you give a value, so you can use it again. In `count = 3`, `=` assigns the value on the right to the name on the left. It does not ask whether two values are equal."
      },
      {
        "heading": "Follow the values",
        "body": "The first line gives `count` the value 3. The second line reads that value, adds 1, and assigns the result back to `count`. The final line prints 4. Python evaluates the right side before updating the name. Without the second assignment, `count + 1` alone would not change `count`."
      },
      {
        "heading": "Three common types",
        "body": "`3` is an integer: a whole number. `\"3\"` is a string: text containing one character. `True` and `False` are booleans used for yes-or-no conditions. Types affect operations: `3 + 1` is 4, while `\"3\" + \"1\"` joins text to produce `\"31\"`. Adding a number directly to text raises TypeError."
      },
      {
        "heading": "Read and convert input",
        "body": "`input()` reads text entered by a user. Even if the user types 5, the returned value is the string `\"5\"`. To add numerically, use `int(raw)` after receiving it. An invalid value such as `\"five\"` raises ValueError, so a real program should tell the user what input is expected and handle the error."
      },
      {
        "heading": "When text is the better choice",
        "body": "An application reference like `\"0042\"` may need its leading zeros. Converting it with `int` gives 42, losing those zeros. Keep identifiers as strings when they are labels rather than quantities. Choose the type based on what you will do with the value, not only on how it looks."
      },
      {
        "heading": "Check your understanding",
        "body": "A variable name can refer to a different value later. To inspect a value while learning, print it and use `type(value)` to see its type. In interviews, explain the difference between the value 5 and the string `\"5\"` with a short example."
      }
    ],
    "example": {
      "code": "count = 3\ncount = count + 1\nprint(count)",
      "output": "4"
    },
    "question": "If `raw = \"12\"`, what does `int(raw) + 1` produce? What happens with `raw + \"1\"`?",
    "answer": "The first expression produces the number 13; the second produces the text `\"121\"`."
  },
  "python-decisions": {
    "title": "Make decisions with if, elif and else",
    "sections": [
      {
        "heading": "Why a condition?",
        "body": "A job tracker might classify a score of 60 or more as shortlisted and a lower score as review. A condition is an expression that becomes either `True` or `False`. An `if` statement uses that result to decide which indented instructions to run."
      },
      {
        "heading": "Trace the example",
        "body": "`score >= 60` asks whether 60 is at least 60. It is true, so Python assigns `\"Shortlisted\"` to status and skips the else block. The final print is outside both blocks and displays the chosen status. If the score were 59, the condition would be false and the else block would run."
      },
      {
        "heading": "Read the symbols",
        "body": "`=` assigns a value; `==` compares two values. `>=` means greater than or equal to, while `>` excludes the boundary. A colon starts an indented block. Keep the statements belonging to that block at the same indentation, usually four spaces. An indentation error means Python cannot determine the intended structure."
      },
      {
        "heading": "Add a second condition",
        "body": "Use `elif` when another rule should be checked only if the previous rule did not match. For example, check `score >= 85` for priority before checking `score >= 60` for shortlisted. A score of 90 also satisfies the second rule, so putting the broader rule first would hide the priority branch."
      },
      {
        "heading": "Test the boundary",
        "body": "Test 59, 60 and 61 instead of only trying 80. These cases reveal whether the rule accidentally uses `>` instead of `>=`. For more than one requirement, test combinations: a complete profile with a passing score, an incomplete profile with a passing score, and a complete profile with a failing score."
      },
      {
        "heading": "Combine conditions carefully",
        "body": "`and` requires both conditions to be true; `or` requires at least one. Python checks an `and` expression from left to right and can stop once the answer is known. Write the simplest rule that matches the actual requirement and explain which branch handles missing or invalid input."
      }
    ],
    "example": {
      "code": "score = 60\nif score >= 60:\n    status = 'Shortlisted'\nelse:\n    status = 'Review'\nprint(status)",
      "output": "Shortlisted"
    },
    "question": "What changes when score is 59? What if the condition is `score > 60` and score is 60?",
    "answer": "At 59 the result is Review. With `> 60`, a score of 60 also becomes Review because 60 is not greater than itself."
  },
  "python-loops-collections": {
    "title": "Lists and loops: count applications",
    "sections": [
      {
        "heading": "Store more than one item",
        "body": "A list keeps multiple items in order. For example, `[\"Applied\", \"Offer\", \"Applied\"]` contains three strings. Positions start at zero: index 0 is the first item. Lists can contain repeated values, which is useful when several applications have the same status."
      },
      {
        "heading": "Why use a loop?",
        "body": "Without a loop you would need a separate check for every application. `for status in statuses` takes one item from the list at a time and runs the indented block for that item. The name `status` is a temporary name for the current item, not the entire list."
      },
      {
        "heading": "Trace each iteration",
        "body": "Start with count = 0. First item: Applied matches, so count becomes 1. Second item: Offer does not match, so count stays 1. Third item: Applied matches, so count becomes 2. The final print is outside the loop, so it runs once after every item has been checked."
      },
      {
        "heading": "Understand indentation",
        "body": "The `if` is inside the loop, so Python checks the condition for each item. The `count += 1` line is inside the if, so it runs only for matches. If you place the final print inside the loop, you see intermediate counts rather than just the final answer."
      },
      {
        "heading": "Try empty and repeated input",
        "body": "An empty list has no items, so the loop body runs zero times and count stays 0. Three Applied entries make count 3. Checking those cases helps reveal a counter initialized in the wrong place or a loop that stops too early."
      },
      {
        "heading": "List or dictionary?",
        "body": "Use a list when you want an ordered collection of items. A dictionary connects keys to values, such as `{\"company\": \"Acme\", \"status\": \"Applied\"}`. You can put dictionaries inside a list to represent several applications. Learn each structure separately before combining them."
      }
    ],
    "example": {
      "code": "statuses = ['Applied', 'Offer', 'Applied']\ncount = 0\nfor status in statuses:\n    if status == 'Applied':\n        count += 1\nprint(count)",
      "output": "2"
    },
    "question": "What is printed if statuses is an empty list? Why?",
    "answer": "It prints 0: count starts at 0 and the loop never runs."
  },
  "python-first-class": {
    "title": "Python classes and objects",
    "sections": [
      {
        "heading": "Why group data and behavior?",
        "body": "A job tracker might keep a company and status for each application. You could use separate variables, but names become hard to manage as records multiply. A class describes what each application object stores and what it can do. Each object represents one particular application."
      },
      {
        "heading": "Read the class",
        "body": "`class Application:` starts a class definition. `__init__` is a special method that initializes an object after it is created. `self` refers to the object being initialized; `company` is the value supplied by the caller. `self.company` and `self.status` store data on that object."
      },
      {
        "heading": "Trace the example",
        "body": "`Application(\"Acme\")` creates one application with status Applied. The next call creates a separate Orbit application. Calling `first.advance()` changes first.status to Interview. Second was not changed, so printing the two statuses gives Interview and Applied."
      },
      {
        "heading": "Methods and self",
        "body": "A method is a function defined in a class. In `first.advance()`, Python passes first as the self argument to the method. Inside advance, `self.status` refers to that object’s status. You normally do not write self explicitly when calling an instance method through an object."
      },
      {
        "heading": "Instance versus class attributes",
        "body": "Assignments such as `self.status = \"Applied\"` store values on each instance. A value placed directly in a class body is a class attribute. A mutable class-level list can accidentally be shared by instances; initialize `self.notes = []` inside `__init__` if each application needs its own list."
      },
      {
        "heading": "Model a useful rule",
        "body": "You could add a method that rejects a transition from Rejected to Interview unless your requirements allow it. Put the rule where changes happen, test valid and invalid transitions, and avoid inventing complex inheritance before the basic object is useful."
      }
    ],
    "example": {
      "code": "class Application:\n    def __init__(self, company):\n        self.company = company\n        self.status = 'Applied'\n\n    def advance(self):\n        self.status = 'Interview'\n\nfirst = Application('Acme')\nsecond = Application('Orbit')\nfirst.advance()\nprint(first.status)\nprint(second.status)",
      "output": "Interview\nApplied"
    },
    "question": "What happens to second.status when first advances?",
    "answer": "It remains Applied. The two objects have separate instance attributes."
  },
  "python-files-tracker": {
    "title": "Separate file I/O, data format and error policy",
    "sections": [
      {
        "heading": "What gets saved",
        "body": "A Python dictionary holds values while the interpreter runs. To keep those values after the program exits, write them to persistent storage. JSON is text with rules for representing objects, arrays, strings, numbers, booleans and null. `json.dumps` produces JSON text and `json.loads` parses it back into Python values. `Path.write_text` and `read_text` are the separate steps that communicate with a file."
      },
      {
        "heading": "Trace a round trip",
        "body": "The example encodes a list containing one dictionary, writes the characters to a file, then reads and parses the file. `orders[0]` accesses the first recovered dictionary. `['company']` reads the company field. Run this in a disposable folder; it writes only inside the temporary directory shown in the code."
      },
      {
        "heading": "Choose what to catch",
        "body": "A missing file may mean the application has never been started. Invalid JSON may mean the file was damaged. Catch them separately. Starting with an empty list on the first run is reasonable. Treating malformed data as an empty list and then saving can overwrite recoverable data. Give a useful message and keep the damaged file available for diagnosis."
      },
      {
        "heading": "Interview follow-up",
        "body": "When asked why a file tracker is unsuitable for multiple web workers, describe two overlapping read-modify-write operations. Both can read the same old data, and the last writer can overwrite the other update. For a single process, writing a temporary sibling file and replacing the destination can help readers avoid seeing half a file. Concurrent updates still need coordination or a database."
      }
    ],
    "example": {
      "code": "import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as folder:\n    path = Path(folder) / 'applications.json'\n    path.write_text(json.dumps([{'company': 'Acme'}]), encoding='utf-8')\n    orders = json.loads(path.read_text(encoding='utf-8'))\n    print(orders[0]['company'])",
      "output": "Acme"
    },
    "question": "How would you handle valid JSON whose top-level value is `42`?",
    "answer": "Parse the file, then validate its shape. The tracker expects a list of application records. Display a data-format error and avoid overwriting the file."
  },
  "python-first-tests": {
    "title": "Tests: check behavior before changing code",
    "sections": [
      {
        "heading": "What is a test?",
        "body": "A test is a small piece of code that checks whether another piece of code behaves as expected. It supplies input, observes an outcome and compares it with an expected outcome. Tests make it easier to catch mistakes when you change a program later."
      },
      {
        "heading": "Trace the example",
        "body": "The function returns the result of `score >= 60`. With 59 that expression is False; with 60 and 61 it is True. Each assert checks one expected result. If an assertion is false, Python raises an AssertionError and the remaining statements in that run do not continue normally."
      },
      {
        "heading": "Test the boundary",
        "body": "A score of 80 alone would pass both `>= 60` and the incorrect rule `> 60`. Testing 59, 60 and 61 exposes that boundary mistake. Choose examples that distinguish plausible implementations rather than choosing several inputs that all exercise the same branch."
      },
      {
        "heading": "What a passing test does and does not say",
        "body": "Passing tests show that the code met the checked examples in that run. They do not prove that every possible input, requirement or environment is correct. Add cases for invalid inputs only after agreeing what should happen, such as whether a score above 100 should raise an error."
      },
      {
        "heading": "Keep tests repeatable",
        "body": "A small function that returns a value is easy to test without asking a person to type input. Separate the core decision from input and printing where practical. For code that writes files, use a temporary directory so tests do not overwrite personal data or depend on files from previous runs."
      },
      {
        "heading": "Unit and integration tests",
        "body": "A unit test checks a small piece of behavior in isolation. An integration test checks components working together, such as a route that stores and reads a record from a test database. If you find a bug, reproduce it with a failing test where practical, fix it, and rerun the relevant tests."
      }
    ],
    "example": {
      "code": "def shortlisted(score):\n    return score >= 60\n\nassert shortlisted(59) is False\nassert shortlisted(60) is True\nassert shortlisted(61) is True\nprint('All checks passed')",
      "output": "All checks passed"
    },
    "question": "Which assertion fails if the function incorrectly uses `score > 60`?",
    "answer": "The assertion for 60 fails: 60 is not greater than 60, so the incorrect function returns False."
  },
  "sql-select-where": {
    "title": "SQL: find the rows you need",
    "sections": [
      {
        "heading": "What are tables and rows?",
        "body": "A database can store many applications in a table. A row represents one application; columns hold details such as id, company and status. SQL is a language used to ask the database for data and make changes. This lesson reads data; it does not delete or update anything."
      },
      {
        "heading": "Read the example",
        "body": "`FROM applications` chooses the table. `WHERE status = 'Applied'` keeps only rows whose status matches Applied. `SELECT company, status` chooses which columns to show for those rows. `ORDER BY company` asks for the result in company order. A different status is filtered out, even though it remains in the table."
      },
      {
        "heading": "Imagine the rows",
        "body": "Suppose Acme is Applied, Beta is Interview and Core is Applied. The WHERE condition keeps Acme and Core. SELECT then returns their company and status. Even though SQL is written starting with SELECT, thinking of FROM and WHERE first makes a small query easier to trace."
      },
      {
        "heading": "Text, numbers and NULL",
        "body": "Write text values in single quotes, such as `'Applied'`; numeric comparisons such as `id = 3` do not need them. NULL means a value is missing or unknown. To find missing statuses, use `status IS NULL`, not `status = NULL`. A comparison with NULL does not behave like an ordinary equality check."
      },
      {
        "heading": "Combine and order",
        "body": "`AND` requires both conditions to match; `OR` accepts either. Use parentheses when combining them so the intended grouping is clear. Without ORDER BY, do not rely on a particular row order. Add `DESC` for descending order and a second sort column when you need a stable tie-breaker."
      },
      {
        "heading": "Practise before memorizing",
        "body": "First write the columns you need, then identify the source table and the condition. Test against a few rows, including a value that should be excluded. The SQL Lab uses SQLite with compatibility helpers, so confirm MySQL-specific syntax and behavior in MySQL when the distinction matters."
      }
    ],
    "example": {
      "code": "SELECT company, status\nFROM applications\nWHERE status = 'Applied'\nORDER BY company;",
      "output": "Acme | Applied\nCore | Applied\n(assuming the three example rows described below)"
    },
    "question": "How would you find records whose status is unknown?",
    "answer": "Use `WHERE status IS NULL`. Do not use `status = NULL`."
  },
  "sql-first-grouping": {
    "title": "SQL GROUP BY and HAVING",
    "sections": [
      {
        "heading": "The question grouping answers",
        "body": "A table might have many application rows for each company. To report the number per company, place rows with the same company into a group and calculate a count for each group. The result now has one row per company rather than one row per application."
      },
      {
        "heading": "Trace the example",
        "body": "Imagine three rows: Acme, Acme and Beta. GROUP BY company makes an Acme group containing two rows and a Beta group containing one. COUNT(*) counts rows in each group. HAVING keeps only groups with at least two rows, so the output has the Acme group alone."
      },
      {
        "heading": "WHERE versus HAVING",
        "body": "WHERE filters individual rows before grouping. HAVING filters the groups after aggregate values have been calculated. For example, WHERE status = 'Applied' counts only applied rows; HAVING COUNT(*) >= 2 then keeps companies with at least two of those rows. The two conditions answer different questions."
      },
      {
        "heading": "COUNT and missing values",
        "body": "COUNT(*) counts rows, including a row with a NULL status. COUNT(status) counts only rows whose status is not NULL. If Acme has two rows but one has no status, those counts are 2 and 1. Pick the count that matches what the report needs."
      },
      {
        "heading": "Watch the join",
        "body": "If one application has three interviews, joining it to interviews can create three result rows for that application. COUNT(*) after the join counts those rows, not necessarily three separate applications. Define whether your report counts applications or interviews before choosing COUNT or COUNT(DISTINCT application_id)."
      },
      {
        "heading": "Describe your result",
        "body": "State what one row of your output represents. In this example it is one company with at least two applications. Then explain which rows enter each group and why a group is retained. This is more useful in an interview than recalling the order of keywords alone."
      }
    ],
    "example": {
      "code": "SELECT company, COUNT(*) AS total\nFROM applications\nGROUP BY company\nHAVING COUNT(*) >= 2;",
      "output": "Acme | 2\n(assuming Acme, Acme and Beta as input)"
    },
    "question": "If Acme has three records and Beta has two, which companies appear?",
    "answer": "Both appear: Acme with 3 and Beta with 2. Each group satisfies the HAVING condition."
  },
  "java-first-program": {
    "title": "Your first Java program",
    "sections": [
      {
        "heading": "What are we trying to do?",
        "body": "A program is a set of instructions. Java source code is usually written in files ending in `.java`. The example creates a program that prints a message and a number. You do not need to memorize every keyword immediately; first understand what each part is doing."
      },
      {
        "heading": "Read the structure",
        "body": "`class Main` defines a class named Main. Curly braces mark the class body. Inside it, the main method is the entry point the Java launcher uses for this program. Its own pair of braces surrounds the instructions to execute. Save this example in a file called `Main.java`."
      },
      {
        "heading": "Follow the instructions",
        "body": "`int applications = 3;` declares an integer variable and gives it the value 3. `System.out.println` displays its argument and then starts a new line. With a string on the left, `\"Applications: \" + applications` combines the text and the number as text, producing `Applications: 3`."
      },
      {
        "heading": "Compile and run",
        "body": "Install a Java Development Kit, or JDK. In a terminal in the file’s directory, run `javac Main.java` to compile the source into bytecode, then run `java Main` to execute it. If `javac` is not recognized, check the JDK installation and your PATH. The JVM runs the compiled program."
      },
      {
        "heading": "Understand main gradually",
        "body": "In `public static void main(String[] args)`, `public` makes the method accessible to the launcher, `static` lets it run without creating a Main object, and `void` means it does not return a value. `args` can hold command-line text. Later lessons explain methods, objects and arrays in more detail."
      },
      {
        "heading": "Read a compiler error",
        "body": "A missing semicolon or brace can stop compilation. Read the first reported error, look at the indicated line and the line just before it, then compile again. A successful compile does not guarantee the program gives the desired answer, so check its actual output as well."
      }
    ],
    "example": {
      "code": "public class Main {\n    public static void main(String[] args) {\n        int applications = 3;\n        System.out.println(\"Applications: \" + applications);\n    }\n}",
      "output": "Applications: 3"
    },
    "question": "What changes if applications is 4? What happens if the semicolon after 4 is missing?",
    "answer": "The program prints Applications: 4. Without the semicolon, it fails to compile; correct the source and compile again."
  },
  "java-conditions-arrays": {
    "title": "Java conditions, loops and arrays",
    "sections": [
      {
        "heading": "Store several values",
        "body": "An array stores a fixed number of values of the same declared element type. `int[] scores = {59, 60, 75};` creates an array of three integers. Its first item is at index 0 and its last at index 2. Using an invalid index causes an exception."
      },
      {
        "heading": "Trace the loop",
        "body": "The enhanced for loop reads each score in order. Count begins at zero. The first value, 59, does not meet the condition; the values 60 and 75 do. Each successful condition increments count, so the program prints 2 after the loop."
      },
      {
        "heading": "Read the condition",
        "body": "`score >= 60` produces a boolean. `if` runs its body when that boolean is true. Use `==` to compare primitive values such as integers and booleans. The assignment operator is `=`. For strings, compare contents using `.equals()` while handling possible null values."
      },
      {
        "heading": "Understand a traditional for loop",
        "body": "A traditional loop can use `for (int i = 0; i < scores.length; i++)`. It starts i at zero, runs while i is less than the array length, and increments i after each iteration. The condition must use `<`, not `<=`, to avoid accessing the position just beyond the final element."
      },
      {
        "heading": "Test edge cases",
        "body": "An empty array makes either loop run zero times, so the count remains zero. Test 59, 60 and 61 to check whether the boundary is inclusive. A null array is different from an empty array; decide whether the method should reject or handle it before adding a check."
      },
      {
        "heading": "Use the right collection",
        "body": "Arrays are useful when the size is fixed. Java collections such as ArrayList provide different operations, including a size that can grow. Learn array indexing and loops first, then compare collections based on what the program actually needs."
      }
    ],
    "example": {
      "code": "int[] scores = {59, 60, 75};\nint count = 0;\nfor (int score : scores) {\n    if (score >= 60) {\n        count++;\n    }\n}\nSystem.out.println(count);",
      "output": "2 when these statements run inside a Java method."
    },
    "question": "Why is `i < scores.length` safer than `i <= scores.length` when using scores[i]?",
    "answer": "Valid indices end at length minus one. Using <= eventually tries to read scores[length], which is out of bounds."
  },
  "java-methods-strings": {
    "title": "Explain a method contract and compare text correctly",
    "sections": [
      {
        "heading": "A method call has a boundary",
        "body": "A method declares what parameters it receives and what result comes back. Java passes arguments by value. For an `int`, the copied value is the number. For a `String` or another object parameter, the copied value is a reference to the object. Reassigning a parameter does not reassign the caller's variable."
      },
      {
        "heading": "Read a safe status check",
        "body": "`hasInterview` accepts a reference and returns a boolean. `String.equals` compares the contents of strings. Calling `equals` on the literal works even if `status` is null. The string literal is available, and its comparison with null returns false. When the method returns, the caller prints that boolean."
      },
      {
        "heading": "Expose an equality bug",
        "body": "Two distinct string objects can contain the same letters. `==` on reference values checks identity. A comparison with `==` may seem to work for identical literals because they can share a reference. Use the `new String(...)` example to reveal the difference, and write a test that supplies input from the same place your real program receives it."
      },
      {
        "heading": "Interview follow-up",
        "body": "Discuss string immutability: methods such as `trim` return a result and do not rewrite the original text. If input needs normalization, assign the cleaned value and define whether case and surrounding spaces matter. For domain states, an enum is often clearer because it makes the valid values explicit."
      }
    ],
    "example": {
      "code": "public class Main {\n    static boolean hasInterview(String status) {\n        return \"Interview\".equals(status);\n    }\n    public static void main(String[] args) {\n        String incoming = new String(\"Interview\");\n        System.out.println(hasInterview(incoming));\n        System.out.println(incoming == \"Interview\");\n        System.out.println(hasInterview(null));\n    }\n}",
      "output": "true\nfalse\nfalse"
    },
    "question": "What would `status.equals(\"Interview\")` do on the null test? How would you handle null if it signals missing data?",
    "answer": "It throws `NullPointerException`. Decide whether missing should explicitly fail validation or simply mean ‘no interview’. Implement and test that policy."
  },
  "java-first-classes": {
    "title": "Java classes and objects",
    "sections": [
      {
        "heading": "What problem does a class solve?",
        "body": "A job tracker needs to keep a company and status together for each application. A class describes the fields and behavior those objects have. An object is a particular instance created from that class. Different objects can have different field values."
      },
      {
        "heading": "Read the Application class",
        "body": "The field `company` stores a company name. The constructor `Application(String company)` runs when a new object is created. The parameter is the value passed by the caller. `this.company = company` assigns that value to the field of the object being constructed."
      },
      {
        "heading": "Trace object creation",
        "body": "`new Application(\"Acme\")` creates an Application object and passes Acme to its constructor. The variable first refers to that object. The second line creates another object for Orbit. Printing `first.company` and `second.company` displays their separate values in order."
      },
      {
        "heading": "Fields, methods and constructors",
        "body": "A field stores an object’s data. A method describes behavior and may accept inputs and return a value. A constructor initializes a new object; it has the same name as the class and no return type. A class can contain more than one constructor with different parameter lists."
      },
      {
        "heading": "Control changes with a method",
        "body": "If every application must have a nonempty company, validate that rule in the constructor or an appropriate method. A `private` field prevents direct access from outside the class, and methods can expose permitted operations. This supports encapsulation, but a getter and setter alone do not guarantee a good rule."
      },
      {
        "heading": "Practise two objects",
        "body": "Create a third Application and predict what changing one object’s field affects. Each object has its own instance fields. A static field belongs to the class instead, which is a different concept; do not assume every field is shared just because the objects use the same class."
      }
    ],
    "example": {
      "code": "class Application {\n    String company;\n    Application(String company) {\n        this.company = company;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Application first = new Application(\"Acme\");\n        Application second = new Application(\"Orbit\");\n        System.out.println(first.company);\n        System.out.println(second.company);\n    }\n}",
      "output": "Acme\nOrbit"
    },
    "question": "If first.company changes to Beta, what does second.company contain?",
    "answer": "It still contains Orbit. The two references point to distinct objects with separate instance fields."
  },
  "fastapi-first-route": {
    "title": "Build your first FastAPI route",
    "sections": [
      {
        "heading": "What is an API?",
        "body": "An application programming interface lets one program request behavior or data from another through an agreed interface. A web API commonly uses HTTP. FastAPI is a Python framework that maps HTTP requests to Python functions and turns suitable returned values into responses."
      },
      {
        "heading": "Read the example",
        "body": "`app = FastAPI()` creates an application. `@app.get(\"/applications/{application_id}\")` registers the function below it for GET requests matching that path. The part in braces is a path parameter: its value can change for each request. The function returns the matching record when one exists."
      },
      {
        "heading": "Trace three requests",
        "body": "For `/applications/2`, FastAPI receives the text 2, uses the annotation `int` to validate and convert it, then calls the function with the number 2. The dictionary is returned as JSON. For `/applications/9`, the function raises an HTTP 404 because no matching record exists. A non-integer path fails input validation before the function can use it."
      },
      {
        "heading": "Run and inspect",
        "body": "Install FastAPI and an ASGI server in a virtual environment, save the code in `main.py`, and run `uvicorn main:app --reload` for local development. Open `/docs` on the local server to explore the routes. Do not use the development reload option as a substitute for a production deployment setup."
      },
      {
        "heading": "Path versus query parameters",
        "body": "Use a path parameter to identify a specific resource, for example `/applications/2`. A query string can express options such as `/applications?status=Applied`. The server must still validate inputs and check permissions; putting an identifier in the path does not mean the caller is allowed to read it."
      },
      {
        "heading": "Test expected failures",
        "body": "Check a known ID, a valid but missing ID, and an invalid ID. Then consider whether an authenticated user owns the record. The example uses an in-memory dictionary to teach the route, so restarting the app removes any changes and it is not a persistent database."
      }
    ],
    "example": {
      "code": "from fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nrecords = {2: {'company': 'Acme'}}\n\n@app.get('/applications/{application_id}')\ndef read_application(application_id: int):\n    if application_id not in records:\n        raise HTTPException(status_code=404, detail='Not found')\n    return records[application_id]",
      "output": "GET /applications/2 → 200 and {\"company\":\"Acme\"}\nGET /applications/9 → 404"
    },
    "question": "Why should the server check ownership even if the application ID is valid?",
    "answer": "An ID identifies a record; it does not establish permission. The server should check whether the caller may access that particular record."
  },
  "flask-first-route": {
    "title": "Trace a Flask route from URL to result",
    "sections": [
      {
        "heading": "Separate framework and business decision",
        "body": "Flask receives an HTTP request through its WSGI server. Its router checks the path and HTTP method and calls an associated view function. A view can read request data and return a response. Your own code should still decide meaningful application rules, such as which status labels a job tracker accepts."
      },
      {
        "heading": "Read the route in request order",
        "body": "`request.args.get` looks up a query-string value. With no `status` argument, the example chooses `Applied`. For `?status=Interview`, it uses `Interview` and returns JSON with status code 200. For `?status=Unknown`, the if block returns a JSON error and HTTP 400. A dictionary returned by a modern Flask view is converted to JSON."
      },
      {
        "heading": "Find whether failure comes from routing or validation",
        "body": "A GET to a path that was never registered receives 404 from the routing layer. A GET to the example route with an invalid status reaches the view and receives 400. If you test only the body and ignore status, a client may treat an error message returned with 200 as a success. Assert both body and code."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain WSGI as the interface between a Python web server and a Python application, and Flask as the framework implementing your routing and request conventions. In an interview, trace a tiny Flask test-client request before describing deployment workers. The test client checks your Flask behavior without opening an actual network port."
      }
    ],
    "example": {
      "code": "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get('/applications')\ndef list_applications():\n    status = request.args.get('status', 'Applied')\n    if status not in {'Applied', 'Interview'}:\n        return {'error': 'Unsupported status'}, 400\n    return {'filter': status}",
      "output": "GET /applications → 200, {\"filter\":\"Applied\"}\nGET /applications?status=Unknown → 400"
    },
    "question": "What happens on `?status=` and how would you test it in Flask?",
    "answer": "An empty explicit value is different from a missing parameter. Expect 400. Use `app.test_client().get('/applications?status=')` and assert `response.status_code == 400`."
  },
  "os-process-thread-basics": {
    "title": "Processes and threads, starting from a program",
    "sections": [
      {
        "heading": "Program versus process",
        "body": "A program is a set of instructions stored on disk. A process is an instance of a program that the operating system is running. Opening the same browser twice can create multiple processes. Each process has its own resources and address space managed by the operating system."
      },
      {
        "heading": "What is a thread?",
        "body": "A thread is a path of execution within a process. One process can contain multiple threads. Threads in the same process share access to the process’s memory and resources, while each thread has its own execution state and stack. Sharing makes cooperation convenient but also creates coordination problems."
      },
      {
        "heading": "Follow the example",
        "body": "Imagine a document application with a user interface and a background save. A UI thread can respond to a click while another thread performs a save. If both access the same data, the program must coordinate their work so a save does not observe an inconsistent change."
      },
      {
        "heading": "Concurrency versus parallelism",
        "body": "Concurrency means multiple tasks can make progress during the same period, even if a single CPU core switches between them. Parallelism means tasks execute simultaneously on different processing units. A program may be concurrent without being parallel at every instant."
      },
      {
        "heading": "Why shared data needs care",
        "body": "Suppose two threads read the same counter value 5 and each writes back 6 after adding one. One update is lost. A lock or another appropriate synchronization tool can protect the update. In contrast, separate processes usually communicate explicitly rather than directly sharing ordinary memory."
      },
      {
        "heading": "How to answer an interview",
        "body": "Start with the distinction: a process is a running program with its own address space, while a thread is an execution path inside a process. Then mention that threads share process memory and therefore need coordination. Avoid saying a thread always runs on its own CPU core."
      }
    ],
    "example": {
      "code": "Process: document editor\n  Thread 1: respond to clicks\n  Thread 2: save a file\n\nSeparate process: music player",
      "output": "The two editor threads share their process resources."
    },
    "question": "If one process has two threads, do they share the same address space?",
    "answer": "Yes. Threads within a process share its address space, but each has its own execution state and stack."
  },
  "network-first-connection": {
    "title": "Connect two computers without Wi-Fi",
    "sections": [
      {
        "heading": "Start with the goal",
        "body": "Two computers can communicate directly over an Ethernet cable, or through an Ethernet switch. Wi-Fi is only one way to create a network connection. For an interview, begin with the straightforward answer: connect their Ethernet interfaces and give them suitable network addresses."
      },
      {
        "heading": "What the cable and Ethernet do",
        "body": "The cable carries signals between network interfaces. Ethernet defines how data is sent in frames over a local link. A MAC address identifies an interface on that link. Link lights can indicate a physical connection, but they do not prove that the application or IP configuration works."
      },
      {
        "heading": "Give each computer an address",
        "body": "For a small isolated example, configure one computer as `192.168.50.10/24` and the other as `192.168.50.11/24`. The addresses differ but belong to the same subnet. They can send IP traffic to one another locally; no router is required just to exchange traffic on that local link."
      },
      {
        "heading": "Follow a message",
        "body": "The sender determines that the destination is on the local subnet and needs the peer’s local link address. With IPv4 it can use ARP to find that address. It sends Ethernet frames containing IP packets. A receiving application also needs a suitable service and port; a cable alone does not transfer a file automatically."
      },
      {
        "heading": "Troubleshoot step by step",
        "body": "Check the cable and whether both interfaces show a link. Verify the IP addresses, subnet masks and firewall settings. Ping can be useful, but a failed ping alone does not prove the connection is broken because ICMP may be blocked. Test the actual service you need too."
      },
      {
        "heading": "Where a router fits",
        "body": "A switch connects devices within a local network. A router forwards traffic between different networks, such as a local network and the internet. You do not need Wi-Fi or an internet connection for two properly configured computers to communicate over a local Ethernet link."
      }
    ],
    "example": {
      "code": "Computer A: 192.168.50.10/24\n        Ethernet cable\nComputer B: 192.168.50.11/24",
      "output": "Both addresses are on the same IPv4 subnet."
    },
    "question": "Do the two computers need internet access to communicate over this cable?",
    "answer": "No. They need a working local link, compatible addressing and an appropriate service; internet access is not required."
  },
  "network-ip-ports": {
    "title": "Reason from subnet mask to interface and port",
    "sections": [
      {
        "heading": "Separate three identifiers",
        "body": "An IP address identifies a network interface for delivery purposes. A subnet prefix tells the host which destinations are directly reachable on the local link. A transport port helps a host deliver traffic to the intended process or socket. `443` has a conventional use for HTTPS, but a number alone does not prove that HTTPS is the protocol a service supports."
      },
      {
        "heading": "Compare a local target and a remote target",
        "body": "From `192.168.1.10/24`, think of `192.168.1.20` as local. The sender can resolve the peer's local hardware address and send a frame directly. For `192.168.2.20`, the sender generally uses an applicable route, often its default gateway. The frame goes to the next hop's hardware address. The IP destination remains `192.168.2.20` during ordinary routing."
      },
      {
        "heading": "Troubleshoot a failing port",
        "body": "If a device answers one network test, that only proves the path used by that test. A TCP connection may fail because the process is not listening, a destination port is wrong, or filtering blocks it. Observe whether the connection is refused promptly or times out, then check the server and path. These symptoms narrow the investigation but neither is conclusive on its own."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain the role of the client source port. Different browser connections to the same server address and port can be distinguished by their endpoint tuples. That same model helps when reading connection logs. If a machine has more than one route, the routing decision prefers a sufficiently specific matching route according to the system's routing rules."
      }
    ],
    "question": "Which range contains `192.168.1.140/25` and is `192.168.1.60` directly local under that mask?",
    "answer": "It is in the `.128` through `.255` block for the `/25` prefix. `.60` is in the `.0` through `.127` block and is not on the same subnet."
  },
  "html-css-first-page": {
    "title": "HTML and CSS: build a page",
    "sections": [
      {
        "heading": "Give a page structure",
        "body": "HTML describes the structure and meaning of content in a browser. A heading identifies a heading, a paragraph contains text, and a form label identifies an input. CSS controls presentation such as colors, spacing and layout. JavaScript can add behavior, but a simple page does not need it just to display content."
      },
      {
        "heading": "Read the example",
        "body": "The h1 element is the page heading. The label uses `for=\"role\"`, matching the input’s id, so the label is associated with the input. The style rule selects the input element and adds padding and a border. The browser renders the page; the HTML source is the instruction, not the rendered result."
      },
      {
        "heading": "Elements and attributes",
        "body": "Most HTML elements have an opening tag, content and a closing tag. Attributes add information to an element; for example id provides an identifier. An input is a void element and does not wrap text in a closing input tag. Use descriptive visible labels rather than relying only on placeholder text."
      },
      {
        "heading": "How CSS selects",
        "body": "A CSS rule has a selector and declarations. `input` selects input elements, while `#role` selects an element with that id. `padding` adds space inside the border. A more specific selector may override a less specific one depending on the cascade and other rules."
      },
      {
        "heading": "Make the page usable",
        "body": "Associate each input with a label, keep text readable against its background and allow keyboard users to see focus. Use a button for an action and a link for navigation. Semantic HTML gives browsers and assistive technology useful information about the purpose of each control."
      },
      {
        "heading": "Try a change",
        "body": "Add another labeled field for company. Check that its id is different and that its label’s for value matches. CSS applies to both inputs in this example because the selector is `input`. HTML and CSS create the fields, but submitting or saving data requires additional behavior."
      }
    ],
    "example": {
      "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Job tracker</title>\n  <style>input { padding: 8px; border: 1px solid #444; }</style>\n</head>\n<body>\n  <h1>Job tracker</h1>\n  <label for=\"role\">Role</label>\n  <input id=\"role\" name=\"role\">\n</body>\n</html>",
      "output": "A heading and a labeled input with a border."
    },
    "question": "Does this page save the role to a database?",
    "answer": "No. The page shows a labeled input. Saving requires a form or JavaScript and a backend or another storage mechanism."
  },
  "js-values-loops": {
    "title": "JavaScript values, conditions and loops",
    "sections": [
      {
        "heading": "What is JavaScript doing?",
        "body": "JavaScript can make a web page respond to input and can also run outside a browser. A variable gives a value a name. `const` creates a binding that cannot be reassigned, while `let` allows reassignment. A number and a string containing digits are different kinds of values."
      },
      {
        "heading": "Follow the example",
        "body": "`scores` is an array containing 59, 60 and 75. `count` begins at zero and uses let because we will change it. The for...of loop visits each score. For 59 the condition is false; 60 and 75 satisfy it, so count increases twice. The final line prints 2."
      },
      {
        "heading": "Conditions and comparison",
        "body": "The expression `score >= 60` returns a boolean: true or false. An if block runs when its condition is true. JavaScript also provides `===` for strict equality. For example, `5 === \"5\"` is false because a number and a string are different types."
      },
      {
        "heading": "Blocks and scope",
        "body": "Curly braces group statements. The name declared by `let score` in the loop is available within that loop block. A name declared in a block with let or const is block-scoped. Learn where a name can be accessed before trying to understand hoisting and the temporal dead zone."
      },
      {
        "heading": "Use const and let thoughtfully",
        "body": "Use const when the binding should not be reassigned; use let for a value such as count that changes. A const array can still have its contents changed unless additional measures are used. Const prevents assigning another array to the same name; it does not automatically freeze the array."
      },
      {
        "heading": "Test a boundary",
        "body": "Try scores 59, 60 and 61 when the rule says at least 60. The result for that input should be 2. An empty array should produce 0. Then try changing `>=` to `>` and see why the boundary case matters."
      }
    ],
    "example": {
      "code": "const scores = [59, 60, 75];\nlet count = 0;\nfor (const score of scores) {\n  if (score >= 60) count++;\n}\nconsole.log(count);",
      "output": "2"
    },
    "question": "What happens if scores is empty? Why can count not be declared with const here?",
    "answer": "An empty array produces 0. Count is reassigned by count++, so it must use a reassignable binding such as let."
  },
  "js-array-methods": {
    "title": "Pick map, filter or reduce from the output you need",
    "sections": [
      {
        "heading": "Think of the expected shape",
        "body": "`filter` keeps elements that pass a test. `map` transforms every visited element to a replacement value for the new array. `reduce` folds values into one result, which can be a number, an object or another structure. Choosing the method becomes easier once you can say whether you want fewer records, a new value per record, or one summary."
      },
      {
        "heading": "Trace the pipeline",
        "body": "The filter keeps Acme and Core because they have `Applied` status. The map transforms each of those two objects into the string in its company field. `join` builds the string used for printing. The original array still contains its original three records. However, `filter` retains references to the original objects, so mutating an object from the filtered array can still change what another part of the program sees."
      },
      {
        "heading": "Debug callbacks and zero results",
        "body": "A block-bodied arrow function needs an explicit `return`: `item => { item.status === 'Applied'; }` returns undefined and keeps nothing. A `reduce` without an initial value throws on an empty array. Give a counting reduction `0` as its initial result so that the zero-record case has a clear definition."
      },
      {
        "heading": "Interview follow-up",
        "body": "For n applications, the filter plus map pipeline is O(n) time and O(n) auxiliary space in the worst case, counting the intermediate list. You can combine operations in a loop when allocating an intermediate array matters. State whether you prefer clarity or a reduced allocation based on expected inputs and measurements."
      }
    ],
    "example": {
      "code": "const applications = [\n  { company: 'Acme', status: 'Applied' },\n  { company: 'Beta', status: 'Interview' },\n  { company: 'Core', status: 'Applied' }\n];\nconst companies = applications\n  .filter(item => item.status === 'Applied')\n  .map(item => item.company);\nconsole.log(companies.join(', '));",
      "output": "Acme, Core"
    },
    "question": "Produce only the number of `Interview` applications. Which expression would you try before `reduce`?",
    "answer": "Use `applications.filter(item => item.status === 'Interview').length`. If you want to avoid an intermediate array, increment a counter or use reduce with an initial 0."
  },
  "docker-first-container": {
    "title": "Follow the boundary between image, container and host",
    "sections": [
      {
        "heading": "Start with an app that already works",
        "body": "An image packages files and instructions for starting a program. A container is a running or stopped instance of that image with its own writable layer. Multiple containers can start from the same image. Ordinary file writes in each of those containers do not modify the image and are not automatically shared."
      },
      {
        "heading": "Trace a port mapping",
        "body": "Imagine a web program inside a container listening on TCP port 8000 on all container interfaces. Publishing `127.0.0.1:8080:8000` makes a local request to host port 8080 reach container port 8000. The application must actually listen on 8000. If it listens only on its own loopback interface, requests forwarded to its container interface normally cannot reach it."
      },
      {
        "heading": "Diagnose a blank response",
        "body": "Check whether the main process is still running. If it stopped, inspect container logs. If it is running, check its bind address and container port. Then check the host-side mapping. `EXPOSE` in an image describes an intended port. It does not publish that port on the host by itself."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain when state survives: stopping and starting the same container can keep its writable layer. Removing and replacing it usually discards that layer. Use persistent storage for database data and test recovery. Choose a named volume for managed persistence or a bind mount when you intentionally need a particular host path."
      }
    ],
    "question": "Your app works after `docker restart` but its records vanish after deleting and recreating the container. What would you verify?",
    "answer": "Check where the application writes its database or data file and whether that location is mounted to persistent storage. Then exercise backup, replacement, and restoration with test data."
  },
  "design-first-bottleneck": {
    "title": "Measure a bottleneck before changing the architecture",
    "sections": [
      {
        "heading": "Define what slow means",
        "body": "Latency measures time for an operation. Throughput measures completions per time unit. A service may complete many cheap requests per second while a small share takes a long time. The p95 latency is a value at or below which roughly 95 percent of measured requests finish. Look at the traffic mix and the time window before interpreting it."
      },
      {
        "heading": "Follow one slow request",
        "body": "Suppose listing applications has 800ms p95. A trace for a comparable request spends roughly 30ms in application work, 700ms waiting for its database call and around 70ms in other work. Start by asking whether the database wait is due to execution, a connection-pool queue, a lock, or something else. A broad API timing alone cannot distinguish them."
      },
      {
        "heading": "Propose a change with a prediction",
        "body": "If the database scans many rows to find a user's latest applications, check the query plan and candidate index against the filter and order. Measure rows scanned, latency and write cost before and after. Adding an index may speed reads and slow writes. Adding API workers while the database is already saturated can increase pressure and worsen p95."
      },
      {
        "heading": "Interview follow-up",
        "body": "Give a diagnosis as a hypothesis backed by evidence. Then state what you would measure next, the tradeoff of your first change, and the conditions under which you would roll it back. If the system cannot be measured precisely yet, start by deciding which boundary needs instrumentation."
      }
    ],
    "question": "Average latency stays steady but p95 goes up after a release. What would you compare?",
    "answer": "Compare latency by endpoint, input shape and release version. Check slow traces, database waits and resource saturation, along with sampling and traffic mix."
  },
  "data-batch-stream": {
    "title": "Choose what should happen when events arrive late",
    "sections": [
      {
        "heading": "Separate event time from processing time",
        "body": "Event time is when the source says an event happened. Processing time is when your system handles it. A job application can change status at 10:02 while a slow connection delays its delivery until 10:07. If your report groups by the time the change occurred, that event belongs to the 10:00–10:05 interval."
      },
      {
        "heading": "Compare two delivery designs",
        "body": "A nightly batch reads a bounded set of events and computes a report at a scheduled time. A streaming job handles updates continuously. A stream can show a preliminary count quickly, but it needs a late-data policy or previous totals may silently become inaccurate. Processing the same event twice can also inflate counts, so decide how to recognize duplicates."
      },
      {
        "heading": "Work through a concrete replay",
        "body": "Events A and B belong to 10:00–10:05 and arrive on time. Event C belongs to that interval and arrives at 10:07. A preliminary report at 10:05 shows 2. A correction policy can update it to 3. A final-at-close policy may send C to a separate reconciliation job. Both policies make different promises to report users."
      },
      {
        "heading": "Interview follow-up",
        "body": "Ask how fresh data must be, what happens when the source is late, and whether users can tolerate corrected numbers. Explain why you might prefer batch for a daily report while streaming notifications for urgent actions. If asked about exactly-once results, describe the deduplication key and boundary where it must be applied."
      }
    ],
    "question": "A retry delivers B twice. What should determine whether it is a duplicate?",
    "answer": "Use a stable event identifier from the source or a documented business key. A matching timestamp alone is unreliable because two legitimate changes may happen at the same time."
  },
  "ml-first-evaluation": {
    "title": "Test a model against a baseline before trusting it",
    "sections": [
      {
        "heading": "Write the prediction problem first",
        "body": "Features are the input values available at prediction time. A label is the outcome you want to predict. If a model predicts whether a submitted application will progress to an interview, the company and role might be available at submission. The eventual interview date would only be known after the outcome and must not be available as a feature."
      },
      {
        "heading": "Make the baseline concrete",
        "body": "If 95 of 100 historical applications did not reach interview, a classifier that always predicts ‘no interview’ is 95 percent accurate. It catches zero interview cases. A baseline is that kind of simple comparison point. Choose a useful metric based on which errors matter to the person using the result."
      },
      {
        "heading": "Debug a suspiciously high score",
        "body": "Keep evaluation examples separate from training. If the same applicant appears in both sets, the model may learn applicant-specific information and look stronger than it is. A time split can help when the aim is to predict future applications. Fit feature transforms on the training data and reuse the fitted transforms on test data, so the test does not influence what the model learned."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain why you need distinct evaluation data and why the majority-class predictor is a useful sanity check. Describe leakage with a feature that would not exist at prediction time. Discuss what you would do if the model beats the baseline on accuracy but fails on the specific class the business cares about."
      }
    ],
    "question": "A model uses days until interview to predict who gets an interview. Why might this make test accuracy look impressive?",
    "answer": "The feature is derived from the outcome and would not exist at prediction time. Remove it, rebuild preprocessing and evaluate again on genuinely held-out examples."
  },
  "security-first-permissions": {
    "title": "Authentication, authorization and ownership",
    "sections": [
      {
        "heading": "Who are you?",
        "body": "Authentication is the process of establishing an identity, for example by verifying a login session. A successful login answers who the caller is. It does not automatically mean that person can read or modify every record in the application."
      },
      {
        "heading": "What may you do?",
        "body": "Authorization decides whether an identity may perform an action on a resource. In a job tracker, Alice may view her own application while Bob may not. The application should check the policy on the server before returning or changing the record."
      },
      {
        "heading": "Trace the example",
        "body": "Alice owns record 10. An authenticated request from Alice is allowed under this simple owner-only policy. A request from Bob is denied, even though Bob is signed in. An anonymous request is also denied. Real applications may define administrator or shared-access rules; write those rules explicitly."
      },
      {
        "heading": "Do not trust the interface",
        "body": "Hiding another user’s record or disabling a button in the browser improves the interface but is not a permission check. A user can send HTTP requests directly. The server must apply the authorization rule to every relevant read and write, including updates and deletes."
      },
      {
        "heading": "Test both access and side effects",
        "body": "Use test accounts and records that you control. Check anonymous, owner and unrelated authenticated users. For a denied update, verify the record did not change, not just that an error code was returned. Add administrator and sharing cases only if those permissions are actually part of the application."
      },
      {
        "heading": "Explain response codes carefully",
        "body": "A 401 generally indicates that acceptable authentication is missing, while a 403 indicates refusal. Some systems return 404 to avoid revealing whether a private record exists. The exact policy should be consistent and documented; it is not a replacement for checking permissions."
      }
    ],
    "example": {
      "code": "record = {'id': 10, 'owner': 'Alice'}\nuser = 'Bob'\nallowed = user == record['owner']\nprint(allowed)",
      "output": "False"
    },
    "question": "Why is Bob denied even though he is authenticated?",
    "answer": "Authentication establishes Bob’s identity. The owner-only authorization rule does not permit him to access Alice’s record."
  },
  "hr-first-project-story": {
    "title": "Turn a project claim into a real technical story",
    "sections": [
      {
        "heading": "Set a truthful scope",
        "body": "Choose one change you personally made and describe the user problem in one sentence. Then identify what you could observe before and after the change. For your project interview, name the file, endpoint or module only after checking it. Keep proposed improvements in the future tense."
      },
      {
        "heading": "Make an answer concrete",
        "body": "A generic answer says ‘I built a FastAPI application’. A stronger structure is ‘The user needed X. My part was Y. A request went through A and B. I made C decision because of D. I verified it by E.’ For myMentor, fill in those letters with one route and evidence that actually exist. Your contribution should remain identifiable when you describe work involving a teammate."
      },
      {
        "heading": "Prepare a failure follow-up",
        "body": "Expect a question such as ‘What happens if a dependency times out?’ Draw the normal path first. Point to the boundary that talks to the dependency, then distinguish what the project currently does from the change you would make. If you have never measured production latency, say what you measured locally and what you would instrument in production."
      },
      {
        "heading": "Interview follow-up",
        "body": "When challenged on framework choice, describe the requirement and tradeoff. For example, discuss route validation, sync versus async work, or serving HTML versus JSON as applicable. Use one concrete decision. A credible defence states what you tried, what you observed, and what would cause you to revisit the choice."
      }
    ],
    "question": "Prepare a 75-second explanation of one TerraVault change. How can you verify it is interview-ready?",
    "answer": "Have someone ask where the code lives, what happens on a bad input, and how you tested it. If any answer relies on a feature you cannot show, narrow the claim."
  },
  "itsm-first-triage": {
    "title": "Convert a vague support report into testable facts",
    "sections": [
      {
        "heading": "Start with impact and symptoms",
        "body": "An incident is an interruption or degradation of service. When a user says ‘the app is down’, ask which action failed, when it last worked, who else is affected, and what error appeared. Impact describes who or what is affected. Urgency describes how quickly the disruption must be addressed. Their combination helps set priority."
      },
      {
        "heading": "Walk through the first response",
        "body": "Suppose one user cannot open a shared dashboard. Ask for the timestamp, browser and exact message. Determine whether colleagues can use it at the same time. If everyone is affected, check service health and escalate according to the incident process. If only one user is affected, narrow the scope to the account, device and network while keeping the business impact in view."
      },
      {
        "heading": "Avoid a weak handoff",
        "body": "‘Not working, please check’ forces the next team to repeat the investigation. Record the affected service, impact, time zone, reproducible steps, result, checks already performed, and the requested next action. Leave credentials and sensitive information outside the ticket."
      },
      {
        "heading": "Interview follow-up",
        "body": "An incident team restores service. Problem management investigates recurring causes. A change is a controlled modification that resolves or reduces risk. For repeated failures, document the workaround that restored service and separately investigate the root cause before proposing a permanent change."
      }
    ],
    "question": "A senior user's single device failed and ten warehouse users lost order entry. How do you choose priority?",
    "answer": "Use documented business impact, urgency, alternatives and SLA. The number of users is one input. Critical work blocked with no workaround may matter more than the reporter's title."
  },
  "python-functions": {
    "title": "Functions: inputs, work and return values",
    "sections": [
      {
        "heading": "Why create a function?",
        "body": "Suppose you want to calculate remaining applications in several places. Copying the same calculation repeatedly makes changes harder. A function gives a group of instructions a name. You define it once and call it whenever you need the result."
      },
      {
        "heading": "Read the definition and call",
        "body": "`def remaining(total, done):` defines a function. `total` and `done` are parameters: names for the inputs inside the function. In `remaining(10, 4)`, 10 and 4 are arguments: the values supplied for this particular call. Python binds total to 10 and done to 4, then runs the indented body."
      },
      {
        "heading": "Follow the return value",
        "body": "`return total - done` calculates 6 and sends it back to the caller. `left = remaining(10, 4)` stores that returned value in left. The following `print(left)` displays 6. Calling `remaining(5, 2)` starts a separate call with different parameter values."
      },
      {
        "heading": "Return is not print",
        "body": "`print` displays something; `return` hands a value back to the code that called the function. If the function only prints 6 and has no return statement, `left` receives `None`. Returning is useful when you want to save, compare or test a result rather than immediately display it."
      },
      {
        "heading": "Scope in plain English",
        "body": "A name created inside a function is local to that call unless explicitly declared otherwise. The caller does not automatically get a variable named total just because the function has a parameter with that name. Return the result the caller needs instead of relying on hidden state."
      },
      {
        "heading": "Check edge cases",
        "body": "Try total 5 and done 5: the result is 0. Try total 4 and done 6: this simple function returns -2. Whether that should be allowed is a requirement decision; add validation only after deciding what the program should do. A function can later use default values, but get comfortable with calls and returns first."
      }
    ],
    "example": {
      "code": "def remaining(total, done):\n    return total - done\n\nleft = remaining(10, 4)\nprint(left)",
      "output": "6"
    },
    "question": "What does `remaining(7, 2)` return? What would left contain if the function only printed the subtraction?",
    "answer": "It returns 5. A function that only prints and reaches its end returns None, so left would contain None."
  },
  "git-workflows-debugging": {
    "title": "Read Git state before changing it",
    "sections": [
      {
        "heading": "Think in three places",
        "body": "The working tree is what your editor sees. The index, also called the staging area, is the selection for your next commit. A commit records a snapshot and its parent history. `git status` tells you how these places differ. Staging a file does not record a commit or send anything to a remote."
      },
      {
        "heading": "Trace a file edited twice",
        "body": "Edit `tracker.py`, run `git add tracker.py`, then edit it again. The staged version contains the first edit. The working tree contains both. `git diff --staged` shows what would be committed now, and `git diff` shows what changed after staging. One file can legitimately have staged and unstaged changes together."
      },
      {
        "heading": "Choose how to repair a shared mistake",
        "body": "A public commit that changed the wrong condition can often be undone with a new revert commit, preserving shared history. An unfinished local change is a different situation. First inspect `status`, diffs and recent commit history. Avoid destructive commands when you have not verified where the desired work lives."
      },
      {
        "heading": "Interview follow-up",
        "body": "Merge combines histories and may create a merge commit. Rebase replays work on a new base and normally creates new commit identities. During conflict resolution, understand the intended behavior of both changes and then run tests. A conflict-free merge can still be behaviorally wrong."
      }
    ],
    "question": "Why might a reviewer see the bugfix in your working tree but not in the PR after you commit and push?",
    "answer": "You may have committed the staged version from before the fix was made. Compare the working tree, index, commit and remote branch instead of assuming they contain the same snapshot."
  },
  "oop-solid-patterns": {
    "title": "Classes and the four OOP ideas",
    "sections": [
      {
        "heading": "Start with a class and an object",
        "body": "Imagine a job tracker. Each application has its own company and status. A class describes the data and actions that its objects will have. An object is one actual application created from that class. In the example, first and second are separate objects: changing first.status does not change second.status. The parameter self means the particular object whose method is running."
      },
      {
        "heading": "Encapsulation: protect a rule",
        "body": "Suppose an application must be submitted before an interview is scheduled. Put the check in a method such as schedule_interview, instead of asking every caller to remember it. Keeping the data and related behavior together gives the rule a clear home. Python does not enforce private fields just because a name begins with an underscore; that convention signals that callers should treat it as internal."
      },
      {
        "heading": "Abstraction: expose a useful action",
        "body": "A method such as submit() lets a caller request an action without knowing every detail inside it. For example, submit might validate a company name and record a date. The caller still needs to know what the method expects, what it returns, and what errors are possible. Hiding implementation details does not mean hiding that contract."
      },
      {
        "heading": "Inheritance and polymorphism",
        "body": "Inheritance lets a new class reuse and customize behavior from a parent class. For example, an InternshipApplication may extend Application if it really follows the same application rules. Polymorphism means code can use a shared operation on different objects: an email notifier and a console notifier can each provide send(message). The caller uses the same operation while each object handles it differently. In Python, unrelated classes can share an operation without inheriting from the same parent."
      },
      {
        "heading": "Trace before adding design patterns",
        "body": "Create two Application objects, call advance on only one, and predict both statuses. Then add a rule that rejects an empty company. Once the basic behavior is clear, ask whether the tracker needs another object to send notifications. If it does, passing that object in makes it possible to use a fake during tests. This is dependency injection: giving an object what it needs instead of always creating it inside."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain each pillar with a concrete example rather than memorizing a list. Distinguish a class from an object, and explain how each object keeps its own status. If asked about SOLID, describe one principle at a time and explain the problem it solves; you do not need to add an interface to every small program."
      }
    ],
    "example": {
      "code": "class Application:\n    def __init__(self, company):\n        self.company = company\n        self.status = 'Applied'\n\n    def advance(self):\n        self.status = 'Interview'\n\nfirst = Application('Acme')\nsecond = Application('Orbit')\nfirst.advance()\nprint(first.status)\nprint(second.status)",
      "output": "Interview\nApplied"
    },
    "question": "If second.advance() is called after the example, what are the two statuses?",
    "answer": "Both are Interview. The second call changes the status stored on second; first keeps its existing Interview status."
  },
  "dsa-first-complexity": {
    "title": "Count comparisons and prove a faster solution",
    "sections": [
      {
        "heading": "Name the input size",
        "body": "If a list has n numbers, n describes the size of the input. A nested loop is not automatically quadratic. Count the times its body can run. For checking all unordered pairs, the first element can pair with n−1 others, the next with n−2, and so on. The total n(n−1)/2 grows quadratically."
      },
      {
        "heading": "Trace the dictionary solution",
        "body": "For target 9 and `[2, 7, 11]`, at 2 you need a previous 7, so store 2 with index 0. At 7 you need 2, which exists, so return 0 and 1. Before examining position i, the lookup holds only earlier values. This property, called an invariant, explains why a value cannot match itself."
      },
      {
        "heading": "Test correctness beyond a happy path",
        "body": "With `[3]` and target 6, storing the current element before checking the complement can match index 0 to itself. With `[3,3]`, checking before storing correctly finds two different positions. Test empty input, negative values, no valid pair and duplicates. Decide how to represent no answer before writing tests."
      },
      {
        "heading": "Interview follow-up",
        "body": "Average dictionary access gives O(n) time for the one-pass method and the stored indices can use O(n) extra space. Pair checking uses O(1) extra space with O(n²) worst-case time. For sorted input, two pointers can scan in O(n) time and O(1) extra space. Sorting unsorted data first adds work and may require tracking original indices."
      }
    ],
    "example": {
      "code": "def two_sum(values, target):\n    seen = {}\n    for i, value in enumerate(values):\n        need = target - value\n        if need in seen:\n            return seen[need], i\n        seen[value] = i\n    return None\n\nprint(two_sum([3, 3], 6))\nprint(two_sum([3], 6))",
      "output": "(0, 1)\nNone"
    },
    "question": "Why does each step in sorted two pointers move only one side?",
    "answer": "If the current sum is too small, keeping the low endpoint and using an even smaller high endpoint cannot improve it. Move the low endpoint right. The symmetric argument applies when the sum is too large."
  },
  "java-collections-streams-exceptions": {
    "title": "Understand what a Java stream evaluates and when",
    "sections": [
      {
        "heading": "Separate a collection from the pipeline",
        "body": "A collection holds values. A stream describes a traversal and operations over a source. `filter` and `map` are intermediate operations: they form a pipeline, and elements flow through when a terminal operation such as `count`, `collect` or `sum` consumes it. A stream is generally single-use after a terminal operation."
      },
      {
        "heading": "Trace the primitive result",
        "body": "The example filters out the negative quantity, then `mapToInt` yields a primitive `IntStream` of 3 and 5. `sum()` consumes those values and produces 8. Nullable elements would change the story: calling numeric comparison on a null `Integer` attempts unboxing and can throw an exception. Decide whether null represents invalid data or something the domain expects."
      },
      {
        "heading": "Recognize unsafe side effects",
        "body": "Do not use `map` or `peek` to quietly update unrelated external state. Short-circuiting operations can stop before visiting every item. Side effects also complicate ordering and thread safety if you switch to a parallel stream. Prefer values returned by a proper reduction or collection step."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain `map` versus `flatMap` with orders and line items. Map gives one list of items per order; flatMap combines those streams into a stream of individual items. When asked whether streams are faster than loops, discuss boxing, work per element and input size, then measure the actual operation."
      }
    ],
    "example": {
      "code": "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        int total = List.of(3, -2, 5).stream()\n            .filter(quantity -> quantity > 0)\n            .mapToInt(Integer::intValue)\n            .sum();\n        System.out.println(total);\n    }\n}",
      "output": "8"
    },
    "question": "How could you find the maximum quantity if an empty result is valid?",
    "answer": "Use `max()` on the `IntStream` and handle its `OptionalInt`. Return a documented default, or propagate the empty result to distinguish it from a real zero."
  },
  "cn-http-dns-tcp-cors": {
    "title": "Follow the browser and separate network errors from policy",
    "sections": [
      {
        "heading": "Name each boundary",
        "body": "A hostname must first be resolved to an address if the client does not already have that mapping. Then the client establishes its transport connection. With HTTPS it also negotiates encryption and checks the server's identity. HTTP is the application conversation about which method and resource the client wants and what response the server sends."
      },
      {
        "heading": "Draw three requests that can fail differently",
        "body": "Request A uses a hostname with no record: the client reports a name-resolution error, with no HTTP response. Request B reaches the server and gets `404`: DNS and connection worked and an HTTP component returned a response. Request C receives a server reply, but browser code from a different origin cannot read it without suitable CORS permission."
      },
      {
        "heading": "Use CORS as a browser policy",
        "body": "The origin includes scheme, host and port. A script running at `http://localhost:3000` and fetching `http://localhost:8000` is cross-origin. Some requests trigger a preflight, where the browser asks which methods and headers are allowed before sending the actual request. A successful request from a command-line HTTP client does not prove the browser's policy requirements are satisfied."
      },
      {
        "heading": "Interview follow-up",
        "body": "Do not put authorization in the CORS layer. A non-browser client does not enforce the same browser read restriction. Protect resources through authentication and authorization on the server. If troubleshooting, inspect browser network events for DNS failures, preflight requests, HTTP responses, and browser policy messages as separate observations."
      }
    ],
    "question": "Your backend is healthy, but React reports a CORS error only when sending a custom header. What would you inspect?",
    "answer": "Look for the preflight OPTIONS request and whether the response allows the actual origin, method and header. Confirm what your server received before changing backend behavior."
  },
  "mysql-internals-indexing-tuning": {
    "title": "Read index choices from an actual query shape",
    "sections": [
      {
        "heading": "Think of sorted search keys",
        "body": "A B-tree-family index lets the engine jump to a key range and scan nearby entries. It helps when the query can use the index's ordering. For a tracker query filtering `user_id` and showing newest applications first, an index starting with `user_id` followed by `created_at` can put one user's dates together in order."
      },
      {
        "heading": "Work a composite index example",
        "body": "For `WHERE user_id = 7 ORDER BY created_at DESC LIMIT 10`, the engine may find the range for 7, walk it in the required order and stop after 10 matching rows. For `WHERE created_at >= '2026-12-01'` over all users, the date comparison alone does not generally describe one contiguous range of keys in an index ordered first by user. Verify its actual plan rather than assuming the optimizer must pick it."
      },
      {
        "heading": "Test before calling it faster",
        "body": "Look at `EXPLAIN` and distinguish estimates from measured execution. Use representative data sizes and distributions. A scan can be cheaper for a tiny table or when most rows qualify. An added index uses storage and increases the work of maintaining the table on writes. Compare read latency and write cost."
      },
      {
        "heading": "Interview follow-up",
        "body": "A covering index can supply all needed columns without fetching a separate record in some plans. Adding every selected field to an index has a cost. For a paginated query, define a stable ordering that handles ties, such as date then ID, and consider a keyset cursor using both values."
      }
    ],
    "question": "Why might applying a function to the indexed date column reduce the value of the index?",
    "answer": "An index over the raw date values may not help the engine efficiently find the transformed values. A range over the original column, or a supported expression index when appropriate, can better match the search."
  },
  "ml-confusion-matrix-basics": {
    "title": "Read counts before choosing precision or recall",
    "sections": [
      {
        "heading": "Choose what positive means",
        "body": "For a job-message classifier, define positive as ‘urgent follow-up’. A true positive is a truly urgent message flagged urgent. A false positive is a non-urgent message flagged urgent. A false negative is an urgent message missed. A true negative is a non-urgent message correctly left alone."
      },
      {
        "heading": "Calculate by hand",
        "body": "Suppose the system flags 10 messages, of which 6 are actually urgent. Precision is 6/10 or 60 percent. If there were 8 urgent messages in total, it found 6/8 or 75 percent recall and missed 2. Precision asks how many alerts were useful. Recall asks how much of the important work the system found."
      },
      {
        "heading": "Diagnose the threshold",
        "body": "If the system outputs a score, lowering the alert threshold generally flags at least as many examples for a fixed set. It can increase recall and may lower precision. Report performance at the threshold the team will actually use and inspect examples of both kinds of error. A calculator also needs a policy for a denominator of zero."
      },
      {
        "heading": "Interview follow-up",
        "body": "Describe which error costs more in context. If staff cannot handle too many alerts, precision matters. If missing a critical case is especially costly, recall matters. Show the tradeoff and why class balance can make accuracy a poor single summary."
      }
    ],
    "question": "At a new threshold the model flags 14 messages and catches 7 of the 8 urgent ones. What changed?",
    "answer": "Precision is now 7/14 or 50 percent. Recall is 7/8 or 87.5 percent. The model catches one more urgent case while increasing false alerts from 4 to 7."
  },
  "subnetting-routing-troubleshooting": {
    "title": "Read a subnet without relying on a memorized table",
    "sections": [
      {
        "heading": "Understand the prefix",
        "body": "The `/26` in an IPv4 address means the first 26 of 32 bits are the subnet prefix. Six bits are left for values inside the subnet. Six bits give 64 addresses. In a conventional `/26` network, the start address names the subnet and the final address is broadcast, leaving 62 ordinary host addresses."
      },
      {
        "heading": "Work the blocks",
        "body": "At the final octet, `/26` blocks start at 0, 64, 128 and 192. An address ending in 70 belongs to the 64 through 127 block. An address ending in 129 belongs to the 128 through 191 block. A host with the first address sends to the second through an appropriate route, provided the hosts use those masks on the same preceding octets."
      },
      {
        "heading": "Diagnose inconsistent masks",
        "body": "If one host uses `/24` and the other `/26`, each may make a different decision about what is local. The `/24` host could try to resolve a destination directly while the `/26` host expects to use a gateway. Check interface addresses, routes, masks and target reachability in each direction."
      },
      {
        "heading": "Interview follow-up",
        "body": "A router uses the most specific applicable prefix before falling back to a broader route. A route for `192.168.1.64/26` gives more precise instructions for matching addresses than `192.168.1.0/24`. The default route is a catch-all for destinations without a more specific route."
      }
    ],
    "question": "Identify the ordinary host range in `192.168.1.64/26`. Is `.127` a normal peer address on that subnet?",
    "answer": "The ordinary host range is `.65` through `.126`. `.127` is the broadcast address for this subnet."
  },
  "apis-database-indexing": {
    "title": "Design a list endpoint with pagination that stays correct",
    "sections": [
      {
        "heading": "Define the API contract first",
        "body": "A list endpoint must decide which records the caller may see, how they are sorted and how the client gets more results. Start with a small response such as 20 rows ordered by creation time and ID. A unique tie-breaker gives the database a deterministic order when two records share a timestamp."
      },
      {
        "heading": "Compare offset and cursor by hand",
        "body": "Suppose page one shows IDs 6 and 5 in descending order. A new application with ID 7 arrives. With offset 2, page two now starts at ID 5 and repeats a row. A cursor after ID 5 asks for IDs below 5, so the page proceeds with 4 and 3 despite the new insert."
      },
      {
        "heading": "Match the database access pattern",
        "body": "For a user-specific list ordered by creation time and ID, investigate an index that begins with the user restriction and continues with the sorting columns. Include the ownership constraint on every page. Treat a cursor as continuation state and validate its format and limits; it has no authority to reveal additional records."
      },
      {
        "heading": "Interview follow-up",
        "body": "Offset is easy when users need numbered pages and the dataset is small. Cursor pagination scales well for sequential browsing but direct page jumping becomes harder. Even cursor pagination is not a snapshot unless you implement snapshot semantics. Updates that change sort keys can still affect what appears."
      }
    ],
    "question": "Why is a cursor containing only created time insufficient when several applications have identical timestamps?",
    "answer": "A strict less-than timestamp skips records that tie on the boundary. Include ID in the stable ordering and cursor predicate so the next page can include the remaining ties."
  },
  "frontend-ssr-performance": {
    "title": "Trace the time between opening a page and using it",
    "sections": [
      {
        "heading": "Draw the initial render",
        "body": "A browser downloads HTML, builds the page structure, loads CSS to style it and paints. With server-rendered HTML, the initial content can appear before the application JavaScript is ready. Hydration attaches the client framework's behavior to the existing HTML. A visible button may therefore appear before its application interaction is available."
      },
      {
        "heading": "Diagnose two different failures",
        "body": "If the server renders a time-dependent greeting and the browser immediately computes another value, the HTML expected by the client can differ. That is a hydration mismatch. If the HTML matches but a large script blocks the main thread, you may see an unresponsive interface while the script runs. These require different fixes."
      },
      {
        "heading": "Measure what the visitor experiences",
        "body": "Largest Contentful Paint estimates when the largest visible piece of main content renders. Interaction to Next Paint measures responsiveness to user input across a visit. A hero image may delay the former while heavy JavaScript delays the latter. Inspect network timing and main-thread activity before replacing a rendering strategy."
      },
      {
        "heading": "Interview follow-up",
        "body": "Ask whether the page needs fast public entry, personalization, offline behavior or frequent updates. Server rendering can improve initial content delivery and comes with server work and hydration concerns. Client rendering can be appropriate for authenticated tools, particularly when a meaningful shell and responsive controls arrive quickly."
      }
    ],
    "question": "Dynamically loading a low-priority image below the fold helps. Should you use the same strategy for the only visible hero image?",
    "answer": "Usually prioritize the hero because it can determine how quickly the main content appears. Confirm in a trace rather than lazy-loading every image by default."
  },
  "python-auth-jwt-rbac": {
    "title": "Trace token verification separately from record permission",
    "sections": [
      {
        "heading": "Model two different decisions",
        "body": "An API first establishes a caller identity by checking an accepted credential. It then decides whether that identity is permitted to perform the requested action. A role such as editor grants a category of abilities. Record ownership or team membership may still be relevant within that category."
      },
      {
        "heading": "Follow a request safely",
        "body": "The service receives a bearer token over HTTPS and verifies it with configured keys and allowed algorithms. It checks claims such as expiry and intended audience. After deriving a trusted identity, it checks the action on the application record. Successful token verification cannot prove the record is owned by the caller."
      },
      {
        "heading": "Debug cases without using credentials in logs",
        "body": "Give expired credentials, wrong audience and denied ownership distinct test cases. Use synthetic keys in your own tests. Record outcome type and correlation ID when debugging. Logging credentials exposes a reusable secret, so keep raw tokens outside ordinary logs and error bodies."
      },
      {
        "heading": "Interview follow-up",
        "body": "JWT is a token format. A signed JWT ordinarily guards against modification and does not hide its claims. Short expiration limits how long an unwanted copy stays useful. If immediate revocation is required, explain the server-side state, version check or token strategy that would enforce it and the operational tradeoffs involved."
      }
    ],
    "question": "An editor loses access to a team while their token remains valid. What must the service check for immediate enforcement?",
    "answer": "Consult current membership or role state at the authorization decision, or invalidate the old credential through an explicitly designed mechanism."
  },
  "spring-cloud-jwt-storebook": {
    "title": "Trace a gateway request without inventing project behavior",
    "sections": [
      {
        "heading": "Define what a gateway owns",
        "body": "An API gateway is a shared entry point that selects a backend based on a routing rule. It may also perform functions such as request logging and basic credential verification. The service that owns inventory still owns its inventory rules and should enforce the relevant record-level permissions."
      },
      {
        "heading": "Walk a design scenario",
        "body": "In a proposed design, a client asks to change stock. The gateway forwards the request to the inventory service. The service validates amount and caller permission, then updates stock under a transaction. If the client times out before receiving the response, it may retry even though that first write committed. An idempotency key can let the service return the previously recorded outcome."
      },
      {
        "heading": "Decide whether you need discovery",
        "body": "A discovery system maintains information about service instances. In some deployments DNS or the hosting platform already provides a stable name for a service. A dedicated registry adds operational complexity and becomes another thing to monitor. Choose based on what deployments need before adding Spring Cloud components."
      },
      {
        "heading": "Interview follow-up",
        "body": "Describe StoreBook with source files you have inspected. If asked how you would split it, separate present implementation from a proposed gateway and service boundary. Explain which service owns the data, how a request is authenticated, what failures a retry can cause and whether a single deployable would be simpler."
      }
    ],
    "question": "The gateway retries an inventory write on a timeout. Where should duplicate detection belong?",
    "answer": "Use it at the service that owns the effect. A gateway can forward an idempotency key, while the owning service records the result consistently with the write."
  },
  "evaluation-mlops": {
    "title": "Decide what to measure after a model leaves your laptop",
    "sections": [
      {
        "heading": "Keep training and serving comparable",
        "body": "A training run records which data, transformation code and model settings produced its result. The live service must apply compatible transformations to incoming records. If training fills missing values one way and serving does something different, a strong offline evaluation can fail to predict production behavior."
      },
      {
        "heading": "Trace a monitored release",
        "body": "Send a small portion of suitable live traffic to a new model while keeping the previous version available. Compare technical measures such as latency and response errors. If outcome labels arrive weeks later, track changes in input distributions and guardrails in the meantime, then compare real prediction quality when outcomes arrive."
      },
      {
        "heading": "Differentiate the alarms",
        "body": "Data drift means input distribution changed. A degradation in the relationship between inputs and outcomes is a different issue. An input shift is useful evidence, but does not by itself prove retraining will improve performance. Examine slices of traffic and calculate metrics after the delay in labeling is understood."
      },
      {
        "heading": "Interview follow-up",
        "body": "An experiment needs a baseline, clear split and a versioned artifact. A deployment needs an observable compare-and-rollback path. Use a realistic failure, such as a missing feature during serving, and describe where you would detect it and what happens to the request."
      }
    ],
    "question": "Feature data is missing for 5 percent of records after a release. Do you retrain immediately?",
    "answer": "First investigate the pipeline and rollback or repair the source if needed. Compare missingness against previous behavior and check how the model treats absent input."
  },
  "neural-transformers": {
    "title": "Connect tokens, attention and layer outputs",
    "sections": [
      {
        "heading": "Begin with the input shape",
        "body": "A text model first converts text into tokens. A token might be a word or part of a word. An embedding turns a token ID into a vector of numbers. A transformer layer needs position information as well because the same token can mean different things depending on where it appears."
      },
      {
        "heading": "Follow one attention calculation conceptually",
        "body": "For a selected token, the query represents what information that token is looking for in this layer. Each eligible token has a key used for matching and a value containing information to combine. Scores between the query and keys become weights, then the layer mixes the values using those weights. The result becomes part of the selected token's updated representation."
      },
      {
        "heading": "Understand the mask",
        "body": "In a left-to-right language model the prediction for the next token should depend on preceding context. During training, a causal mask prevents a position from using future tokens in that attention calculation. It is a boundary on the computation. Without it, the training objective could receive information that the model would not have during ordinary generation."
      },
      {
        "heading": "Interview follow-up",
        "body": "Attention permits direct interactions between token positions and gives context-dependent representations. Standard dense attention's score table grows roughly with the square of the sequence length. If you double the context, that table becomes about four times as large, all else equal. An implementation may use optimizations or different attention patterns."
      }
    ],
    "question": "Why could the representation of ‘bank’ differ between ‘river bank’ and ‘bank account’?",
    "answer": "The starting token embedding may be the same, while the neighboring tokens contribute different weighted information. Contextual representations can therefore diverge."
  },
  "genai-rag-llmops": {
    "title": "Find whether a weak RAG answer came from retrieval or generation",
    "sections": [
      {
        "heading": "Separate the two stages",
        "body": "Retrieval-augmented generation first looks up relevant source material and then gives that material to a model to answer a question. The source can be a set of application notes or help documents. Retrieval decides what evidence reaches the model. Generation decides how to use that evidence in a response."
      },
      {
        "heading": "Trace a failed case",
        "body": "A candidate asks ‘What documents do I need after the interview?’ Suppose the retrieve step returns general interview tips and omits the onboarding checklist. Improve indexing, chunking or search before tuning the response prompt. If the checklist is present but the answer invents extra documents, address grounding, citation and missing-evidence behavior."
      },
      {
        "heading": "Build an evaluation you can inspect",
        "body": "Write a small set of questions with known supporting sources. Record retrieved document IDs and whether the required evidence appeared. Then judge the answer against those documents. Separate numbers for retrieval recall and answer faithfulness help you locate the regression. Keep documents and request logs within their intended access boundaries."
      },
      {
        "heading": "Interview follow-up",
        "body": "RAG can help with changing organization-specific facts. It adds latency and operational work to keep the index updated and permission-aware. Fine-tuning is often more appropriate for desired output behavior or task adaptation than as a substitute for a source of current facts. Compare the approaches against a defined failure and dataset."
      }
    ],
    "question": "Generation quality looks good, but the system cites documents beyond a user's access. Where is the design failure?",
    "answer": "Enforce access rules before evidence can enter the model context, using permission-aware retrieval and verification of citations on the output path."
  },
  "security-test-record-ownership": {
    "title": "Use a permission matrix as a test specification",
    "sections": [
      {
        "heading": "Define the policy in ordinary language",
        "body": "Start with a rule such as ‘Only people assigned to this application may read it, and only the owner may change it’. Turn the rule into a table with identities on one axis and operations on the other. Use fake records and users managed by the test suite so results are repeatable."
      },
      {
        "heading": "Check before and after",
        "body": "For Alice, create an application she owns. Test that Alice can read it. Test that a collaborator can read it and cannot edit it. Test that an unrelated user is denied. For edits expected to fail, independently verify that no stored fields changed. This catches code that reports an error after making the forbidden state change."
      },
      {
        "heading": "Repair the boundary",
        "body": "Centralize the permission rule in the path the server actually uses. If code filters the record only after it has already been serialized or sent to a downstream system, the decision comes too late. Write separate cases for different actions because allowing reads does not automatically justify updates or deletion."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain how access rules can vary by organization as well as by role. A system can require both an editor role and membership in the record's organization. Positive cases matter just as much as negative ones: a test suite that denies everything is a broken implementation even if every unauthorized fixture passes."
      }
    ],
    "question": "An unauthorized write returns the correct error but the database record changed. What does that tell you?",
    "answer": "The authorization or transaction boundary is wrong. Move the decision before the change and verify unchanged state on denial."
  },
  "applied-cryptography": {
    "title": "Choose a cryptographic primitive from a security property",
    "sections": [
      {
        "heading": "Start with the question it must answer",
        "body": "Encryption keeps readable data confidential from parties without the needed key. An ordinary hash condenses input into a digest and is generally unsuitable as a standalone password storage scheme. A signature helps verify who signed content and whether it changed, depending on the trust relationship around the verification key."
      },
      {
        "heading": "Apply it to a backend service",
        "body": "For user passwords, a slow password-hashing scheme with a salt makes stored verifiers more expensive to guess and avoids identical outputs for identical passwords across users. For transport, standard TLS gives a protocol for negotiating protected connections. For signed tokens, verification checks integrity and issuer authentication within a configured trust model."
      },
      {
        "heading": "Debug a mistaken assumption",
        "body": "Base64 is an encoding for representing bytes in text. It is reversible without a secret. A token being unreadable at a glance does not give it confidentiality. Likewise, hashing a password with a fast general-purpose hash is not equivalent to using a purpose-built password hashing scheme with appropriately configured cost."
      },
      {
        "heading": "Interview follow-up",
        "body": "A salt is normally stored alongside the verifier and should be unique. A secret pepper, if used, has a different role and must be protected separately. Explain why established libraries and deployment key management matter as much as naming the algorithm."
      }
    ],
    "question": "Two users have the same password. Should their stored password verifiers be identical?",
    "answer": "With independent salts and a suitable implementation, their verifiers should ordinarily differ. The password itself should never be stored in readable form."
  },
  "owasp-top-10": {
    "title": "Turn a risk category into a preventive control and test",
    "sections": [
      {
        "heading": "Use the list as a review prompt",
        "body": "Security categories help reviewers ask concrete questions about data and control boundaries. For an application tracker, list records it stores, actions that change them and outside services that receive information. Then decide who can perform each action and what validation happens before the action."
      },
      {
        "heading": "Review query construction",
        "body": "A parameterized query sends values as parameters so the database treats them as data. Letting arbitrary user input determine SQL structure is a different concern. For options such as a sort column, map approved public names to a small set of known SQL expressions. Add safe fixture tests for invalid sort names and normal data containing punctuation."
      },
      {
        "heading": "Check controls from multiple sides",
        "body": "Authorization is strongest when the server rule is tested with both authorized and unauthorized identities. Output handling is separate: treat rendered text as text and use the framework's safe escaping defaults. Protect credentials through configuration and keep sensitive values out of routine logs."
      },
      {
        "heading": "Interview follow-up",
        "body": "A good answer ties a category to an asset and to concrete regression evidence. Choose one real control you can show in a project, such as ownership checks or parameter binding, and explain where it runs. If the control is proposed, say how you would verify its effect in a fixture."
      }
    ],
    "question": "A release adds sorting by a new user-provided option. What would you test and review?",
    "answer": "Check that accepted option names map to approved query clauses and unknown names are rejected. Verify data values remain parameterized and the result order is correct."
  },
  "cloud-vpc-observability": {
    "title": "Connect network boundaries to observable failure modes",
    "sections": [
      {
        "heading": "Read the environment as layers",
        "body": "A virtual network provides an address space and rules for how components connect. Subnets group addresses; routes decide where traffic goes; network policy determines which flows are allowed. An application still validates identity and permission. Network reachability and application access are separate controls."
      },
      {
        "heading": "Imagine a web service and database",
        "body": "A load balancer accepts application traffic on a public entry point and forwards it to healthy backend instances. The backend connects to a database in a restricted network segment. Opening the database to all clients is unnecessary. Permit only the connection paths you intend and check that the database credentials only grant required privileges."
      },
      {
        "heading": "Use telemetry to narrow down an incident",
        "body": "Metrics show the rate of failures over time, logs give individual events and context, and traces connect work across components. For a timeout, compare load-balancer errors, app request duration and database pool waits. A process may be alive while a required dependency is slow and most requests still fail."
      },
      {
        "heading": "Interview follow-up",
        "body": "Define what readiness means for routing traffic. A liveness signal tells a supervisor whether to restart a process, and readiness tells the traffic manager whether it should send requests. Tying restart decisions to every dependency outage can make recovery worse. State which condition your check should govern."
      }
    ],
    "question": "Traffic reaches your load balancer, but you see no backend request trace. What would you check?",
    "answer": "Check backend health and routing, network policy for the load balancer-to-service path, and whether your service emits traces for the failing endpoint."
  },
  "docker-kubernetes": {
    "title": "Follow a rollout and distinguish the Kubernetes objects",
    "sections": [
      {
        "heading": "Separate scheduling and traffic",
        "body": "A Pod is a unit scheduled to run workload containers. A Deployment declares a desired set of replicas and updates them over time. A Service gives clients a stable way to reach matching backends. Individual Pods can be replaced and their addresses can change. Clients should generally use the Service address."
      },
      {
        "heading": "Dry run a version transition",
        "body": "When a Deployment rolls out a new container image, it starts new Pods according to its rollout policy. A Pod might be running but still warming caches or loading configuration. Its readiness checks help determine when it joins normal service traffic. Existing healthy replicas can keep serving during the rollout if configured capacity allows."
      },
      {
        "heading": "Diagnose a rollout stuck halfway",
        "body": "Inspect whether Pods were scheduled, whether images pulled successfully and whether the process started. For running but unready Pods, examine readiness output and startup configuration. For ready Pods that receive no traffic, compare the Service selector with Pod labels and check target ports."
      },
      {
        "heading": "Interview follow-up",
        "body": "Do not confuse horizontal scaling with increased resource limits. Replicas add workers and may increase contention on a shared database. Resource requests inform scheduling; limits constrain runtime usage. Use workload measurements and the performance of shared dependencies when choosing how to scale."
      }
    ],
    "question": "The new Pod is running, but its readiness check fails. Should the rollout replace all old Pods immediately?",
    "answer": "Normally no. Keep routing to healthy replicas. Inspect the failed check and rollout status, then recover by fixing configuration or reverting to a healthy version as appropriate."
  },
  "cicd-canary-iac": {
    "title": "Deploy the artifact you tested and know when to roll back",
    "sections": [
      {
        "heading": "Separate checks from release",
        "body": "Continuous integration builds and tests changes together. A delivery pipeline packages a versioned artifact and moves it through environments. Prefer promoting the tested artifact to the next environment instead of rebuilding a different binary for production. Keep environment configuration explicit and verifiable."
      },
      {
        "heading": "Trace a canary",
        "body": "Start a new version on a small controlled share of traffic. Compare it with an established baseline for error rate, latency and a business signal such as successful application saves. Wait long enough to collect useful evidence. If those signals deteriorate, route traffic back and capture details to investigate."
      },
      {
        "heading": "Plan around database changes",
        "body": "An application rollback may still fail if a schema migration removed a column that the previous version expects. Use a compatible sequence: add the new structure, deploy code that can work through the transition, migrate existing data and remove the old structure only once no deployed version needs it."
      },
      {
        "heading": "Interview follow-up",
        "body": "Infrastructure as code records desired infrastructure changes in reviewable files. The plan helps you see intended changes and can help identify drift. Review state changes and access policies as carefully as application code. Explain release success using observed behavior and a rollback criterion."
      }
    ],
    "question": "New version errors rise only when it hits an old database row. What evidence should you collect before rerunning rollout?",
    "answer": "Reproduce the old row shape with a safe fixture, check the compatibility expectations of both app versions and confirm the rollback path still works."
  },
  "databases-cap-sharding": {
    "title": "Choose how a distributed store should behave during a split",
    "sections": [
      {
        "heading": "Define the failure you are reasoning about",
        "body": "A network partition happens when parts of a distributed system cannot communicate reliably. During a partition, a design may continue accepting requests on both sides or restrict some operations to preserve a stronger consistency contract. Ask what reads are allowed to see and what writes must guarantee."
      },
      {
        "heading": "Trace inventory with one item left",
        "body": "Two regions lose contact. Each thinks there is one item left. If both accept a reservation, they can promise the same unit twice. A service that maintains a single authority may reject or delay operations from the side that cannot reach it. An eventually consistent design can accept some operations on both sides when temporary disagreement is tolerable."
      },
      {
        "heading": "Do not confuse replication with sharding",
        "body": "Replication stores copies of data on several nodes for resilience or read scale. Sharding splits data among nodes. A shard key such as tenant ID helps locate rows, but an unexpectedly large tenant can concentrate traffic. Cross-shard transactions and joins can add latency and operational complexity."
      },
      {
        "heading": "Interview follow-up",
        "body": "Avoid reciting CAP without a request example. Name the partition, the expected behavior for a specific read or write and the business impact. Adding read replicas may require accepting replica lag. For example, a user who just created a record might temporarily miss it on a replica."
      }
    ],
    "question": "Would you use the same partition behavior for inventory reservations and a public product description?",
    "answer": "Usually there are different requirements. Prevent double reservation for scarce stock. A temporarily stale description may be acceptable if the product team agrees."
  },
  "rate-limiting-async-ha": {
    "title": "Protect capacity without losing track of a user's request",
    "sections": [
      {
        "heading": "Start with what work costs",
        "body": "An endpoint may accept work faster than its dependencies can perform it. Rate limiting controls admission. A queue separates acceptance from execution. Both affect latency and failure behavior. Estimate requests per second, average work per request and what steady state the consumers can sustain."
      },
      {
        "heading": "Walk a backlog example",
        "body": "If 100 jobs per second arrive and consumers sustain 80 per second, backlog grows by about 20 every second after the queue begins filling. After one minute that is around 1,200 extra jobs, ignoring retries and timing variation. Returning `202 Accepted` can acknowledge queued work and expose a status URL, but does not mean the job has completed."
      },
      {
        "heading": "Design retries for failure",
        "body": "A client seeing a timeout may submit again. Use a stable operation identity to deduplicate work where the effect is committed. Bound the number of retries and add backoff so failures do not generate more load than the service can handle. Monitor oldest-message age as well as queue length."
      },
      {
        "heading": "Interview follow-up",
        "body": "A global rate limit and per-user limits protect different resources. A token bucket can allow bounded bursts while limiting the longer-term rate. Talk about failure behavior for the limiter itself and how responses communicate retry timing to cooperative clients."
      }
    ],
    "question": "If average consumer throughput increases to 120 per second after scaling, how long would a backlog of 1,200 take to drain with 100 new jobs per second?",
    "answer": "About 60 seconds under constant ideal rates because only 20 per second are available to drain old work."
  },
  "project-system-design-case-studies": {
    "title": "Defend a real project by following one request",
    "sections": [
      {
        "heading": "Start from evidence in your repository",
        "body": "Pick a user action you can point to in code, such as submitting a form or reading a record. Write the entry point, where the input comes from, the next method called and the data that leaves the application. Record unknowns separately. A diagram should match this path and should avoid boxes for infrastructure you did not implement."
      },
      {
        "heading": "Build the diagram from four questions",
        "body": "Who calls the feature? Which layer makes the decision? Where does state live? What result or error comes back? For TerraVault, myMentor or StoreBook, answer using the actual repository before adding any framework label. Defer claims about hosting, authentication, caching and provider calls until the code or deployment settings support them."
      },
      {
        "heading": "Use a failure to demonstrate understanding",
        "body": "Imagine a request passes validation but the database update fails. Find the boundary that sees the error. In the project, check whether the request returns an error, retries, or can partially change state. Label proposed improvements clearly. Include the exact test or observation you would use to show that the change works."
      },
      {
        "heading": "Interview follow-up",
        "body": "A credible tradeoff starts with options you considered and the actual constraint you faced. Explain what the simpler design gave you and when you would revisit it. If asked to scale, identify the first measured limit rather than describing a hypothetical distributed architecture from memory."
      }
    ],
    "question": "An interviewer asks why you used microservices, but your repository is a single app. How would you answer?",
    "answer": "Describe the single deployment honestly, explain the separation it already has, and discuss a possible service split only as a proposal tied to a concrete constraint."
  },
  "storage-lambda-kappa": {
    "title": "Design replay around event retention and reproducibility",
    "sections": [
      {
        "heading": "Split raw input from derived views",
        "body": "Raw events are the records your pipeline consumed. A derived table or dashboard is a computed view. If business logic changes, preserving raw input allows the view to be recomputed. Storage layout affects what it costs to redo a query. Columnar formats can efficiently read selected columns in analytical scans."
      },
      {
        "heading": "Dry run a reporting correction",
        "body": "A daily status-count job accidentally ignores a legitimate status for three days. With immutable raw records and a versioned transform, repair the transformation and recompute those dates. Compare counts and then replace or publish the corrected partitions. If raw events have expired, you may be unable to reproduce the historical result exactly."
      },
      {
        "heading": "Compare architecture choices",
        "body": "Lambda designs have traditionally combined batch recomputation with a separate fast path, which can duplicate logic and produce different views. Kappa-style designs use an event stream and replay for recomputation. Replay depends on retention, throughput and deterministic processing. For many small projects, a scheduled batch is enough."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain partitioning and file size together. Date partitions help queries prune time ranges, but a partition for every tiny tenant and minute can create excessive small files. Measure file counts, bytes scanned and latency. State whether you need historical backfills or only current values."
      }
    ],
    "question": "The stream keeps only seven days and you discover a month-old accounting error. What would you check?",
    "answer": "Find whether raw events also exist in durable long-term storage, whether upstream records can be re-exported and whether source event identities are available to reconcile duplicates."
  },
  "apache-spark-internals": {
    "title": "Spot a shuffle and reason about a skewed job",
    "sections": [
      {
        "heading": "Start with partitions",
        "body": "Spark divides data into partitions so different tasks can process pieces concurrently. A transformation describes a new dataset. An action such as counting or writing requests a result and triggers work. A directed acyclic graph models dependencies between computations used to produce that result."
      },
      {
        "heading": "Compare a filter and a grouped sum",
        "body": "Filtering each row for an active status is local to the partition that already holds the row. Grouping values by company may need rows from the same company to meet on one partition. Moving data across partitions is a shuffle. Network transfer, sorting and spilling can make this step expensive."
      },
      {
        "heading": "Diagnose skew from task timing",
        "body": "Suppose most tasks finish in ten seconds and one runs for minutes. Inspect bytes and records per task and key frequencies. A few massive groups may explain that spread. Adding more partitions does not split one dominant key automatically. A two-stage aggregation or appropriate skew strategy can help when it preserves your result."
      },
      {
        "heading": "Interview follow-up",
        "body": "A broadcast join can avoid shuffling the large side when the other side is genuinely small enough to distribute. Check its size and memory impact. Explain where the movement would otherwise occur and use execution-plan and task metrics to verify what Spark chose."
      }
    ],
    "question": "Why can adding additional worker machines fail to speed up a single long groupBy task?",
    "answer": "One oversized partition can still be processed by one task. Change the data or aggregation strategy so work is distributed without changing the result."
  },
  "firewalls-zero-trust": {
    "title": "Map explicit access rules to the boundaries they protect",
    "sections": [
      {
        "heading": "Separate network access from record access",
        "body": "A network policy asks whether traffic may connect to a destination on a protocol and port. An application policy asks whether the caller may perform an action on a resource. A backend can be reachable from another service and still deny actions whose identity or permissions do not match."
      },
      {
        "heading": "Draw three connections",
        "body": "A visitor can reach a public load balancer on its HTTPS listener. The balancer can reach a backend on its service port. Only approved backend identities or network paths can reach the database. Document these intended flows before writing rules. That avoids turning a temporary debugging rule into permanent access."
      },
      {
        "heading": "Diagnose without changing every rule",
        "body": "If the backend stops reaching the database, note the exact source, destination and port. Compare app logs, flow logs and deployment changes. A timeout could be a dropped packet or a slow downstream operation. Verify the smallest relevant path in a controlled environment before broadening access."
      },
      {
        "heading": "Interview follow-up",
        "body": "Zero trust means continuously making access decisions from explicit identity, policy and context. Mutual TLS can authenticate peers using certificates, but knowing the peer does not establish that every operation is allowed. Certificate issuance, rotation and permission checks each need an owner."
      }
    ],
    "question": "Should a backend authenticate users if it is already behind a private gateway?",
    "answer": "The service should have a documented trust and authorization boundary. It can verify trustworthy identity forwarded through controlled means, then enforce its own resource permissions."
  },
  "ddos-bgp-packet-defense": {
    "title": "Tell traffic overload from a route outage and pick a defensive response",
    "sections": [
      {
        "heading": "Identify the symptom first",
        "body": "A service can be unreachable because requests never reach it, because connections overwhelm its capacity, or because the application cannot finish normal work. A network route outage and application overload can both appear as ‘the site is down’. Regional reachability, edge logs and service health help distinguish them."
      },
      {
        "heading": "Trace two observations",
        "body": "If clients in one region lose connectivity while others continue, compare routing visibility and edge health for that region. If all edge locations see a spike in incoming volume and origin utilization rises, inspect request classes and whether edge caches are protecting expensive work. The mitigation depends on which resource fills first."
      },
      {
        "heading": "Choose a control by scope",
        "body": "An application rate limit may protect expensive operations, but a saturated upstream link needs help further upstream. Edge caching, provider mitigation and internal backpressure solve different parts of the problem. Maintain a documented escalation path with owners for traffic, application and provider actions."
      },
      {
        "heading": "Interview follow-up",
        "body": "BGP exchanges reachability information among networks. A route change can alter where traffic travels and may make a service unreachable from only some paths. Explain what monitoring evidence would lead you to involve the routing provider instead of treating the whole event as an application bug."
      }
    ],
    "question": "The origin is healthy, but a region reaches the site only intermittently. Which signals would you compare first?",
    "answer": "Compare affected versus healthy regions, edge reachability and routing changes, then corroborate with application logs to see whether the missing traffic ever reached the origin."
  },
  "resume-project-deep-dive": {
    "title": "Prepare a defensible project walkthrough from source code",
    "sections": [
      {
        "heading": "Separate personal contribution from the application as a whole",
        "body": "Start with a user need and the feature you personally worked on. Open the corresponding code beforehand and identify one entry point, the code that makes a decision and the storage or downstream boundary. Interviewers can follow a short path closely, which is stronger than a broad list of technologies."
      },
      {
        "heading": "Rehearse a 90-second answer",
        "body": "Give a one-sentence project purpose, personal responsibility, technical path, one tradeoff and one validation step. Use specific inputs and outcomes. If discussing Banking Digest, name a change you can demonstrate and how you checked it across screens or a staging copy. Avoid performance claims without measurements or records."
      },
      {
        "heading": "Prepare both a successful and failing request",
        "body": "For your selected project, trace what happens when input is valid and what changes when the relevant dependency fails. Identify what the user sees and where the developer can investigate. If you only know the success path, reproduce a harmless failure locally and make notes before rehearsing."
      },
      {
        "heading": "Interview follow-up",
        "body": "When asked what you would improve, start with a limitation you observed. Explain a next change that addresses it and how you would validate the change. If unfamiliar with a technology mentioned in the question, reason from the system's requirements and be clear about what you would need to check."
      }
    ],
    "question": "How do you answer ‘How much faster did this make the site?’ if you have no before-and-after measurements?",
    "answer": "Describe the observable improvement or behavior you verified, and say that you did not measure a speedup. Explain which before-and-after measurements would support the claim."
  },
  "salary-offer-company-fit": {
    "title": "Compare a role by the work and the terms you can verify",
    "sections": [
      {
        "heading": "Understand the vocabulary",
        "body": "CTC is what a company counts toward annual employment cost. It can include fixed compensation, conditional pay and contributions or benefits. Monthly take-home depends on how the offer is structured and what deductions apply. Keep the firm's written split separate from any rough estimate."
      },
      {
        "heading": "Compare two fictional offers",
        "body": "In a 4.5 lakh CTC offer, 3.8 lakh may be fixed and the rest may include bonus and contributions. In a 4.3 lakh offer, 4.1 lakh may be fixed. Before drawing a conclusion, confirm the payment conditions, deductions, location and what is included in the fixed figure. Ask about role allocation, start date and training conditions."
      },
      {
        "heading": "Prepare a clear preference",
        "body": "For a developer interview, explain why the work fits your experience without claiming expertise you have not demonstrated. If a recruiter offers a different domain, ask how work is assigned, what skills the team needs and what training is available. Record written details when comparing choices and treat verbal timelines as tentative unless confirmed."
      },
      {
        "heading": "Interview follow-up",
        "body": "If asked about expected salary, use a range only if you understand the role and whether the conversation is about fixed pay or CTC. State which terms matter for the decision. A technical support, network or AI role can require different day-to-day skills even when the title sounds like general software engineering."
      }
    ],
    "question": "A recruiter quotes a total number, but you need monthly fixed pay and the work location. What should you ask?",
    "answer": "Request the written salary breakup, payment conditions and confirmed work location. Compare the numbers and role scope once the terms are clear."
  },
  "servicenow-platform-basics": {
    "title": "Follow a service request from submission to fulfillment",
    "sections": [
      {
        "heading": "Put each record in the right category",
        "body": "A request is an ask for a service or resource, such as access to a reporting tool. An incident is a disruption to a service that should already be working. Using the intended record helps get the right workflow, approvals, owner and reporting without manual cleanup later."
      },
      {
        "heading": "Walk an access request",
        "body": "An employee selects a catalog item and submits the fields needed for a decision. The workflow determines which approvals apply, creates a task for the fulfilling team and records completion. Keep approval and fulfillment separate. Approval can be automatic for low-risk access and still require a tracked task to perform the grant."
      },
      {
        "heading": "Understand why configuration relationships matter",
        "body": "A configuration management database describes managed items and their relationships. An application can depend on a database, hosting system and external identity provider. Those relationships can help determine who might be affected during an incident or planned change. Their value depends on reliable updates and defined ownership."
      },
      {
        "heading": "Interview follow-up",
        "body": "For a workflow question, name the requester's starting point, the data collected, approval condition, fulfillment owner and what closes the request. Discuss when retries or duplicates need checking. A user should be able to see progress, while teams retain enough detail to audit the outcome."
      }
    ],
    "question": "A dashboard existing users already rely on is down. Do you file a catalog request for new access?",
    "answer": "Normally record an incident for the outage. A new user's approved access request would follow the catalog process."
  },
  "enterprise-troubleshooting-active-directory": {
    "title": "Troubleshoot an identity issue without changing unrelated access",
    "sections": [
      {
        "heading": "Separate directory and permission",
        "body": "A directory manages identities, groups and related information. An application or shared resource uses some of that information to decide what access a person gets. A user can authenticate successfully and still lack permission to a specific report, folder or administrative action."
      },
      {
        "heading": "Work through scope and timing",
        "body": "Determine whether login itself fails or only one resource denies access. Check when the issue started and whether other users with the same intended role are affected. For a recent group change, verify the correct identity and group, then confirm how quickly that change becomes visible to the relevant application or active session."
      },
      {
        "heading": "Use evidence before resetting anything",
        "body": "For a locked account, follow the organization's identity-verification process. Avoid using another employee's credentials for a test. If the user changed a password, look for old sessions or clients still trying the previous one, using authorized logs and tooling. Document steps that can affect access or interrupt work."
      },
      {
        "heading": "Interview follow-up",
        "body": "An escalation should say who is affected, which resource denies access, which checks completed and what the next team needs to inspect. If authentication succeeds, explain why deciding permissions now requires looking at groups and resource policy, rather than repeatedly troubleshooting the password."
      }
    ],
    "question": "A user logs into their workstation but gets denied on a folder. Which two layers should you check?",
    "answer": "Check identity or group membership seen by the resource and the resource's access policy. Existing sessions or propagation delay may affect whether a recent group change is visible."
  },
  "soc-siem-linux-ir": {
    "title": "Turn an alert into an evidence-based incident decision",
    "sections": [
      {
        "heading": "Separate an event from an incident",
        "body": "An event is an observed action such as a login or a service restart. A security monitoring system can collect events from many sources, normalize them and group related activity. An alert highlights a pattern that deserves review. Call it an incident when the evidence and the organization's criteria justify that decision."
      },
      {
        "heading": "Build a small timeline",
        "body": "Imagine an alert at 10:02 UTC for repeated authentication failures on an internal test service. Determine the affected account and time window, then check whether scheduled work or a deployment explains the pattern. Correlate application, identity and host records. Normalize time zones before comparing timestamps so that events from different systems remain in the correct order."
      },
      {
        "heading": "Separate observation from response",
        "body": "Record what you observed, what you inferred, and what you still need to check. A log gap can come from an ingestion problem. It does not by itself prove the event did not happen. Preserve relevant evidence according to policy and escalate when evidence crosses the team's threshold rather than assuming every alert justifies broad account or network disruption."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain how you distinguish false positives from low-confidence evidence. For example, a known scheduled task with a matching time and account can support a benign explanation, while partial logs should limit confidence. Describe which team can authorize containment, how to measure impact and what ownership information belongs in the ticket."
      }
    ],
    "question": "Two log sources disagree by one hour. What should you check before declaring which action happened first?",
    "answer": "Check each source's time zone, daylight changes where applicable, whether the field records occurrence or ingestion time, and clock synchronization."
  },
  "sql-first-joins": {
    "title": "SQL joins: connect two tables",
    "sections": [
      {
        "heading": "Why two tables?",
        "body": "Suppose your job tracker stores applicants in one table and their applications in another. Each application holds an applicant_id. This connects the application to an applicant without copying the person’s name into every application. A join combines rows using that relationship."
      },
      {
        "heading": "Follow an inner join",
        "body": "Imagine applicants 1: Asha and 2: Ravi. The applications table has one row for applicant 1, to Acme. The ON condition compares each application’s applicant_id with each applicant’s id. The matching pair appears in the result. Ravi does not appear because there is no matching application."
      },
      {
        "heading": "Keep unmatched rows",
        "body": "Use LEFT JOIN when the question asks for every applicant, including people without an application. The database keeps the row from the left table and fills the missing application columns with NULL. If one applicant has two matching applications, the result has two rows for that person."
      },
      {
        "heading": "WHERE can change the result",
        "body": "After a LEFT JOIN, `WHERE applications.company = 'Acme'` removes rows where company is NULL. That means an applicant without an application disappears. If you need to keep everyone while matching only Acme applications, place the company condition in the ON clause and test with a person who has no matches."
      },
      {
        "heading": "Keys and missing matches",
        "body": "A primary key identifies a row. A foreign key is a column that refers to a key in another table; database constraints can enforce that relationship. Before writing the join, identify the matching columns and check whether an unmatched row should appear. A join is not automatically one-to-one."
      },
      {
        "heading": "Explain your result",
        "body": "State the output grain: for this query, one result row per matching application, plus a row with NULL for an applicant with no application. Draw two tiny tables, connect the matching IDs, and trace the unmatched record. This makes INNER and LEFT JOIN easier to explain."
      }
    ],
    "example": {
      "code": "SELECT a.name, j.company\nFROM applicants AS a\nLEFT JOIN applications AS j\n  ON j.applicant_id = a.id;",
      "output": "Asha | Acme\nRavi | NULL\n(using the example rows described below)"
    },
    "question": "If Asha has two applications, how many rows represent her?",
    "answer": "Two rows: one for each matching application. A join can multiply rows when the relationship has multiple matches."
  },
  "http-first-request": {
    "title": "HTTP requests and responses",
    "sections": [
      {
        "heading": "Why HTTP exists",
        "body": "When a browser or app needs data from a server, it can send a request using HTTP. The request says what operation it wants and where. The server returns a response containing a status and, often, data. The client and server may be on different machines or on the same computer."
      },
      {
        "heading": "Read a request",
        "body": "`GET /applications/42` asks to read the application identified by 42. GET is the method and `/applications/42` is the path. A host identifies the server, and headers can supply additional information such as the format the client accepts. The path alone is not a complete URL."
      },
      {
        "heading": "Read a response",
        "body": "A successful response might have status 200 and a JSON body containing the company and status. JSON is a text format for exchanging data: braces contain an object, quoted names are keys, and values can be text, numbers, lists, objects, booleans or null. The client parses the text before using its fields."
      },
      {
        "heading": "Methods and status codes",
        "body": "GET is typically used to retrieve a representation; POST commonly asks the server to process submitted data or create a resource. 201 can indicate creation, 400 a bad request, 401 missing or unacceptable authentication, 403 refusal, 404 a missing or intentionally hidden resource, and 500 an unexpected server error. Exact API behavior should be documented."
      },
      {
        "heading": "Authentication and authorization",
        "body": "Authentication asks who is making the request. Authorization asks whether that identity may perform this action on this particular record. Even if the client hides a button, the server must enforce permissions because a caller can send a request without using that interface."
      },
      {
        "heading": "Trace a failure",
        "body": "If the name cannot be resolved, there may be no HTTP response at all. If the server responds with 404, an HTTP component was reached, but the requested route or resource was not available. Check the method, URL, status and response body before guessing the cause."
      }
    ],
    "example": {
      "code": "GET /applications/42\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"company\": \"Acme\", \"status\": \"Applied\"}",
      "output": "The client receives status 200 and a JSON object."
    },
    "question": "If the server returns 404, does that prove the user has no internet connection?",
    "answer": "No. A 404 is an HTTP response from a server or intermediary; investigate the URL, route and resource."
  },
  "js-event-loop": {
    "title": "JavaScript: synchronous code and the event loop",
    "sections": [
      {
        "heading": "Start with the call stack",
        "body": "JavaScript runs a statement by placing work on a call stack. A function call enters the stack; when the function finishes, it leaves. Statements that run immediately are often called synchronous. Before learning asynchronous behavior, trace a simple sequence of function calls from top to bottom."
      },
      {
        "heading": "Trace the example",
        "body": "First `console.log(\"A\")` runs. `setTimeout` schedules a callback and returns without running that callback immediately. Next the script logs B. Only after the current synchronous work finishes can the event loop take the timer callback and run it, so C appears after B."
      },
      {
        "heading": "A delay is a minimum, not a promise",
        "body": "A zero millisecond timeout does not interrupt the current function. The callback becomes eligible after the timer delay, but JavaScript still needs an opportunity to run it. A long synchronous task can delay the callback. The exact time depends on the runtime and other work."
      },
      {
        "heading": "Promises use another queue",
        "body": "A resolved Promise’s `then` callback is placed in the microtask queue. In typical browser and Node runtimes, microtasks are processed after the current synchronous work and before the next timer task. For `Promise.resolve().then(() => console.log(\"P\"))` added to the example, P appears after B but before the timer callback C."
      },
      {
        "heading": "Avoid a common misunderstanding",
        "body": "Asynchronous does not mean every piece of JavaScript runs at the same time. A browser can perform certain operations through its own APIs, then queue JavaScript callbacks. The callback itself still has to wait for the JavaScript thread to execute it. A busy synchronous loop can block that thread."
      },
      {
        "heading": "Practise with a trace",
        "body": "Write down synchronous logs in order first. Then list queued Promise callbacks, then the eligible timer callbacks for this simple example. Avoid generalizing a tiny example to every scheduling situation; environments have additional queues and timing rules."
      }
    ],
    "example": {
      "code": "console.log('A');\nsetTimeout(() => console.log('C'), 0);\nconsole.log('B');",
      "output": "A\nB\nC"
    },
    "question": "If a resolved Promise logs P before the final synchronous log, when does P appear?",
    "answer": "The synchronous logs A and B appear first, followed by P, then the timer callback C."
  }
};
