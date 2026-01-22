import { Problem } from '../types.js';

export const problems: Problem[] = [
  {
    id: '1',
    title: 'Two Sum',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    difficulty: 'easy',
    starterCode: `function twoSum(nums, target) {
  // Your code here
  return [];
}`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]',
      },
    ],
    testCases: [
      { input: 'nums = [2,7,11,15], target = 9', expectedOutput: '[0,1]', inputValue: { nums: [2,7,11,15], target: 9 }, expectedValue: [0,1] },
      { input: 'nums = [3,2,4], target = 6', expectedOutput: '[1,2]', inputValue: { nums: [3,2,4], target: 6 }, expectedValue: [1,2] },
      { input: 'nums = [3,3], target = 6', expectedOutput: '[0,1]', inputValue: { nums: [3,3], target: 6 }, expectedValue: [0,1] },
    ],
    constraints: [
      '2 ≤ nums.length ≤ 10⁴',
      '-10⁹ ≤ nums[i] ≤ 10⁹',
      '-10⁹ ≤ target ≤ 10⁹',
      'Only one valid answer exists.',
    ],
    hints: [
      'Use a hash map to store numbers and their indices',
      'For each number, check if target - number exists in the map',
    ],
    tags: ['Array', 'Hash Table'],
  },
  {
    id: '2',
    title: 'Best Time to Buy and Sell Stock',
    description: 'You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`th day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return `0`.',
    difficulty: 'easy',
    starterCode: `function maxProfit(prices) {
  // Your code here
  return 0;
}`,
    examples: [
      {
        input: 'prices = [7,1,5,3,6,4]',
        output: '5',
        explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.',
      },
      {
        input: 'prices = [7,6,4,3,1]',
        output: '0',
        explanation: 'In this case, no transactions are done and the max profit = 0.',
      },
    ],
    testCases: [
      { input: 'prices = [7,1,5,3,6,4]', expectedOutput: '5', inputValue: { prices: [7,1,5,3,6,4] }, expectedValue: 5 },
      { input: 'prices = [7,6,4,3,1]', expectedOutput: '0', inputValue: { prices: [7,6,4,3,1] }, expectedValue: 0 },
    ],
    constraints: [
      '1 ≤ prices.length ≤ 10⁵',
      '0 ≤ prices[i] ≤ 10⁴',
    ],
    hints: [
      'Keep track of the minimum price seen so far',
      'Calculate profit for each day and track the maximum',
    ],
    tags: ['Array', 'Dynamic Programming'],
  },
  {
    id: '3',
    title: 'Valid Parentheses',
    description: 'Given a string `s` containing just the characters `\'(\'`, `\')\'`, `\'{\'`, `\'}\'`, `\'[\'` and `\']\'`, determine if the input string is valid. An input string is valid if: 1) Open brackets must be closed by the same type of brackets. 2) Open brackets must be closed in the correct order. 3) Every close bracket has a corresponding open bracket of the same type.',
    difficulty: 'easy',
    starterCode: `function isValid(s) {
  // Your code here
  return false;
}`,
    examples: [
      {
        input: 's = "()"',
        output: 'true',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
      },
      {
        input: 's = "(]"',
        output: 'false',
      },
    ],
    testCases: [
      { input: 's = "()"', expectedOutput: 'true', inputValue: { s: '()' }, expectedValue: true },
      { input: 's = "()[]{}"', expectedOutput: 'true', inputValue: { s: '()[]{}' }, expectedValue: true },
      { input: 's = "(]"', expectedOutput: 'false', inputValue: { s: '(]' }, expectedValue: false },
    ],
    constraints: [
      '1 ≤ s.length ≤ 10⁴',
      's consists of parentheses only \'()[]{}\'.',
    ],
    hints: [
      'Use a stack to keep track of opening brackets',
      'When you see a closing bracket, check if it matches the most recent opening bracket',
    ],
    tags: ['String', 'Stack'],
  },
  {
    id: '4',
    title: 'Reverse Linked List',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    difficulty: 'medium',
    starterCode: `function reverseList(head) {
  // Your code here
  return null;
}`,
    examples: [
      {
        input: 'head = [1,2,3,4,5]',
        output: '[5,4,3,2,1]',
      },
      {
        input: 'head = [1,2]',
        output: '[2,1]',
      },
      {
        input: 'head = []',
        output: '[]',
      },
    ],
    testCases: [
      { input: 'head = [1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', expectedOutput: '[2,1]' },
      { input: 'head = []', expectedOutput: '[]' },
    ],
    constraints: [
      'The number of nodes in the list is the range [0, 5000].',
      '-5000 ≤ Node.val ≤ 5000',
    ],
    hints: [
      'Use three pointers: prev, current, and next',
      'Iterate through the list and reverse the links',
    ],
    tags: ['Linked List', 'Recursion'],
  },
  {
    id: '5',
    title: 'Longest Substring Without Repeating Characters',
    description: 'Given a string `s`, find the length of the longest substring without repeating characters.',
    difficulty: 'medium',
    starterCode: `function lengthOfLongestSubstring(s) {
  // Your code here
  return 0;
}`,
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.',
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3.',
      },
    ],
    testCases: [
      { input: 's = "abcabcbb"', expectedOutput: '3', inputValue: { s: 'abcabcbb' }, expectedValue: 3 },
      { input: 's = "bbbbb"', expectedOutput: '1', inputValue: { s: 'bbbbb' }, expectedValue: 1 },
      { input: 's = "pwwkew"', expectedOutput: '3', inputValue: { s: 'pwwkew' }, expectedValue: 3 },
    ],
    constraints: [
      '0 ≤ s.length ≤ 5 * 10⁴',
      's consists of English letters, digits, symbols and spaces.',
    ],
    hints: [
      'Use a sliding window approach',
      'Keep track of characters in the current window using a set or map',
    ],
    tags: ['Hash Table', 'String', 'Sliding Window'],
  },
  {
    id: '6',
    title: 'Binary Tree Maximum Path Sum',
    description: 'A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Note that the path does not need to pass through the root. The path sum of a path is the sum of the node values in the path. Given the `root` of a binary tree, return the maximum path sum of any non-empty path.',
    difficulty: 'hard',
    starterCode: `function maxPathSum(root) {
  // Your code here
  return 0;
}`,
    examples: [
      {
        input: 'root = [1,2,3]',
        output: '6',
        explanation: 'The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6.',
      },
      {
        input: 'root = [-10,9,20,null,null,15,7]',
        output: '42',
        explanation: 'The optimal path is 15 -> 20 -> 7 with a path sum of 15 + 20 + 7 = 42.',
      },
    ],
    testCases: [
      { input: 'root = [1,2,3]', expectedOutput: '6' },
      { input: 'root = [-10,9,20,null,null,15,7]', expectedOutput: '42' },
    ],
    constraints: [
      'The number of nodes in the tree is in the range [1, 3 * 10⁴].',
      '-1000 ≤ Node.val ≤ 1000',
    ],
    hints: [
      'Use recursion to traverse the tree',
      'For each node, calculate the maximum path sum that goes through it',
      'Consider both paths that go through the node and paths that end at the node',
    ],
    tags: ['Dynamic Programming', 'Tree', 'Depth-First Search'],
  },
  {
    id: '7',
    title: 'Contains Duplicate',
    description: 'Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.',
    difficulty: 'easy',
    starterCode: `function containsDuplicate(nums) {
  // Your code here
  return false;
}`,
    examples: [
      {
        input: 'nums = [1,2,3,1]',
        output: 'true',
      },
      {
        input: 'nums = [1,2,3,4]',
        output: 'false',
      },
      {
        input: 'nums = [1,1,1,3,3,4,3,2,4,2]',
        output: 'true',
      },
    ],
    testCases: [
      { input: 'nums = [1,2,3,1]', expectedOutput: 'true', inputValue: { nums: [1,2,3,1] }, expectedValue: true },
      { input: 'nums = [1,2,3,4]', expectedOutput: 'false', inputValue: { nums: [1,2,3,4] }, expectedValue: false },
      { input: 'nums = [1,1,1,3,3,4,3,2,4,2]', expectedOutput: 'true', inputValue: { nums: [1,1,1,3,3,4,3,2,4,2] }, expectedValue: true },
    ],
    constraints: [
      '1 ≤ nums.length ≤ 10⁵',
      '-10⁹ ≤ nums[i] ≤ 10⁹',
    ],
    hints: [
      'Use a hash set to track seen numbers',
      'If a number is already in the set, return true',
    ],
    tags: ['Array', 'Hash Table', 'Sorting'],
  },
  {
    id: '8',
    title: 'Maximum Subarray',
    description: 'Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum. A subarray is a contiguous part of an array.',
    difficulty: 'medium',
    starterCode: `function maxSubArray(nums) {
  // Your code here
  return 0;
}`,
    examples: [
      {
        input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        output: '6',
        explanation: '[4,-1,2,1] has the largest sum = 6.',
      },
      {
        input: 'nums = [1]',
        output: '1',
      },
      {
        input: 'nums = [5,4,-1,7,8]',
        output: '23',
      },
    ],
    testCases: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6', inputValue: { nums: [-2,1,-3,4,-1,2,1,-5,4] }, expectedValue: 6 },
      { input: 'nums = [1]', expectedOutput: '1', inputValue: { nums: [1] }, expectedValue: 1 },
      { input: 'nums = [5,4,-1,7,8]', expectedOutput: '23', inputValue: { nums: [5,4,-1,7,8] }, expectedValue: 23 },
    ],
    constraints: [
      '1 ≤ nums.length ≤ 10⁵',
      '-10⁴ ≤ nums[i] ≤ 10⁴',
    ],
    hints: [
      'Use Kadane\'s algorithm',
      'Keep track of the maximum sum ending at each position',
      'Either extend the previous subarray or start a new one',
    ],
    tags: ['Array', 'Divide and Conquer', 'Dynamic Programming'],
  },
  {
    id: '9',
    title: 'Product of Array Except Self',
    description: 'Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. The product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operator.',
    difficulty: 'medium',
    starterCode: `function productExceptSelf(nums) {
  // Your code here
  return [];
}`,
    examples: [
      {
        input: 'nums = [1,2,3,4]',
        output: '[24,12,8,6]',
      },
      {
        input: 'nums = [-1,1,0,-3,3]',
        output: '[0,0,9,0,0]',
      },
    ],
    testCases: [
      { input: 'nums = [1,2,3,4]', expectedOutput: '[24,12,8,6]', inputValue: { nums: [1,2,3,4] }, expectedValue: [24,12,8,6] },
      { input: 'nums = [-1,1,0,-3,3]', expectedOutput: '[0,0,9,0,0]', inputValue: { nums: [-1,1,0,-3,3] }, expectedValue: [0,0,9,0,0] },
    ],
    constraints: [
      '2 ≤ nums.length ≤ 10⁵',
      '-30 ≤ nums[i] ≤ 30',
      'The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.',
    ],
    hints: [
      'Use two passes: one for left products, one for right products',
      'Calculate prefix products and suffix products separately',
    ],
    tags: ['Array', 'Prefix Sum'],
  },
  {
    id: '10',
    title: 'Group Anagrams',
    description: 'Given an array of strings `strs`, group the anagrams together. You can return the answer in any order. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
    difficulty: 'medium',
    starterCode: `function groupAnagrams(strs) {
  // Your code here
  return [];
}`,
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
      },
      {
        input: 'strs = [""]',
        output: '[[""]]',
      },
      {
        input: 'strs = ["a"]',
        output: '[["a"]]',
      },
    ],
    testCases: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', expectedOutput: 'Grouped anagrams' },
      { input: 'strs = [""]', expectedOutput: '[[""]]' },
      { input: 'strs = ["a"]', expectedOutput: '[["a"]]' },
    ],
    constraints: [
      '1 ≤ strs.length ≤ 10⁴',
      '0 ≤ strs[i].length ≤ 100',
      'strs[i] consists of lowercase English letters.',
    ],
    hints: [
      'Use sorted strings as keys in a hash map',
      'Group strings that have the same sorted characters',
    ],
    tags: ['Array', 'Hash Table', 'String', 'Sorting'],
  },
  {
    id: '11',
    title: 'Top K Frequent Elements',
    description: 'Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.',
    difficulty: 'medium',
    starterCode: `function topKFrequent(nums, k) {
  // Your code here
  return [];
}`,
    examples: [
      {
        input: 'nums = [1,1,1,2,2,3], k = 2',
        output: '[1,2]',
      },
      {
        input: 'nums = [1], k = 1',
        output: '[1]',
      },
    ],
    testCases: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', expectedOutput: '[1,2]', inputValue: { nums: [1,1,1,2,2,3], k: 2 }, expectedValue: [1,2] },
      { input: 'nums = [1], k = 1', expectedOutput: '[1]', inputValue: { nums: [1], k: 1 }, expectedValue: [1] },
    ],
    constraints: [
      '1 ≤ nums.length ≤ 10⁵',
      '-10⁴ ≤ nums[i] ≤ 10⁴',
      'k is in the range [1, the number of unique elements in the array].',
    ],
    hints: [
      'Count frequencies using a hash map',
      'Use a heap or sort by frequency to get top k',
    ],
    tags: ['Array', 'Hash Table', 'Divide and Conquer', 'Sorting', 'Heap'],
  },
  {
    id: '12',
    title: 'Merge Intervals',
    description: 'Given an array of `intervals` where `intervals[i] = [starti, endi]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.',
    difficulty: 'medium',
    starterCode: `function merge(intervals) {
  // Your code here
  return [];
}`,
    examples: [
      {
        input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
        output: '[[1,6],[8,10],[15,18]]',
        explanation: 'Since intervals [1,3] and [2,6] overlap, merge them into [1,6].',
      },
      {
        input: 'intervals = [[1,4],[4,5]]',
        output: '[[1,5]]',
        explanation: 'Intervals [1,4] and [4,5] are considered overlapping.',
      },
    ],
    testCases: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', expectedOutput: '[[1,6],[8,10],[15,18]]' },
      { input: 'intervals = [[1,4],[4,5]]', expectedOutput: '[[1,5]]' },
    ],
    constraints: [
      '1 ≤ intervals.length ≤ 10⁴',
      'intervals[i].length == 2',
      '0 ≤ starti ≤ endi ≤ 10⁴',
    ],
    hints: [
      'Sort intervals by start time',
      'Merge overlapping intervals by comparing end times',
    ],
    tags: ['Array', 'Sorting'],
  },
  {
    id: '13',
    title: '3Sum',
    description: 'Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. Notice that the solution set must not contain duplicate triplets.',
    difficulty: 'medium',
    starterCode: `function threeSum(nums) {
  // Your code here
  return [];
}`,
    examples: [
      {
        input: 'nums = [-1,0,1,2,-1,-4]',
        output: '[[-1,-1,2],[-1,0,1]]',
      },
      {
        input: 'nums = [0,1,1]',
        output: '[]',
      },
      {
        input: 'nums = [0,0,0]',
        output: '[[0,0,0]]',
      },
    ],
    testCases: [
      { input: 'nums = [-1,0,1,2,-1,-4]', expectedOutput: 'Triplets that sum to zero' },
      { input: 'nums = [0,1,1]', expectedOutput: '[]' },
      { input: 'nums = [0,0,0]', expectedOutput: '[[0,0,0]]' },
    ],
    constraints: [
      '3 ≤ nums.length ≤ 3000',
      '-10⁵ ≤ nums[i] ≤ 10⁵',
    ],
    hints: [
      'Sort the array first',
      'Use two pointers for each fixed element',
      'Skip duplicates to avoid duplicate triplets',
    ],
    tags: ['Array', 'Two Pointers', 'Sorting'],
  },
  {
    id: '14',
    title: 'Container With Most Water',
    description: 'You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i`th line are `(i, 0)` and `(i, height[i])`. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.',
    difficulty: 'medium',
    starterCode: `function maxArea(height) {
  // Your code here
  return 0;
}`,
    examples: [
      {
        input: 'height = [1,8,6,2,5,4,8,3,7]',
        output: '49',
        explanation: 'The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49.',
      },
      {
        input: 'height = [1,1]',
        output: '1',
      },
    ],
    testCases: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', expectedOutput: '49', inputValue: { height: [1,8,6,2,5,4,8,3,7] }, expectedValue: 49 },
      { input: 'height = [1,1]', expectedOutput: '1', inputValue: { height: [1,1] }, expectedValue: 1 },
    ],
    constraints: [
      'n == height.length',
      '2 ≤ n ≤ 10⁵',
      '0 ≤ height[i] ≤ 10⁴',
    ],
    hints: [
      'Use two pointers starting from both ends',
      'Move the pointer with the smaller height',
      'Calculate area at each step and track maximum',
    ],
    tags: ['Array', 'Two Pointers', 'Greedy'],
  },
  {
    id: '15',
    title: 'Word Search',
    description: 'Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid. The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.',
    difficulty: 'medium',
    starterCode: `function exist(board, word) {
  // Your code here
  return false;
}`,
    examples: [
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
        output: 'true',
      },
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "SEE"',
        output: 'true',
      },
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"',
        output: 'false',
      },
    ],
    testCases: [
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', expectedOutput: 'true' },
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "SEE"', expectedOutput: 'true' },
      { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"', expectedOutput: 'false' },
    ],
    constraints: [
      'm == board.length',
      'n = board[i].length',
      '1 ≤ m, n ≤ 6',
      '1 ≤ word.length ≤ 15',
      'board and word consists of only lowercase and uppercase English letters.',
    ],
    hints: [
      'Use backtracking/DFS',
      'Mark visited cells and unmark when backtracking',
      'Check all four directions from each cell',
    ],
    tags: ['Array', 'Backtracking', 'Matrix'],
  },
  {
    id: '16',
    title: 'Merge k Sorted Lists',
    description: 'You are given an array of `k` linked-lists `lists`, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
    difficulty: 'hard',
    starterCode: `function mergeKLists(lists) {
  // Your code here
  return null;
}`,
    examples: [
      {
        input: 'lists = [[1,4,5],[1,3,4],[2,6]]',
        output: '[1,1,2,3,4,4,5,6]',
      },
      {
        input: 'lists = []',
        output: '[]',
      },
      {
        input: 'lists = [[]]',
        output: '[]',
      },
    ],
    testCases: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', expectedOutput: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', expectedOutput: '[]' },
      { input: 'lists = [[]]', expectedOutput: '[]' },
    ],
    constraints: [
      'k == lists.length',
      '0 ≤ k ≤ 10⁴',
      '0 ≤ lists[i].length ≤ 500',
      '-10⁴ ≤ lists[i][j] ≤ 10⁴',
      'lists[i] is sorted in ascending order.',
    ],
    hints: [
      'Use a min heap to always get the smallest element',
      'Or merge lists two at a time',
      'Or collect all values, sort, and rebuild the list',
    ],
    tags: ['Linked List', 'Divide and Conquer', 'Heap', 'Merge Sort'],
  },
];
