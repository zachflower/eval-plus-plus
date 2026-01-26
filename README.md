# eval++

[![npm version](https://badge.fury.io/js/eval-plus-plus.svg)](https://www.npmjs.com/package/eval-plus-plus)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Replace JavaScript's `eval()` with AI-powered code evaluation using the GitHub Copilot SDK.

## Why?

Traditional `eval()` is dangerous and limited. `eval++` sends your code to GitHub Copilot for intelligent evaluation, providing:

- **Safe evaluation** - Code is analyzed, not executed locally
- **Natural language understanding** - Ask questions about code
- **Error explanations** - Get helpful explanations instead of cryptic errors
- **Code analysis** - Understand what code does without running it

## Installation

```bash
npm install eval-plus-plus
```

**Prerequisites:**
- [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/set-up/install-copilot-cli) installed and authenticated
- Node.js >= 18.0.0

## Quick Start

```javascript
import evalPlusPlus from 'eval-plus-plus';

// Evaluate code
const result = await evalPlusPlus('2 + 2');
console.log(result); // "4"

// Analyze complex code
const analysis = await evalPlusPlus(`
  function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  fibonacci(10)
`);
```

### For the vibes ✨

```javascript
// Import as 'eval' (shadows built-in, use with care!)
import { eval as evalPP } from 'eval-plus-plus';
const result = await evalPP('Math.PI * 2');

// Or use the template literal syntax
import { evalTemplate } from 'eval-plus-plus';
const answer = await evalTemplate`What is ${2} + ${2}?`;
```

## Configuration

Use `createEval` for custom configuration:

```javascript
import { createEval } from 'eval-plus-plus';

const myEval = createEval({
  model: 'gpt-4o',                  // Optional: specific model
  systemPrompt: 'You are a...',     // Optional: custom system prompt
  clientOptions: {                  // Optional: Copilot client options
    cliPath: '/usr/local/bin/copilot',
  },
});

const result = await myEval('your code here');
```

### Cleanup

When your application shuts down, clean up the Copilot client:

```javascript
import { cleanup } from 'eval-plus-plus';

process.on('SIGINT', async () => {
  await cleanup();
  process.exit(0);
});
```

## API

### `evalPlusPlus(code: string): Promise<string>`

Default evaluation function.

### `createEval(options?: EvalPlusPlusOptions): (code: string) => Promise<string>`

Factory function to create a configured evaluator.

### `evalTemplate`

Tagged template literal for inline evaluation.

### `cleanup(): Promise<void>`

Stops the shared Copilot client.

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `model` | `string` | (Copilot default) | Model to use |
| `systemPrompt` | `string` | (see source) | Custom system prompt |
| `clientOptions` | `CopilotClientOptions` | `{}` | Copilot SDK client options |

## Examples

### Basic Arithmetic
```javascript
await evalPlusPlus('Math.sqrt(16) * 2');
// "8"
```

### Code Explanation
```javascript
await evalPlusPlus(`
  const arr = [1, 2, 3, 4, 5];
  arr.reduce((a, b) => a + b, 0)
`);
// "15"
```

### Error Analysis
```javascript
await evalPlusPlus('JSON.parse("{invalid}")');
// "This would throw a SyntaxError because the JSON is malformed..."
```

## Requirements

- Node.js >= 18.0.0
- [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/set-up/install-copilot-cli) installed and authenticated
- GitHub Copilot subscription

## License

MIT © 2024
