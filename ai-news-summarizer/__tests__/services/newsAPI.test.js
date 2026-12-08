
jest.mock('expo-constants', () => ({
  expoConfig: {
    extra: {
      NEWS_API_KEY: 'test-news-api-key',
    },
  },
}));

import { fetchNews } from '../../src/services/newsAPI';

describe('fetchNews', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
    jest.clearAllMocks();
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('returns articles when the API request succeeds', async () => {
    const articles = [
      { title: 'Test News Article 1' },
      { title: 'Test News Article 2' },
    ];

    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({
        status: 'ok',
        articles,
      }),
    });

    const result = await fetchNews();

    expect(result).toEqual(articles);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test('returns an empty array when the API reports an error', async () => {
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({
        status: 'error',
        message: 'API request failed',
      }),
    });

    const result = await fetchNews();

    expect(result).toEqual([]);
  });

  test('returns an empty array when the API has no articles', async () => {
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({
        status: 'ok',
      }),
    });

    const result = await fetchNews();

    expect(result).toEqual([]);
  });

  test('returns an empty array when the network request fails', async () => {
    global.fetch.mockRejectedValue(new Error('Network error'));

    const result = await fetchNews();

    expect(result).toEqual([]);
  });

  test('uses the default technology category and US country', async () => {
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({
        status: 'ok',
        articles: [],
      }),
    });

    await fetchNews();

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('country=us&category=technology')
    );
  });
});
