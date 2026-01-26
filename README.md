# eval++

[![npm version](https://badge.fury.io/js/eval-plus-plus.svg)](https://www.npmjs.com/package/eval-plus-plus)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Replace JavaScript's `eval()` with AI-powered code evaluation using the Anthropic Claude API.

## Why?

Traditional `eval()` is dangerous and limited. `eval++` sends your code to Claude for intelligent evaluation, providing:

- **Safe evaluation** - Code is analyzed, not executed locally
- **Natural language understanding** - Ask questions about code
- **Error explanations** - Get helpful explanations instead of cryptic errors
- **Code analysis** - Understand what code does without running it

## Installation

```bash
npm install eval-plus-plus
```

## Quick Start

```javascript
import evalPlusPlus from 'eval-plus-plus';

// Set your API key
process.env.ANTHROPIC_API_KEY = 'your-api-key';

// Evaluate code
const result = await evalPlusPlus('2 + 2');
console.log(result); // "The result of 2 + 2 is 4"

// Analyze complex code
const analysis = await evalPlusPlus(`
  function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  fibonacci(10)
`);
```

## Configuration

Use `createEval` for custom configuration:

```javascript
import { createEval } from 'eval-plus-plus';

const myEval = createEval({
  apiKey: 'your-api-key',           // Optional: defaults to ANTHROPIC_API_KEY env var
  model: 'claude-sonnet-4-20250514',       // Optional: Claude model to use
  maxTokens: 2048,                  // Optional: max response tokens
  systemPrompt: 'You are a...',     // Optional: custom system prompt
});

const result = await myEval('your code here');
```

## API

### `evalPlusPlus(code: string): Promise<string>`

Default evaluation function using environment variables.

### `createEval(options?: EvalPlusPlusOptions): (code: string) => Promise<string>`

Factory function to create a configured evaluator.

#### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiKey` | `string` | `process.env.ANTHROPIC_API_KEY` | Anthropic API key |
| `model` | `string` | `'claude-sonnet-4-20250514'` | Claude model to use |
| `maxTokens` | `number` | `1024` | Maximum tokens in response |
| `systemPrompt` | `string` | (see source) | Custom system prompt |

## Examples

### Basic Arithmetic
```javascript
await evalPlusPlus('Math.sqrt(16) * 2');
// "Math.sqrt(16) returns 4, multiplied by 2 gives 8"
```

### Code Explanation
```javascript
await evalPlusPlus(`
  const arr = [1, 2, 3, 4, 5];
  arr.reduce((a, b) => a + b, 0)
`);
// "This code sums all elements in the array. The result is 15."
```

### Error Analysis
```javascript
await evalPlusPlus('JSON.parse("{invalid}")');
// "This would throw a SyntaxError because the JSON is malformed..."
```

## Requirements

- Node.js >= 18.0.0
- Anthropic API key

## License

MIT © 2024
