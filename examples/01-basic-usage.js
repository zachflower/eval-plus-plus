/**
 * Basic Usage Example
 * ====================
 * 
 * This example demonstrates the simplest way to use eval-plus-plus.
 * The `evil()` function sends code to GitHub Copilot for "evaluation"
 * and returns the AI's interpretation of the result.
 * 
 * Prerequisites:
 *   1. Install the GitHub Copilot CLI: npm install -g @github/copilot-cli
 *   2. Authenticate: copilot auth login
 *   3. Install dependencies: npm install (from the root of this project)
 *   4. Build the project: npm run build
 * 
 * Run this example:
 *   node examples/01-basic-usage.js
 */

import evil from '../dist/index.js';

async function main() {
  console.log('🔮 eval++ Basic Usage Examples\n');
  console.log('='.repeat(50));
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 1: Simple Arithmetic
  // ─────────────────────────────────────────────────────────────────────────
  // The most basic use case - evaluating a mathematical expression.
  // Unlike regular eval(), this sends the expression to an AI model.
  
  console.log('\n📊 Example 1: Simple Arithmetic');
  console.log('   Code: 2 + 2');
  
  const arithmeticResult = await evil('2 + 2');
  console.log('   Result:', arithmeticResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 2: Math Functions
  // ─────────────────────────────────────────────────────────────────────────
  // You can use JavaScript's built-in Math functions.
  // The AI will interpret and "evaluate" them.
  
  console.log('\n📐 Example 2: Math Functions');
  console.log('   Code: Math.sqrt(16) * Math.PI');
  
  const mathResult = await evil('Math.sqrt(16) * Math.PI');
  console.log('   Result:', mathResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 3: String Operations
  // ─────────────────────────────────────────────────────────────────────────
  // String manipulation works too - the AI understands JavaScript semantics.
  
  console.log('\n📝 Example 3: String Operations');
  console.log('   Code: "Hello".toLowerCase() + " " + "WORLD".toLowerCase()');
  
  const stringResult = await evil('"Hello".toLowerCase() + " " + "WORLD".toLowerCase()');
  console.log('   Result:', stringResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 4: Array Operations
  // ─────────────────────────────────────────────────────────────────────────
  // Common array methods are understood by the model.
  
  console.log('\n📚 Example 4: Array Operations');
  console.log('   Code: [1, 2, 3, 4, 5].reduce((a, b) => a + b, 0)');
  
  const arrayResult = await evil('[1, 2, 3, 4, 5].reduce((a, b) => a + b, 0)');
  console.log('   Result:', arrayResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 5: Complex Expression
  // ─────────────────────────────────────────────────────────────────────────
  // You can chain multiple operations in a single expression.
  
  console.log('\n🔗 Example 5: Complex Expression');
  const complexCode = `
    const numbers = [1, 2, 3, 4, 5];
    const doubled = numbers.map(n => n * 2);
    const sum = doubled.reduce((a, b) => a + b, 0);
    sum
  `;
  console.log('   Code:', complexCode.trim().split('\n').map(l => '         ' + l.trim()).join('\n').trim());
  
  const complexResult = await evil(complexCode);
  console.log('   Result:', complexResult);
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Basic usage examples complete!');
  console.log('\n💡 Tip: Remember that results are AI-interpreted, not actually executed.');
  console.log('   For precise computation, use regular JavaScript. For fun and chaos, use evil().');
}

main().catch(console.error);
