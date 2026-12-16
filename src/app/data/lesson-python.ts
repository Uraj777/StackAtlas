import type { PythonExercise } from './python-exercises';

export const LESSON_PYTHON: Record<string, PythonExercise> = {
  "python-first-program": {
    "starter": "def show_tracker():\n    pass",
    "cases": [
      {
        "expression": "captured(show_tracker)",
        "expected": "'Job tracker\\nReady\\n'"
      },
      {
        "expression": "show_tracker()",
        "expected": "None"
      }
    ]
  },
  "python-variables-input": {
    "starter": "def increment_count(raw):\n    pass",
    "cases": [
      {
        "expression": "increment_count('12')",
        "expected": "13"
      },
      {
        "expression": "increment_count('0')",
        "expected": "1"
      },
      {
        "expression": "increment_count('-2')",
        "expected": "-1"
      }
    ]
  },
  "python-decisions": {
    "starter": "def screening_status(score):\n    pass",
    "cases": [
      {
        "expression": "screening_status(59)",
        "expected": "'Review'"
      },
      {
        "expression": "screening_status(60)",
        "expected": "'Shortlisted'"
      },
      {
        "expression": "screening_status(78)",
        "expected": "'Shortlisted'"
      }
    ]
  },
  "python-loops-collections": {
    "starter": "def count_applied(statuses):\n    pass",
    "cases": [
      {
        "expression": "count_applied(['Applied','Offer','Applied'])",
        "expected": "2"
      },
      {
        "expression": "count_applied([])",
        "expected": "0"
      },
      {
        "expression": "count_applied(['Offer','Closed'])",
        "expected": "0"
      }
    ]
  },
  "python-functions": {
    "starter": "def remaining(total, done):\n    pass",
    "cases": [
      {
        "expression": "remaining(10,4)",
        "expected": "6"
      },
      {
        "expression": "remaining(5,5)",
        "expected": "0"
      },
      {
        "expression": "remaining(4,6)",
        "expected": "-2"
      }
    ]
  },
  "python-files-tracker": {
    "starter": "import json\n\ndef save_and_load(path, jobs):\n    pass",
    "cases": [
      {
        "expression": "roundtrip(save_and_load, [])",
        "expected": "[]"
      },
      {
        "expression": "roundtrip(save_and_load, [{'company':'Acme','status':'Applied'}])",
        "expected": "[{'company':'Acme','status':'Applied'}]"
      }
    ]
  },
  "python-first-class": {
    "starter": "class Task:\n    pass",
    "cases": [
      {
        "expression": "Task('Apply').title",
        "expected": "'Apply'"
      },
      {
        "expression": "Task('Apply').done",
        "expected": "False"
      },
      {
        "expression": "complete_only_one(Task)",
        "expected": "(True, False)"
      }
    ]
  },
  "python-first-tests": {
    "starter": "def check_cap(cap_mark):\n    pass",
    "cases": [
      {
        "expression": "check_cap(lambda mark: min(mark, 100))",
        "expected": "None"
      },
      {
        "expression": "rejects(check_cap, lambda mark: 100)",
        "expected": "True"
      },
      {
        "expression": "rejects(check_cap, lambda mark: mark)",
        "expected": "True"
      }
    ]
  },
  "dsa-first-complexity": {
    "starter": "def has_duplicate(values):\n    pass",
    "cases": [
      {
        "expression": "has_duplicate([4,2,4])",
        "expected": "True"
      },
      {
        "expression": "has_duplicate([])",
        "expected": "False"
      },
      {
        "expression": "has_duplicate([1,2,3])",
        "expected": "False"
      }
    ]
  },
  "ml-confusion-matrix-basics": {
    "starter": "def precision(tp, fp):\n    pass",
    "cases": [
      {
        "expression": "precision(8, 2)",
        "expected": "0.8"
      },
      {
        "expression": "precision(0, 0)",
        "expected": "0.0"
      },
      {
        "expression": "precision(3, 0)",
        "expected": "1.0"
      }
    ]
  },
  "security-test-record-ownership": {
    "starter": "def can_read(user_id, owner_id):\n    pass",
    "cases": [
      {
        "expression": "can_read(3, 3)",
        "expected": "True"
      },
      {
        "expression": "can_read(4, 3)",
        "expected": "False"
      },
      {
        "expression": "can_read(None, None)",
        "expected": "False"
      }
    ]
  },
  "network-ip-ports": {
    "starter": "from urllib.parse import urlsplit\n\ndef target_port(url):\n    pass",
    "cases": [
      {
        "expression": "target_port('https://example.org:8443/books')",
        "expected": "8443"
      },
      {
        "expression": "target_port('https://example.org/books')",
        "expected": "443"
      },
      {
        "expression": "target_port('http://127.0.0.1/jobs')",
        "expected": "80"
      }
    ]
  }
};

export const LESSON_PYTHON_FIXTURE = `
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory

def captured(function):
    output = StringIO()
    with redirect_stdout(output):
        function()
    return output.getvalue()

def roundtrip(function, jobs):
    import json
    with TemporaryDirectory() as directory:
        path = Path(directory) / 'jobs.json'
        result = function(path, jobs)
        assert json.loads(path.read_text(encoding='utf-8')) == jobs
        return result

def complete_only_one(task_class):
    first = task_class('first')
    second = task_class('second')
    first.complete()
    return first.done, second.done

def rejects(check, implementation):
    try:
        check(implementation)
    except AssertionError:
        return True
    return False
`;
