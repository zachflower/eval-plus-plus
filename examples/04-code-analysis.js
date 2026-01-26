/**
 * Code Analysis Example
 * ======================
 * 
 * This example shows how eval-plus-plus can be used for code analysis
 * beyond simple evaluation. By crafting appropriate prompts and system
 * configurations, you can use it to understand, explain, and analyze code.
 * 
 * Prerequisites:
 *   1. Install the GitHub Copilot CLI: npm install -g @github/copilot-cli
 *   2. Authenticate: copilot auth login
 *   3. Install dependencies: npm install (from the root of this project)
 *   4. Build the project: npm run build
 * 
 * Run this example:
 *   node examples/04-code-analysis.js
 */

import { createEvil, cleanup } from '../dist/index.js';

async function main() {
  console.log('🔬 eval++ Code Analysis Examples\n');
  console.log('='.repeat(50));
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 1: Time Complexity Analyzer
  // ─────────────────────────────────────────────────────────────────────────
  // Create an evaluator that analyzes algorithmic complexity.
  
  console.log('\n⏱️  Example 1: Time Complexity Analysis');
  
  const complexityEvil = createEvil({
    systemPrompt: `You are an algorithm complexity analyzer.
When given code, analyze its time and space complexity.
Format your response as:
- Time Complexity: O(?)
- Space Complexity: O(?)
- Brief explanation (1-2 sentences)`
  });
  
  const bubbleSortCode = `
    function bubbleSort(arr) {
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          }
        }
      }
      return arr;
    }
  `;
  
  console.log('   Analyzing: Bubble Sort');
  const bubbleResult = await complexityEvil(bubbleSortCode);
  console.log('   Result:', bubbleResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 2: Security Auditor
  // ─────────────────────────────────────────────────────────────────────────
  // Check code for potential security issues.
  
  console.log('\n🔒 Example 2: Security Audit');
  
  const securityEvil = createEvil({
    systemPrompt: `You are a security code auditor.
Analyze the given code for potential security vulnerabilities.
List any issues found with severity (HIGH/MEDIUM/LOW).
If the code is safe, say "No issues found."`
  });
  
  const unsafeCode = `
    function processUserInput(userInput) {
      const query = "SELECT * FROM users WHERE name = '" + userInput + "'";
      db.execute(query);
      document.innerHTML = userInput;
    }
  `;
  
  console.log('   Analyzing: User input processing function');
  const securityResult = await securityEvil(unsafeCode);
  console.log('   Result:', securityResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 3: Code Explainer
  // ─────────────────────────────────────────────────────────────────────────
  // Generate human-readable explanations of code.
  
  console.log('\n📖 Example 3: Code Explanation');
  
  const explainerEvil = createEvil({
    systemPrompt: `You are a code explainer for beginners.
Explain what the given code does in simple, clear terms.
Use analogies if helpful. Avoid jargon.
Keep the explanation under 100 words.`
  });
  
  const complexCode = `
    const memoize = fn => {
      const cache = new Map();
      return (...args) => {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const result = fn(...args);
        cache.set(key, result);
        return result;
      };
    };
  `;
  
  console.log('   Explaining: Memoization higher-order function');
  const explainResult = await explainerEvil(complexCode);
  console.log('   Result:', explainResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 4: Test Generator
  // ─────────────────────────────────────────────────────────────────────────
  // Generate test cases for a function.
  
  console.log('\n🧪 Example 4: Test Case Generation');
  
  const testEvil = createEvil({
    systemPrompt: `You are a test case generator.
Given a function, generate 3-5 test cases that would thoroughly test it.
Format each test case as:
- Input: ...
- Expected Output: ...
- Edge case being tested: ...`
  });
  
  const functionToTest = `
    function isPalindrome(str) {
      const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
      return cleaned === cleaned.split('').reverse().join('');
    }
  `;
  
  console.log('   Generating tests for: isPalindrome function');
  const testResult = await testEvil(functionToTest);
  console.log('   Result:', testResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 5: Refactoring Suggestions
  // ─────────────────────────────────────────────────────────────────────────
  // Get suggestions for improving code.
  
  console.log('\n🔧 Example 5: Refactoring Suggestions');
  
  const refactorEvil = createEvil({
    systemPrompt: `You are a code reviewer focused on refactoring.
Analyze the code and suggest improvements for:
- Readability
- Performance
- Modern JavaScript practices
Provide specific, actionable suggestions.`
  });
  
  const oldCode = `
    function getUsers(users, active, admin) {
      var result = [];
      for (var i = 0; i < users.length; i++) {
        if (active == true) {
          if (users[i].active == true) {
            if (admin == true) {
              if (users[i].role == 'admin') {
                result.push(users[i]);
              }
            } else {
              result.push(users[i]);
            }
          }
        } else {
          result.push(users[i]);
        }
      }
      return result;
    }
  `;
  
  console.log('   Analyzing: Legacy user filtering function');
  const refactorResult = await refactorEvil(oldCode);
  console.log('   Result:', refactorResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 6: Documentation Generator
  // ─────────────────────────────────────────────────────────────────────────
  // Generate JSDoc documentation for code.
  
  console.log('\n📝 Example 6: Documentation Generation');
  
  const docEvil = createEvil({
    systemPrompt: `You are a documentation generator.
Generate JSDoc comments for the given function.
Include @param, @returns, @throws (if applicable), and @example.`
  });
  
  const undocumentedCode = `
    function debounce(func, wait, immediate) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          timeout = null;
          if (!immediate) func.apply(this, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(this, args);
      };
    }
  `;
  
  console.log('   Documenting: debounce function');
  const docResult = await docEvil(undocumentedCode);
  console.log('   Result:', docResult);
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Code analysis examples complete!');
  console.log('\n💡 Key Takeaways:');
  console.log('   1. Custom system prompts transform evil() into specialized tools');
  console.log('   2. Use for complexity analysis, security audits, explanations');
  console.log('   3. Generate tests, documentation, and refactoring suggestions');
  console.log('   4. Results depend on AI interpretation - always verify!');
  
  await cleanup();
}

main().catch(console.error);
