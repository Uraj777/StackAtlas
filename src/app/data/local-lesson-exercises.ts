export interface LocalLessonExercise {
  title: string;
  name: string;
  command: string;
  code: string;
}

export const LOCAL_LESSONS: Record<string, LocalLessonExercise> = {
  "java-first-program": {
    "name": "Main.java",
    "command": "java Main.java",
    "code": "class Main {\n    static String greeting(String name) {\n        // Replace this with the expected greeting.\n        return \"\";\n    }\n\n    static void expect(boolean condition, String message) {\n        if (!condition) throw new AssertionError(message);\n    }\n\n    public static void main(String[] args) {\n        expect(greeting(\"Ava\").equals(\"Hello, Ava\"), \"Named greeting\");\n        expect(greeting(\"\").equals(\"Hello, \"), \"Empty name\");\n        System.out.println(\"All checks passed\");\n    }\n}\n",
    "title": "Write and run your first Java method"
  },
  "java-conditions-arrays": {
    "name": "Main.java",
    "command": "java Main.java",
    "code": "class Main {\n    static int countPassing(int[] marks) {\n        // Return the number of marks greater than or equal to 60.\n        return 0;\n    }\n\n    static void expect(boolean condition, String message) {\n        if (!condition) throw new AssertionError(message);\n    }\n\n    public static void main(String[] args) {\n        expect(countPassing(new int[] {59, 60, 80}) == 2, \"Threshold and mixed marks\");\n        expect(countPassing(new int[] {}) == 0, \"Empty array\");\n        System.out.println(\"All checks passed\");\n    }\n}\n",
    "title": "Count passing marks"
  },
  "java-first-classes": {
    "name": "Main.java",
    "command": "java Main.java",
    "code": "class Main {\n    static class Task {\n        boolean done;\n\n        void complete() {\n            // Mark this instance done.\n        }\n    }\n\n    static void expect(boolean condition, String message) {\n        if (!condition) throw new AssertionError(message);\n    }\n\n    public static void main(String[] args) {\n        var first = new Task();\n        var second = new Task();\n        expect(!first.done, \"A new task is incomplete\");\n        first.complete();\n        expect(first.done && !second.done, \"Only the first task should change\");\n        System.out.println(\"All checks passed\");\n    }\n}\n",
    "title": "Make independent Task objects"
  },
  "java-methods-strings": {
    "name": "Main.java",
    "command": "java Main.java",
    "code": "class Main {\n    static boolean isOpen(String status) {\n        return false;\n    }\n\n    static void expect(boolean condition, String message) {\n        if (!condition) throw new AssertionError(message);\n    }\n\n    public static void main(String[] args) {\n        expect(isOpen(new String(\"OPEN\")), \"Compare contents\");\n        expect(!isOpen(\"CLOSED\"), \"Closed status\");\n        expect(!isOpen(null), \"Null input\");\n        System.out.println(\"All checks passed\");\n    }\n}\n",
    "title": "Check a string safely"
  },
  "java-first-collections": {
    "name": "Main.java",
    "command": "java Main.java",
    "code": "class Main {\n    static java.util.Map<String, Integer> counts(String[] titles) {\n        return java.util.Map.of();\n    }\n\n    static void expect(boolean condition, String message) {\n        if (!condition) throw new AssertionError(message);\n    }\n\n    public static void main(String[] args) {\n        expect(counts(new String[] {\"Dune\", \"Emma\", \"Dune\"})\n            .equals(java.util.Map.of(\"Dune\", 2, \"Emma\", 1)), \"Repeated titles\");\n        expect(counts(new String[0]).isEmpty(), \"Empty input\");\n        System.out.println(\"All checks passed\");\n    }\n}\n",
    "title": "Count book titles with a map"
  },
  "fastapi-first-route": {
    "title": "Verify a FastAPI endpoint",
    "name": "check_api.py",
    "command": "python -m pip install fastapi httpx\npython check_api.py",
    "code": "from fastapi import FastAPI\nfrom fastapi.testclient import TestClient\n\napp = FastAPI()\n\n@app.get(\"/applications/{application_id}\")\ndef application(application_id: int):\n    # Return the validated ID under the key \"id\".\n    return {}\n\nclient = TestClient(app)\nassert client.get(\"/applications/3\").json() == {\"id\": 3}\nassert client.get(\"/applications/abc\").status_code == 422\nprint(\"All checks passed\")\n"
  },
  "flask-first-route": {
    "title": "Verify a Flask endpoint",
    "name": "check_api.py",
    "command": "python -m pip install flask\npython check_api.py",
    "code": "from flask import Flask\n\napp = Flask(__name__)\n\n@app.get(\"/items/<int:item_id>\")\ndef item(item_id):\n    # Return the matched ID under the key \"id\".\n    return {}\n\nwith app.test_client() as client:\n    assert client.get(\"/items/7\").get_json() == {\"id\": 7}\n    assert client.get(\"/items/abc\").status_code == 404\nprint(\"All checks passed\")\n"
  }
};
