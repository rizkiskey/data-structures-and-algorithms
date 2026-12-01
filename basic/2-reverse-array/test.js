const assert = require("assert");
const { reverseWithNewArray, reverseInPlace } = require("./index");

// Test cases shared by both solutions: [input, expected output]
const cases = [
  { name: "odd length", input: [1, 2, 3, 4, 5], expected: [5, 4, 3, 2, 1] },
  { name: "even length", input: [1, 2, 3, 4], expected: [4, 3, 2, 1] },
  { name: "empty array", input: [], expected: [] },
  { name: "single element", input: [7], expected: [7] },
  { name: "two elements", input: [1, 2], expected: [2, 1] },
  { name: "duplicates", input: [1, 1, 2, 2], expected: [2, 2, 1, 1] },
  { name: "negative numbers", input: [-1, 0, 3, -5], expected: [-5, 3, 0, -1] },
  { name: "strings", input: ["a", "b", "c"], expected: ["c", "b", "a"] },
];

let passed = 0;

function run(label, fn) {
  try {
    fn();
    console.log(`PASS: ${label}`);
    passed++;
  } catch (error) {
    console.error(`FAIL: ${label}`);
    console.error(error.message);
    process.exitCode = 1;
  }
}

// Solution 1: new array
for (const { name, input, expected } of cases) {
  run(`reverseWithNewArray - ${name}`, () => {
    const copy = [...input];
    const result = reverseWithNewArray(copy);

    assert.deepStrictEqual(result, expected);
    // The original array must not be modified
    assert.deepStrictEqual(copy, input);
    // The result must be a different array
    assert.notStrictEqual(result, copy);
  });
}

// Solution 2: in-place swapping
for (const { name, input, expected } of cases) {
  run(`reverseInPlace - ${name}`, () => {
    const copy = [...input];
    const result = reverseInPlace(copy);

    assert.deepStrictEqual(result, expected);
    // The original array must be modified directly
    assert.deepStrictEqual(copy, expected);
    // The function must return the same array reference
    assert.strictEqual(result, copy);
  });
}

console.log(`\n${passed} tests passed`);
