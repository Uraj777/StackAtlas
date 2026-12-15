export type DsaTier = 'Tier 1' | 'Tier 2' | 'Tier 3';
export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface DsaProblem {
  id: string;
  number: number;
  title: string;
  tier: DsaTier;
  pattern: string;
  difficulty: DsaDifficulty;
  timeComplexity: string;
  spaceComplexity: string;
  prompt: string;
  keyInsight: string;
  dryRun: string;
  pythonSolution: string;
  jsStarter?: string;
}

export interface PythonCodingDrill {
  id: string;
  number: number;
  title: string;
  category: string;
  difficulty: DsaDifficulty;
  prompt: string;
  trapToAvoid: string;
  solutionCode: string;
  expectedOutput: string;
}

export const DSA_MUST_75: DsaProblem[] = [
  // ===================== TIER 1: FOUNDATION (25 MUST-DO PROBLEMS) =====================
  {
    id: 'dsa-t1-01',
    number: 1,
    title: 'Two Sum',
    tier: 'Tier 1',
    pattern: 'Arrays & Hashing',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.',
    keyInsight: 'Brute force checks all O(n²) pairs. Instead, sweep once while storing seen value -> index in a hash map; check if (target - num) is already in the map in O(1).',
    dryRun: 'nums=[2,7,11,15], target=9 -> i=0 (2): need 7, store {2:0} -> i=1 (7): need 2, found at 0 -> return [0, 1].',
    pythonSolution: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, x in enumerate(nums):
        comp = target - x
        if comp in seen:
            return [seen[comp], i]
        seen[x] = i
    return []`,
    jsStarter: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const comp = target - nums[i];\n    if (seen.has(comp)) return [seen.get(comp), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\nreturn twoSum([2, 7, 11, 15], 9);`,
  },
  {
    id: 'dsa-t1-02',
    number: 2,
    title: 'Contains Duplicate',
    tier: 'Tier 1',
    pattern: 'Arrays & Hashing',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Return true if any value appears at least twice in an integer array, and false if every element is distinct.',
    keyInsight: 'Sorting takes O(n log n). A hash set checks membership in O(1) average time and returns early on the first duplicate.',
    dryRun: 'nums=[1,2,3,1] -> set={1}, {1,2}, {1,2,3} -> 1 already in set -> return True.',
    pythonSolution: `def contains_duplicate(nums: list[int]) -> bool:
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    jsStarter: `function containsDuplicate(nums) {\n  return new Set(nums).size !== nums.length;\n}\nreturn containsDuplicate([1, 2, 3, 1]);`,
  },
  {
    id: 'dsa-t1-03',
    number: 3,
    title: 'Valid Anagram',
    tier: 'Tier 1',
    pattern: 'Arrays & Hashing',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Given two strings s and t, return true if t is an anagram of s (same character frequencies).',
    keyInsight: 'If lengths differ, return false immediately. Count character frequencies with a fixed 26-slot array (or Counter) instead of O(n log n) sorting.',
    dryRun: 's="anagram", t="nagaram" -> increment for s, decrement for t -> all 26 counts return to 0 -> True.',
    pythonSolution: `from collections import Counter

def is_anagram(s: str, t: str) -> bool:
    return len(s) == len(t) and Counter(s) == Counter(t)`,
    jsStarter: `function isAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const counts = {};\n  for (const ch of s) counts[ch] = (counts[ch] || 0) + 1;\n  for (const ch of t) {\n    if (!counts[ch]) return false;\n    counts[ch]--;\n  }\n  return true;\n}\nreturn isAnagram('anagram', 'nagaram');`,
  },
  {
    id: 'dsa-t1-04',
    number: 4,
    title: 'Best Time to Buy and Sell Stock',
    tier: 'Tier 1',
    pattern: 'Sliding Window',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Given daily stock prices, maximize profit from a single buy followed by a single later sell.',
    keyInsight: 'Track the lowest price seen so far (`min_price`). At every day, compute `price - min_price` and update `best`. Never sell before you buy.',
    dryRun: 'prices=[7,1,5,3,6,4] -> min=7,best=0 -> min=1 -> 5-1=4 -> 3-1=2 -> 6-1=5 -> best=5.',
    pythonSolution: `def max_profit(prices: list[int]) -> int:
    min_price = float('inf')
    best = 0
    for p in prices:
        min_price = min(min_price, p)
        best = max(best, p - min_price)
    return int(best)`,
    jsStarter: `function maxProfit(prices) {\n  let minPrice = Infinity, best = 0;\n  for (const p of prices) {\n    minPrice = Math.min(minPrice, p);\n    best = Math.max(best, p - minPrice);\n  }\n  return best;\n}\nreturn maxProfit([7, 1, 5, 3, 6, 4]);`,
  },
  {
    id: 'dsa-t1-05',
    number: 5,
    title: 'Valid Palindrome',
    tier: 'Tier 1',
    pattern: 'Two Pointers',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Check whether a string reads the same forward and backward after lowercasing and ignoring non-alphanumeric characters.',
    keyInsight: 'Two pointers `l` and `r` converge inward skipping non-alphanumeric chars—achieving O(1) extra space without allocating a reversed copy.',
    dryRun: '"A man, a plan, a canal: Panama" -> compare a==a, m==m, a==a, n==n... -> pointers cross -> True.',
    pythonSolution: `def is_palindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l += 1
        r -= 1
    return True`,
  },
  {
    id: 'dsa-t1-06',
    number: 6,
    title: 'Valid Parentheses',
    tier: 'Tier 1',
    pattern: 'Stack & Queue',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Verify that every opening bracket `(`, `{`, `[` is closed in the exact reverse LIFO order.',
    keyInsight: 'Push opening brackets onto a stack. On any closing bracket, stack must be non-empty and top must match via a closing->opening map. Stack must end empty.',
    dryRun: 's="({[]})" -> push (, {, [ -> match ], }, ) -> stack=[] -> True.',
    pythonSolution: `def is_valid(s: str) -> bool:
    pairs = {')': '(', ']': '[', '}': '{'}
    stack: list[str] = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`,
  },
  {
    id: 'dsa-t1-07',
    number: 7,
    title: 'Binary Search',
    tier: 'Tier 1',
    pattern: 'Binary Search',
    difficulty: 'Easy',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    prompt: 'Find target in a sorted ascending array in O(log n) time, or return -1 if absent.',
    keyInsight: 'Maintain closed interval `[lo, hi]`, compute `mid = lo + (hi - lo) // 2` (overflow-safe in Java/C++), and eliminate half the array every iteration.',
    dryRun: 'nums=[-1,0,3,5,9,12], target=9 -> mid=2(3)<9 -> lo=3 -> mid=4(9)==9 -> return 4.',
    pythonSolution: `def binary_search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  },
  {
    id: 'dsa-t1-08',
    number: 8,
    title: 'Maximum Subarray (Kadane’s Algorithm)',
    tier: 'Tier 1',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Find the contiguous subarray with the largest sum and return that sum.',
    keyInsight: 'At each element `x`, either extend the previous running sum (`cur + x`) or start fresh at `x` if `cur` turned negative. Initialize `best = nums[0]` to handle all-negative arrays.',
    dryRun: '[-2,1,-3,4,-1,2,1,-5,4] -> cur resets at 4 -> [4,-1,2,1] sums to 6 -> best=6.',
    pythonSolution: `def max_subarray(nums: list[int]) -> int:
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
  },
  {
    id: 'dsa-t1-09',
    number: 9,
    title: 'Reverse Linked List',
    tier: 'Tier 1',
    pattern: 'Linked List',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Reverse a singly linked list in-place and return the new head.',
    keyInsight: 'Keep three pointers: `prev = None`, `curr = head`, and save `nxt = curr.next` BEFORE flipping `curr.next = prev`. Return `prev` at the end.',
    dryRun: '1->2->3->None -> prev=1, curr=2 -> prev=2->1, curr=3 -> prev=3->2->1.',
    pythonSolution: `def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
  },
  {
    id: 'dsa-t1-10',
    number: 10,
    title: 'Merge Two Sorted Lists',
    tier: 'Tier 1',
    pattern: 'Linked List',
    difficulty: 'Easy',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(1)',
    prompt: 'Merge two ascending singly linked lists into one sorted list by splicing nodes.',
    keyInsight: 'Use a `dummy` sentinel node so you never need special-case code for the head pointer. Append whichever remaining list is non-empty after the loop.',
    dryRun: '[1,2,4] + [1,3,4] -> dummy->1->1->2->3->4->4 -> return dummy.next.',
    pythonSolution: `def merge_two_lists(l1, l2):
    dummy = tail = ListNode(0)
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next, l1 = l1, l1.next
        else:
            tail.next, l2 = l2, l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next`,
  },
  {
    id: 'dsa-t1-11',
    number: 11,
    title: 'Linked List Cycle (Floyd’s Tortoise & Hare)',
    tier: 'Tier 1',
    pattern: 'Linked List',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Determine if a linked list contains a cycle using O(1) memory.',
    keyInsight: 'Move `slow` by 1 step and `fast` by 2 steps. If a cycle exists, `fast` laps `slow` inside the loop (`slow is fast`); if not, `fast` reaches `None`.',
    dryRun: '3->2->0->-4->(back to 2): slow=2,fast=0 -> slow=0,fast=2 -> slow=-4,fast=-4 -> True.',
    pythonSolution: `def has_cycle(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
  },
  {
    id: 'dsa-t1-12',
    number: 12,
    title: 'Invert Binary Tree',
    tier: 'Tier 1',
    pattern: 'Trees',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    prompt: 'Mirror a binary tree by swapping every node’s left and right subtrees.',
    keyInsight: 'Base case: `if not root: return None`. Swap `root.left, root.right = root.right, root.left` and recurse on both children.',
    dryRun: 'Root 4 with (2,7) -> swap to (7,2) -> recursively swap children of 7 and 2.',
    pythonSolution: `def invert_tree(root):
    if not root:
        return None
    root.left, root.right = invert_tree(root.right), invert_tree(root.left)
    return root`,
  },
  {
    id: 'dsa-t1-13',
    number: 13,
    title: 'Maximum Depth of Binary Tree',
    tier: 'Tier 1',
    pattern: 'Trees',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    prompt: 'Return the number of nodes along the longest path from root down to a leaf.',
    keyInsight: 'Height of an empty tree is 0; height of any node is `1 + max(depth(left), depth(right))`. Space is O(h) call stack (O(log n) balanced, O(n) skewed).',
    dryRun: '3 -> (9, 20->(15,7)): depth(9)=1, depth(20)=2 -> 1 + max(1,2) = 3.',
    pythonSolution: `def max_depth(root) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
  },
  {
    id: 'dsa-t1-14',
    number: 14,
    title: 'Same Tree',
    tier: 'Tier 1',
    pattern: 'Trees',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    prompt: 'Return true if two binary trees are structurally identical with equal node values.',
    keyInsight: 'Both None -> True. Exactly one None or values differ -> False. Otherwise both left subtrees AND both right subtrees must match.',
    dryRun: 'Compare p=1(2,3) and q=1(2,3): 1==1, 2==2, 3==3 -> True.',
    pythonSolution: `def is_same_tree(p, q) -> bool:
    if not p and not q:
        return True
    if not p or not q or p.val != q.val:
        return False
    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)`,
  },
  {
    id: 'dsa-t1-15',
    number: 15,
    title: 'Climbing Stairs',
    tier: 'Tier 1',
    pattern: 'Dynamic Programming',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'You can climb 1 or 2 steps at a time. Return how many distinct ways you can reach step n.',
    keyInsight: 'Ways to reach step `i` equals `ways(i-1) + ways(i-2)` (Fibonacci). Keep only two rolling variables `prev2, prev1` for O(1) space.',
    dryRun: 'n=4: step1=1, step2=2, step3=3, step4=5.',
    pythonSolution: `def climb_stairs(n: int) -> int:
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
  },
  {
    id: 'dsa-t1-16',
    number: 16,
    title: 'Missing Number',
    tier: 'Tier 1',
    pattern: 'Bit & Math',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Given n distinct numbers in [0..n], find the single missing number in O(n) time and O(1) space.',
    keyInsight: 'Gauss sum `n*(n+1)//2 - sum(nums)` works in Python; XORing all indices `0..n` with all values avoids integer overflow in Java/C++.',
    dryRun: 'nums=[3,0,1], n=3 -> expected sum=6, actual=4 -> missing=2.',
    pythonSolution: `def missing_number(nums: list[int]) -> int:
    res = len(nums)
    for i, x in enumerate(nums):
        res ^= i ^ x
    return res`,
  },
  {
    id: 'dsa-t1-17',
    number: 17,
    title: 'Move Zeroes',
    tier: 'Tier 1',
    pattern: 'Two Pointers',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Move all 0s to the end of the array in-place while maintaining relative order of non-zero elements.',
    keyInsight: 'Keep a `write` pointer for the next non-zero slot. Whenever `nums[read] != 0`, swap `nums[write]` and `nums[read]` and increment `write`.',
    dryRun: '[0,1,0,3,12] -> swap(0,1)=>[1,0,0,3,12] -> swap(1,3)=>[1,3,0,0,12] -> [1,3,12,0,0].',
    pythonSolution: `def move_zeroes(nums: list[int]) -> None:
    w = 0
    for r in range(len(nums)):
        if nums[r] != 0:
            nums[w], nums[r] = nums[r], nums[w]
            w += 1`,
  },
  {
    id: 'dsa-t1-18',
    number: 18,
    title: 'Majority Element (Boyer-Moore Voting)',
    tier: 'Tier 1',
    pattern: 'Arrays & Hashing',
    difficulty: 'Easy',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Return the element appearing strictly more than ⌊n/2⌋ times using O(1) space.',
    keyInsight: 'Pair off distinct elements—because the majority element occurs > n/2 times, it always survives cancellation. Reset `candidate` whenever `count == 0`.',
    dryRun: '[2,2,1,1,1,2,2] -> cand=2(2) -> 1(1) -> 1(0) -> cand=1(1) -> 2(0) -> cand=2(1) -> return 2.',
    pythonSolution: `def majority_element(nums: list[int]) -> int:
    cand, count = 0, 0
    for x in nums:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
    return cand`,
  },
  {
    id: 'dsa-t1-19',
    number: 19,
    title: 'Group Anagrams',
    tier: 'Tier 1',
    pattern: 'Arrays & Hashing',
    difficulty: 'Medium',
    timeComplexity: 'O(n · k)',
    spaceComplexity: 'O(n · k)',
    prompt: 'Group an array of strings so that all anagrams sit inside the same sublist.',
    keyInsight: 'Use a 26-int character-frequency tuple as the dictionary key (O(k) per word, beating O(k log k) sorting each string).',
    dryRun: '["eat","tea","tan","ate","nat","bat"] -> groups [["eat","tea","ate"],["tan","nat"],["bat"]].',
    pythonSolution: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    for word in strs:
        freq = [0] * 26
        for ch in word:
            freq[ord(ch) - ord('a')] += 1
        groups[tuple(freq)].append(word)
    return list(groups.values())`,
  },
  {
    id: 'dsa-t1-20',
    number: 20,
    title: 'Two Sum II (Sorted Input Array)',
    tier: 'Tier 1',
    pattern: 'Two Pointers',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Find 1-indexed positions of two numbers in a sorted array summing to target using O(1) extra space.',
    keyInsight: 'Start `l = 0, r = n - 1`. If `sum < target`, only moving `l` right can increase it; if `sum > target`, move `r` left.',
    dryRun: '[2,7,11,15], target=9 -> 2+15=17>9 -> 2+11=13>9 -> 2+7=9 -> return [1,2].',
    pythonSolution: `def two_sum_sorted(nums: list[int], target: int) -> list[int]:
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target:
            return [l + 1, r + 1]
        if s < target:
            l += 1
        else:
            r -= 1
    return []`,
  },
  {
    id: 'dsa-t1-21',
    number: 21,
    title: 'Merge Intervals',
    tier: 'Tier 1',
    pattern: 'Intervals',
    difficulty: 'Medium',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    prompt: 'Merge all overlapping intervals `[start, end]` and return the minimal non-overlapping list.',
    keyInsight: 'Sort intervals by `start`. If `cur.start <= merged[-1].end`, extend `merged[-1].end = max(merged[-1].end, cur.end)`; else append `cur`.',
    dryRun: '[[1,3],[2,6],[8,10],[15,18]] -> merge [1,3]+[2,6]=[1,6] -> [[1,6],[8,10],[15,18]].',
    pythonSolution: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
  },
  {
    id: 'dsa-t1-22',
    number: 22,
    title: 'Product of Array Except Self',
    tier: 'Tier 1',
    pattern: 'Arrays & Hashing',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Return array `answer[i]` equal to product of all elements except `nums[i]` without using division.',
    keyInsight: 'Two passes: forward pass writes running prefix product into `res[i]`; backward pass multiplies `res[i]` by running suffix product—zero division and handles zeroes cleanly.',
    dryRun: '[1,2,3,4] -> prefix=[1,1,2,6] -> suffix pass -> [24,12,8,6].',
    pythonSolution: `def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [1] * n
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res`,
  },
  {
    id: 'dsa-t1-23',
    number: 23,
    title: 'Longest Substring Without Repeating Characters',
    tier: 'Tier 1',
    pattern: 'Sliding Window',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(min(n, Σ))',
    prompt: 'Return the length of the longest contiguous substring with all unique characters.',
    keyInsight: 'Store each char’s last seen index in a map. When a repeat falls inside `[left, right]`, jump `left = last_seen[ch] + 1` in O(1).',
    dryRun: '"abcabcbb" -> "abc"(3) -> repeat a shifts left=1 -> max stays 3.',
    pythonSolution: `def length_of_longest_substring(s: str) -> int:
    last_idx: dict[str, int] = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_idx and last_idx[ch] >= left:
            left = last_idx[ch] + 1
        last_idx[ch] = right
        best = max(best, right - left + 1)
    return best`,
  },
  {
    id: 'dsa-t1-24',
    number: 24,
    title: 'Number of Islands',
    tier: 'Tier 1',
    pattern: 'Graphs',
    difficulty: 'Medium',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    prompt: 'Count connected components of `"1"` (land) in a 2D grid connected 4-directionally.',
    keyInsight: 'Scan every cell; whenever you hit `"1"`, increment `islands` and run DFS/BFS marking every connected `"1"` as `"0"` (visited) so it is never counted twice.',
    dryRun: 'Grid with 3 separate 1-clusters -> each DFS floods its entire cluster -> count = 3.',
    pythonSolution: `def num_islands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
  },
  {
    id: 'dsa-t1-25',
    number: 25,
    title: 'Implement Queue using Stacks',
    tier: 'Tier 1',
    pattern: 'Stack & Queue',
    difficulty: 'Easy',
    timeComplexity: 'O(1) amortized',
    spaceComplexity: 'O(n)',
    prompt: 'Implement FIFO queue (`push`, `pop`, `peek`, `empty`) using only two LIFO stacks.',
    keyInsight: 'Push onto `in_stack`. Only when `out_stack` is empty, pour all elements from `in_stack` to `out_stack`—each element moves at most once, giving amortized O(1) pop/peek.',
    dryRun: 'push(1), push(2) -> in=[1,2] -> pop pours out=[2,1] -> returns 1, next pop returns 2.',
    pythonSolution: `class MyQueue:
    def __init__(self) -> None:
        self.in_s: list[int] = []
        self.out_s: list[int] = []

    def push(self, x: int) -> None:
        self.in_s.append(x)

    def _shift(self) -> None:
        if not self.out_s:
            while self.in_s:
                self.out_s.append(self.in_s.pop())

    def pop(self) -> int:
        self._shift()
        return self.out_s.pop()

    def peek(self) -> int:
        self._shift()
        return self.out_s[-1]

    def empty(self) -> bool:
        return not self.in_s and not self.out_s`,
  },

  // ===================== TIER 2: CORE INTERVIEW (25 PROBLEMS) =====================
  {
    id: 'dsa-t2-26',
    number: 26,
    title: '3Sum',
    tier: 'Tier 2',
    pattern: 'Two Pointers',
    difficulty: 'Medium',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    prompt: 'Return all unique triplets `[a, b, c]` summing to 0 without duplicates.',
    keyInsight: 'Sort array, fix `nums[i]`, then run two-pointer search on `[i+1..n-1]`. Skip duplicate values for `i`, `l`, and `r` to avoid duplicate triplets.',
    dryRun: '[-1,0,1,2,-1,-4] -> sorted [-4,-1,-1,0,1,2] -> [-1,-1,2] and [-1,0,1].',
    pythonSolution: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res: list[list[int]] = []
    for i, a in enumerate(nums):
        if i > 0 and a == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = a + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                res.append([a, nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
    return res`,
  },
  {
    id: 'dsa-t2-27',
    number: 27,
    title: 'Container With Most Water',
    tier: 'Tier 2',
    pattern: 'Two Pointers',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Choose two vertical lines forming a container that holds maximum water area `(r - l) * min(h[l], h[r])`.',
    keyInsight: 'Always move the shorter wall inward: moving the taller wall can only shrink width while height stays capped by the shorter wall.',
    dryRun: '[1,8,6,2,5,4,8,3,7] -> l=1(8), r=8(7) -> area = 7 * 7 = 49.',
    pythonSolution: `def max_area(height: list[int]) -> int:
    l, r, best = 0, len(height) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(height[l], height[r]))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
  },
  {
    id: 'dsa-t2-28',
    number: 28,
    title: 'Top K Frequent Elements',
    tier: 'Tier 2',
    pattern: 'Heaps & Buckets',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Return the k most frequent integers from an array in better than O(n log n) time.',
    keyInsight: 'Bucket sort by frequency (`buckets[freq].append(num)`): frequencies range `1..n`, so reading buckets from `n` down to `1` yields Top K in linear O(n) time.',
    dryRun: '[1,1,1,2,2,3], k=2 -> buckets[3]=[1], buckets[2]=[2] -> return [1,2].',
    pythonSolution: `from collections import Counter

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    buckets: list[list[int]] = [[] for _ in range(len(nums) + 1)]
    for num, freq in Counter(nums).items():
        buckets[freq].append(num)
    res: list[int] = []
    for freq in range(len(buckets) - 1, 0, -1):
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:
                return res
    return res`,
  },
  {
    id: 'dsa-t2-29',
    number: 29,
    title: 'Longest Consecutive Sequence',
    tier: 'Tier 2',
    pattern: 'Arrays & Hashing',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Return length of the longest consecutive integer sequence in an unsorted array in O(n) time.',
    keyInsight: 'Insert all numbers into a set. Only start counting forward from `x` if `(x - 1)` is NOT in the set—ensuring each sequence is walked exactly once.',
    dryRun: '[100,4,200,1,3,2] -> starts at 100(len 1), 200(len 1), 1->2->3->4(len 4) -> 4.',
    pythonSolution: `def longest_consecutive(nums: list[int]) -> int:
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:
            cur = x
            while cur in s:
                cur += 1
            best = max(best, cur - x)
    return best`,
  },
  {
    id: 'dsa-t2-30',
    number: 30,
    title: 'Longest Repeating Character Replacement',
    tier: 'Tier 2',
    pattern: 'Sliding Window',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Return longest substring obtainable by replacing at most k characters so all chars match.',
    keyInsight: 'A window `[l..r]` is valid iff `(r - l + 1) - max_freq <= k`. Track `max_freq` lazily; shrink `l` by 1 whenever invalid.',
    dryRun: '"AABABBA", k=1 -> window "AABA"(4, max=3, 4-3<=1) -> best=4.',
    pythonSolution: `def character_replacement(s: str, k: int) -> int:
    counts: dict[str, int] = {}
    l = max_f = best = 0
    for r, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        max_f = max(max_f, counts[ch])
        while (r - l + 1) - max_f > k:
            counts[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
  },
  {
    id: 'dsa-t2-31',
    number: 31,
    title: 'Min Stack',
    tier: 'Tier 2',
    pattern: 'Stack & Queue',
    difficulty: 'Medium',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(n)',
    prompt: 'Design a stack supporting push, pop, top, and retrieving the minimum element all in O(1) time.',
    keyInsight: 'Store tuples `(val, min_so_far)` on the stack (or a parallel `min_stack`). Popping automatically restores the previous minimum in O(1).',
    dryRun: 'push(-2)->(-2,-2), push(0)->(0,-2), push(-3)->(-3,-3) -> pop -> getMin()=-2.',
    pythonSolution: `class MinStack:
    def __init__(self) -> None:
        self.s: list[tuple[int, int]] = []

    def push(self, val: int) -> None:
        cur_min = val if not self.s else min(val, self.s[-1][1])
        self.s.append((val, cur_min))

    def pop(self) -> None:
        self.s.pop()

    def top(self) -> int:
        return self.s[-1][0]

    def get_min(self) -> int:
        return self.s[-1][1]`,
  },
  {
    id: 'dsa-t2-32',
    number: 32,
    title: 'Daily Temperatures (Monotonic Stack)',
    tier: 'Tier 2',
    pattern: 'Stack & Queue',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'For each day, return how many days you must wait until a warmer temperature (0 if none).',
    keyInsight: 'Maintain a decreasing monotonic stack of day indices. When a warmer day arrives, pop all cooler days and record `i - prev_idx`.',
    dryRun: '[73,74,75,71,69,72,76,73] -> [1,1,4,2,1,1,0,0].',
    pythonSolution: `def daily_temperatures(temps: list[int]) -> list[int]:
    ans = [0] * len(temps)
    stack: list[int] = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans`,
  },
  {
    id: 'dsa-t2-33',
    number: 33,
    title: 'Find Minimum in Rotated Sorted Array',
    tier: 'Tier 2',
    pattern: 'Binary Search',
    difficulty: 'Medium',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    prompt: 'Find the minimum value in a unique sorted array rotated an unknown number of times.',
    keyInsight: 'Compare `nums[mid]` with `nums[hi]`: if `nums[mid] > nums[hi]`, the pivot/min lies strictly to the right (`lo = mid + 1`); else `hi = mid`.',
    dryRun: '[3,4,5,1,2]: mid=2(5)>2 -> lo=3 -> mid=3(1)<=2 -> hi=3 -> returns nums[3]=1.',
    pythonSolution: `def find_min(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
  },
  {
    id: 'dsa-t2-34',
    number: 34,
    title: 'Search in Rotated Sorted Array',
    tier: 'Tier 2',
    pattern: 'Binary Search',
    difficulty: 'Medium',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    prompt: 'Search for target in a rotated sorted array in O(log n) time, or return -1.',
    keyInsight: 'At every `mid`, at least one half (`[lo..mid]` or `[mid..hi]`) is guaranteed sorted. Check if `target` sits inside the sorted half to decide which side to discard.',
    dryRun: '[4,5,6,7,0,1,2], target=0 -> left [4..7] sorted, 0 not in [4..7] -> search right -> index 4.',
    pythonSolution: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
  },
  {
    id: 'dsa-t2-35',
    number: 35,
    title: 'Koko Eating Bananas (Binary Search on Answer)',
    tier: 'Tier 2',
    pattern: 'Binary Search',
    difficulty: 'Medium',
    timeComplexity: 'O(n log max(p))',
    spaceComplexity: 'O(1)',
    prompt: 'Find the minimum integer eating speed k (bananas/hr) to finish all piles within h hours.',
    keyInsight: 'Feasibility is monotonic in speed `k`: binary search `[1, max(piles)]` checking `sum((p + k - 1) // k) <= h`.',
    dryRun: 'piles=[3,6,7,11], h=8 -> k=4 takes 1+2+2+3=8h (ok), k=3 takes 10h -> answer 4.',
    pythonSolution: `def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
  },
  {
    id: 'dsa-t2-36',
    number: 36,
    title: 'Remove Nth Node From End of List',
    tier: 'Tier 2',
    pattern: 'Linked List',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Remove the nth node from the end of a linked list in a single pass.',
    keyInsight: 'Create `dummy -> head`. Advance `fast` by `n` steps, then move `slow` and `fast` together until `fast.next` is None. Now `slow.next` is the node to skip.',
    dryRun: '[1,2,3,4,5], n=2 -> slow lands on 3 -> slow.next = 5 -> [1,2,3,5].',
    pythonSolution: `def remove_nth_from_end(head, n: int):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,
  },
  {
    id: 'dsa-t2-37',
    number: 37,
    title: 'Reorder List',
    tier: 'Tier 2',
    pattern: 'Linked List',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Reorder `L0->L1->...->Ln` in-place into `L0->Ln->L1->Ln-1->...`.',
    keyInsight: 'Combines 3 classic linked-list primitives: (1) find middle with fast/slow, (2) reverse second half, (3) alternate-merge both halves.',
    dryRun: '[1,2,3,4,5] -> [1,2,3] & rev[5,4] -> [1,5,2,4,3].',
    pythonSolution: `def reorder_list(head) -> None:
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    prev, cur = None, slow.next
    slow.next = None
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    first, second = head, prev
    while second:
        t1, t2 = first.next, second.next
        first.next = second
        second.next = t1
        first, second = t1, t2`,
  },
  {
    id: 'dsa-t2-38',
    number: 38,
    title: 'Binary Tree Level Order Traversal (BFS)',
    tier: 'Tier 2',
    pattern: 'Trees',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Return node values grouped level by level from left to right.',
    keyInsight: 'Use `collections.deque`. Snapshot `level_size = len(q)` at the start of each outer loop iteration so you cleanly group exactly one tree level.',
    dryRun: '3->(9,20->(15,7)) -> [[3], [9,20], [15,7]].',
    pythonSolution: `from collections import deque

def level_order(root) -> list[list[int]]:
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
  },
  {
    id: 'dsa-t2-39',
    number: 39,
    title: 'Validate Binary Search Tree',
    tier: 'Tier 2',
    pattern: 'Trees',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    prompt: 'Determine whether a binary tree satisfies the strict BST invariant everywhere.',
    keyInsight: 'Checking only immediate children fails (`5 -> right 6 -> left 4`). Pass tight `(low, high)` bounds down recursion: every node must satisfy `low < node.val < high`.',
    dryRun: 'Root 5(-inf,inf) -> right 6(5,inf) -> left 4(5,6): 4 not > 5 -> False!',
    pythonSolution: `def is_valid_bst(root, lo=float('-inf'), hi=float('inf')) -> bool:
    if not root:
        return True
    if not (lo < root.val < hi):
        return False
    return is_valid_bst(root.left, lo, root.val) and is_valid_bst(root.right, root.val, hi)`,
  },
  {
    id: 'dsa-t2-40',
    number: 40,
    title: 'Lowest Common Ancestor of a BST',
    tier: 'Tier 2',
    pattern: 'Trees',
    difficulty: 'Medium',
    timeComplexity: 'O(h)',
    spaceComplexity: 'O(1)',
    prompt: 'Find the lowest node that has both p and q as descendants in a Binary Search Tree.',
    keyInsight: 'Walk iteratively from root: if both p and q are smaller, go left; if both are larger, go right; the split point (or matching node) is the LCA.',
    dryRun: 'BST root 6, p=2, q=8 -> split happens immediately at 6 -> return 6.',
    pythonSolution: `def lca_bst(root, p, q):
    cur = root
    while cur:
        if p.val < cur.val and q.val < cur.val:
            cur = cur.left
        elif p.val > cur.val and q.val > cur.val:
            cur = cur.right
        else:
            return cur`,
  },
  {
    id: 'dsa-t2-41',
    number: 41,
    title: 'Kth Smallest Element in a BST',
    tier: 'Tier 2',
    pattern: 'Trees',
    difficulty: 'Medium',
    timeComplexity: 'O(h + k)',
    spaceComplexity: 'O(h)',
    prompt: 'Return the kth smallest (1-indexed) value inside a BST.',
    keyInsight: 'In-order traversal (`Left -> Node -> Right`) visits BST keys in strictly ascending order. An iterative stack lets you stop immediately on the kth pop.',
    dryRun: 'BST [3,1,4,null,2], k=2 -> inorder visits 1, then 2 -> return 2.',
    pythonSolution: `def kth_smallest(root, k: int) -> int:
    stack, cur = [], root
    while stack or cur:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        k -= 1
        if k == 0:
            return cur.val
        cur = cur.right
    return -1`,
  },
  {
    id: 'dsa-t2-42',
    number: 42,
    title: 'Subtree of Another Tree',
    tier: 'Tier 2',
    pattern: 'Trees',
    difficulty: 'Easy',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(h)',
    prompt: 'Check if `subRoot` appears as an exact subtree anywhere inside `root`.',
    keyInsight: 'Reuse `is_same_tree(a, b)`. At every node in `root`, either `is_same_tree(root, subRoot)` is true, or `subRoot` lives in `root.left` or `root.right`.',
    dryRun: 'Check root 3 != 4 -> recurse left 4 -> matches subRoot 4(1,2) -> True.',
    pythonSolution: `def is_subtree(root, sub_root) -> bool:
    def same(a, b) -> bool:
        if not a and not b: return True
        if not a or not b or a.val != b.val: return False
        return same(a.left, b.left) and same(a.right, b.right)
    if not sub_root: return True
    if not root: return False
    return same(root, sub_root) or is_subtree(root.left, sub_root) or is_subtree(root.right, sub_root)`,
  },
  {
    id: 'dsa-t2-43',
    number: 43,
    title: 'Kth Largest Element in an Array',
    tier: 'Tier 2',
    pattern: 'Heaps & Buckets',
    difficulty: 'Medium',
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    prompt: 'Find the kth largest element in an unsorted array.',
    keyInsight: 'Maintain a Min-Heap of fixed size `k`. Push each element and pop whenever size > `k`; the root of the heap is the exact kth largest element.',
    dryRun: '[3,2,1,5,6,4], k=2 -> min-heap holds [5,6] -> root=5.',
    pythonSolution: `import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    heap: list[int] = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
  },
  {
    id: 'dsa-t2-44',
    number: 44,
    title: 'Combination Sum (Backtracking)',
    tier: 'Tier 2',
    pattern: 'Backtracking',
    difficulty: 'Medium',
    timeComplexity: 'O(2^T)',
    spaceComplexity: 'O(T)',
    prompt: 'Return all unique combinations of candidates summing to target (same candidate reusable unlimited times).',
    keyInsight: 'At index `i`, branch into two choices: pick `candidates[i]` (stay at `i`) or skip `candidates[i]` (advance to `i + 1`)—preventing permutation duplicates.',
    dryRun: '[2,3,6,7], target=7 -> [[2,2,3], [7]].',
    pythonSolution: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    res: list[list[int]] = []
    def dfs(i: int, cur: list[int], rem: int) -> None:
        if rem == 0:
            res.append(cur.copy()); return
        if i >= len(candidates) or rem < 0:
            return
        cur.append(candidates[i])
        dfs(i, cur, rem - candidates[i])
        cur.pop()
        dfs(i + 1, cur, rem)
    dfs(0, [], target)
    return res`,
  },
  {
    id: 'dsa-t2-45',
    number: 45,
    title: 'Subsets (Power Set)',
    tier: 'Tier 2',
    pattern: 'Backtracking',
    difficulty: 'Medium',
    timeComplexity: 'O(n · 2^n)',
    spaceComplexity: 'O(n)',
    prompt: 'Generate all possible subsets (the power set) of an array of distinct integers.',
    keyInsight: 'For each index `i`, either include `nums[i]` or exclude it; record `cur.copy()` at the leaves (`i == len(nums)`).',
    dryRun: '[1,2] -> [[], [2], [1], [1,2]].',
    pythonSolution: `def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    def dfs(i: int, path: list[int]) -> None:
        if i == len(nums):
            res.append(path.copy()); return
        dfs(i + 1, path)
        path.append(nums[i])
        dfs(i + 1, path)
        path.pop()
    dfs(0, [])
    return res`,
  },
  {
    id: 'dsa-t2-46',
    number: 46,
    title: 'Course Schedule (Topological Cycle Detection)',
    tier: 'Tier 2',
    pattern: 'Graphs',
    difficulty: 'Medium',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    prompt: 'Given prerequisite pairs `[course, prereq]`, return true if all courses can be finished (DAG has no cycle).',
    keyInsight: 'Kahn’s BFS algorithm: compute `in_degree` for every node, enqueue all 0-indegree courses, peel edges, and verify `visited == numCourses`.',
    dryRun: 'n=2, [[1,0],[0,1]] -> indegree=[1,1], queue empty -> visited 0 != 2 -> False.',
    pythonSolution: `from collections import deque

def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    adj: list[list[int]] = [[] for _ in range(num_courses)]
    indeg = [0] * num_courses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1
    q = deque(i for i in range(num_courses) if indeg[i] == 0)
    done = 0
    while q:
        u = q.popleft()
        done += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return done == num_courses`,
  },
  {
    id: 'dsa-t2-47',
    number: 47,
    title: 'Clone Graph',
    tier: 'Tier 2',
    pattern: 'Graphs',
    difficulty: 'Medium',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    prompt: 'Return a deep copy of an undirected connected graph.',
    keyInsight: 'Map `old_node -> cloned_node` BEFORE recursing on neighbors so cycles immediately return the cached clone instead of looping infinitely.',
    dryRun: '1--2--3--1: clone(1) registers {1:1’}, clones 2, clones 3, 3 sees 1 in map -> done.',
    pythonSolution: `def clone_graph(node):
    if not node:
        return None
    clones = {}
    def dfs(u):
        if u in clones:
            return clones[u]
        copy = Node(u.val)
        clones[u] = copy
        for nxt in u.neighbors:
            copy.neighbors.append(dfs(nxt))
        return copy
    return dfs(node)`,
  },
  {
    id: 'dsa-t2-48',
    number: 48,
    title: 'House Robber',
    tier: 'Tier 2',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Maximize loot from houses in a row without robbing two adjacent houses.',
    keyInsight: 'At house `i`, pick `max(rob_prev1, rob_prev2 + nums[i])`. Collapse DP array to two rolling ints.',
    dryRun: '[2,7,9,3,1] -> dp: 2, 7, max(7,11)=11, max(11,10)=11, max(11,12)=12.',
    pythonSolution: `def rob(nums: list[int]) -> int:
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
  },
  {
    id: 'dsa-t2-49',
    number: 49,
    title: 'Coin Change (Minimum Coins)',
    tier: 'Tier 2',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(amount · coins)',
    spaceComplexity: 'O(amount)',
    prompt: 'Return the fewest coins needed to make `amount` (or -1 if impossible).',
    keyInsight: 'Greedy fails (e.g., coins `[1,3,4]`, amount `6` -> greedy picks `4+1+1=3`, optimal is `3+3=2`). Bottom-up `dp[a] = min(dp[a], 1 + dp[a - c])`.',
    dryRun: 'coins=[1,2,5], amount=11 -> dp[11] = 1 + dp[6] = 2 + dp[1] = 3 (5+5+1).',
    pythonSolution: `def coin_change(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] <= amount else -1`,
  },
  {
    id: 'dsa-t2-50',
    number: 50,
    title: 'Jump Game (Greedy Reach)',
    tier: 'Tier 2',
    pattern: 'Greedy',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Each element gives max jump length from that index. Return true if you can reach the last index.',
    keyInsight: 'Track `farthest` index reachable so far. If you ever step to `i > farthest`, you are stranded -> return False.',
    dryRun: '[3,2,1,0,4] -> i=0(far=3), i=1(3), i=2(3), i=3(3), i=4 > 3 -> False.',
    pythonSolution: `def can_jump(nums: list[int]) -> bool:
    farthest = 0
    for i, step in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + step)
    return True`,
  },

  // ===================== TIER 3: STRETCH / PRODUCT-TIER (25 PROBLEMS) =====================
  {
    id: 'dsa-t3-51',
    number: 51,
    title: 'LRU Cache (HashMap + Doubly Linked List)',
    tier: 'Tier 3',
    pattern: 'Design & Linked List',
    difficulty: 'Medium',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(capacity)',
    prompt: 'Implement Least Recently Used Cache with O(1) `get(key)` and O(1) `put(key, value)`.',
    keyInsight: 'Combine a Hash Map (O(1) key lookup) with a Doubly Linked List (O(1) move-to-front and tail eviction). In Python, `OrderedDict.move_to_end` uses this exact structure.',
    dryRun: 'cap=2: put(1,1), put(2,2), get(1)->1 (order 2,1), put(3,3) evicts 2 -> get(2)=-1.',
    pythonSolution: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.cap = capacity
        self.od: OrderedDict[int, int] = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.od:
            return -1
        self.od.move_to_end(key)
        return self.od[key]

    def put(self, key: int, value: int) -> None:
        if key in self.od:
            self.od.move_to_end(key)
        self.od[key] = value
        if len(self.od) > self.cap:
            self.od.popitem(last=False)`,
  },
  {
    id: 'dsa-t3-52',
    number: 52,
    title: 'Minimum Window Substring',
    tier: 'Tier 3',
    pattern: 'Sliding Window',
    difficulty: 'Hard',
    timeComplexity: 'O(m + n)',
    spaceComplexity: 'O(Σ)',
    prompt: 'Find the shortest substring of s containing every character of t (including duplicates).',
    keyInsight: 'Expand `right` until `formed == required` unique chars meet target counts; then shrink `left` greedily to record the minimum window.',
    dryRun: 's="ADOBECODEBANC", t="ABC" -> shortest valid window is "BANC" (len 4).',
    pythonSolution: `from collections import Counter

def min_window(s: str, t: str) -> str:
    need = Counter(t)
    have: dict[str, int] = {}
    formed, req = 0, len(need)
    best = (float('inf'), 0, 0)
    l = 0
    for r, ch in enumerate(s):
        have[ch] = have.get(ch, 0) + 1
        if ch in need and have[ch] == need[ch]:
            formed += 1
        while formed == req:
            if r - l + 1 < best[0]:
                best = (r - l + 1, l, r)
            lc = s[l]
            have[lc] -= 1
            if lc in need and have[lc] < need[lc]:
                formed -= 1
            l += 1
    return '' if best[0] == float('inf') else s[best[1]:best[2] + 1]`,
  },
  {
    id: 'dsa-t3-53',
    number: 53,
    title: 'Trapping Rain Water',
    tier: 'Tier 3',
    pattern: 'Two Pointers',
    difficulty: 'Hard',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Compute total trapped rainwater units across an elevation map.',
    keyInsight: 'Water at index `i` is `min(max_left, max_right) - height[i]`. Maintain two pointers and advance whichever side has the smaller running max.',
    dryRun: '[0,1,0,2,1,0,1,3,2,1,2,1] -> trapped water = 6 units.',
    pythonSolution: `def trap(h: list[int]) -> int:
    l, r = 0, len(h) - 1
    lmax = rmax = water = 0
    while l < r:
        if h[l] < h[r]:
            lmax = max(lmax, h[l])
            water += lmax - h[l]
            l += 1
        else:
            rmax = max(rmax, h[r])
            water += rmax - h[r]
            r -= 1
    return water`,
  },
  {
    id: 'dsa-t3-54',
    number: 54,
    title: 'Merge K Sorted Lists',
    tier: 'Tier 3',
    pattern: 'Heaps & Buckets',
    difficulty: 'Hard',
    timeComplexity: 'O(N log k)',
    spaceComplexity: 'O(k)',
    prompt: 'Merge k sorted linked lists into a single sorted linked list.',
    keyInsight: 'Push the head of each non-empty list into a Min-Heap `(node.val, idx, node)`. Pop smallest, append to tail, and push `node.next` if present.',
    dryRun: '[[1,4,5],[1,3,4],[2,6]] -> heap pops 1,1,2,3,4,4,5,6.',
    pythonSolution: `import heapq

def merge_k_lists(lists):
    heap = []
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))
    dummy = tail = ListNode(0)
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
  },
  {
    id: 'dsa-t3-55',
    number: 55,
    title: 'Find Median from Data Stream',
    tier: 'Tier 3',
    pattern: 'Heaps & Buckets',
    difficulty: 'Hard',
    timeComplexity: 'O(log n) add, O(1) median',
    spaceComplexity: 'O(n)',
    prompt: 'Support streaming `addNum(int)` and O(1) `findMedian()` queries.',
    keyInsight: 'Maintain two balanced heaps: a Max-Heap `small` (lower half) and a Min-Heap `large` (upper half) so sizes differ by at most 1.',
    dryRun: 'add 1, 2, 3 -> small=[-2,-1], large=[3] -> median = 2.0.',
    pythonSolution: `import heapq

class MedianFinder:
    def __init__(self) -> None:
        self.small: list[int] = []  # max-heap via negation
        self.large: list[int] = []  # min-heap

    def add_num(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def find_median(self) -> float:
        if len(self.small) > len(self.large):
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2.0`,
  },
  {
    id: 'dsa-t3-56',
    number: 56,
    title: 'Implement Trie (Prefix Tree)',
    tier: 'Tier 3',
    pattern: 'Tries',
    difficulty: 'Medium',
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(total chars)',
    prompt: 'Implement `insert`, `search`, and `startsWith` for fast prefix autocomplete.',
    keyInsight: 'Each TrieNode holds a `children: dict[str, TrieNode]` map plus an `is_end: bool` flag so prefix lookups take O(word_length) regardless of dictionary size.',
    dryRun: 'insert("apple") -> search("app")=False, startsWith("app")=True.',
    pythonSolution: `class TrieNode:
    def __init__(self) -> None:
        self.children: dict[str, TrieNode] = {}
        self.is_end = False

class Trie:
    def __init__(self) -> None:
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word:
            cur = cur.children.setdefault(ch, TrieNode())
        cur.is_end = True

    def search(self, word: str) -> bool:
        cur = self.root
        for ch in word:
            if ch not in cur.children:
                return False
            cur = cur.children[ch]
        return cur.is_end`,
  },
  {
    id: 'dsa-t3-57',
    number: 57,
    title: 'Word Search (Grid Backtracking)',
    tier: 'Tier 3',
    pattern: 'Backtracking',
    difficulty: 'Medium',
    timeComplexity: 'O(m·n·3^L)',
    spaceComplexity: 'O(L)',
    prompt: 'Return true if a target word exists via adjacent horizontal/vertical letters without reusing cells.',
    keyInsight: 'DFS from every cell matching `word[0]`. Temporarily overwrite `board[r][c] = "#"` during recursion and restore on backtrack for O(L) space.',
    dryRun: 'Match A->B->C->C->E->D -> backtrack restores any dead branch cleanly.',
    pythonSolution: `def exist(board: list[list[str]], word: str) -> bool:
    R, C = len(board), len(board[0])
    def dfs(r: int, c: int, idx: int) -> bool:
        if idx == len(word): return True
        if r < 0 or r >= R or c < 0 or c >= C or board[r][c] != word[idx]:
            return False
        tmp, board[r][c] = board[r][c], '#'
        found = any(dfs(r + dr, c + dc, idx + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
        board[r][c] = tmp
        return found
    return any(dfs(r, c, 0) for r in range(R) for c in range(C))`,
  },
  {
    id: 'dsa-t3-58',
    number: 58,
    title: 'Construct Binary Tree from Preorder & Inorder',
    tier: 'Tier 3',
    pattern: 'Trees',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Reconstruct a unique binary tree from its preorder and inorder traversals.',
    keyInsight: 'Preorder gives the root first (`preorder[pre_i]`). Hash inorder value -> index in O(1) to split left and right subtrees without O(n) slicing.',
    dryRun: 'pre=[3,9,20,15,7], in=[9,3,15,20,7] -> root=3, left=[9], right=[15,20,7].',
    pythonSolution: `def build_tree(preorder: list[int], inorder: list[int]):
    idx_map = {v: i for i, v in enumerate(inorder)}
    pre_i = 0
    def helper(lo: int, hi: int):
        nonlocal pre_i
        if lo > hi: return None
        val = preorder[pre_i]; pre_i += 1
        node = TreeNode(val)
        mid = idx_map[val]
        node.left = helper(lo, mid - 1)
        node.right = helper(mid + 1, hi)
        return node
    return helper(0, len(inorder) - 1)`,
  },
  {
    id: 'dsa-t3-59',
    number: 59,
    title: 'Binary Tree Maximum Path Sum',
    tier: 'Tier 3',
    pattern: 'Trees',
    difficulty: 'Hard',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    prompt: 'Find the maximum path sum between any two nodes in a binary tree.',
    keyInsight: 'Post-order DFS returns the best single downward branch `node.val + max(left_gain, right_gain)` (clamping negative subtrees to 0), while updating global `best = max(best, node.val + left_gain + right_gain)`.',
    dryRun: '-10->(9, 20->(15,7)) -> split at 20 gives 15+20+7 = 42.',
    pythonSolution: `def max_path_sum(root) -> int:
    best = float('-inf')
    def gain(node) -> int:
        nonlocal best
        if not node: return 0
        lg = max(gain(node.left), 0)
        rg = max(gain(node.right), 0)
        best = max(best, node.val + lg + rg)
        return node.val + max(lg, rg)
    gain(root)
    return int(best)`,
  },
  {
    id: 'dsa-t3-60',
    number: 60,
    title: 'Serialize and Deserialize Binary Tree',
    tier: 'Tier 3',
    pattern: 'Trees',
    difficulty: 'Hard',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Convert a binary tree into a string and reconstruct the exact same tree from it.',
    keyInsight: 'Preorder traversal emitting `"#"` for null pointers uniquely determines the tree shape—deserialize in a single linear pass using an iterator.',
    dryRun: '1->(2,3->(4,5)) -> "1,2,#,#,3,4,#,#,5,#,#" -> exact rebuild.',
    pythonSolution: `def serialize(root) -> str:
    out: list[str] = []
    def dfs(n):
        if not n: out.append('#'); return
        out.append(str(n.val))
        dfs(n.left); dfs(n.right)
    dfs(root)
    return ','.join(out)

def deserialize(data: str):
    it = iter(data.split(','))
    def build():
        val = next(it)
        if val == '#': return None
        n = TreeNode(int(val))
        n.left = build(); n.right = build()
        return n
    return build()`,
  },
  {
    id: 'dsa-t3-61',
    number: 61,
    title: 'Longest Increasing Subsequence (LIS)',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    prompt: 'Return the length of the longest strictly increasing subsequence.',
    keyInsight: 'Patience sorting: keep an array `tails` where `tails[k]` is the smallest tail of an increasing subsequence of length `k+1`. Replace via `bisect_left` in O(log n).',
    dryRun: '[10,9,2,5,3,7,101,18] -> tails=[2,3,7,18] -> length = 4.',
    pythonSolution: `import bisect

def length_of_lis(nums: list[int]) -> int:
    tails: list[int] = []
    for x in nums:
        i = bisect.bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`,
  },
  {
    id: 'dsa-t3-62',
    number: 62,
    title: 'Longest Common Subsequence (2D DP)',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    prompt: 'Return the length of the longest common subsequence between strings text1 and text2.',
    keyInsight: 'If `text1[i] == text2[j]`, take `1 + dp[i+1][j+1]`; otherwise take `max(dp[i+1][j], dp[i][j+1])`.',
    dryRun: '"abcde" & "ace" -> matches a, c, e -> length 3.',
    pythonSolution: `def lcs(a: str, b: str) -> int:
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if a[i] == b[j]:
                dp[i][j] = 1 + dp[i + 1][j + 1]
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
    return dp[0][0]`,
  },
  {
    id: 'dsa-t3-63',
    number: 63,
    title: 'Word Break',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    prompt: 'Return true if string s can be segmented into a space-separated sequence of dictionary words.',
    keyInsight: '`dp[i]` is True if `s[:i]` can be segmented. For each `i`, check if any `dp[j]` is True with `s[j:i] in word_set`.',
    dryRun: '"leetcode", ["leet","code"] -> dp[0]=T, dp[4]=T, dp[8]=T -> True.',
    pythonSolution: `def word_break(s: str, word_dict: list[str]) -> bool:
    words = set(word_dict)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[-1]`,
  },
  {
    id: 'dsa-t3-64',
    number: 64,
    title: 'Unique Paths (Grid DP)',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(n)',
    prompt: 'Count unique paths from top-left to bottom-right moving only right or down.',
    keyInsight: 'Each cell is `top + left`. Compress to a single 1D row of length `n`: `row[c] += row[c - 1]`.',
    dryRun: 'm=3, n=7 -> 28 unique paths.',
    pythonSolution: `def unique_paths(m: int, n: int) -> int:
    row = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]
    return row[-1]`,
  },
  {
    id: 'dsa-t3-65',
    number: 65,
    title: 'Decode Ways',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Count ways to decode a digit string where "1"->"A" .. "26"->"Z".',
    keyInsight: 'A single non-zero digit carries `dp[i-1]` ways; a valid 2-digit pair `10..26` adds `dp[i-2]` ways. Leading `"0"` immediately yields 0.',
    dryRun: '"226" -> "2,2,6", "22,6", "2,26" -> 3 ways.',
    pythonSolution: `def num_decodings(s: str) -> int:
    if not s or s[0] == '0':
        return 0
    prev2, prev1 = 1, 1
    for i in range(1, len(s)):
        cur = prev1 if s[i] != '0' else 0
        if 10 <= int(s[i - 1:i + 1]) <= 26:
            cur += prev2
        prev2, prev1 = prev1, cur
    return prev1`,
  },
  {
    id: 'dsa-t3-66',
    number: 66,
    title: 'Maximum Product Subarray',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Find the contiguous subarray with the largest product (array may contain negatives and zeros).',
    keyInsight: 'A negative number flips the smallest (most negative) product into the largest! Track BOTH `cur_max` and `cur_min` at every step.',
    dryRun: '[2,3,-2,4] -> max=6; [-2,3,-4] -> min=-6 flips to +24 -> max=24.',
    pythonSolution: `def max_product(nums: list[int]) -> int:
    cur_min = cur_max = best = nums[0]
    for x in nums[1:]:
        candidates = (x, cur_max * x, cur_min * x)
        cur_max, cur_min = max(candidates), min(candidates)
        best = max(best, cur_max)
    return best`,
  },
  {
    id: 'dsa-t3-67',
    number: 67,
    title: 'House Robber II (Circular Street)',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    prompt: 'Houses form a circle (first and last are adjacent). Maximize loot without robbing adjacent houses.',
    keyInsight: 'Since house 0 and house n-1 cannot both be robbed, solve linear House Robber twice: `max(rob(nums[:-1]), rob(nums[1:]))`.',
    dryRun: '[2,3,2] -> max(rob([2,3]), rob([3,2])) = 3.',
    pythonSolution: `def rob_circular(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]
    def linear(arr: list[int]) -> int:
        a = b = 0
        for x in arr:
            a, b = b, max(b, a + x)
        return b
    return max(linear(nums[:-1]), linear(nums[1:]))`,
  },
  {
    id: 'dsa-t3-68',
    number: 68,
    title: 'Pacific Atlantic Water Flow',
    tier: 'Tier 3',
    pattern: 'Graphs',
    difficulty: 'Medium',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    prompt: 'Return grid coordinates where rain can flow downhill to both Pacific (top/left) and Atlantic (bottom/right) oceans.',
    keyInsight: 'Reverse the flow! Run DFS/BFS UPHILL starting from Pacific borders and Atlantic borders separately, then intersect the two visited sets.',
    dryRun: 'Border reverse-DFS touches every reachable cell at most twice -> O(m·n).',
    pythonSolution: `def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:
    R, C = len(heights), len(heights[0])
    def dfs(r: int, c: int, vis: set[tuple[int, int]]) -> None:
        vis.add((r, c))
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and (nr, nc) not in vis and heights[nr][nc] >= heights[r][c]:
                dfs(nr, nc, vis)
    pac, atl = set(), set()
    for r in range(R):
        dfs(r, 0, pac); dfs(r, C - 1, atl)
    for c in range(C):
        dfs(0, c, pac); dfs(R - 1, c, atl)
    return [[r, c] for r, c in (pac & atl)]`,
  },
  {
    id: 'dsa-t3-69',
    number: 69,
    title: 'Rotting Oranges (Multi-Source BFS)',
    tier: 'Tier 3',
    pattern: 'Graphs',
    difficulty: 'Medium',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    prompt: 'Every minute, rotten oranges (2) rot 4-adjacent fresh oranges (1). Return minutes until none remain fresh, or -1.',
    keyInsight: 'Enqueue ALL initially rotten oranges at t=0 (multi-source BFS) and count `fresh`. Decrement `fresh` per wave; if `fresh > 0` at end, return -1.',
    dryRun: '2-row grid -> wave 1..4 rots all fresh -> returns 4.',
    pythonSolution: `from collections import deque

def oranges_rotting(grid: list[list[int]]) -> int:
    R, C = len(grid), len(grid[0])
    q, fresh = deque(), 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 2: q.append((r, c))
            elif grid[r][c] == 1: fresh += 1
    mins = 0
    while q and fresh > 0:
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                    grid[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
        mins += 1
    return mins if fresh == 0 else -1`,
  },
  {
    id: 'dsa-t3-70',
    number: 70,
    title: 'Non-overlapping Intervals',
    tier: 'Tier 3',
    pattern: 'Intervals',
    difficulty: 'Medium',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    prompt: 'Return the minimum number of intervals to remove so the rest do not overlap.',
    keyInsight: 'Activity selection greedy: sort by END time! Always keep the interval that finishes earliest so you leave maximum room for future intervals.',
    dryRun: '[[1,2],[2,3],[3,4],[1,3]] -> keep [1,2],[2,3],[3,4], drop [1,3] -> 1.',
    pythonSolution: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[1])
    removed, prev_end = 0, float('-inf')
    for start, end in intervals:
        if start < prev_end:
            removed += 1
        else:
            prev_end = end
    return removed`,
  },
  {
    id: 'dsa-t3-71',
    number: 71,
    title: 'Insert Interval',
    tier: 'Tier 3',
    pattern: 'Intervals',
    difficulty: 'Medium',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    prompt: 'Insert a new interval into a sorted non-overlapping list and merge if necessary.',
    keyInsight: '3-phase linear scan: (1) append intervals strictly before `new`, (2) merge overlapping ones into `new`, (3) append remaining intervals strictly after `new`.',
    dryRun: '[[1,3],[6,9]] + [2,5] -> [[1,5],[6,9]].',
    pythonSolution: `def insert_interval(intervals: list[list[int]], new_iv: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    i, n = 0, len(intervals)
    while i < n and intervals[i][1] < new_iv[0]:
        res.append(intervals[i]); i += 1
    while i < n and intervals[i][0] <= new_iv[1]:
        new_iv[0] = min(new_iv[0], intervals[i][0])
        new_iv[1] = max(new_iv[1], intervals[i][1])
        i += 1
    res.append(new_iv)
    res.extend(intervals[i:])
    return res`,
  },
  {
    id: 'dsa-t3-72',
    number: 72,
    title: 'Rotate Image (90° Clockwise In-Place)',
    tier: 'Tier 3',
    pattern: 'Matrix & Bit',
    difficulty: 'Medium',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    prompt: 'Rotate an n×n matrix 90 degrees clockwise in-place.',
    keyInsight: 'Two clean O(1)-space matrix operations: transpose across the main diagonal (`m[i][j] <-> m[j][i]`), then reverse every row.',
    dryRun: '[[1,2],[3,4]] -> transpose [[1,3],[2,4]] -> reverse rows [[3,1],[4,2]].',
    pythonSolution: `def rotate_image(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()`,
  },
  {
    id: 'dsa-t3-73',
    number: 73,
    title: 'Spiral Matrix',
    tier: 'Tier 3',
    pattern: 'Matrix & Bit',
    difficulty: 'Medium',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(1)',
    prompt: 'Return all elements of an m×n matrix in clockwise spiral order.',
    keyInsight: 'Maintain 4 shrinking boundaries (`top, bottom, left, right`) and guard the bottom/left passes with `if top <= bottom` and `if left <= right` to avoid double-reading 1-row/1-col strips.',
    dryRun: '[[1,2,3],[4,5,6],[7,8,9]] -> [1,2,3,6,9,8,7,4,5].',
    pythonSolution: `def spiral_order(m: list[list[int]]) -> list[int]:
    top, bot, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
    res: list[int] = []
    while top <= bot and left <= right:
        for c in range(left, right + 1): res.append(m[top][c])
        top += 1
        for r in range(top, bot + 1): res.append(m[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1): res.append(m[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1): res.append(m[r][left])
            left += 1
    return res`,
  },
  {
    id: 'dsa-t3-74',
    number: 74,
    title: 'Longest Palindromic Substring',
    tier: 'Tier 3',
    pattern: 'Strings & Two Pointers',
    difficulty: 'Medium',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    prompt: 'Return the longest palindromic contiguous substring inside s.',
    keyInsight: 'Expand outward from every index as both an odd center `(i, i)` and even center `(i, i+1)`—achieving O(1) space and clean code vs. 2D DP.',
    dryRun: '"babad" -> center 1("a") expands to "bab" (len 3).',
    pythonSolution: `def longest_palindrome(s: str) -> str:
    start = max_len = 0
    def expand(l: int, r: int) -> None:
        nonlocal start, max_len
        while l >= 0 and r < len(s) and s[l] == s[r]:
            if r - l + 1 > max_len:
                start, max_len = l, r - l + 1
            l -= 1; r += 1
    for i in range(len(s)):
        expand(i, i)
        expand(i, i + 1)
    return s[start:start + max_len]`,
  },
  {
    id: 'dsa-t3-75',
    number: 75,
    title: 'Edit Distance (Levenshtein 2D DP)',
    tier: 'Tier 3',
    pattern: 'Dynamic Programming',
    difficulty: 'Hard',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    prompt: 'Return minimum insert, delete, or replace operations to convert word1 into word2.',
    keyInsight: 'If `word1[i] == word2[j]`, zero cost (`dp[i+1][j+1]`); else `1 + min(insert dp[i][j+1], delete dp[i+1][j], replace dp[i+1][j+1])`.',
    dryRun: '"horse" -> "ros": replace h->r, delete r, delete e -> 3 ops.',
    pythonSolution: `def min_distance(w1: str, w2: str) -> int:
    m, n = len(w1), len(w2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][n] = m - i
    for j in range(n + 1): dp[m][j] = n - j
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if w1[i] == w2[j]:
                dp[i][j] = dp[i + 1][j + 1]
            else:
                dp[i][j] = 1 + min(dp[i + 1][j], dp[i][j + 1], dp[i + 1][j + 1])
    return dp[0][0]`,
  },
];

export const PYTHON_DRILLS: PythonCodingDrill[] = [
  {
    id: 'py-01',
    number: 1,
    title: 'Mutable Default Argument Trap',
    category: 'Core Pitfalls',
    difficulty: 'Easy',
    prompt: 'Why does `def add_item(x, bag=[]): bag.append(x); return bag` leak state across calls, and how do you fix it?',
    trapToAvoid: 'Default values are evaluated ONCE at `def` time—never use `[]` or `{}` as default parameters.',
    solutionCode: `def add_item(x: int, bag: list[int] | None = None) -> list[int]:
    if bag is None:
        bag = []
    bag.append(x)
    return bag`,
    expectedOutput: 'add_item(1) -> [1], add_item(2) -> [2] (isolated lists)',
  },
  {
    id: 'py-02',
    number: 2,
    title: 'Shallow Copy vs. Deep Copy on Nested Structures',
    category: 'Memory Model',
    difficulty: 'Easy',
    prompt: 'Explain what happens when you mutate `b[0].append(99)` after `b = a.copy()` on `a = [[1, 2], [3, 4]]`.',
    trapToAvoid: '`list.copy()` and `a[:]` only copy outer references—inner lists remain shared unless you use `copy.deepcopy(a)`.',
    solutionCode: `import copy
a = [[1, 2], [3, 4]]
b = copy.deepcopy(a)
b[0].append(99)
assert a == [[1, 2], [3, 4]]`,
    expectedOutput: 'a stays [[1, 2], [3, 4]] while b becomes [[1, 2, 99], [3, 4]]',
  },
  {
    id: 'py-03',
    number: 3,
    title: 'O(1) RAM Log Streaming Generator',
    category: 'Generators & Iterators',
    difficulty: 'Easy',
    prompt: 'Write a generator yielding only `"ERROR"` lines from a 5 GB server log without loading the file into memory.',
    trapToAvoid: 'Calling `f.readlines()` loads the entire 5 GB file into RAM and OOM-kills your container.',
    solutionCode: `def stream_errors(path: str):
    with open(path, 'r', encoding='utf-8') as f:
        for line in f:
            if 'ERROR' in line:
                yield line.strip()`,
    expectedOutput: 'Yields matching lines lazily in O(1) memory',
  },
  {
    id: 'py-04',
    number: 4,
    title: 'Retry Decorator With functools.wraps',
    category: 'Decorators',
    difficulty: 'Medium',
    prompt: 'Implement a parameterized `@retry(attempts=3)` decorator preserving function `__name__` and `__doc__`.',
    trapToAvoid: 'Forgetting `@wraps(fn)` breaks Flask/FastAPI route names, docstrings, and OpenAPI docs.',
    solutionCode: `from functools import wraps

def retry(attempts: int = 3):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for i in range(attempts):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if i == attempts - 1:
                        raise
        return wrapper
    return decorator`,
    expectedOutput: 'Retries transient failures up to 3 times while preserving metadata',
  },
  {
    id: 'py-05',
    number: 5,
    title: 'Late-Binding Closure Trap in Loops',
    category: 'Closures',
    difficulty: 'Medium',
    prompt: 'Why does `[lambda: i for i in range(3)]` return `[2, 2, 2]` instead of `[0, 1, 2]`, and how do you fix it?',
    trapToAvoid: 'Lambdas capture variable `i` by reference, not value; capture via default argument `lambda i=i: i`.',
    solutionCode: `funcs = [lambda i=i: i for i in range(3)]
assert [f() for f in funcs] == [0, 1, 2]`,
    expectedOutput: '[0, 1, 2]',
  },
  {
    id: 'py-06',
    number: 6,
    title: 'Custom Context Manager (`__enter__` / `__exit__`)',
    category: 'Context Managers',
    difficulty: 'Medium',
    prompt: 'Write a timer context manager using `contextlib.contextmanager` that guarantees cleanup even on exception.',
    trapToAvoid: 'Always wrap `yield` in `try ... finally` so resources release even when the `with` block raises.',
    solutionCode: `from contextlib import contextmanager
import time

@contextmanager
def timer(label: str):
    start = time.perf_counter()
    try:
        yield
    finally:
        ms = (time.perf_counter() - start) * 1000
        print(f'{label}: {ms:.2f}ms')`,
    expectedOutput: 'Prints elapsed ms even if inner code raises an error',
  },
  {
    id: 'py-07',
    number: 7,
    title: '`is` vs `==` & Small Integer Interning',
    category: 'Memory Model',
    difficulty: 'Easy',
    prompt: 'Why is `a = 256; b = 256; a is b` True in CPython while `a = 257; b = 257; a is b` can be False?',
    trapToAvoid: 'CPython caches small integers `[-5, 256]`. Always use `==` for value equality and `is` strictly for `None` (`x is None`).',
    solutionCode: `x = 1000
y = int('1000')
assert x == y
assert (x is y) is False`,
    expectedOutput: 'Value equality True, identity False',
  },
  {
    id: 'py-08',
    number: 8,
    title: 'Flatten Nested List Recursively',
    category: 'Recursion',
    difficulty: 'Easy',
    prompt: 'Flatten an arbitrarily nested list `[1, [2, [3, 4], 5]]` into `[1, 2, 3, 4, 5]`.',
    trapToAvoid: 'Avoid `isinstance(x, Iterable)` without excluding `str`/`bytes` (strings iterate into single-char strings infinitely!).',
    solutionCode: `def flatten(items):
    for x in items:
        if isinstance(x, list):
            yield from flatten(x)
        else:
            yield x`,
    expectedOutput: 'list(flatten([1, [2, [3, 4], 5]])) -> [1, 2, 3, 4, 5]',
  },
  {
    id: 'py-09',
    number: 9,
    title: 'First Non-Repeating Character in String',
    category: 'Collections',
    difficulty: 'Easy',
    prompt: 'Return the index of the first unique character in a string (or -1) in O(n) time.',
    trapToAvoid: 'Calling `s.count(ch)` inside a loop turns an O(n) problem into O(n²).',
    solutionCode: `from collections import Counter

def first_unique_char(s: str) -> int:
    freq = Counter(s)
    for i, ch in enumerate(s):
        if freq[ch] == 1:
            return i
    return -1`,
    expectedOutput: 'first_unique_char("leetcode") -> 0; first_unique_char("aabb") -> -1',
  },
  {
    id: 'py-10',
    number: 10,
    title: 'Dictionary Merge & Frequency Sorting',
    category: 'Collections',
    difficulty: 'Easy',
    prompt: 'Sort a dict of `{word: count}` by count descending, breaking ties alphabetically ascending.',
    trapToAvoid: 'Using `reverse=True` reverses BOTH keys! Negate numeric counts `key=lambda kv: (-kv[1], kv[0])` instead.',
    solutionCode: `def sort_word_counts(counts: dict[str, int]) -> list[tuple[str, int]]:
    return sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))`,
    expectedOutput: '{"b":2,"a":2,"c":3} -> [("c",3),("a",2),("b",2)]',
  },
  {
    id: 'py-11',
    number: 11,
    title: 'Asyncio Concurrent Fetch with `asyncio.gather`',
    category: 'Async & FastAPI',
    difficulty: 'Medium',
    prompt: 'Run 5 independent async API calls concurrently in ~200ms instead of sequentially in ~1000ms.',
    trapToAvoid: 'Awaiting inside a `for` loop executes sequentially; never use blocking `time.sleep()` or `requests.get()` inside `async def`.',
    solutionCode: `import asyncio

async def fetch_all(ids: list[int], fetch_one):
    return await asyncio.gather(*(fetch_one(i) for i in ids))`,
    expectedOutput: 'Executes all coroutines concurrently in max(latencies) instead of sum(latencies)',
  },
  {
    id: 'py-12',
    number: 12,
    title: 'FastAPI `Depends()` Yield Session Cleanup',
    category: 'Async & FastAPI',
    difficulty: 'Medium',
    prompt: 'Write a FastAPI dependency that opens a SQLAlchemy session and guarantees `db.close()` even when an endpoint raises.',
    trapToAvoid: 'Skipping `try ... finally` leaks DB pool connections until Postgres hits `max_connections`.',
    solutionCode: `def get_db(SessionLocal):
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()`,
    expectedOutput: 'Cleanly closes every DB session after response or exception',
  },
  {
    id: 'py-13',
    number: 13,
    title: 'Custom Hashable Dataclass (`frozen=True`)',
    category: 'OOP & Typing',
    difficulty: 'Easy',
    prompt: 'Create an immutable, hashable `Point(x, y)` dataclass usable as a dict key or set member.',
    trapToAvoid: 'Mutable dataclasses raise `TypeError: unhashable type` when inserted into a set/dict.',
    solutionCode: `from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Point:
    x: int
    y: int`,
    expectedOutput: '{Point(1, 2): "origin"} works with lower RAM via slots=True',
  },
  {
    id: 'py-14',
    number: 14,
    title: 'Diamond Inheritance & C3 MRO Order',
    category: 'OOP & Typing',
    difficulty: 'Medium',
    prompt: 'Predict `D.__mro__` for `class A`, `class B(A)`, `class C(A)`, `class D(B, C)` and explain `super()`.',
    trapToAvoid: '`super()` follows the C3 linearization MRO (`D -> B -> C -> A -> object`), not blindly the syntactic parent.',
    solutionCode: `class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass
assert [cls.__name__ for cls in D.__mro__] == ['D', 'B', 'C', 'A', 'object']`,
    expectedOutput: "['D', 'B', 'C', 'A', 'object']",
  },
  {
    id: 'py-15',
    number: 15,
    title: 'Rate-Limit Token Check Using `deque` Sliding Window',
    category: 'Backend Patterns',
    difficulty: 'Medium',
    prompt: 'Implement an in-memory sliding-window limiter allowing max `N` calls per `window_sec` seconds.',
    trapToAvoid: 'Using `list.pop(0)` is O(n); `collections.deque.popleft()` is O(1).',
    solutionCode: `from collections import deque

class SlidingWindowLimiter:
    def __init__(self, limit: int, window_sec: float) -> None:
        self.limit, self.window = limit, window_sec
        self.q: deque[float] = deque()

    def allow(self, now: float) -> bool:
        while self.q and now - self.q[0] >= self.window:
            self.q.popleft()
        if len(self.q) < self.limit:
            self.q.append(now)
            return True
        return False`,
    expectedOutput: 'Allows up to N calls per sliding window in O(1) amortized time',
  },
  {
    id: 'py-16',
    number: 16,
    title: 'Deduplicate List Preserving Insertion Order',
    category: 'Collections',
    difficulty: 'Easy',
    prompt: 'Remove duplicates from `[3, 1, 2, 3, 2, 4]` while preserving original first-seen order in O(n).',
    trapToAvoid: '`list(set(nums))` destroys ordering; `dict.fromkeys(nums)` preserves exact insertion order since Python 3.7+.',
    solutionCode: `def dedupe_ordered(items: list[int]) -> list[int]:
    return list(dict.fromkeys(items))`,
    expectedOutput: '[3, 1, 2, 4]',
  },
  {
    id: 'py-17',
    number: 17,
    title: 'Chunk Iterator for Batch DB Inserts',
    category: 'Generators & Iterators',
    difficulty: 'Easy',
    prompt: 'Split a list of 10,000 records into fixed-size batches of 500 for bulk SQL inserts.',
    trapToAvoid: 'Inserting 10,000 rows in 10,000 individual commits causes massive DB round-trip overhead.',
    solutionCode: `def chunks(seq: list, size: int):
    for i in range(0, len(seq), size):
        yield seq[i:i + size]`,
    expectedOutput: 'list(chunks([1,2,3,4,5], 2)) -> [[1,2], [3,4], [5]]',
  },
  {
    id: 'py-18',
    number: 18,
    title: 'Pydantic v2 Strict Field Validation',
    category: 'Async & FastAPI',
    difficulty: 'Easy',
    prompt: 'Define a Pydantic v2 schema rejecting negative prices and trimming blank whitespace on titles.',
    trapToAvoid: 'Validating payloads inside route bodies leads to messy manual `if` blocks and inconsistent error formats.',
    solutionCode: `from pydantic import BaseModel, Field

class GoalCreate(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    target_days: int = Field(gt=0, le=365)`,
    expectedOutput: 'Automatically rejects invalid payloads with HTTP 422 before hitting services',
  },
  {
    id: 'py-19',
    number: 19,
    title: 'Safe Deep Dict Getter (`a.b.c`)',
    category: 'Backend Patterns',
    difficulty: 'Easy',
    prompt: 'Safely traverse nested JSON payloads via dotted path `"user.profile.email"` returning a default on missing keys.',
    trapToAvoid: 'Chained `data["user"]["profile"]["email"]` crashes with `KeyError` or `TypeError` when any level is `None`.',
    solutionCode: `def deep_get(data: dict, path: str, default=None):
    cur = data
    for key in path.split('.'):
        if not isinstance(cur, dict) or key not in cur:
            return default
        cur = cur[key]
    return cur`,
    expectedOutput: 'Returns nested value or safe default without raising KeyError',
  },
  {
    id: 'py-20',
    number: 20,
    title: 'Timing-Safe Secret Comparison (`hmac.compare_digest`)',
    category: 'Security',
    difficulty: 'Easy',
    prompt: 'Compare webhook HMAC signatures safely without leaking byte-by-byte timing differences.',
    trapToAvoid: 'Standard `==` short-circuits on the first mismatched byte, enabling timing side-channel attacks.',
    solutionCode: `import hmac, hashlib

def verify_signature(payload: bytes, secret: bytes, sig_hex: str) -> bool:
    expected = hmac.new(secret, payload, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, sig_hex)`,
    expectedOutput: 'Constant-time signature verification (returns True/False)',
  },
];
