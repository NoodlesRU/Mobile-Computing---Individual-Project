
describe('Missing API key handling', () => {
  beforeEach(() => {
    jest.resetModules();

    global.fetch = jest.fn();

    jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});

    jest.doMock('expo-constants', () => ({
      expoConfig: {
        extra: {},
      },
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('NewsAPI warns when the API key is missing', async () => {
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({
        status: 'ok',
        articles: [],
      }),
    });

    const { fetchNews } = require('../../src/services/newsAPI');

    const result = await fetchNews();

    expect(console.warn).toHaveBeenCalledWith(
      'NEWS_API_KEY is not set. News requests will fail.'
    );
    expect(result).toEqual([]);
  });

  test('Gemini warns when the API key is missing', async () => {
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

    const { summarizeArticle } = require('../../src/services/geminiService');

    const result = await summarizeArticle('Test article.');

    expect(console.warn).toHaveBeenCalledWith(
      'GEMINI_API_KEY is not set. Summarization requests will fail.'
    );
    expect(result).toBe('Test summary.');
  });
});
