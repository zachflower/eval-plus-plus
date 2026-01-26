import Anthropic from '@anthropic-ai/sdk';

export interface EvalPlusPlusOptions {
  /** Anthropic API key. Defaults to ANTHROPIC_API_KEY env var */
  apiKey?: string;
  /** Model to use for evaluation. Defaults to 'claude-sonnet-4-20250514' */
  model?: string;
  /** Maximum tokens for response. Defaults to 1024 */
  maxTokens?: number;
  /** Custom system prompt */
  systemPrompt?: string;
}

const DEFAULT_SYSTEM_PROMPT = `You are a code evaluation assistant. When given code or expressions, analyze and evaluate them. 
Provide the result of the evaluation. If the code would produce a specific output or return value, provide that.
If there are errors or issues, explain them clearly.
Be concise and direct in your responses.`;

/**
 * Creates an eval++ function configured with the given options.
 */
export function createEval(options: EvalPlusPlusOptions = {}): (code: string) => Promise<string> {
  const apiKey = options.apiKey ?? process.env.ANTHROPIC_API_KEY;
  
  if (!apiKey) {
    throw new Error('API key required. Set ANTHROPIC_API_KEY env var or pass apiKey option.');
  }

  const client = new Anthropic({ apiKey });
  const model = options.model ?? 'claude-sonnet-4-20250514';
  const maxTokens = options.maxTokens ?? 1024;
  const systemPrompt = options.systemPrompt ?? DEFAULT_SYSTEM_PROMPT;

  return async function evalPlusPlus(code: string): Promise<string> {
    if (!code || typeof code !== 'string') {
      throw new Error('Code must be a non-empty string');
    }

    const message = await client.messages.create({
      model,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `Evaluate the following code:\n\n\`\`\`\n${code}\n\`\`\``,
        },
      ],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      throw new Error('No text response received from API');
    }

    return textBlock.text;
  };
}

/**
 * Default eval++ instance using environment variables for configuration.
 * Requires ANTHROPIC_API_KEY to be set.
 */
export async function evalPlusPlus(code: string): Promise<string> {
  const fn = createEval();
  return fn(code);
}

export default evalPlusPlus;
