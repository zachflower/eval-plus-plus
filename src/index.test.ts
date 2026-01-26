import { createEval, evalPlusPlus } from './index';

// Mock the Anthropic SDK
jest.mock('@anthropic-ai/sdk', () => {
  return jest.fn().mockImplementation(() => ({
    messages: {
      create: jest.fn().mockResolvedValue({
        content: [{ type: 'text', text: '42' }],
      }),
    },
  }));
});

describe('eval++', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = { ...originalEnv, ANTHROPIC_API_KEY: 'test-key' };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe('createEval', () => {
    it('should create an eval function with default options', () => {
      const evalFn = createEval();
      expect(typeof evalFn).toBe('function');
    });

    it('should throw if no API key provided', () => {
      delete process.env.ANTHROPIC_API_KEY;
      expect(() => createEval()).toThrow('API key required');
    });

    it('should accept custom API key', () => {
      delete process.env.ANTHROPIC_API_KEY;
      const evalFn = createEval({ apiKey: 'custom-key' });
      expect(typeof evalFn).toBe('function');
    });

    it('should evaluate code and return result', async () => {
      const evalFn = createEval();
      const result = await evalFn('2 + 2');
      expect(result).toBe('42');
    });

    it('should throw on empty code', async () => {
      const evalFn = createEval();
      await expect(evalFn('')).rejects.toThrow('Code must be a non-empty string');
    });

    it('should throw on non-string code', async () => {
      const evalFn = createEval();
      await expect(evalFn(null as unknown as string)).rejects.toThrow('Code must be a non-empty string');
    });
  });

  describe('evalPlusPlus default export', () => {
    it('should evaluate code using default configuration', async () => {
      const result = await evalPlusPlus('console.log("hello")');
      expect(result).toBe('42');
    });
  });
});
