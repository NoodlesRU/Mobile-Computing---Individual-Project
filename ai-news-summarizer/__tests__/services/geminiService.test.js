
jest.mock('expo-constants', () => ({
  expoConfig: {
    extra: {
      GEMINI_API_KEY: 'test-gemini-api-key',
    },
  },
}));

import { summarizeArticle } from '../../src/services/geminiService';

describe('summarizeArticle', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('returns the summary when the API request succeeds', async () => {
    const expectedSummary = 'This is a test summary of the article.';

    global.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({
        candidates: [
          {
            content: {
              parts: [
                { text: expectedSummary },
              ],
            },
          },
        ],
      }),
    });

    const result = await summarizeArticle('This is a test news article.');

    expect(result).toBe(expectedSummary);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test('returns an error message when the API request fails', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 500,
      text: jest.fn().mockResolvedValue('Internal server error'),
    });

    const result = await summarizeArticle('This is a test news article.');

    expect(result).toBe('Error generating summary.');
  });

  test('returns no summary available when the response has no summary text', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({
        candidates: [],
      }),
    });

    const result = await summarizeArticle('This is a test news article.');

    expect(result).toBe('No summary available.');
  });

  test('returns an error message when the network request fails', async () => {
    global.fetch.mockRejectedValue(new Error('Network error'));

    const result = await summarizeArticle('This is a test news article.');

    expect(result).toBe('Error generating summary.');
  });

  test('sends the article text in the API request', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({
        candidates: [
          {
            content: {
              parts: [
                { text: 'Test summary.' },
              ],
            },
          },
        ],
      }),
    });

    await summarizeArticle('Article text for testing.');

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('gemini-3.5-flash-lite:generateContent'),
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: expect.stringContaining('Article text for testing.'),
      })
    );
  });
});
