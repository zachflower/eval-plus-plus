import { CopilotClient, type CopilotClientOptions, type SessionConfig } from '@github/copilot-sdk';

export interface EvalPlusPlusOptions {
  /** Model to use for evaluation */
  model?: string;
  /** Custom system prompt */
  systemPrompt?: string;
  /** Copilot client options */
  clientOptions?: CopilotClientOptions;
}

const DEFAULT_SYSTEM_PROMPT = `You are a code evaluation assistant. When given code or expressions, analyze and evaluate them.
Provide the result of the evaluation. If the code would produce a specific output or return value, provide that.
If there are errors or issues, explain them clearly.
Be concise and direct in your responses - just give the answer.`;

// Singleton client for reuse
let sharedClient: CopilotClient | null = null;

function getClient(options?: CopilotClientOptions): CopilotClient {
  if (!sharedClient) {
    sharedClient = new CopilotClient(options);
  }
  return sharedClient;
}

/**
 * Creates an eval++ function configured with the given options.
 */
export function createEval(options: EvalPlusPlusOptions = {}): (code: string) => Promise<string> {
  const client = getClient(options.clientOptions);
  const model = options.model;
  const systemPrompt = options.systemPrompt ?? DEFAULT_SYSTEM_PROMPT;

  return async function evalPlusPlus(code: string): Promise<string> {
    if (!code || typeof code !== 'string') {
      throw new Error('Code must be a non-empty string');
    }

    const sessionConfig: SessionConfig = {
      ...(model && { model }),
      systemMessage: { mode: 'replace', content: systemPrompt },
    };

    const session = await client.createSession(sessionConfig);

    try {
      const response = await session.sendAndWait({
        prompt: `Evaluate the following code and return the result:\n\n\`\`\`\n${code}\n\`\`\``,
      });

      if (!response?.data?.content) {
        throw new Error('No response received from Copilot');
      }

      return response.data.content;
    } finally {
      await session.destroy();
    }
  };
}

/**
 * Default eval++ instance using default configuration.
 * Requires Copilot CLI to be installed and authenticated.
 */
export async function evalPlusPlus(code: string): Promise<string> {
  const fn = createEval();
  return fn(code);
}

/**
 * Cleanup function to stop the shared client.
 * Call this when your application is shutting down.
 */
export async function cleanup(): Promise<void> {
  if (sharedClient) {
    await sharedClient.stop();
    sharedClient = null;
  }
}

// Fun alias for the vibes ✨
export { evalPlusPlus as eval, createEval as createEvalPlusPlus };

/**
 * Tagged template literal for eval++ syntax sugar.
 * Usage: await eval`2 + 2`
 */
export function evalTemplate(strings: TemplateStringsArray, ...values: unknown[]): Promise<string> {
  const code = strings.reduce((acc, str, i) => acc + str + (values[i] ?? ''), '');
  return evalPlusPlus(code);
}

export default evalPlusPlus;
