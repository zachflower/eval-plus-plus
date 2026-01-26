# eval++ Examples

This folder contains thoroughly documented examples demonstrating how to use eval-plus-plus.

## Prerequisites

Before running these examples, make sure you have:

1. **Installed the GitHub Copilot CLI**
   ```bash
   npm install -g @github/copilot-cli
   ```

2. **Authenticated with GitHub**
   ```bash
   copilot auth login
   ```

3. **Installed dependencies and built the project**
   ```bash
   npm install
   npm run build
   ```

## Examples

### [01-basic-usage.js](./01-basic-usage.js)
**Start here!** Demonstrates the simplest ways to use eval-plus-plus with JavaScript:
- Simple arithmetic evaluation
- Math functions
- String operations
- Array operations
- Complex expressions

```bash
node examples/01-basic-usage.js
```

### [02-multi-language.js](./02-multi-language.js)
Evaluate code from different programming languages:
- Python list comprehensions
- Ruby array methods
- Go functions
- Rust vector operations
- Java streams
- PHP array functions
- C++ STL
- SQL queries

```bash
node examples/02-multi-language.js
```

### [03-natural-language.js](./03-natural-language.js)
"Evaluate" natural language expressions and word problems:
- Mathematical word problems
- Plain English arithmetic
- Unit conversions
- Logical reasoning
- Shakespearean and Pirate speak (for fun!)
- Time calculations
- Percentage problems
- Binary/emoji math

```bash
node examples/03-natural-language.js
```

### [04-error-handling.js](./04-error-handling.js)
Understand how errors work in eval-plus-plus:
- Input validation errors
- How syntactically invalid code is handled
- Runtime errors analysis
- Graceful error handling patterns

```bash
node examples/04-error-handling.js
```

## Running All Examples

```bash
# Run each example in sequence
node examples/01-basic-usage.js
node examples/02-multi-language.js
node examples/03-natural-language.js
node examples/04-error-handling.js
```

## Important Notes

- **API Calls**: Each `evil()` call makes an API request to GitHub Copilot, which may incur usage charges depending on your subscription
- **Non-deterministic**: Results from AI evaluation may vary between runs
- **Network Required**: These examples require an active internet connection
- **Authentication**: Make sure `copilot auth login` has been completed successfully
- **Auto-Exit**: Examples now automatically exit after completion (no manual cleanup needed!)

## Tips

1. **Start Simple**: Begin with `01-basic-usage.js` to understand the basics
2. **Experiment**: Modify the examples to try your own code snippets
3. **Multi-Language**: Try code from any programming language you know
4. **Have Fun**: The natural language example shows creative uses beyond traditional code evaluation
5. **Error Handling**: Always wrap `evil()` calls in try-catch for production use

## Troubleshooting

### "No response received from Copilot"
- Verify authentication: `copilot auth login`
- Check internet connection
- Ensure Copilot CLI is installed: `copilot --version`

### "Code must be a non-empty string"
- Ensure you're passing a valid string to `evil()`
- Check for null/undefined values

### Slow responses
- AI evaluation takes longer than local execution
- Complex code takes more time to analyze
- Consider adding timeouts for production use

### Examples hang or don't exit
- This should now be fixed! If you still experience issues, please report them.
