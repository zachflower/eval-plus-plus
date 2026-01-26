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
**Start here!** Demonstrates the simplest ways to use eval-plus-plus:
- Simple arithmetic evaluation
- Math functions
- String operations
- Array operations
- Complex expressions

```bash
node examples/01-basic-usage.js
```

### [02-custom-configuration.js](./02-custom-configuration.js)
Learn how to customize eval-plus-plus behavior:
- Custom system prompts for different behaviors
- Specifying AI models
- Creating multiple configured instances
- Strict vs verbose output modes

```bash
node examples/02-custom-configuration.js
```

### [03-error-handling.js](./03-error-handling.js)
Understand how errors work in eval-plus-plus:
- Input validation errors
- How syntactically invalid code is handled
- Runtime errors analysis
- Graceful error handling patterns

```bash
node examples/03-error-handling.js
```

### [04-code-analysis.js](./04-code-analysis.js)
Advanced use cases beyond simple evaluation:
- Time/space complexity analysis
- Security auditing
- Code explanation for beginners
- Test case generation
- Refactoring suggestions
- Documentation generation

```bash
node examples/04-code-analysis.js
```

## Running All Examples

```bash
# Run each example in sequence
node examples/01-basic-usage.js
node examples/02-custom-configuration.js
node examples/03-error-handling.js
node examples/04-code-analysis.js
```

## Important Notes

- **API Calls**: Each `evil()` call makes an API request to GitHub Copilot, which may incur usage charges depending on your subscription
- **Non-deterministic**: Results from AI evaluation may vary between runs
- **Network Required**: These examples require an active internet connection
- **Authentication**: Make sure `copilot auth login` has been completed successfully

## Tips

1. **Start Simple**: Begin with `01-basic-usage.js` to understand the basics
2. **Experiment**: Modify the examples to try your own code snippets
3. **Custom Prompts**: Check `02-custom-configuration.js` to learn how to change AI behavior
4. **Error Handling**: Always wrap `evil()` calls in try-catch for production use
5. **Cleanup**: Call `cleanup()` when your application exits to free resources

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
