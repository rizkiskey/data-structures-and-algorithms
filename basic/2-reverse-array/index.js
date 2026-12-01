// Reverse an Array
// Topic: Array, Two Pointers
// Goal: Reverse the order of elements without using .reverse()

/**
 * Solution 1: Reverse using a new array.
 * Iterate from the last index to the first and push each element
 * into a new array. The original array is left untouched.
 *
 * Time complexity:  O(n) - one pass over the input
 * Space complexity: O(n) - a new array of the same size is created
 *
 * @param {number[]} arr - The array to reverse
 * @returns {number[]} A new array with the elements in reverse order
 */
function reverseWithNewArray(arr) {
  const result = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }

  return result;
}

module.exports = { reverseWithNewArray };
