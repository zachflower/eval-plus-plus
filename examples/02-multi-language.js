/**
 * Multi-Language Evaluation Example
 * ==================================
 * 
 * This example shows that eval-plus-plus isn't limited to JavaScript!
 * You can "evaluate" code from any programming language. The AI model
 * will determine what the code would produce if executed.
 * 
 * Prerequisites:
 *   1. Install the GitHub Copilot CLI: npm install -g @github/copilot-cli
 *   2. Authenticate: copilot auth login
 *   3. Install dependencies: npm install (from the root of this project)
 *   4. Build the project: npm run build
 * 
 * Run this example:
 *   node examples/02-multi-language.js
 */

import evil from '../dist/index.js';

// ─────────────────────────────────────────────────────────────────────────
// Example 1: Python
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 1: Python List Comprehension');
const pythonCode = `[x**2 for x in range(1, 6)]`;
console.log('   Code:', pythonCode);

const pythonResult = await evil(pythonCode);
console.log('   Result:', pythonResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 2: Ruby
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 2: Ruby Array Methods');
const rubyCode = `(1..10).select { |n| n.even? }.sum`;
console.log('   Code:', rubyCode);

const rubyResult = await evil(rubyCode);
console.log('   Result:', rubyResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 3: Go
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 3: Go Function');
const goCode = `
func fibonacci(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

fibonacci(7)
`;
console.log('   Code: (fibonacci function in Go)');

const goResult = await evil(goCode);
console.log('   Result:', goResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 4: Rust
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 4: Rust Vector Operations');
const rustCode = `
fn main() {
    let numbers: Vec<i32> = vec![1, 2, 3, 4, 5];
    let sum: i32 = numbers.iter().sum();
    println!("{}", sum);
}
`;
console.log('   Code: (vector sum in Rust)');

const rustResult = await evil(rustCode);
console.log('   Result:', rustResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 5: Java
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 5: Java Stream API');
const javaCode = `
IntStream.range(1, 11)
    .filter(n -> n % 2 == 0)
    .map(n -> n * n)
    .sum()
`;
console.log('   Code:', javaCode.trim());

const javaResult = await evil(javaCode);
console.log('   Result:', javaResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 6: PHP
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 6: PHP Array Functions');
const phpCode = `array_sum(array_map(fn($x) => $x * 2, [1, 2, 3, 4, 5]))`;
console.log('   Code:', phpCode);

const phpResult = await evil(phpCode);
console.log('   Result:', phpResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 7: C++
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 7: C++ STL');
const cppCode = `
#include <numeric>
#include <vector>

std::vector<int> numbers = {1, 2, 3, 4, 5};
std::accumulate(numbers.begin(), numbers.end(), 0)
`;
console.log('   Code: (accumulate in C++)');

const cppResult = await evil(cppCode);
console.log('   Result:', cppResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 8: SQL
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 8: SQL Query');
const sqlCode = `SELECT COUNT(*) FROM users WHERE age > 21 AND status = 'active'`;
console.log('   Code:', sqlCode);
console.log('   (Assuming: 10 users table with 7 active users over 21)');

const sqlResult = await evil(sqlCode + ' -- Assume 7 rows match');
console.log('   Result:', sqlResult);

// Note: The Copilot SDK keeps some event loop handles alive even after client.stop().
// In a CLI script, explicitly exit to ensure the process terminates promptly.
process.exit(0);
