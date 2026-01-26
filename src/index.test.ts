import { createEvil, evil, cleanup, evilTemplate, _resetClient } from './index';
import { mockCreateSession, mockSendAndWait, mockDestroy, mockStop } from './__mocks__/@github/copilot-sdk';

describe('evil()', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    _resetClient();
  });

  afterAll(async () => {
    await cleanup();
  });

  describe('createEvil', () => {
    it('should create an evil function with default options', () => {
      const evilFn = createEvil();
      expect(typeof evilFn).toBe('function');
    });

    it('should accept custom options', () => {
      const evilFn = createEvil({ model: 'gpt-4o' });
      expect(typeof evilFn).toBe('function');
    });

    it('should evaluate code and return result', async () => {
      const evilFn = createEvil();
      const result = await evilFn('2 + 2');
      expect(result).toBe('42');
      expect(mockCreateSession).toHaveBeenCalled();
      expect(mockSendAndWait).toHaveBeenCalled();
      expect(mockDestroy).toHaveBeenCalled();
    });

    it('should throw on empty code', async () => {
      const evilFn = createEvil();
      await expect(evilFn('')).rejects.toThrow('Code must be a non-empty string');
    });

    it('should throw on non-string code', async () => {
      const evilFn = createEvil();
      await expect(evilFn(null as unknown as string)).rejects.toThrow('Code must be a non-empty string');
    });
  });

  describe('evil default export', () => {
    it('should evaluate code using default configuration', async () => {
      const result = await evil('console.log("hello")');
      expect(result).toBe('42');
    });
  });

  describe('evilTemplate', () => {
    it('should work as a tagged template literal', async () => {
      const result = await evilTemplate`2 + 2`;
      expect(result).toBe('42');
    });

    it('should interpolate values', async () => {
      const x = 5;
      const result = await evilTemplate`${x} * 2`;
      expect(result).toBe('42');
    });
  });

  describe('cleanup', () => {
    it('should stop the client', async () => {
      createEvil();
      await cleanup();
      expect(mockStop).toHaveBeenCalled();
    });
  });
});
