/**
 * Natural Language "Evaluation" Example
 * =======================================
 * 
 * Who says you can only evaluate *code*? This example shows how evil()
 * can "evaluate" natural language expressions, mathematical word problems,
 * and even whimsical interpretations like Shakespearean English!
 * 
 * Prerequisites:
 *   1. Install the GitHub Copilot CLI: npm install -g @github/copilot-cli
 *   2. Authenticate: copilot auth login
 *   3. Install dependencies: npm install (from the root of this project)
 *   4. Build the project: npm run build
 * 
 * Run this example:
 *   node examples/03-natural-language.js
 */

import evil from '../dist/index.js';

// ─────────────────────────────────────────────────────────────────────────
// Example 1: Mathematical Word Problems
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 1: Mathematical Word Problem');
const wordProblem = 'If Alice has 3 apples and Bob gives her 5 more, how many apples does Alice have?';
console.log('   Problem:', wordProblem);

const wordResult = await evil(wordProblem);
console.log('   Result:', wordResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 2: Plain English Arithmetic
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 2: Plain English Arithmetic');
const plainEnglish = 'What is seven times eight minus twelve?';
console.log('   Question:', plainEnglish);

const plainResult = await evil(plainEnglish);
console.log('   Result:', plainResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 3: Unit Conversions
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 3: Unit Conversion');
const conversion = 'Convert 100 degrees Fahrenheit to Celsius';
console.log('   Request:', conversion);

const conversionResult = await evil(conversion);
console.log('   Result:', conversionResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 4: Logical Reasoning
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 4: Logical Reasoning');
const logic = 'If it is raining AND I have an umbrella, then I will stay dry. It is raining and I have an umbrella. Will I stay dry?';
console.log('   Logic:', logic);

const logicResult = await evil(logic);
console.log('   Result:', logicResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 5: Shakespearean English
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 5: Shakespearean Math');
const shakespeare = 'What be the sum of two score and ten with a dozen?';
console.log('   Question:', shakespeare);

const shakespeareResult = await evil(shakespeare);
console.log('   Result:', shakespeareResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 6: Pirate Speak
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 6: Pirate Arithmetic');
const pirate = "If ye have 8 pieces o' eight and ye plunder 15 more doubloons, what be yer treasure count?";
console.log('   Question:', pirate);

const pirateResult = await evil(pirate);
console.log('   Result:', pirateResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 7: Time Calculations
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 7: Time Calculation');
const timeCalc = 'If a meeting starts at 2:30 PM and lasts for 90 minutes, when does it end?';
console.log('   Question:', timeCalc);

const timeResult = await evil(timeCalc);
console.log('   Result:', timeResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 8: Percentage Problems
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 8: Percentage');
const percentage = 'What is 15% of 200?';
console.log('   Question:', percentage);

const percentageResult = await evil(percentage);
console.log('   Result:', percentageResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 9: Binary Logic
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 9: Binary to Decimal');
const binary = 'What is binary 1101 in decimal?';
console.log('   Question:', binary);

const binaryResult = await evil(binary);
console.log('   Result:', binaryResult);

// ─────────────────────────────────────────────────────────────────────────
// Example 10: Emoji Math (Why Not?)
// ─────────────────────────────────────────────────────────────────────────

console.log('\n Example 10: Emoji Math');
const emoji = '🍎🍎🍎 + 🍌🍌 = ? (where 🍎=2 and 🍌=3)';
console.log('   Question:', emoji);

const emojiResult = await evil(emoji);
console.log('   Result:', emojiResult);

console.log('\n✓ All natural language examples completed successfully!');


// Note: The Copilot SDK keeps some event loop handles alive even after client.stop().
// In a CLI script, explicitly exit to ensure the process terminates promptly.
process.exit(0);
