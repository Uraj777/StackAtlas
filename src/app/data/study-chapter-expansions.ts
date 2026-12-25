export interface StudyChapterExpansion {
  title: string;
  sections: { heading: string; body: string }[];
  example?: { code: string; output: string };
  question: string;
  answer: string;
}

export const STUDY_CHAPTER_EXPANSIONS: Record<string, StudyChapterExpansion> = {
  "python-first-program": {
    "title": "From a file to a running program",
    "sections": [
      {
        "heading": "What actually happens when you press Run",
        "body": "A `.py` file is plain text. Saving it stores your instructions; it does not run them. The Python interpreter checks whether the file follows Python's grammar and then executes it. `print` is a built-in function that sends a readable representation of its arguments to standard output, which is usually your terminal or the editor's output panel. When a script ends, a new run starts from a fresh program state. Variables you made in a previous run do not come back unless you store their values somewhere persistent."
      },
      {
        "heading": "Follow two instructions",
        "body": "On line 1, Python reads `2 + 3` as an expression and computes the integer `5` before calling `print`. On line 2, the quotes make `2 + 3` the contents of a string. Python passes those characters straight to `print`. Predict both lines before running it."
      },
      {
        "heading": "Recover from two different errors",
        "body": "If the interpreter cannot find `hello.py`, first check which directory your terminal is in and whether you saved the file there. Python has not reached any of your code. If the file contains `print(hello)`, Python treats `hello` as a name. A `NameError` means that statement ran but no value was bound to that name. Use quotes for literal text or assign `hello = 'Ready'` before printing it."
      },
      {
        "heading": "Interview follow-up",
        "body": "If asked how Python runs source code, start with the interpreter and distinguish a syntax error from a runtime error. With CPython you can add that the interpreter compiles source to bytecode before executing it. If asked why the output disappears on rerun, distinguish the old terminal text from values in a process that has already ended."
      }
    ],
    "example": {
      "code": "print(2 + 3)\nprint('2 + 3')",
      "output": "5\n2 + 3"
    },
    "question": "Add `print('Hello', 'Utkarsh')`. Predict where the space and the line break come from.",
    "answer": "`print` separates arguments with one space by default and ends the line with a newline. Quotation marks delimit the strings in source code."
  },
  "python-variables-input": {
    "title": "Follow a value from user input to a calculation",
    "sections": [
      {
        "heading": "Names and values",
        "body": "The left side of `=` names where you can look up the value later. Python evaluates the right side first. In `count = count + 1`, Python reads the old count, computes a new integer and binds `count` to that result. Numbers are immutable, which means that you cannot change the integer object 4 into the integer object 5. You can point your name at 5."
      },
      {
        "heading": "Convert at the boundary",
        "body": "Even when someone types `004`, `input()` returns characters. Keeping those characters is useful for an application ID where leading zeros matter. Converting to `int` is appropriate for a count because you want arithmetic. In the example both values start from the same characters and deliberately serve different purposes."
      },
      {
        "heading": "Debug invalid input",
        "body": "`int(' 4 ')` works because surrounding whitespace is accepted. `int('4.5')` and `int('')` raise `ValueError`. If fractional input is a requirement, decide whether your application should accept a decimal, reject it, or round it under a documented rule. A silent fallback to zero merges invalid input with a valid zero and can corrupt totals."
      },
      {
        "heading": "Interview follow-up",
        "body": "Python is dynamically typed because a name can be rebound to an object of a different type. Python still enforces the operations supported by each type. `4 + '5'` raises `TypeError`. Contrast that with `int('five')`, where the operation accepts the input type but cannot interpret its contents."
      }
    ],
    "example": {
      "code": "raw = '004'\ncount = int(raw)\nprint(raw, count + 1)\nprint(count)",
      "output": "004 5\n4"
    },
    "question": "Predict what `bool('False')`, `bool('')` and `bool(0)` return. Should you parse a Yes/No form field with `bool(raw)`?",
    "answer": "The results are `True`, `False` and `False`. Any nonempty string is truthy. Normalize the field and compare explicitly with accepted strings such as `'yes'` and `'no'`."
  },
  "python-decisions": {
    "title": "Turn a requirement into branches you can test",
    "sections": [
      {
        "heading": "Write the rule in plain English first",
        "body": "Suppose a shortlisted applicant needs at least 60 marks and a complete profile. A condition is an expression that can be evaluated as true or false. `and` combines two conditions. Python evaluates the left side first and skips the right side when the left side is false. This behavior is called short-circuiting."
      },
      {
        "heading": "Trace the order",
        "body": "In the example, the first branch answers whether we know enough to make a decision. Once it runs, the remaining branches are skipped. When the profile is complete, the second branch compares the score numerically. The final branch handles everything left over. Putting the broad score test above the completeness check would change how incomplete applications are classified."
      },
      {
        "heading": "Debug a boundary or overlapping rule",
        "body": "Try scores 59, 60 and 61 with complete profiles. These values make the difference between `>` and `>=` visible. Then repeat score 90 with an incomplete profile. Multiple independent `if` statements can run more than one body. An `elif` chain runs the first matching body, which makes sense when there must be exactly one status."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain how you would protect `len(profile['email'])` if the email value might be `None`. First check for a string. Then check its length. The order matters because the second test assumes the first was true."
      }
    ],
    "example": {
      "code": "score, complete = 60, True\nif not complete:\n    print('Incomplete')\nelif score >= 60:\n    print('Shortlisted')\nelse:\n    print('Review')",
      "output": "Shortlisted"
    },
    "question": "Add a `Priority` category for scores of at least 85. Where should that check go?",
    "answer": "After the incomplete check and before `score >= 60`. Otherwise a score of 90 reaches the broader branch first."
  },
  "python-loops-collections": {
    "title": "Track how a loop changes state one item at a time",
    "sections": [
      {
        "heading": "Recognize the moving parts",
        "body": "A `for` loop gets one item at a time from an iterable such as a list. It binds the loop variable to that item, executes the indented block, and repeats. An accumulator is a value that carries information between iterations. Initialize it before the loop so that it can remember what happened in earlier iterations."
      },
      {
        "heading": "Dry run the accumulator",
        "body": "The list contains three statuses. At the first `Applied`, the condition is false and `count` stays 0. At `Interview`, the body of the `if` increases it to 1. At the final `Interview`, it increases again to 2. `print(count)` is outside the loop, so it runs exactly once after scanning all three items."
      },
      {
        "heading": "Choose a loop and describe its costs",
        "body": "Use `for` when you have a sequence of items to visit. Use `while` when a condition decides when to stop, such as asking repeatedly until valid input arrives. With `while`, identify the line that can change the condition. A loop that ignores that update can run forever. With `range(3)` the three values are 0, 1 and 2, so `range(len(statuses))` gives valid indices."
      },
      {
        "heading": "Interview follow-up",
        "body": "This counters-only solution uses O(n) time and O(1) extra space. If asked to return the matching positions, use `enumerate` to get each index and status together, and include the output list in your space explanation. When scanning a list you also plan to mutate, build a new list or otherwise manage indices explicitly so that removal does not skip the next item."
      }
    ],
    "example": {
      "code": "statuses = ['Applied', 'Interview', 'Interview']\ncount = 0\nfor status in statuses:\n    if status == 'Interview':\n        count += 1\nprint(count)",
      "output": "2"
    },
    "question": "Where should you place `return count` when turning this into a function, and what should it return for `[]`?",
    "answer": "Place it after the loop. Returning inside the loop stops after visiting the first element. The empty list visits no items and returns the initial count, 0."
  },
  "python-first-class": {
    "title": "Use an object to guard its own state",
    "sections": [
      {
        "heading": "Put related data and behavior together",
        "body": "A class describes what instances store and what they can do. An instance is one concrete object created by calling the class. `__init__` initializes that object. The first parameter of an instance method, conventionally `self`, refers to the object that received the method call. In `first.advance()`, Python supplies `first` as `self`."
      },
      {
        "heading": "Trace two independent applications",
        "body": "Creating `first` stores `Applied` on that object. Creating `second` stores another `Applied` on the second object. `first.advance()` changes only `first.status`. Both instances share the definition of `advance`, and each uses its own state when it runs."
      },
      {
        "heading": "Find a shared-state bug",
        "body": "A list placed in the class body is a class attribute. If every instance calls `self.notes.append(...)` and `notes` was created there, the instances can mutate the same list. Put `self.notes = []` inside `__init__` for one list per application. Verify by creating two instances, adding a note to one and inspecting both."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain encapsulation with a rule such as allowing an interview only after an application is submitted. A transition method can check the current status before changing it. Highlight the benefit of enforcing the rule at one boundary. Python's underscore convention signals internal attributes to readers; it is not access control."
      }
    ],
    "example": {
      "code": "class Application:\n    def __init__(self):\n        self.status = 'Applied'\n\n    def advance(self):\n        self.status = 'Interview'\n\nfirst, second = Application(), Application()\nfirst.advance()\nprint(first.status, second.status)",
      "output": "Interview Applied"
    },
    "question": "What changes if you replace `second = Application()` with `second = first` before calling `advance()`?",
    "answer": "Both names refer to the same object and both report `Interview`. Assignment binds a name. Creating a second instance requires another construction call."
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
    "title": "Prove each branch with a small observable check",
    "sections": [
      {
        "heading": "Name the behavior",
        "body": "A test is a small program that supplies an input and checks what your code does. For a screening rule, write down three behaviors before changing the code: 59 should be rejected, 60 should be accepted, and 61 should remain accepted. Pick values immediately around the boundary because middle-of-the-range examples often pass even when the comparison is wrong."
      },
      {
        "heading": "Read the failure",
        "body": "With `score > 60`, the first assertion succeeds: 59 is rejected. The second assertion fails because the actual result is `False`. One failure tells you where to begin. Change `>` to `>=` and run the entire test set again. When a test uses `assert actual == expected`, name the values so another developer can tell what they were supposed to be."
      },
      {
        "heading": "Keep tests repeatable",
        "body": "Functions that return values are easy to test directly. A function that calls `input()` and prints its only result requires control over standard input and output. A better separation is to keep the decision in a pure function and put terminal interaction in the program entry point. For file code, use a temporary directory instead of relying on a particular test order."
      },
      {
        "heading": "Interview follow-up",
        "body": "A unit test checks a small unit in isolation. An integration test checks that components such as a route and a database work together. For the tracker, unit test the screening rule and integration test that a valid submitted application can be read back. If a bug escaped tests, create a failing reproduction of the behavior before applying the fix."
      }
    ],
    "example": {
      "code": "def shortlisted(score):\n    return score >= 60\n\nassert shortlisted(59) is False\nassert shortlisted(60) is True\nassert shortlisted(61) is True\nprint('All checks passed')",
      "output": "All checks passed"
    },
    "question": "The requirement changes to reject scores outside 0–100. Which tests should you add before changing the function?",
    "answer": "Check -1, 0, 100 and 101. Agree how invalid values are signaled, for example `ValueError`, and keep the existing 59/60/61 cases."
  },
  "sql-select-where": {
    "title": "Read a query as a sequence of table operations",
    "sections": [
      {
        "heading": "Start with rows and columns",
        "body": "A table stores records with named columns. Each row in `applications` is one application. An `id` column can uniquely identify a row even if two rows refer to the same company. `FROM` chooses the source, `WHERE` keeps rows that meet a condition, and `SELECT` chooses the output columns. Although we write `SELECT` first, start your dry run at `FROM`."
      },
      {
        "heading": "Dry run the filter",
        "body": "The values create three input rows. Rows 1 and 3 pass `status = 'Applied'`. Row 2 is removed before projection. The query returns only company names, then orders the remaining rows by id. Without an `ORDER BY`, a database does not guarantee the result order, even if you frequently see insertion order in a small table."
      },
      {
        "heading": "Debug three-valued logic",
        "body": "A database uses `NULL` to represent a missing or unknown value. `status = NULL` does not evaluate to true. Use `IS NULL` to locate missing values. Likewise, `status <> 'Applied'` will not match a NULL status. Decide whether missing statuses should be included before changing a report, and call that policy out in the query."
      },
      {
        "heading": "Interview follow-up",
        "body": "If asked why `SELECT DISTINCT company` can be misleading, explain that it collapses rows that give the same projected values. That is correct for listing unique companies and wrong for counting applications. Identify the desired output grain first: one row per company or one row per application."
      }
    ],
    "example": {
      "code": "WITH applications(id, company, status) AS (\n  SELECT 1, 'Acme', 'Applied' UNION ALL\n  SELECT 2, 'Beta', 'Interview' UNION ALL\n  SELECT 3, 'Core', 'Applied'\n)\nSELECT company\nFROM applications\nWHERE status = 'Applied'\nORDER BY id;",
      "output": "Acme\nCore"
    },
    "question": "How would you get all applications where status is unknown or different from `Applied`?",
    "answer": "Use `WHERE status IS NULL OR status <> 'Applied'`. Returning `id` alongside `company` can make it easier to diagnose duplicated company names."
  },
  "sql-first-grouping": {
    "title": "Choose the output grain before counting",
    "sections": [
      {
        "heading": "What grouping means",
        "body": "`GROUP BY` changes the result from one row per input record to one row per group. Imagine sorting applications into company folders, then counting the sheets in each folder. Any column you return should either identify the group or be reduced to a single aggregate value for that group. A status that varies within the folder cannot describe the group as a whole unless you choose a rule for it."
      },
      {
        "heading": "Follow the data through the query",
        "body": "Acme has two applications but only one known status. `COUNT(*)` counts its two rows. `COUNT(status)` counts only its non-NULL status values. Beta has a single row and fails the `HAVING COUNT(*) >= 2` check, leaving only Acme. `WHERE` would filter individual rows before they could contribute to either aggregate."
      },
      {
        "heading": "Debug a report that counts too much",
        "body": "Joining applications to an interview schedule can produce multiple rows per application. Running `COUNT(*)` after that join counts appointment rows. If your metric means unique applications, pre-aggregate appointments or use `COUNT(DISTINCT application_id)` and verify how the join treats unscheduled applications."
      },
      {
        "heading": "Interview follow-up",
        "body": "State the difference using a concrete metric. `WHERE status = 'Interview'` asks which rows enter the group. `HAVING COUNT(*) >= 2` asks which finished groups appear in the output. Applying a filter at the wrong stage changes the question the report answers."
      }
    ],
    "example": {
      "code": "WITH applications(company, status) AS (\n  SELECT 'Acme', 'Applied' UNION ALL\n  SELECT 'Acme', NULL UNION ALL\n  SELECT 'Beta', 'Interview'\n)\nSELECT company, COUNT(*) AS total, COUNT(status) AS known\nFROM applications\nGROUP BY company\nHAVING COUNT(*) >= 2;",
      "output": "Acme | 2 | 1"
    },
    "question": "Add `WHERE status IS NOT NULL` before `GROUP BY`. Why is the output empty?",
    "answer": "Acme has only one remaining input row, as does Beta. Neither final group passes the minimum of two rows."
  },
  "java-first-program": {
    "title": "Follow a Java file from compilation to execution",
    "sections": [
      {
        "heading": "The tools have different jobs",
        "body": "The JDK gives you development tools such as `javac`. The compiler checks source code and writes bytecode, usually to a `.class` file. A JVM reads that bytecode and runs it. This distinction helps when diagnosing errors: a compile-time type error prevents a successful new build, while an exception during execution comes from a program already running."
      },
      {
        "heading": "Read the smallest entry point",
        "body": "Save this example as `Main.java`. In the conventional entry point `public static void main(String[] args)`, `static` lets Java call the method without creating a `Main` object, `void` means it returns no value to its caller, and `args` is an array of command-line arguments. `System.out.println` writes a value followed by a line break."
      },
      {
        "heading": "Check the result you actually ran",
        "body": "Run `javac Main.java` and then `java Main` from the folder where `Main.class` was created. If you edit the source, the two-command workflow requires another successful compilation. If compilation fails and an older `.class` file remains, running `java Main` may execute the old version. Check the compiler error before trying to interpret unexpected output."
      },
      {
        "heading": "Interview follow-up",
        "body": "Java's compiler checks declared types. The JVM can interpret bytecode and can compile frequently executed code to machine instructions during execution. When asked what makes Java portable, discuss the bytecode contract and compatible runtimes. Libraries that depend on a specific operating system can still introduce platform differences."
      }
    ],
    "example": {
      "code": "public class Main {\n    public static void main(String[] args) {\n        int vacancies = 2;\n        System.out.println(\"Vacancies: \" + vacancies);\n    }\n}",
      "output": "Vacancies: 2"
    },
    "question": "Change `vacancies` to `\"2\"` and keep its declared type. Where does it fail?",
    "answer": "The compiler flags an incompatible assignment. `\"2\"` is a `String` and `int` requires an integer value. There is no new successful build."
  },
  "java-conditions-arrays": {
    "title": "Stay inside an array while scanning it",
    "sections": [
      {
        "heading": "Read the type and the boundaries",
        "body": "An `int[]` represents an array of integers. It has a fixed length once created. The first index is zero and the final valid index is `length - 1`. A `for` loop can explicitly choose which index to visit. The middle expression is checked before every iteration, including the first one."
      },
      {
        "heading": "Count what meets the rule",
        "body": "The loop visits `i = 0`, reads 59 and keeps count at 0. At `i = 1`, 60 meets the minimum and count becomes 1. At `i = 2`, 88 also qualifies and count becomes 2. At `i = 3`, the condition is false so the body never reads `scores[3]`."
      },
      {
        "heading": "Debug an off-by-one",
        "body": "Changing `<` to `<=` lets the loop attempt index 3, which throws `ArrayIndexOutOfBoundsException`. For an empty array, the bug appears on the first iteration. Check empty arrays, one item, and the last index. A for-each loop is simpler when you need only values. Keep the indexed loop when the position is part of the output."
      },
      {
        "heading": "Interview follow-up",
        "body": "Scanning n elements costs O(n), and the count alone uses O(1) working memory. Discuss storage shape if requirements change. An array supports indexed access and fixed length, while an `ArrayList` can grow. Repeatedly adding an item at the front of an array-backed list can require shifting existing elements."
      }
    ],
    "example": {
      "code": "public class Main {\n    public static void main(String[] args) {\n        int[] scores = {59, 60, 88};\n        int count = 0;\n        for (int i = 0; i < scores.length; i++) {\n            if (scores[i] >= 60) count++;\n        }\n        System.out.println(count);\n    }\n}",
      "output": "2"
    },
    "question": "Find the first qualifying index, or print -1. Where can you stop scanning?",
    "answer": "Initialize a result to -1, assign the current index on the first match, then `break`. For the example print 1. Early exit helps some inputs, with O(n) worst-case time."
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
    "title": "Keep a Java object's rules close to its data",
    "sections": [
      {
        "heading": "Model a rule with a constructor",
        "body": "An inventory item has a quantity. A constructor requires callers to provide a valid initial quantity. A private field keeps other classes from assigning directly to it. That gives the class an opportunity to apply the same rule every time the state changes."
      },
      {
        "heading": "Follow the method call",
        "body": "The example creates stock of 3. `takeOne` asks whether it can remove one. If so, it reduces the value and returns true to report success. The caller checks the result before deciding what shows on the screen. The change belongs to the object. A second item created with its own constructor has independent state."
      },
      {
        "heading": "Debug invalid state",
        "body": "A setter that accepts any integer makes the constructor rule temporary. Existing code can produce negative stock after the object is created. Prefer methods named after valid actions, then test construction with -1, withdrawal from zero, and withdrawal from one. If this state lives in a database shared by several services, the class alone cannot coordinate writes across those services."
      },
      {
        "heading": "Interview follow-up",
        "body": "Explain why encapsulation is more than `private` plus getters and setters. Your method controls which transitions happen. If two threads share the same item, checking quantity and decrementing it are separate actions. You would need coordination in the applicable storage boundary to prevent both threads from taking the last unit."
      }
    ],
    "example": {
      "code": "public class Main {\n    private int quantity;\n\n    Main(int quantity) {\n        if (quantity < 0) throw new IllegalArgumentException(\"Negative quantity\");\n        this.quantity = quantity;\n    }\n\n    boolean takeOne() {\n        if (quantity == 0) return false;\n        quantity--;\n        return true;\n    }\n\n    public static void main(String[] args) {\n        Main item = new Main(3);\n        System.out.println(item.takeOne());\n        System.out.println(item.quantity);\n    }\n}",
      "output": "true\n2"
    },
    "question": "Why can `main` print a private field here? Would a different class be able to read it directly?",
    "answer": "`main` is declared inside the same class. A separate unrelated class cannot read the private field directly. Expose a public method only if callers need that information."
  },
  "fastapi-first-route": {
    "title": "Separate the address, input conversion and response",
    "sections": [
      {
        "heading": "Match one request to a function",
        "body": "A route declares the HTTP method and URL pattern handled by a function. `@app.get('/applications/{application_id}')` registers a handler for GET on that pattern. The braces mark a segment that may vary between requests. The annotated Python argument tells FastAPI to parse that segment as an integer before calling your function."
      },
      {
        "heading": "Follow three requests",
        "body": "For `/applications/2`, routing extracts the text `2`, validation converts it to the integer 2 and the function returns a dictionary that becomes JSON. For `/applications/9`, validation still succeeds but the application cannot find that record. The explicit exception returns 404. For `/applications/nope`, the path pattern matches but validation fails before the function body runs. FastAPI's default validation response uses 422."
      },
      {
        "heading": "Debug from the boundary inward",
        "body": "Write down the exact method and path first. Then check whether the input matches its type and whether the data exists. If you accidentally declare another static route such as `/applications/latest`, define it before a potentially competing parameterized route. Decide how your API should make missing and invalid inputs distinguishable and test each response separately."
      },
      {
        "heading": "Interview follow-up",
        "body": "Use a path parameter to identify a resource and a query parameter to describe filtering or pagination. `/applications/2` identifies a single record. `/applications?status=Applied` asks for a filtered collection. A database lookup belongs after validation. When adding a real database, avoid substituting unvalidated text directly into SQL."
      }
    ],
    "example": {
      "code": "from fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nrecords = {2: {'company': 'Acme'}}\n\n@app.get('/applications/{application_id}')\ndef read_application(application_id: int):\n    if application_id not in records:\n        raise HTTPException(status_code=404, detail='Application not found')\n    return records[application_id]",
      "output": "GET /applications/2 → 200, {\"company\":\"Acme\"}\nGET /applications/9 → 404\nGET /applications/nope → 422"
    },
    "question": "Where would you validate that an ID is positive? What are the expected outcomes for 0 and a missing positive ID?",
    "answer": "Declare the positive numeric condition at input validation, for example with `Path(gt=0)`. Zero should be a validation failure. A missing positive ID passes validation and receives 404."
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
    "title": "Track which state is shared and which belongs to one worker",
    "sections": [
      {
        "heading": "Distinguish program, process and thread",
        "body": "A program is the code and related files waiting to run. A process is an instance that the operating system is managing, including an address space and resources. A thread is a sequence of execution inside a process. Each thread has its own current instruction and stack, and threads in one process typically access the same heap."
      },
      {
        "heading": "Draw a job tracker with two requests",
        "body": "Imagine two threads in one server process, each with a local variable called `request_id`. Each call frame holds its own value. If both threads receive the same reference to a shared dictionary, both can change that dictionary. Two separate server processes normally do not share that ordinary Python dictionary. They need a shared storage system or explicit interprocess communication to exchange data."
      },
      {
        "heading": "Debug stale state",
        "body": "One request creates an application and the next request cannot find it. If the application used a module-level dictionary and runs multiple worker processes, the requests may have gone to different workers. Log request and process identifiers to test the hypothesis. A common solution is a shared database with an appropriate transaction boundary."
      },
      {
        "heading": "Interview follow-up",
        "body": "Threads can make it easier to share data, but you must coordinate conflicting accesses. Processes introduce stronger isolation and usually require explicit data transfer. For a question about performance, ask whether the wait is for CPU time, I/O, or a lock. Draw the state each worker needs before choosing."
      }
    ],
    "question": "A worker is waiting for a database reply. What is the difference between waiting and ready?",
    "answer": "A waiting worker cannot continue until a condition such as I/O completion occurs. A ready worker can run but is waiting to be scheduled on a CPU."
  },
  "network-first-connection": {
    "title": "Connect two computers and isolate each failure layer",
    "sections": [
      {
        "heading": "Start with what a cable actually provides",
        "body": "An Ethernet cable provides a physical link between two Ethernet interfaces. Link indicators show that the interfaces have established a link. Ethernet frames carry data over that local link, while IP addresses help systems decide where to send IP packets. A successful link light alone does not prove the two computers have compatible IP configuration."
      },
      {
        "heading": "Build a small test network",
        "body": "On an isolated lab link, assign one computer `192.168.50.10/24` and the other `192.168.50.11/24`. Both are on the same IP subnet, so they can exchange local packets without a router. At the Ethernet layer the sender needs the peer's MAC address. For IPv4 it can use ARP on the local network to discover that address. A switch could join both computers to a broader local network."
      },
      {
        "heading": "Troubleshoot in an order that saves time",
        "body": "First check whether both interfaces report a link. Then compare their IP addresses and masks. Check for conflicting addresses. A ping failure can mean that ICMP is filtered, so test the intended service too. If that service refuses the connection, determine whether it is listening on the Ethernet address and correct port. A program listening only on `127.0.0.1` accepts connections only from its own machine."
      },
      {
        "heading": "Interview follow-up",
        "body": "For ‘two computers without Wi-Fi’, say you would use Ethernet, connect them directly or through a switch, and configure addresses in the same subnet if automatic configuration is absent. Explain why a router is only required for traffic that must leave the local subnet. Keep DNS, the default gateway and local connectivity as separate troubleshooting questions."
      }
    ],
    "question": "If `.10/24` can reach `.11/24` by IP but the name fails, what should you check first?",
    "answer": "Check how that name resolves. The IP test shows local reachability. DNS, local name configuration, or a wrong name-to-address mapping is a separate possibility."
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
    "title": "Build a form the browser and a screen reader can both understand",
    "sections": [
      {
        "heading": "Give markup a job before styling it",
        "body": "HTML gives content its structure. A label tells users the purpose of an input and associates that purpose with the control. CSS controls layout and presentation. Keeping a real form and button means the browser handles keyboard behavior such as submitting with Enter. The `for` value on the label must match the input's `id`."
      },
      {
        "heading": "Follow a form submission",
        "body": "In the example, the company input has `name='company'`. That name becomes the parameter in a normal GET form submission. Typing `Acme` yields a URL like `/applications?company=Acme`. If `name` is missing, the input can look correct but no company field is submitted. If `required` finds an empty value, the browser blocks submission and shows validation feedback."
      },
      {
        "heading": "Diagnose a layout mismatch",
        "body": "The CSS box model includes content, padding, border and margin. A 300px content box with 16px padding and 1px border on both sides occupies 334px before margins. With `box-sizing: border-box`, 300px includes its padding and border. When a card spills out on a phone, inspect the computed width and the surrounding layout before adding more breakpoints."
      },
      {
        "heading": "Interview follow-up",
        "body": "Client validation is useful for immediate feedback and keyboard users. The server still validates because clients can send requests without this form. Explain why labels and button semantics help accessibility and why placeholder text alone is insufficient. Check by navigating from the address bar using only Tab and Enter."
      }
    ],
    "example": {
      "code": "<form action=\"/applications\" method=\"get\">\n  <label for=\"company\">Company</label>\n  <input id=\"company\" name=\"company\" required>\n  <button type=\"submit\">Find applications</button>\n</form>",
      "output": "Submitting Acme navigates to /applications?company=Acme"
    },
    "question": "What changes if you remove `name` while keeping `id` and `required`?",
    "answer": "The visible label association and required validation still work, but the company field is omitted from the submitted data."
  },
  "js-values-loops": {
    "title": "Trace JavaScript values without guessing what `+` will do",
    "sections": [
      {
        "heading": "Start with where input came from",
        "body": "An input element's `.value` is text. JavaScript lets operators coerce, which means automatically convert, some input values. With `+`, a string operand can produce concatenation. A result of `'51'` after adding one to an input of `'5'` comes from that rule, even if the input visually looks numeric."
      },
      {
        "heading": "Dry run before changing the code",
        "body": "The first print combines a string with an integer and logs `'51'`. `Number(raw)` explicitly converts `'5'` to the number 5. Then the loop adds that number twice to `count`: after the first iteration count is 5, after the second it is 10. `const` keeps you from rebinding the name `raw`. It does not make an array or object immutable."
      },
      {
        "heading": "Find a misleading numeric conversion",
        "body": "`Number('')` yields 0 and `Number('abc')` yields `NaN`. If an empty application count is invalid, check trimmed text for emptiness before converting. Then check the number against your accepted range and integer rules. `NaN === NaN` is false, so use `Number.isNaN` when you specifically need to detect that value."
      },
      {
        "heading": "Interview follow-up",
        "body": "`===` compares without loose equality coercion. Explain that choosing it does not prevent `+` from coercing values elsewhere. Normalize once at the boundary and keep a stable type in the rest of your logic. When scanning an array in order, `for...of` gives values; `for...in` iterates enumerable property names and is usually inappropriate for this task."
      }
    ],
    "example": {
      "code": "const raw = '5';\nconsole.log(raw + 1);\nlet count = 0;\nfor (const value of [Number(raw), Number(raw)]) {\n  count += value;\n}\nconsole.log(count);",
      "output": "51\n10"
    },
    "question": "How do `const results = []` and `results.push('Applied')` work together?",
    "answer": "The name cannot be reassigned. The array object it refers to remains mutable, so adding an element works."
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
    "title": "Put the permission check where the decision is enforced",
    "sections": [
      {
        "heading": "Distinguish identity and permission",
        "body": "Authentication establishes who is making a request. Authorization asks whether that identity can perform a particular action on a particular record. An owner may be allowed to see their application, while another signed-in user may be blocked. Checking only that an identity exists cannot enforce ownership."
      },
      {
        "heading": "Trace the policy in a safe fixture",
        "body": "In a test fixture, Alice owns application 10. Her authenticated request is allowed to read it. Bob has a valid identity but no relationship to application 10. The application must apply the policy at the server, before returning the record. A user interface can hide unavailable actions to improve usability, but it cannot make server-side authorization decisions."
      },
      {
        "heading": "Choose test cases from the policy",
        "body": "Write a table with anonymous, owner, unrelated user and administrator as rows, then read and update as columns. For each cell, write what the business requires. Test that an unrelated user cannot read the record and that a failed update leaves the record unchanged. Use your own fixture and compare the result against the intended policy."
      },
      {
        "heading": "Interview follow-up",
        "body": "A 401 generally means acceptable authentication credentials were missing. A 403 signals that the server refuses the action. Some applications deliberately return 404 where revealing a private record's existence would be inappropriate. The response policy and logs should be consistent, and your implementation should still enforce the decision before accessing or changing protected data."
      }
    ],
    "question": "A dashboard hides the delete button for non-owners. Which test verifies that the actual permission rule holds?",
    "answer": "Use a test identity without delete permission against a fixture it does not own and assert that the server denies the action and the record is still present."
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
    "title": "Design a function the caller can reuse and test",
    "sections": [
      {
        "heading": "Separate calculation from interaction",
        "body": "A function names a job and lists the inputs it needs. A parameter is the name written in the definition. An argument is the value supplied by a call. For a discount calculation, the caller should pass an amount and a rate, then receive the result. The caller decides whether to print, store or reuse it. Keeping input and output outside the calculation makes tests deterministic."
      },
      {
        "heading": "Follow defaults and keyword arguments",
        "body": "`net(200)` creates a new call with amount 200 and the default rate 0.10. The expression evaluates to 180.0 and returns control to the caller. `net(200, rate=0)` assigns zero to `rate` for this call only. Keyword arguments tell the reader what a bare number means without forcing them to remember the parameter order."
      },
      {
        "heading": "Debug a mutable default",
        "body": "Default expressions are evaluated when Python defines the function. A default `history=[]` can therefore retain entries across calls. That surprises callers who expect a fresh list. When a list should be created each time, use `history=None` and create the list inside when the parameter is `None`. Test by calling the function twice without passing a history."
      },
      {
        "heading": "Interview follow-up",
        "body": "If a function appends to a list it received, the caller can see the mutation because both names point to the same list. If the function only reassigns its local parameter to a new list, the caller's name is unaffected. Explain which behavior your function promises and verify both mutation and return value when testing."
      }
    ],
    "example": {
      "code": "def net(amount, rate=0.10):\n    return amount * (1 - rate)\n\nprint(net(200))\nprint(net(200, rate=0))",
      "output": "180.0\n200"
    },
    "question": "What does a function return when execution reaches its end without an explicit return? How could you test this?",
    "answer": "It returns `None`. Call it and assert that its returned value is `None`. If it prints something as well, the printed text is a separate observable effect."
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
  }
};
