/**
 * Error Handling Example
 * =======================
 * 
 * This example demonstrates how eval-plus-plus handles errors and edge cases.
 * Unlike regular eval(), which throws runtime errors, evil() asks an AI to
 * analyze problematic code - often providing explanations instead of crashes.
 * 
 * Prerequisites:
 *   1. Install the GitHub Copilot CLI: npm install -g @github/copilot-cli
 *   2. Authenticate: copilot auth login
 *   3. Install dependencies: npm install (from the root of this project)
 *   4. Build the project: npm run build
 * 
 * Run this example:
 *   node examples/03-error-handling.js
 */

import evil, { createEvil, cleanup } from '../dist/index.js';

async function main() {
  console.log('⚠️  eval++ Error Handling Examples\n');
  console.log('='.repeat(50));
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 1: Invalid Input Handling
  // ─────────────────────────────────────────────────────────────────────────
  // evil() validates its input and throws if you pass empty or non-string values.
  // This is a synchronous validation that happens before any API call.
  
  console.log('\n🚫 Example 1: Invalid Input Handling');
  
  console.log('   Testing empty string...');
  try {
    await evil('');
  } catch (error) {
    console.log('   ✓ Caught error:', error.message);
  }
  
  console.log('   Testing null...');
  try {
    await evil(null);
  } catch (error) {
    console.log('   ✓ Caught error:', error.message);
  }
  
  console.log('   Testing undefined...');
  try {
    await evil(undefined);
  } catch (error) {
    console.log('   ✓ Caught error:', error.message);
  }
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 2: Syntactically Invalid Code
  // ─────────────────────────────────────────────────────────────────────────
  // Regular eval() would throw a SyntaxError. evil() asks the AI to analyze
  // the broken code and typically explains what's wrong.
  
  console.log('\n🔧 Example 2: Syntactically Invalid Code');
  
  const brokenCode = 'function( { return 42 }';
  console.log('   Code:', brokenCode);
  
  const syntaxResult = await evil(brokenCode);
  console.log('   AI Response:', syntaxResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 3: Runtime Errors in Code
  // ─────────────────────────────────────────────────────────────────────────
  // Code that would throw at runtime is analyzed by the AI instead.
  // The AI explains what would happen if this code were actually executed.
  
  console.log('\n💥 Example 3: Runtime Errors');
  
  const runtimeErrorCode = 'JSON.parse("{invalid json}")';
  console.log('   Code:', runtimeErrorCode);
  
  const runtimeResult = await evil(runtimeErrorCode);
  console.log('   AI Response:', runtimeResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 4: Undefined Variables
  // ─────────────────────────────────────────────────────────────────────────
  // References to undefined variables would throw ReferenceError in real eval().
  // The AI typically identifies the issue and explains it.
  
  console.log('\n❓ Example 4: Undefined Variables');
  
  const undefinedVarCode = 'someUndefinedVariable + 10';
  console.log('   Code:', undefinedVarCode);
  
  const undefinedResult = await evil(undefinedVarCode);
  console.log('   AI Response:', undefinedResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 5: Division by Zero and Edge Cases
  // ─────────────────────────────────────────────────────────────────────────
  // JavaScript doesn't throw on division by zero (returns Infinity or NaN).
  // The AI should correctly identify the result.
  
  console.log('\n➗ Example 5: Division by Zero');
  
  const divisionCode = '1 / 0';
  console.log('   Code:', divisionCode);
  
  const divisionResult = await evil(divisionCode);
  console.log('   AI Response:', divisionResult);
  
  const nanCode = '0 / 0';
  console.log('   Code:', nanCode);
  
  const nanResult = await evil(nanCode);
  console.log('   AI Response:', nanResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 6: Try-Catch in Evaluated Code
  // ─────────────────────────────────────────────────────────────────────────
  // You can include error handling in the code you're evaluating.
  
  console.log('\n🛡️  Example 6: Try-Catch in Evaluated Code');
  
  const tryCatchCode = `
    try {
      JSON.parse("not valid json");
    } catch (e) {
      "Caught: " + e.name;
    }
  `;
  console.log('   Code: (try-catch block parsing invalid JSON)');
  
  const tryCatchResult = await evil(tryCatchCode);
  console.log('   AI Response:', tryCatchResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 7: Graceful Error Handling Pattern
  // ─────────────────────────────────────────────────────────────────────────
  // Here's a recommended pattern for handling errors in your application.
  
  console.log('\n📋 Example 7: Graceful Error Handling Pattern');
  
  async function safeEvil(code) {
    try {
      const result = await evil(code);
      return { success: true, result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
  
  // Test with valid code
  const validResult = await safeEvil('2 + 2');
  console.log('   Valid code result:', validResult);
  
  // Test with invalid input
  const invalidResult = await safeEvil('');
  console.log('   Invalid input result:', invalidResult);
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Error handling examples complete!');
  console.log('\n💡 Key Takeaways:');
  console.log('   1. evil() validates input before making API calls');
  console.log('   2. Syntax/runtime errors in code are analyzed, not thrown');
  console.log('   3. Always wrap evil() calls in try-catch for production use');
  console.log('   4. The AI often provides helpful explanations of errors');
  
  await cleanup();
}

main().catch(console.error);
