# eval++

[![License: WTFPL](https://img.shields.io/badge/License-WTFPL-brightgreen.svg)](http://www.wtfpl.net/about/)

Replace JavaScript's `eval()` with AI-powered code evaluation using the GitHub Copilot SDK. Because why execute code deterministically when you can ask a neural network to it for you instead?

![eval++ screenshot](screenshot.png)

## Why?

Traditional `eval()` is dangerous and limited. `evil()` sends your code to GitHub Copilot for intelligent evaluation, providing:

- **"Safe" evaluation** - Code is analyzed, not executed locally (it's also not executed correctly, but hey, safety first)
- **Natural language understanding** - Ask questions about code (and receive confident, occasionally accurate answers)
- **Error explanations** - Get helpful explanations instead of cryptic errors (trade one kind of confusion for another)
- **Code analysis** - Understand what code does without running it (results may vary, void where prohibited)

## Why Not?

- Your code now requires an internet connection to do basic math
- Latency measured in "please hold" rather than milliseconds  
- Non-deterministic arithmetic (2 + 2 = 4, probably)
- Your billing department will have questions
- This is mass insanity dressed up as a npm package

## Installation

### From GitHub Packages

```bash
# Configure npm to use GitHub Packages for @zachflower scope
echo "@zachflower:registry=https://npm.pkg.github.com" >> .npmrc

# Install the package
npm install @zachflower/eval-plus-plus
```

Note: You may need to authenticate with GitHub Packages. See [GitHub's documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages) for details.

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

## Quick Start

```javascript
import evil from '@zachflower/eval-plus-plus';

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
import { createEvil } from '@zachflower/eval-plus-plus';

const myEvil = createEvil({
  model: 'gpt-4o',                  // Optional: specific model
  systemPrompt: 'You are a...',     // Optional: custom system prompt
  clientOptions: {                  // Optional: Copilot client options
    cliPath: '/usr/local/bin/copilot',
  },
});

const result = await myEvil('your code here');
```

## API

### `evil(code: string): Promise<string>`

Default evaluation function.

### `createEvil(options?: EvilOptions): (code: string) => Promise<string>`

Factory function to create a configured evaluator.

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
- A willingness to explain your life choices to future maintainers

## FAQ

**Q: Should I use this?**  
A: No.

**Q: Is this faster than regular eval?**  
A: Absolutely not.

**Q: Is this more accurate than regular eval?**  
A: Also no.

**Q: Is this safer than regular eval?**  
A: It's *different*. You've traded "arbitrary code execution" for "paying money to get wrong answers from the cloud." Pick your poison.

**Q: Why does this exist?**  
A: I asked myself "what if eval, but worse?" and then couldn't stop.

**Q: Why does this support Node 18?**  
A: The number 18 in numerology is a powerful and complex number, combining the energies of 1 (independence, leadership, new beginnings) and 8 (material success, abundance, authority), while reducing to 9 (the number of humanitarianism, wisdom, and spiritual completion). Why would we use an actively supported dependency when we've got the universe on our side?!

## License

WTFPL © 2026 Zachary Flower

*By using this software, you acknowledge that this is a terrible idea and you're doing it anyway.*
