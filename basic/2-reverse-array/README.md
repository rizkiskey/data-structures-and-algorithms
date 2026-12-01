# Reverse an Array

Reverse the order of the elements in an array **without** using the built-in `.reverse()` method.

**Topics:** Array, Two Pointers

```
Input:  [1, 2, 3, 4, 5]
Output: [5, 4, 3, 2, 1]
```

## Solutions

### 1. Using a new array (`reverseWithNewArray`)

Create an empty array, then iterate over the input from the last index to the first and push each element into the new array. The original array is not modified.

- **Time complexity:** O(n)
- **Space complexity:** O(n)

### 2. In-place swapping (`reverseInPlace`)

Use two pointers: `left` starts at the first index and `right` starts at the last index. Swap the two elements, then move `left` forward and `right` backward until they meet. The original array is modified directly and no extra array is created.

- **Time complexity:** O(n)
- **Space complexity:** O(1)

## Comparison

|                             | New array                      | In-place swapping                        |
| --------------------------- | ------------------------------ | ---------------------------------------- |
| Modifies the original array | No                             | Yes                                      |
| Extra memory                | O(n)                           | O(1)                                     |
| Number of operations        | n pushes                       | n / 2 swaps                              |
| Best used when              | The original must be preserved | Memory matters or mutation is acceptable |

## Usage

```js
const { reverseWithNewArray, reverseInPlace } = require("./index");

const a = [1, 2, 3, 4, 5];
console.log(reverseWithNewArray(a)); // [5, 4, 3, 2, 1]
console.log(a); // [1, 2, 3, 4, 5] (unchanged)

const b = [1, 2, 3, 4, 5];
console.log(reverseInPlace(b)); // [5, 4, 3, 2, 1]
console.log(b); // [5, 4, 3, 2, 1] (modified)
```

## Running the tests

```bash
npm test
```

The tests cover odd and even lengths, an empty array, a single element, duplicates, negative numbers, and strings. They also check that the first solution leaves the original array untouched and that the second one modifies it in place.

## Project structure

```
.
├── index.js      # Both solutions
├── test.js       # Test cases (Node.js assert)
├── package.json
└── README.md
```
