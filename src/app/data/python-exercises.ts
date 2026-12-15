export interface PythonCase { expression: string; expected: string; }
export interface PythonExercise { starter: string; cases: PythonCase[]; }
export const PYTHON_FIXTURE = "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val, self.next = val, next\n\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\nclass Node:\n    def __init__(self, val=0, neighbors=None):\n        self.val = val\n        self.neighbors = [] if neighbors is None else neighbors\n\ndef linked(items):\n    head = None\n    for item in reversed(items):\n        head = ListNode(item, head)\n    return head\n\ndef values(head):\n    result = []\n    while head:\n        if len(result) >= 100:\n            raise ValueError(\"Linked list exceeds fixture length or contains a cycle\")\n        result.append(head.val)\n        head = head.next\n    return result\n\ndef cycle(items):\n    head = linked(items)\n    tail = head\n    while tail.next:\n        tail = tail.next\n    tail.next = head\n    return head\n\ndef shape(node):\n    return (node.val, shape(node.left), shape(node.right)) if node else None\n\ndef mutate(function, value):\n    function(value)\n    return value\n\ndef operate(obj, calls):\n    return [getattr(obj, name)(*args) for name, *args in calls]\n\ndef cache(spec):\n    capacity, calls = spec\n    return operate(LRUCache(capacity), calls)\n\ndef graph_pair():\n    a, b = Node(1), Node(2)\n    a.neighbors.append(b)\n    b.neighbors.append(a)\n    return a\n\ndef check_clone(function, original):\n    node = function(original)\n    if original is None:\n        return node is None\n    return (node is not original and node.val == 1\n            and len(node.neighbors) == 1 and node.neighbors[0] is not original.neighbors[0]\n            and node.neighbors[0].val == 2 and node.neighbors[0].neighbors == [node])\n";
export const PYTHON_EXERCISES: Record<string, PythonExercise> = {
  "dsa-t1-01": {
    "starter": "def two_sum(nums: list[int], target: int) -> list[int]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "two_sum([2,7,11,15], 9)",
        "expected": "[0,1]"
      },
      {
        "expression": "two_sum([-4,3,3], 6)",
        "expected": "[1,2]"
      }
    ]
  },
  "dsa-t1-02": {
    "starter": "def contains_duplicate(nums: list[int]) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "contains_duplicate([1,2,1])",
        "expected": "True"
      },
      {
        "expression": "contains_duplicate([])",
        "expected": "False"
      }
    ]
  },
  "dsa-t1-03": {
    "starter": "def is_anagram(s: str, t: str) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "is_anagram(\"listen\",\"silent\")",
        "expected": "True"
      },
      {
        "expression": "is_anagram(\"aab\",\"abb\")",
        "expected": "False"
      }
    ]
  },
  "dsa-t1-04": {
    "starter": "def max_profit(prices: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "max_profit([7,1,5,3,6,4])",
        "expected": "5"
      },
      {
        "expression": "max_profit([5,4,3])",
        "expected": "0"
      }
    ]
  },
  "dsa-t1-05": {
    "starter": "def is_palindrome(s: str) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "is_palindrome(\"A man, a plan, a canal: Panama\")",
        "expected": "True"
      },
      {
        "expression": "is_palindrome(\"race a car\")",
        "expected": "False"
      }
    ]
  },
  "dsa-t1-06": {
    "starter": "def is_valid(s: str) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "is_valid(\"([])\")",
        "expected": "True"
      },
      {
        "expression": "is_valid(\"([)]\")",
        "expected": "False"
      }
    ]
  },
  "dsa-t1-07": {
    "starter": "def binary_search(nums: list[int], target: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "binary_search([-2,0,4], 4)",
        "expected": "2"
      },
      {
        "expression": "binary_search([], 4)",
        "expected": "-1"
      }
    ]
  },
  "dsa-t1-08": {
    "starter": "def max_subarray(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "max_subarray([-3,-1,-5])",
        "expected": "-1"
      },
      {
        "expression": "max_subarray([-2,1,-3,4,-1,2,1,-5,4])",
        "expected": "6"
      }
    ]
  },
  "dsa-t1-09": {
    "starter": "def reverse_list(head):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "values(reverse_list(linked([1,2,3])))",
        "expected": "[3,2,1]"
      },
      {
        "expression": "values(reverse_list(None))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t1-10": {
    "starter": "def merge_two_lists(l1, l2):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "values(merge_two_lists(linked([1,3]), linked([1,2])))",
        "expected": "[1,1,2,3]"
      },
      {
        "expression": "values(merge_two_lists(None, None))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t1-11": {
    "starter": "def has_cycle(head) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "has_cycle(cycle([1,2,3]))",
        "expected": "True"
      },
      {
        "expression": "has_cycle(linked([1]))",
        "expected": "False"
      }
    ]
  },
  "dsa-t1-12": {
    "starter": "def invert_tree(root):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "shape(invert_tree(TreeNode(1, TreeNode(2), TreeNode(3))))",
        "expected": "(1, (3,None,None), (2,None,None))"
      },
      {
        "expression": "shape(invert_tree(None))",
        "expected": "None"
      }
    ]
  },
  "dsa-t1-13": {
    "starter": "def max_depth(root) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "max_depth(TreeNode(1,TreeNode(2)))",
        "expected": "2"
      },
      {
        "expression": "max_depth(None)",
        "expected": "0"
      }
    ]
  },
  "dsa-t1-14": {
    "starter": "def is_same_tree(p, q) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "is_same_tree(TreeNode(1),TreeNode(1))",
        "expected": "True"
      },
      {
        "expression": "is_same_tree(TreeNode(1),TreeNode(2))",
        "expected": "False"
      }
    ]
  },
  "dsa-t1-15": {
    "starter": "def climb_stairs(n: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "climb_stairs(2)",
        "expected": "2"
      },
      {
        "expression": "climb_stairs(5)",
        "expected": "8"
      }
    ]
  },
  "dsa-t1-16": {
    "starter": "def missing_number(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "missing_number([3,0,1])",
        "expected": "2"
      },
      {
        "expression": "missing_number([0])",
        "expected": "1"
      }
    ]
  },
  "dsa-t1-17": {
    "starter": "def move_zeroes(nums: list[int]) -> None:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "mutate(move_zeroes, [0,1,0,3,12])",
        "expected": "[1,3,12,0,0]"
      },
      {
        "expression": "mutate(move_zeroes, [0])",
        "expected": "[0]"
      }
    ]
  },
  "dsa-t1-18": {
    "starter": "def majority_element(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "majority_element([2,2,1,2])",
        "expected": "2"
      },
      {
        "expression": "majority_element([5])",
        "expected": "5"
      }
    ]
  },
  "dsa-t1-19": {
    "starter": "def group_anagrams(strs: list[str]) -> list[list[str]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "sorted(sorted(g) for g in group_anagrams([\"eat\",\"tea\",\"bat\"]))",
        "expected": "[[\"bat\"],[\"eat\",\"tea\"]]"
      },
      {
        "expression": "sorted(sorted(g) for g in group_anagrams([]))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t1-20": {
    "starter": "def two_sum_sorted(nums: list[int], target: int) -> list[int]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "two_sum_sorted([2,7,11,15], 9)",
        "expected": "[1,2]"
      },
      {
        "expression": "two_sum_sorted([-1,0], -1)",
        "expected": "[1,2]"
      }
    ]
  },
  "dsa-t1-21": {
    "starter": "def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "merge_intervals([[1,3],[2,6],[8,10]])",
        "expected": "[[1,6],[8,10]]"
      },
      {
        "expression": "merge_intervals([[1,4],[4,5]])",
        "expected": "[[1,5]]"
      }
    ]
  },
  "dsa-t1-22": {
    "starter": "def product_except_self(nums: list[int]) -> list[int]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "product_except_self([1,2,3,4])",
        "expected": "[24,12,8,6]"
      },
      {
        "expression": "product_except_self([0,2,0])",
        "expected": "[0,0,0]"
      }
    ]
  },
  "dsa-t1-23": {
    "starter": "def length_of_longest_substring(s: str) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "length_of_longest_substring(\"abcabcbb\")",
        "expected": "3"
      },
      {
        "expression": "length_of_longest_substring(\"abba\")",
        "expected": "2"
      }
    ]
  },
  "dsa-t1-24": {
    "starter": "def num_islands(grid: list[list[str]]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "num_islands([list(\"110\"),list(\"001\")])",
        "expected": "2"
      },
      {
        "expression": "num_islands([list(\"000\")])",
        "expected": "0"
      }
    ]
  },
  "dsa-t1-25": {
    "starter": "class MyQueue:\n    # Implement push, pop, peek and empty\n    pass",
    "cases": [
      {
        "expression": "operate(MyQueue(), [(\"push\",1),(\"push\",2),(\"peek\",),(\"pop\",),(\"empty\",)])",
        "expected": "[None,None,1,1,False]"
      },
      {
        "expression": "operate(MyQueue(), [(\"empty\",)])",
        "expected": "[True]"
      }
    ]
  },
  "dsa-t2-26": {
    "starter": "def three_sum(nums: list[int]) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "sorted(sorted(g) for g in three_sum([-1,0,1,2,-1,-4]))",
        "expected": "[[-1,-1,2],[-1,0,1]]"
      },
      {
        "expression": "sorted(sorted(g) for g in three_sum([1,2,3]))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t2-27": {
    "starter": "def max_area(height: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "max_area([1,8,6,2,5,4,8,3,7])",
        "expected": "49"
      },
      {
        "expression": "max_area([1,1])",
        "expected": "1"
      }
    ]
  },
  "dsa-t2-28": {
    "starter": "def top_k_frequent(nums: list[int], k: int) -> list[int]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "sorted(top_k_frequent([1,1,1,2,2,3], 2))",
        "expected": "[1,2]"
      },
      {
        "expression": "sorted(top_k_frequent([1], 1))",
        "expected": "[1]"
      }
    ]
  },
  "dsa-t2-29": {
    "starter": "def longest_consecutive(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "longest_consecutive([100,4,200,1,3,2])",
        "expected": "4"
      },
      {
        "expression": "longest_consecutive([])",
        "expected": "0"
      }
    ]
  },
  "dsa-t2-30": {
    "starter": "def character_replacement(s: str, k: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "character_replacement(\"AABABBA\", 1)",
        "expected": "4"
      },
      {
        "expression": "character_replacement(\"ABAB\", 2)",
        "expected": "4"
      }
    ]
  },
  "dsa-t2-31": {
    "starter": "class MinStack:\n    # Implement push, pop, top and get_min\n    pass",
    "cases": [
      {
        "expression": "operate(MinStack(), [(\"push\",-2),(\"push\",0),(\"push\",-3),(\"get_min\",),(\"pop\",),(\"top\",),(\"get_min\",)])",
        "expected": "[None,None,None,-3,None,0,-2]"
      },
      {
        "expression": "operate(MinStack(), [(\"push\",3),(\"get_min\",)])",
        "expected": "[None,3]"
      }
    ]
  },
  "dsa-t2-32": {
    "starter": "def daily_temperatures(temps: list[int]) -> list[int]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "daily_temperatures([73,74,75,71,69,72,76,73])",
        "expected": "[1,1,4,2,1,1,0,0]"
      },
      {
        "expression": "daily_temperatures([80,70])",
        "expected": "[0,0]"
      }
    ]
  },
  "dsa-t2-33": {
    "starter": "def find_min(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "find_min([4,5,1,2,3])",
        "expected": "1"
      },
      {
        "expression": "find_min([1])",
        "expected": "1"
      }
    ]
  },
  "dsa-t2-34": {
    "starter": "def search_rotated(nums: list[int], target: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "search_rotated([4,5,6,7,0,1,2], 0)",
        "expected": "4"
      },
      {
        "expression": "search_rotated([1],0)",
        "expected": "-1"
      }
    ]
  },
  "dsa-t2-35": {
    "starter": "def min_eating_speed(piles: list[int], h: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "min_eating_speed([3,6,7,11],8)",
        "expected": "4"
      },
      {
        "expression": "min_eating_speed([5],5)",
        "expected": "1"
      }
    ]
  },
  "dsa-t2-36": {
    "starter": "def remove_nth_from_end(head, n: int):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "values(remove_nth_from_end(linked([1,2,3]), 2))",
        "expected": "[1,3]"
      },
      {
        "expression": "values(remove_nth_from_end(linked([1]),1))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t2-37": {
    "starter": "def reorder_list(head) -> None:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "values(mutate(reorder_list, linked([1,2,3,4])))",
        "expected": "[1,4,2,3]"
      },
      {
        "expression": "values(mutate(reorder_list, linked([1,2,3])))",
        "expected": "[1,3,2]"
      }
    ]
  },
  "dsa-t2-38": {
    "starter": "def level_order(root) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "level_order(TreeNode(1,TreeNode(2),TreeNode(3)))",
        "expected": "[[1],[2,3]]"
      },
      {
        "expression": "level_order(None)",
        "expected": "[]"
      }
    ]
  },
  "dsa-t2-39": {
    "starter": "def is_valid_bst(root, lo=float('-inf'), hi=float('inf')) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "is_valid_bst(TreeNode(2,TreeNode(1),TreeNode(3)))",
        "expected": "True"
      },
      {
        "expression": "is_valid_bst(TreeNode(2,TreeNode(2)))",
        "expected": "False"
      }
    ]
  },
  "dsa-t2-40": {
    "starter": "def lca_bst(root, p, q):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "lca_bst(TreeNode(2,TreeNode(1),TreeNode(3)), TreeNode(1),TreeNode(3)).val",
        "expected": "2"
      },
      {
        "expression": "lca_bst(TreeNode(5,TreeNode(3,TreeNode(1))),TreeNode(1),TreeNode(3)).val",
        "expected": "3"
      }
    ]
  },
  "dsa-t2-41": {
    "starter": "def kth_smallest(root, k: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "kth_smallest(TreeNode(2,TreeNode(1),TreeNode(3)), 2)",
        "expected": "2"
      },
      {
        "expression": "kth_smallest(TreeNode(7),1)",
        "expected": "7"
      }
    ]
  },
  "dsa-t2-42": {
    "starter": "def is_subtree(root, sub_root) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "is_subtree(TreeNode(2,TreeNode(1)),TreeNode(1))",
        "expected": "True"
      },
      {
        "expression": "is_subtree(TreeNode(2),TreeNode(5))",
        "expected": "False"
      }
    ]
  },
  "dsa-t2-43": {
    "starter": "def find_kth_largest(nums: list[int], k: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "find_kth_largest([3,2,1,5,6,4], 2)",
        "expected": "5"
      },
      {
        "expression": "find_kth_largest([2,2,1],2)",
        "expected": "2"
      }
    ]
  },
  "dsa-t2-44": {
    "starter": "def combination_sum(candidates: list[int], target: int) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "sorted(sorted(g) for g in combination_sum([2,3,6,7],7))",
        "expected": "[[2,2,3],[7]]"
      },
      {
        "expression": "sorted(sorted(g) for g in combination_sum([3],2))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t2-45": {
    "starter": "def subsets(nums: list[int]) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "sorted(sorted(g) for g in subsets([1,2]))",
        "expected": "[[],[1],[1,2],[2]]"
      },
      {
        "expression": "sorted(sorted(g) for g in subsets([]))",
        "expected": "[[]]"
      }
    ]
  },
  "dsa-t2-46": {
    "starter": "def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "can_finish(2, [[1,0]])",
        "expected": "True"
      },
      {
        "expression": "can_finish(2,[[1,0],[0,1]])",
        "expected": "False"
      }
    ]
  },
  "dsa-t2-47": {
    "starter": "def clone_graph(node):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "check_clone(clone_graph, graph_pair())",
        "expected": "True"
      },
      {
        "expression": "check_clone(clone_graph, None)",
        "expected": "True"
      }
    ]
  },
  "dsa-t2-48": {
    "starter": "def rob(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "rob([2,7,9,3,1])",
        "expected": "12"
      },
      {
        "expression": "rob([2])",
        "expected": "2"
      }
    ]
  },
  "dsa-t2-49": {
    "starter": "def coin_change(coins: list[int], amount: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "coin_change([1,2,5],11)",
        "expected": "3"
      },
      {
        "expression": "coin_change([2],3)",
        "expected": "-1"
      }
    ]
  },
  "dsa-t2-50": {
    "starter": "def can_jump(nums: list[int]) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "can_jump([2,3,1,1,4])",
        "expected": "True"
      },
      {
        "expression": "can_jump([3,2,1,0,4])",
        "expected": "False"
      }
    ]
  },
  "dsa-t3-51": {
    "starter": "class LRUCache:\n    # Implement __init__, get and put\n    pass",
    "cases": [
      {
        "expression": "cache((2, [(\"put\",1,1),(\"put\",2,2),(\"get\",1),(\"put\",3,3),(\"get\",2)]))",
        "expected": "[None,None,1,None,-1]"
      },
      {
        "expression": "cache((1, [(\"put\",1,1),(\"put\",1,2),(\"get\",1)]))",
        "expected": "[None,None,2]"
      }
    ]
  },
  "dsa-t3-52": {
    "starter": "def min_window(s: str, t: str) -> str:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "min_window(\"ADOBECODEBANC\",\"ABC\")",
        "expected": "\"BANC\""
      },
      {
        "expression": "min_window(\"a\",\"aa\")",
        "expected": "\"\""
      }
    ]
  },
  "dsa-t3-53": {
    "starter": "def trap(h: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "trap([0,1,0,2,1,0,1,3,2,1,2,1])",
        "expected": "6"
      },
      {
        "expression": "trap([3,2,1])",
        "expected": "0"
      }
    ]
  },
  "dsa-t3-54": {
    "starter": "def merge_k_lists(lists):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "values(merge_k_lists([linked([1,4,5]),linked([1,3,4]),linked([2,6])]))",
        "expected": "[1,1,2,3,4,4,5,6]"
      },
      {
        "expression": "values(merge_k_lists([]))",
        "expected": "[]"
      }
    ]
  },
  "dsa-t3-55": {
    "starter": "class MedianFinder:\n    # Implement add_num and find_median\n    pass",
    "cases": [
      {
        "expression": "operate(MedianFinder(), [(\"add_num\",1),(\"add_num\",2),(\"find_median\",)])",
        "expected": "[None,None,1.5]"
      },
      {
        "expression": "operate(MedianFinder(), [(\"add_num\",3),(\"find_median\",)])",
        "expected": "[None,3]"
      }
    ]
  },
  "dsa-t3-56": {
    "starter": "class Trie:\n    # Implement insert and search\n    pass",
    "cases": [
      {
        "expression": "operate(Trie(), [(\"insert\",\"apple\"),(\"search\",\"apple\"),(\"search\",\"app\")])",
        "expected": "[None,True,False]"
      },
      {
        "expression": "operate(Trie(), [(\"search\",\"a\")])",
        "expected": "[False]"
      }
    ]
  },
  "dsa-t3-57": {
    "starter": "def exist(board: list[list[str]], word: str) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "exist([list(\"AB\"),list(\"CD\")], \"ABD\")",
        "expected": "True"
      },
      {
        "expression": "exist([list(\"AB\")], \"ABA\")",
        "expected": "False"
      }
    ]
  },
  "dsa-t3-58": {
    "starter": "def build_tree(preorder: list[int], inorder: list[int]):\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "shape(build_tree([3,9,20,15,7],[9,3,15,20,7]))",
        "expected": "(3,(9,None,None),(20,(15,None,None),(7,None,None)))"
      },
      {
        "expression": "shape(build_tree([1],[1]))",
        "expected": "(1,None,None)"
      }
    ]
  },
  "dsa-t3-59": {
    "starter": "def max_path_sum(root) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "max_path_sum(TreeNode(-10,TreeNode(9),TreeNode(20,TreeNode(15),TreeNode(7))))",
        "expected": "42"
      },
      {
        "expression": "max_path_sum(TreeNode(-3))",
        "expected": "-3"
      }
    ]
  },
  "dsa-t3-60": {
    "starter": "def serialize(root):\n    pass\n\ndef deserialize(data):\n    pass",
    "cases": [
      {
        "expression": "shape(deserialize(serialize(TreeNode(1,TreeNode(-2)))))",
        "expected": "(1,(-2,None,None),None)"
      },
      {
        "expression": "shape(deserialize(serialize(None)))",
        "expected": "None"
      }
    ]
  },
  "dsa-t3-61": {
    "starter": "def length_of_lis(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "length_of_lis([10,9,2,5,3,7,101,18])",
        "expected": "4"
      },
      {
        "expression": "length_of_lis([7,7])",
        "expected": "1"
      }
    ]
  },
  "dsa-t3-62": {
    "starter": "def lcs(a: str, b: str) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "lcs(\"abcde\",\"ace\")",
        "expected": "3"
      },
      {
        "expression": "lcs(\"abc\",\"def\")",
        "expected": "0"
      }
    ]
  },
  "dsa-t3-63": {
    "starter": "def word_break(s: str, word_dict: list[str]) -> bool:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "word_break(\"leetcode\",[\"leet\",\"code\"])",
        "expected": "True"
      },
      {
        "expression": "word_break(\"catsandog\",[\"cats\",\"dog\",\"sand\",\"and\",\"cat\"])",
        "expected": "False"
      }
    ]
  },
  "dsa-t3-64": {
    "starter": "def unique_paths(m: int, n: int) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "unique_paths(3,7)",
        "expected": "28"
      },
      {
        "expression": "unique_paths(1,1)",
        "expected": "1"
      }
    ]
  },
  "dsa-t3-65": {
    "starter": "def num_decodings(s: str) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "num_decodings(\"226\")",
        "expected": "3"
      },
      {
        "expression": "num_decodings(\"06\")",
        "expected": "0"
      }
    ]
  },
  "dsa-t3-66": {
    "starter": "def max_product(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "max_product([2,3,-2,4])",
        "expected": "6"
      },
      {
        "expression": "max_product([-2,0,-1])",
        "expected": "0"
      }
    ]
  },
  "dsa-t3-67": {
    "starter": "def rob_circular(nums: list[int]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "rob_circular([2,3,2])",
        "expected": "3"
      },
      {
        "expression": "rob_circular([1,2,3,1])",
        "expected": "4"
      }
    ]
  },
  "dsa-t3-68": {
    "starter": "def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "sorted(list(x) for x in pacific_atlantic([[1,2],[4,3]]))",
        "expected": "[[0,1],[1,0],[1,1]]"
      },
      {
        "expression": "sorted(list(x) for x in pacific_atlantic([[5]]))",
        "expected": "[[0,0]]"
      }
    ]
  },
  "dsa-t3-69": {
    "starter": "def oranges_rotting(grid: list[list[int]]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "oranges_rotting([[2,1,1],[1,1,0],[0,1,1]])",
        "expected": "4"
      },
      {
        "expression": "oranges_rotting([[2,0,1]])",
        "expected": "-1"
      }
    ]
  },
  "dsa-t3-70": {
    "starter": "def erase_overlap_intervals(intervals: list[list[int]]) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "erase_overlap_intervals([[1,2],[2,3],[3,4],[1,3]])",
        "expected": "1"
      },
      {
        "expression": "erase_overlap_intervals([[1,2]])",
        "expected": "0"
      }
    ]
  },
  "dsa-t3-71": {
    "starter": "def insert_interval(intervals: list[list[int]], new_iv: list[int]) -> list[list[int]]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "insert_interval([[1,3],[6,9]], [2,5])",
        "expected": "[[1,5],[6,9]]"
      },
      {
        "expression": "insert_interval([], [2,5])",
        "expected": "[[2,5]]"
      }
    ]
  },
  "dsa-t3-72": {
    "starter": "def rotate_image(matrix: list[list[int]]) -> None:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "mutate(rotate_image, [[1,2],[3,4]])",
        "expected": "[[3,1],[4,2]]"
      },
      {
        "expression": "mutate(rotate_image, [[1]])",
        "expected": "[[1]]"
      }
    ]
  },
  "dsa-t3-73": {
    "starter": "def spiral_order(m: list[list[int]]) -> list[int]:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "spiral_order([[1,2,3],[4,5,6],[7,8,9]])",
        "expected": "[1,2,3,6,9,8,7,4,5]"
      },
      {
        "expression": "spiral_order([[1,2,3]])",
        "expected": "[1,2,3]"
      }
    ]
  },
  "dsa-t3-74": {
    "starter": "def longest_palindrome(s: str) -> str:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "longest_palindrome(\"cbbd\")",
        "expected": "\"bb\""
      },
      {
        "expression": "longest_palindrome(\"racecar\")",
        "expected": "\"racecar\""
      }
    ]
  },
  "dsa-t3-75": {
    "starter": "def min_distance(w1: str, w2: str) -> int:\n    # Write your solution here\n    pass\n",
    "cases": [
      {
        "expression": "min_distance(\"horse\",\"ros\")",
        "expected": "3"
      },
      {
        "expression": "min_distance(\"\",\"abc\")",
        "expected": "3"
      }
    ]
  }
};
