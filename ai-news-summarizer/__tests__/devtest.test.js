
import React from 'react';
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react-native';

import DevTestScreen from '../app/devtest';
import { fetchNews } from '../src/services/newsAPI';
import { summarizeArticle } from '../src/services/geminiService';

jest.mock('../src/services/newsAPI', () => ({
  fetchNews: jest.fn(),
}));

jest.mock('../src/services/geminiService', () => ({
  summarizeArticle: jest.fn(),
}));

const testArticles = [
  {
    title: 'Technology News Today',
    description: 'New technology developments are announced.',
    content: 'Technology continues to change the world.',
    source: { name: 'Tech News' },
  },
  {
    title: 'Business News Today',
    description: 'The business market continues to grow.',
    content: 'Companies report new financial results.',
    source: { name: 'Business News' },
  },
];

describe('DevTestScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    fetchNews.mockResolvedValue(testArticles);
    summarizeArticle.mockResolvedValue('This is a test article summary.');

    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('fetches news when the screen opens', async () => {
    await render(<DevTestScreen />);

    await waitFor(() => {
      expect(fetchNews).toHaveBeenCalledWith('technology', 'us');
    });
  });

  test('displays articles returned by the news service', async () => {
    await render(<DevTestScreen />);

    expect(screen.getByText('Technology News Today')).toBeTruthy();
    expect(screen.getByText('Business News Today')).toBeTruthy();
  });

  test('selects an article and displays its summary', async () => {
    await render(<DevTestScreen />);

    await fireEvent.press(screen.getByText('Technology News Today'));

    await waitFor(() => {
      expect(summarizeArticle).toHaveBeenCalledWith(
        'Technology News Today\nNew technology developments are announced.\nTechnology continues to change the world.'
      );

      expect(
        screen.getByText('This is a test article summary.')
      ).toBeTruthy();
    });
  });

  test('clears the displayed summary', async () => {
    await render(<DevTestScreen />);

    await fireEvent.press(screen.getByText('Technology News Today'));

    await waitFor(() => {
      expect(
        screen.getByText('This is a test article summary.')
      ).toBeTruthy();
    });

    await fireEvent.press(screen.getByText('Clear Summary'));

    expect(screen.getByText('No summary yet.')).toBeTruthy();
  });

  test('filters articles using the search input', async () => {
    await render(<DevTestScreen />);

    const searchInput = screen.getByPlaceholderText(
      'Search articles (keywords)'
    );

    await fireEvent.changeText(searchInput, 'business');
    await fireEvent.press(screen.getByText('🔍'));

    expect(screen.getByText('Business News Today')).toBeTruthy();
    expect(screen.queryByText('Technology News Today')).toBeNull();
  });

  test('displays the empty results message when no articles match', async () => {
    await render(<DevTestScreen />);

    const searchInput = screen.getByPlaceholderText(
      'Search articles (keywords)'
    );

    await fireEvent.changeText(
      searchInput,
      'something that does not exist'
    );

    await fireEvent.press(screen.getByText('🔍'));

    expect(screen.getByText('No articles loaded.')).toBeTruthy();
  });

  test('restores all articles when the search input is empty', async () => {
    await render(<DevTestScreen />);

    const searchInput = screen.getByPlaceholderText(
      'Search articles (keywords)'
    );

    await fireEvent.changeText(searchInput, 'business');
    await fireEvent.press(screen.getByText('🔍'));

    expect(screen.queryByText('Technology News Today')).toBeNull();

    await fireEvent.changeText(searchInput, '');
    await fireEvent.press(screen.getByText('🔍'));

    expect(screen.getByText('Technology News Today')).toBeTruthy();
    expect(screen.getByText('Business News Today')).toBeTruthy();
  });

  test('changes category and fetches news again', async () => {
    await render(<DevTestScreen />);

    const technologyButtons = screen.getAllByText('Technology');

    await fireEvent.press(technologyButtons[1]);
    await fireEvent.press(screen.getByText('Science'));

    await waitFor(() => {
      expect(fetchNews).toHaveBeenCalledWith('science', 'us');
    });
  });

  // Additional tests

  test('handles an article with missing description and content', async () => {
    const incompleteArticle = {
      title: 'Article Without Details',
    };

    fetchNews.mockResolvedValueOnce([incompleteArticle]);

    await render(<DevTestScreen />);

    await fireEvent.press(
      screen.getByText('Article Without Details')
    );

    await waitFor(() => {
      expect(summarizeArticle).toHaveBeenCalledWith(
        'Article Without Details\n\n'
      );
    });

    expect(
      screen.getByText('This is a test article summary.')
    ).toBeTruthy();
  });

  test('displays an error message when summary generation throws an error', async () => {
    summarizeArticle.mockRejectedValueOnce(
      new Error('Summary service failed')
    );

    await render(<DevTestScreen />);

    await fireEvent.press(
      screen.getByText('Technology News Today')
    );

    await waitFor(() => {
      expect(
        screen.getByText('Failed to summarize article.')
      ).toBeTruthy();
    });
  });

  test('restores all articles when the search clear button is pressed', async () => {
    await render(<DevTestScreen />);

    const searchInput = screen.getByPlaceholderText(
      'Search articles (keywords)'
    );

    await fireEvent.changeText(searchInput, 'business');

    await fireEvent.press(screen.getByText('🔍'));

    expect(screen.queryByText('Technology News Today')).toBeNull();

    await fireEvent.press(screen.getByText('✕'));

    expect(screen.getByText('Technology News Today')).toBeTruthy();
    expect(screen.getByText('Business News Today')).toBeTruthy();
  });

  test('displays a message when the news service returns no articles', async () => {
    fetchNews.mockResolvedValueOnce([]);

    await render(<DevTestScreen />);

    await waitFor(() => {
      expect(
        screen.getByText('No articles loaded.')
      ).toBeTruthy();
    });
  });
});
