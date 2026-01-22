import { Problem } from '../types.js';

export const problems: Problem[] = [
  {
    id: '1',
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    difficulty: 'easy',
    starterCode: `function twoSum(nums, target) {
  // Your code here
}`,
    testCases: [
      { input: 'nums = [2,7,11,15], target = 9', expectedOutput: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', expectedOutput: '[1,2]' },
      { input: 'nums = [3,3], target = 6', expectedOutput: '[0,1]' },
    ],
    hints: [
      'Use a hash map to store numbers and their indices',
      'For each number, check if target - number exists in the map',
    ],
  },
  {
    id: '2',
    title: 'Reverse Linked List',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    difficulty: 'medium',
    starterCode: `function reverseList(head) {
  // Your code here
}`,
    testCases: [
      { input: 'head = [1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', expectedOutput: '[2,1]' },
      { input: 'head = []', expectedOutput: '[]' },
    ],
    hints: [
      'Use three pointers: prev, current, and next',
      'Iterate through the list and reverse the links',
    ],
  },
  {
    id: '3',
    title: 'Binary Tree Maximum Path Sum',
    description: 'A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. Find the maximum path sum.',
    difficulty: 'hard',
    starterCode: `function maxPathSum(root) {
  // Your code here
}`,
    testCases: [
      { input: 'root = [1,2,3]', expectedOutput: '6' },
      { input: 'root = [-10,9,20,null,null,15,7]', expectedOutput: '42' },
    ],
    hints: [
      'Use recursion to traverse the tree',
      'For each node, calculate the maximum path sum that goes through it',
      'Consider both paths that go through the node and paths that end at the node',
    ],
  },
];

