import { jest } from '@jest/globals';

export const mockDestroy = jest.fn<() => Promise<void>>().mockResolvedValue(undefined);
export const mockSendAndWait = jest.fn<() => Promise<{ type: string; data: { content: string } }>>().mockResolvedValue({
  type: 'assistant.message',
  data: { content: '42' },
});
export const mockCreateSession = jest.fn<() => Promise<{ sendAndWait: typeof mockSendAndWait; destroy: typeof mockDestroy }>>().mockResolvedValue({
  sendAndWait: mockSendAndWait,
  destroy: mockDestroy,
});
export const mockStop = jest.fn<() => Promise<void>>().mockResolvedValue(undefined);

export const CopilotClient = jest.fn().mockImplementation(() => ({
  createSession: mockCreateSession,
  stop: mockStop,
}));
