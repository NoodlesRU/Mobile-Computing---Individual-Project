
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load the existing API keys without displaying them.
dotenv.config({
  path: path.resolve(__dirname, '../.env'),
});

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const NEWS_URL = 'https://newsapi.org/v2/top-headlines';
const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

const NUMBER_OF_TESTS = 3;

const results = [];

function average(values) {
  const valid = values.filter(value => value !== null);

  if (valid.length === 0) return null;

  return valid.reduce((total, value) => total + value, 0) /
    valid.length;
}

async function measurePerformance(name, testFunction) {
  console.log(`\nStarting ${name}...`);

  for (let i = 1; i <= NUMBER_OF_TESTS; i++) {
    const start = performance.now();

    try {
      const result = await testFunction();
      const elapsed = performance.now() - start;

      results.push({
        test: name,
        attempt: i,
        timeMs: elapsed.toFixed(2),
        status: 'PASS',
        details: result,
      });

      console.log(`Attempt ${i}: ${elapsed.toFixed(2)} ms - PASS`);
    } catch (error) {
      const elapsed = performance.now() - start;

      results.push({
        test: name,
        attempt: i,
        timeMs: elapsed.toFixed(2),
        status: 'FAIL',
        details: error.message,
      });

      console.log(`Attempt ${i}: ${elapsed.toFixed(2)} ms - FAIL`);
      console.log(`Reason: ${error.message}`);
    }
  }
}

async function fetchNews() {
  const url = new URL(NEWS_URL);

  url.searchParams.set('country', 'us');
  url.searchParams.set('category', 'technology');
  url.searchParams.set('apiKey', NEWS_API_KEY);

  const response = await fetch(url);

  const data = await response.json();

  if (!response.ok || data.status !== 'ok') {
    throw new Error(data.message || `HTTP ${response.status}`);
  }

  if (!data.articles || data.articles.length === 0) {
    throw new Error('No articles returned');
  }

  return data.articles;
}

async function generateSummary(articleText) {
  const response = await fetch(
    `${GEMINI_URL}?key=${encodeURIComponent(GEMINI_API_KEY)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Summarize this in 3 sentences:\n${articleText}`,
              },
            ],
          },
        ],
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Gemini HTTP ${response.status}`);
  }

  const summary = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!summary) {
    throw new Error('No summary returned');
  }

  return summary;
}

async function runTests() {
  if (!NEWS_API_KEY || !GEMINI_API_KEY) {
    console.error(
      'Missing API key. Check that NEWS_API_KEY and GEMINI_API_KEY exist in your .env file.'
    );
    process.exitCode = 1;
    return;
  }

  console.log('===================================');
  console.log('ONE-MINUTE NEWS PERFORMANCE TESTS');
  console.log('===================================');

  let articles;

  // PT-01: Measure NewsAPI response time.
  await measurePerformance('PT-01 News Retrieval', async () => {
    articles = await fetchNews();
    return `${articles.length} articles returned`;
  });

  // Use the first article returned for Gemini testing.
  if (!articles || articles.length === 0) {
    console.log('\nGemini tests skipped because no article was retrieved.');
  } else {
    const article = articles[0];

    const articleText = [
      article.title,
      article.description,
      article.content,
    ]
      .filter(Boolean)
      .join('\n');

    // PT-02: Measure Gemini summary generation time.
    await measurePerformance('PT-02 Gemini Summary', async () => {
      const summary = await generateSummary(articleText);
      return `${summary.length} characters generated`;
    });
  }

  // Display averages.
  console.log('\n===================================');
  console.log('PERFORMANCE TEST SUMMARY');
  console.log('===================================');

  for (const testName of [
    'PT-01 News Retrieval',
    'PT-02 Gemini Summary',
  ]) {
    const testResults = results.filter(
      result => result.test === testName && result.status === 'PASS'
    );

    const times = testResults.map(result => Number(result.timeMs));

    if (times.length > 0) {
      console.log(
        `${testName}: ${average(times).toFixed(2)} ms average`
      );
    } else {
      console.log(`${testName}: No successful measurements`);
    }
  }

  // Save results as CSV.
  const header = 'Test,Attempt,Time (ms),Status,Details';

  const rows = results.map(result =>
    [
      result.test,
      result.attempt,
      result.timeMs,
      result.status,
      `"${String(result.details).replace(/"/g, '""')}"`,
    ].join(',')
  );

  const csv = [header, ...rows].join('\n');

  const outputPath = path.join(
    __dirname,
    'performance-results.csv'
  );

  fs.writeFileSync(outputPath, csv, 'utf8');

  console.log('\nResults saved to: performance/performance-results.csv');
}

runTests().catch(error => {
  console.error('Performance testing failed:', error.message);
  process.exitCode = 1;
});
