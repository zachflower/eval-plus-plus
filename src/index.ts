import { CopilotClient, type CopilotClientOptions, type SessionConfig } from '@github/copilot-sdk';

export interface EvilOptions {
  /** Model to use for evaluation */
  model?: string;
  /** Custom system prompt */
  systemPrompt?: string;
  /** Copilot client options */
  clientOptions?: CopilotClientOptions;
}

const DEFAULT_MODEL = 'gpt-4.1';

const DEFAULT_SYSTEM_PROMPT = `You are a code evaluation assistant. Your task is to determine what value or output the given code would produce if executed.

CRITICAL INSTRUCTIONS:
- Respond ONLY with the exact result value that the code would produce
- Do NOT include explanations, reasoning, or additional commentary
- Do NOT prefix with "The result is" or similar phrases
- Do NOT use markdown formatting in your response
- If the code would throw an error, respond with the error message that would be thrown
- If the code returns undefined, respond with exactly: undefined
- If the code returns null, respond with exactly: null
- For numbers, strings, booleans, arrays, or objects: respond with the exact literal value

Examples:
Input: "2 + 2" → Output: "4"
Input: "Math.sqrt(16)" → Output: "4"
Input: "'hello'.toUpperCase()" → Output: "HELLO"
Input: "[1,2,3].length" → Output: "3"`;

/** @internal Reset client - for testing only (no longer needed but kept for API compatibility) */
export function _resetClient(): void {
  // No-op: clients are no longer shared, so nothing to reset
}

/**
 * Creates an evil() function configured with the given options.
 * Each call creates its own client which is automatically cleaned up after use.
 */
export function createEvil(options: EvilOptions = {}): (code: string) => Promise<string> {
  const model = options.model ?? DEFAULT_MODEL;
  const systemPrompt = options.systemPrompt ?? DEFAULT_SYSTEM_PROMPT;
  const clientOptions = options.clientOptions;

  return async function evil(code: string): Promise<string> {
    if (!code || typeof code !== 'string') {
      throw new Error('Code must be a non-empty string');
    }

    // Create a new client for this evaluation
    const client = new CopilotClient(clientOptions);

    try {
      const sessionConfig: SessionConfig = {
        model,
        systemMessage: { mode: 'replace', content: systemPrompt },
      };

      const session = await client.createSession(sessionConfig);

      try {
        const response = await session.sendAndWait({
          prompt: code,
        });

        if (!response?.data?.content) {
          throw new Error('No response received from Copilot');
        }

        return response.data.content;
      } finally {
        await session.destroy();
      }
    } finally {
      // Clean up the client after use
      await client.stop();
    }
  };
}

/**
 * Default evil() instance using default configuration.
 * Requires Copilot CLI to be installed and authenticated.
 */
export async function evil(code: string): Promise<string> {
  const fn = createEvil();
  return fn(code);
}

/**
 * Cleanup function - no longer needed as each evil() call manages its own client lifecycle.
 * Kept for backwards compatibility but does nothing.
 * @deprecated No longer necessary - cleanup happens automatically
 */
export async function cleanup(): Promise<void> {
  // No-op: clients are automatically cleaned up after each evil() call
}

export default evil;
