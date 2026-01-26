# eval++

[![npm version](https://badge.fury.io/js/eval-plus-plus.svg)](https://www.npmjs.com/package/eval-plus-plus)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Replace JavaScript's `eval()` with AI-powered code evaluation using the GitHub Copilot SDK.

## Why?

Traditional `eval()` is dangerous and limited. `evil()` sends your code to GitHub Copilot for intelligent evaluation, providing:

- **Safe evaluation** - Code is analyzed, not executed locally
- **Natural language understanding** - Ask questions about code
- **Error explanations** - Get helpful explanations instead of cryptic errors
- **Code analysis** - Understand what code does without running it

## Installation

```bash
npm install eval-plus-plus
```

## Setup

### 1. Install the GitHub Copilot CLI

```bash
# Using npm
npm install -g @github/copilot-cli

# Or using Homebrew (macOS)
brew install github/gh/copilot-cli
```

### 2. Authenticate with GitHub

```bash
copilot auth login
```

This opens a browser for GitHub OAuth. You'll need a [GitHub Copilot subscription](https://github.com/features/copilot#pricing) (free tier available with limited usage).

### 3. Verify it works

```bash
copilot --version
```

### Using Your Own API Keys (BYOK)

If you prefer to use your own API keys instead of Copilot billing:

```javascript
import { createEvil } from 'eval-plus-plus';

const evil = createEvil({
  clientOptions: {
    // Use your own OpenAI, Azure, or Anthropic keys
    // See Copilot SDK docs for provider configuration
  }
});
```

## Quick Start

```javascript
import evil from 'eval-plus-plus';

// Evaluate code
const result = await evil('2 + 2');
console.log(result); // "4"

// Analyze complex code
const analysis = await evil(`
  function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  fibonacci(10)
`);
```

## Configuration

Use `createEvil` for custom configuration:

```javascript
import { createEvil } from 'eval-plus-plus';

const myEvil = createEvil({
  model: 'gpt-4o',                  // Optional: specific model
  systemPrompt: 'You are a...',     // Optional: custom system prompt
  clientOptions: {                  // Optional: Copilot client options
    cliPath: '/usr/local/bin/copilot',
  },
});

const result = await myEvil('your code here');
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

### `evil(code: string): Promise<string>`

Default evaluation function.

### `createEvil(options?: EvilOptions): (code: string) => Promise<string>`

Factory function to create a configured evaluator.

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
await evil('Math.sqrt(16) * 2');
// "8"
```

### Code Explanation
```javascript
await evil(`
  const arr = [1, 2, 3, 4, 5];
  arr.reduce((a, b) => a + b, 0)
`);
// "15"
```

### Error Analysis
```javascript
await evil('JSON.parse("{invalid}")');
// "This would throw a SyntaxError because the JSON is malformed..."
```

## Requirements

- Node.js >= 18.0.0
- GitHub Copilot CLI (see [Setup](#setup))
- GitHub Copilot subscription ([free tier available](https://github.com/features/copilot#pricing))

## License

MIT © 2024
