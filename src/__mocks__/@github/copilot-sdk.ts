export const mockDestroy = jest.fn().mockResolvedValue(undefined);
export const mockSendAndWait = jest.fn().mockResolvedValue({
  type: 'assistant.message',
  data: { content: '42' },
});
export const mockCreateSession = jest.fn().mockResolvedValue({
  sendAndWait: mockSendAndWait,
  destroy: mockDestroy,
});
export const mockStop = jest.fn().mockResolvedValue(undefined);

export const CopilotClient = jest.fn().mockImplementation(() => ({
  createSession: mockCreateSession,
  stop: mockStop,
}));
