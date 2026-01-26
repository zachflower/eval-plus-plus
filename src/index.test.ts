import { createEval, evalPlusPlus, cleanup, evalTemplate } from './index';
import { mockCreateSession, mockSendAndWait, mockDestroy, mockStop } from './__mocks__/@github/copilot-sdk';

describe('eval++', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterAll(async () => {
    await cleanup();
  });

  describe('createEval', () => {
    it('should create an eval function with default options', () => {
      const evalFn = createEval();
      expect(typeof evalFn).toBe('function');
    });

    it('should accept custom options', () => {
      const evalFn = createEval({ model: 'gpt-4o' });
      expect(typeof evalFn).toBe('function');
    });

    it('should evaluate code and return result', async () => {
      const evalFn = createEval();
      const result = await evalFn('2 + 2');
      expect(result).toBe('42');
      expect(mockCreateSession).toHaveBeenCalled();
      expect(mockSendAndWait).toHaveBeenCalled();
      expect(mockDestroy).toHaveBeenCalled();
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

  describe('evalTemplate', () => {
    it('should work as a tagged template literal', async () => {
      const result = await evalTemplate`2 + 2`;
      expect(result).toBe('42');
    });

    it('should interpolate values', async () => {
      const x = 5;
      const result = await evalTemplate`${x} * 2`;
      expect(result).toBe('42');
    });
  });

  describe('cleanup', () => {
    it('should stop the client', async () => {
      // Trigger client creation
      createEval();
      await cleanup();
      expect(mockStop).toHaveBeenCalled();
    });
  });
});
