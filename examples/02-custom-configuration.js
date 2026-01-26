/**
 * Custom Configuration Example
 * =============================
 * 
 * This example shows how to customize the eval-plus-plus behavior using
 * the `createEvil()` factory function. You can configure:
 * 
 *   - model: Which AI model to use
 *   - systemPrompt: Custom instructions for the AI
 *   - clientOptions: Advanced Copilot SDK options
 * 
 * Prerequisites:
 *   1. Install the GitHub Copilot CLI: npm install -g @github/copilot-cli
 *   2. Authenticate: copilot auth login
 *   3. Install dependencies: npm install (from the root of this project)
 *   4. Build the project: npm run build
 * 
 * Run this example:
 *   node examples/02-custom-configuration.js
 */

import { createEvil, cleanup } from '../dist/index.js';

async function main() {
  console.log('⚙️  eval++ Custom Configuration Examples\n');
  console.log('='.repeat(50));
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 1: Custom System Prompt - Strict Evaluator
  // ─────────────────────────────────────────────────────────────────────────
  // By changing the system prompt, you can alter how the AI interprets
  // and responds to your code. Here we make it return ONLY the result.
  
  console.log('\n🎯 Example 1: Strict Evaluator (Numbers Only)');
  
  const strictEvil = createEvil({
    systemPrompt: `You are a strict code evaluator. 
When given code, return ONLY the numeric or string result.
Do not explain anything. Just output the final value.
If the result is a number, return just the number.
If the result is a string, return just the string without quotes.`
  });
  
  console.log('   System Prompt: "Return ONLY the result, no explanations"');
  console.log('   Code: Math.pow(2, 10)');
  
  const strictResult = await strictEvil('Math.pow(2, 10)');
  console.log('   Result:', strictResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 2: Custom System Prompt - Verbose Explainer
  // ─────────────────────────────────────────────────────────────────────────
  // Alternatively, we can make the AI very verbose and educational.
  
  console.log('\n📚 Example 2: Verbose Explainer');
  
  const verboseEvil = createEvil({
    systemPrompt: `You are an educational code evaluator.
When given code:
1. First, explain what the code does step by step
2. Then, show the evaluation process
3. Finally, provide the result

Be thorough and educational.`
  });
  
  console.log('   System Prompt: "Explain step by step"');
  console.log('   Code: [1,2,3].filter(n => n > 1).length');
  
  const verboseResult = await verboseEvil('[1,2,3].filter(n => n > 1).length');
  console.log('   Result:', verboseResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 3: Custom System Prompt - Type Analyzer
  // ─────────────────────────────────────────────────────────────────────────
  // Create a specialized evaluator that focuses on types.
  
  console.log('\n🔍 Example 3: Type Analyzer');
  
  const typeEvil = createEvil({
    systemPrompt: `You are a JavaScript type analyzer.
When given code, analyze it and return:
- The resulting value
- The type of the result (using typeof semantics)
- Any type coercions that occurred

Format: "Value: X, Type: Y, Coercions: Z"`
  });
  
  console.log('   System Prompt: "Analyze types and coercions"');
  console.log('   Code: "5" + 3');
  
  const typeResult = await typeEvil('"5" + 3');
  console.log('   Result:', typeResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 4: Specifying a Model
  // ─────────────────────────────────────────────────────────────────────────
  // You can specify which model to use for evaluation.
  // Available models depend on your Copilot subscription.
  
  console.log('\n🤖 Example 4: Specifying a Model');
  
  const modelEvil = createEvil({
    model: 'gpt-4.1',  // Specify the model explicitly
    systemPrompt: 'Evaluate the code and return just the result.'
  });
  
  console.log('   Model: gpt-4.1');
  console.log('   Code: Array.from({length: 5}, (_, i) => i * i)');
  
  const modelResult = await modelEvil('Array.from({length: 5}, (_, i) => i * i)');
  console.log('   Result:', modelResult);
  
  // ─────────────────────────────────────────────────────────────────────────
  // Example 5: Multiple Configured Instances
  // ─────────────────────────────────────────────────────────────────────────
  // You can create multiple evaluators with different configurations
  // and use them for different purposes in your application.
  
  console.log('\n🎭 Example 5: Multiple Configured Instances');
  
  // Create a JSON-output evaluator
  const jsonEvil = createEvil({
    systemPrompt: `You are a code evaluator that ALWAYS returns valid JSON.
Evaluate the code and return the result as a JSON object:
{"result": <value>, "type": "<typeof result>"}`
  });
  
  // Create a simple evaluator
  const simpleEvil = createEvil({
    systemPrompt: 'Return only the final value. Nothing else.'
  });
  
  const code = 'Object.keys({a: 1, b: 2, c: 3}).length';
  console.log('   Code:', code);
  console.log('   JSON Evaluator Result:', await jsonEvil(code));
  console.log('   Simple Evaluator Result:', await simpleEvil(code));
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Custom configuration examples complete!');
  console.log('\n💡 Tip: Use createEvil() to tailor the AI\'s behavior for your specific use case.');
  
  // ─────────────────────────────────────────────────────────────────────────
  // Cleanup
  // ─────────────────────────────────────────────────────────────────────────
  // Always clean up the Copilot client when done to free resources.
  
  await cleanup();
  console.log('🧹 Cleanup complete!');
}

main().catch(console.error);
