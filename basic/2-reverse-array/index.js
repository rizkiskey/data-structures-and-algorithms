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

/**
 * Solution 2: Reverse in place using two pointers.
 * Swap the elements at the left and right pointers, then move both
 * pointers toward the center until they meet. The original array is
 * modified directly.
 *
 * Time complexity:  O(n) - each element is visited once (n / 2 swaps)
 * Space complexity: O(1) - only a few extra variables are used
 *
 * @param {number[]} arr - The array to reverse (modified in place)
 * @returns {number[]} The same array, now in reverse order
 */
function reverseInPlace(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    // Swap the two elements using a temporary variable
    const temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }

  return arr;
}

module.exports = { reverseWithNewArray, reverseInPlace };
