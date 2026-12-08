# SENG 6265 – Software Testing Final Project

## One-Minute News: Software Testing, Test Results, and Final Project Report

**Student:** Zachery Wheeler  
**Course:** SENG 6265 – Software Testing  
**Application Tested:** One-Minute Ai News Summarizer
**Project Type:** Individual Software Testing Project

---

# 1. Introduction

The purpose of this project was to apply software testing techniques learned in SENG 6265 to an existing application. The application selected for testing was One-Minute News, an Android application that retrieves news articles and uses Google's Gemini AI service to generate summaries.

The main goal was to evaluate whether the application works as expected under normal conditions and how it responds to situations such as invalid searches, network failures, and API errors.

The project included automated testing, manual testing, end-to-end testing, code coverage analysis, and performance testing. The testing process also included documenting problems and observations found during testing.

The application was tested without modifying its functionality. The purpose was to evaluate the existing application and identify areas where it could be improved.

# 2. Application Description

One-Minute News is an Android application developed using React Native. It retrieves news articles through the NewsAPI service and uses the Gemini API to generate summaries of selected articles.

The main functionality includes:

- Loading news articles when the application starts.
- Displaying news articles based on the selected news category.
- Allowing users to search through the articles that have already been loaded.
- Allowing users to select an article.
- Generating an AI summary of the selected article.
- Displaying loading indicators while news and summaries are being retrieved.
- Allowing users to clear a generated summary.

The application depends on external services. NewsAPI provides the news articles, while Gemini generates the summaries. Because of these dependencies, network problems and invalid API keys can affect the application's behavior.

# 3. Testing Objectives and Scope

The main objective was to determine whether the application's important features function correctly and whether it handles errors appropriately.

The testing focused on the following areas:

## 3.1 Functional Testing

Functional testing was used to check whether the application performed its expected operations.

The tested functionality included:

- Starting the application.
- Loading news articles.
- Changing news categories.
- Searching loaded articles.
- Selecting an article.
- Generating summaries.
- Clearing summaries.
- Handling searches that do not return matching articles.

## 3.2 End-to-End Testing

End-to-end testing was used to evaluate complete workflows through the application.

For example, one workflow involved opening the application, waiting for news articles to load, searching for articles, selecting an article, and generating a summary.

Other workflows tested category changes, empty searches, network failures, invalid API keys, and switching between articles.

## 3.3 Error and Exception Testing

Error testing focused on how the application responds when something goes wrong.

Examples included:

- Losing the internet connection.
- Using an invalid Gemini API key.
- Using an invalid NewsAPI key.
- Searching for content that does not match any loaded articles.
- Entering special characters or numeric search terms.

## 3.4 Performance Testing

Performance testing measured how long selected API operations took to complete.

The two operations measured were news retrieval and Gemini summary generation.

## 3.5 Security Review

A basic review of API key handling was performed. This included examining how the application loads and accesses its API keys.

The review identified a potential security concern involving API keys being included through the client application's configuration. This was documented for further verification rather than treated as a confirmed security breach.

## 3.6 Testing Limitations

The project focused on the application's main functionality and the testing environment available for this assignment.

The testing did not include:

- Testing every Android device or operating system version.
- Testing the internal infrastructure of NewsAPI or Gemini.
- Evaluating the accuracy of every news article.
- Evaluating the underlying Gemini model.
- Testing production-scale numbers of concurrent users.
- Testing the iOS version of the application.
- Attempting to access private or sensitive user information.

# 4. Test Environment and Tools

The following tools and technologies were used during the project:

| Tool or Technology | Purpose |
|---|---|
| Android Emulator | Running and testing the Android application |
| Visual Studio Code | Viewing the project and working with test files |
| React Native | Application framework |
| Jest | Running automated tests |
| JavaScript testing files | Testing application services and functionality |
| Jest Coverage | Measuring code coverage |
| Node.js | Running automated tests and performance scripts |
| NewsAPI | Providing news articles to the application |
| Gemini API | Generating article summaries |
| CSV file | Recording performance test results |

The automated test suite was executed using:

`npm test`

Code coverage was generated using:

`npm run test:coverage`

The performance tests were executed using:

`node performance/performance-test.js`

# 5. Automated Test Suite

The automated test suite was organized into test files covering the application's main services and functionality.

The test files included:

- `devtest.test.js`
- `geminiService.test.js`
- `missingApiKeys.test.js`
- `newsAPI.test.js`

The test suite was used to check application functionality, service behavior, and situations involving missing API keys.

## 5.1 Automated Test Results

The automated tests were executed using Jest.

**Command:**

`npm test`

**Results:**

| Result | Number |
|---|---:|
| Test suites passed | 4 |
| Test suites failed | 0 |
| Total test suites | 4 |
| Tests passed | 24 |
| Tests failed | 0 |
| Total tests | 24 |

All four test suites passed, with 24 tests passing and no failures.

This indicates that the automated tests completed successfully. However, passing automated tests do not guarantee that every possible application behavior is free of defects. Manual and end-to-end testing were also necessary to evaluate the application.

# 6. Manual Testing

Manual testing was performed using the Android application running in the emulator.

The purpose was to interact with the application as a user would and observe whether the application behaved as expected.

A total of 11 manual test cases were completed.

## 6.1 Manual Test Results

| Test ID | Test Scenario | Result |
|---|---|---|
| MT-01 | Launch the application | PASS |
| MT-02 | Search for technology articles | PASS |
| MT-03 | Select an article and generate a summary | PASS |
| MT-04 | Search for content with no matching results | PASS |
| MT-05 | Disable internet and retrieve news | FAIL |
| MT-06 | Disconnect internet after an article is loaded and request a summary | PASS |
| MT-07 | Check the news loading indicator | PASS |
| MT-08 | Check the summary loading indicator | PASS |
| MT-09 | Search using numeric input (`123456789`) | PASS |
| MT-10 | Search using a single letter (`a`) | PASS |
| MT-11 | Search using special characters (`!!!@@@`) | PASS |

**Manual Testing Summary:**

- Total test cases: 11
- Passed: 10
- Failed: 1
- Pass rate: 90.91%

## 6.2 Manual Testing Observations

Most of the tested functionality worked as expected.

The application successfully loaded news, allowed searches, generated summaries, and displayed loading indicators.

One problem occurred when the internet connection was disabled before retrieving news. The application displayed a generic message instead of clearly explaining that the connection had failed.

This issue was documented as BUG-01 and was also reproduced during end-to-end testing.

# 7. End-to-End Testing

End-to-end testing was used to evaluate complete application workflows rather than testing only individual functions.

A total of 15 end-to-end test cases were completed.

## 7.1 End-to-End Test Results

| Test ID | Test Scenario | Result |
|---|---|---|
| E2E-01 | Complete News Search and Summary Workflow | PASS |
| E2E-02 | Empty Search | PASS |
| E2E-03 | No Matching Results | PASS |
| E2E-04 | Special Characters | PASS |
| E2E-05 | Change News Topic | PASS |
| E2E-06 | Select Article After Changing Topic | PASS |
| E2E-07 | Network Failure During News Retrieval | FAIL |
| E2E-08 | Network Failure During AI Summary Generation | PASS WITH OBSERVATION |
| E2E-09 | Invalid Gemini API Key | PASS |
| E2E-10 | Invalid NewsAPI Key | PASS WITH OBSERVATION |
| E2E-11 | Clear Summary | PASS |
| E2E-12 | Change Topic After Searching | PASS |
| E2E-13 | Long Search Input | PASS |
| E2E-14 | Article Information | PASS |
| E2E-15 | Switching Between Articles | PASS |

**End-to-End Testing Summary:**

- Total test cases: 15
- Passed: 14
- Failed: 1
- Pass rate: 93.33%

The PASS WITH OBSERVATION results indicate that the application completed the tested operation, but some behavior was worth documenting.

## 7.2 Important End-to-End Test Observations

### E2E-01: Complete News Search and Summary Workflow

The application successfully completed the main user workflow.

The test included:

1. Launching the application.
2. Waiting for news articles to load.
3. Searching for technology articles.
4. Selecting an article.
5. Generating and displaying a summary.
6. Checking that the summary was readable and related to the selected article.

The workflow completed successfully.

### E2E-03: No Matching Results

A search using `zzqvxyz12345` returned no matching articles.

The application displayed an empty article list and the message `No articles loaded.`

Clearing the search restored the articles.

The test passed, but the message could be clearer because it does not distinguish between no matching search results and a failure to load articles.

### E2E-07: Network Failure During News Retrieval

The internet connection was disabled before changing the news topic.

The application failed to retrieve the articles. The console displayed a network request failure, and the application showed `No articles loaded.`

After the internet connection was restored, the articles did not automatically return. The application required another reload or category change.

This test failed because the application did not provide a clear network error message or automatically recover from the connection problem.

This issue was documented as BUG-01.

### E2E-08: Network Failure During AI Summary Generation

The internet connection was interrupted after an article had loaded and while the summary was being requested.

The application displayed an error message when summary generation failed. After the connection was restored, the summary eventually loaded.

The test passed with an observation because recovery was delayed.

### E2E-09: Invalid Gemini API Key

An invalid Gemini API key was used to test how the application handled an API authentication error.

The application displayed:

`Error generating summary.`

The console showed an API error indicating that the key was invalid.

The original API key was restored afterward, and summary generation worked again.

The test passed because the application handled the failed request without crashing and displayed an error message.

### E2E-10: Invalid NewsAPI Key

An invalid NewsAPI key was used to test the application's response to a news service authentication failure.

The application displayed:

`No articles loaded.`

The console showed an invalid API key error.

The original API key was restored afterward, and news retrieval worked again.

The test passed with an observation because the application displayed a generic message instead of explaining the API authentication problem.

# 8. Code Coverage Analysis

Code coverage was measured using Jest's coverage functionality.

The purpose of code coverage analysis was to determine how much of the selected application code was executed during the automated tests.

The coverage command was:

`npm run test:coverage`

## 8.1 Overall Code Coverage Results

| Coverage Type | Percentage |
|---|---:|
| Statements | 92.17% |
| Branches | 72.15% |
| Functions | 89.28% |
| Lines | 95.19% |

The results show that the automated tests executed most of the measured application code.

Line coverage was the highest at 95.19%, while branch coverage was the lowest at 72.15%.

Branch coverage measures whether different decision paths in the code were tested. The lower branch coverage indicates that some possible decision paths were not exercised by the automated tests.

## 8.2 Coverage by File

| File | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| `devtest.tsx` | 89.61% | 68.51% | 90.90% | 92.64% |
| `geminiService.js` | 96.00% | 83.33% | 80.00% | 100.00% |
| `newsAPI.js` | 100.00% | 76.92% | 100.00% | 100.00% |
| **Overall** | **92.17%** | **72.15%** | **89.28%** | **95.19%** |

## 8.3 Coverage Analysis

The results show that the news API service had 100% statement, function, and line coverage.

The Gemini service also had high coverage, with 100% line coverage.

The main application screen, `devtest.tsx`, had lower coverage than the service files. This indicates that additional automated tests could be useful for some of the application's interface and decision paths.

The uncovered lines reported by Jest were:

- `devtest.tsx`: lines 52–55, 103, and 166.
- `geminiService.js`: line 4.
- `newsAPI.js`: lines 3 and 21.

These lines were not executed during the coverage run. Uncovered code does not automatically mean that the code contains a defect. It means that additional testing may be needed to exercise those areas.

Overall, the coverage results show that the automated tests covered a large portion of the measured code. However, branch coverage could be improved by adding tests for additional decision paths.

# 9. Performance Testing

Performance testing was conducted to measure the time required for two important operations:

1. Retrieving news articles.
2. Generating an AI summary.

Each operation was measured three times.

The results were recorded in:

`performance/performance-results.csv`

## 9.1 Performance Test Results

### PT-01: News Retrieval

| Attempt | Response Time |
|---|---:|
| 1 | 210.22 ms |
| 2 | 62.85 ms |
| 3 | 66.33 ms |
| **Average** | **113.13 ms** |

### PT-02: Gemini Summary Generation

| Attempt | Response Time |
|---|---:|
| 1 | 6,652.66 ms |
| 2 | 10,020.82 ms |
| 3 | 25,357.41 ms |
| **Average** | **14,010.30 ms** |

## 9.2 Performance Analysis

News retrieval had an average measured response time of 113.13 milliseconds across the three attempts.

Gemini summary generation had an average measured response time of 14,010.30 milliseconds, or approximately 14.01 seconds.

The summary operation took longer than news retrieval. This is expected to be an important area to consider because users must wait for the external AI service to generate a summary.

These measurements represent the time observed by the Node.js performance test client for the tested requests. They do not measure Android screen rendering time or the internal processing time of NewsAPI or Gemini.

No specific performance acceptance threshold was established for this project. Therefore, the results are reported as measurements rather than being classified as passing or failing performance requirements.

# 10. Defect Report

The testing process identified one confirmed and reproducible defect.

## 10.1 BUG-01: Network Failure Does Not Provide a Clear User-Facing Error Message

| Field | Details |
|---|---|
| Defect ID | BUG-01 |
| Title | Network failure does not provide a clear user-facing error message |
| Severity | Medium |
| Priority | Medium |
| Status | Open / Not Fixed |
| Related Tests | MT-05 and E2E-07 |

**Description:**

When the internet connection is disabled and the application attempts to retrieve news articles, the request fails.

The console displays a network request failure, but the application displays the generic message `No articles loaded.`

The message does not explain that the application could not connect to the internet.

Additionally, after the internet connection is restored, the articles do not automatically reload. The user must reload the application or change the news category to trigger another request.

**Steps to Reproduce:**

1. Launch the application.
2. Disable the internet connection.
3. Change the news category or trigger a news retrieval request.
4. Observe the application.

**Expected Result:**

The application should display a clear message explaining that the news could not be retrieved because of a network connection problem.

The application should also provide a reasonable way to retry the request after the connection is restored.

**Actual Result:**

The application displays `No articles loaded.`

The console displays a network request failure.

After restoring the internet connection, the articles do not automatically reload.

**Impact:**

Users may not understand why the news articles disappeared or why the application is not displaying content. The generic message does not clearly distinguish a network problem from a situation where no articles are available.

**Recommendation:**

Display a more specific network error message and provide a retry option or another way to reload the news after the connection is restored.

## 10.2 Additional Observations

The following observations were documented during testing. They were not classified as confirmed defects.

| ID | Observation | Details |
|---|---|---|
| OBS-01 | Generic no-results message | The application displays `No articles loaded.` when a search returns no matching articles. A more specific message could improve clarity. |
| OBS-02 | Delayed summary recovery | After a network interruption during summary generation, the summary eventually loads after the connection is restored. |
| OBS-03 | Generic invalid NewsAPI key message | An invalid NewsAPI key results in `No articles loaded.` rather than a message explaining the API error. |
| OBS-04 | Search term remains after changing topics | The search term remains in the search field when the news category changes. The new articles are filtered using the existing search term. This was observed as current application behavior. |

## 10.3 Security Observation: API Key Handling

During the security review, the application's configuration and API key handling were examined.

The application configuration loads the API keys through the `.env` file and places them into the Expo `extra` configuration. The services then access those values through Expo Constants.

The `.env` file is included in `.gitignore`, which helps prevent it from being accidentally committed to the Git repository.

However, excluding a file from Git does not by itself prevent values placed into a client application's configuration or bundle from being exposed.

This creates a potential API key exposure concern.

**Status:** ST-01 – Identified; further verification needed.

This observation is not a confirmed security breach. No successful extraction or misuse of an API key was demonstrated during testing.

# 11. Overall Testing Results

The project used several testing methods to evaluate the application.

The results are summarized below.

| Testing Activity | Total | Passed | Failed |
|---|---:|---:|---:|
| Automated tests | 24 | 24 | 0 |
| Manual test cases | 11 | 10 | 1 |
| End-to-end test cases | 15 | 14 | 1 |

The manual and end-to-end test cases included overlapping scenarios, so their totals should not be combined as if they were separate, independent tests.

## 11.1 Main Results

The automated test suite completed successfully, with all 24 tests passing.

Manual testing showed that most of the application's main features worked correctly. One issue was found when news retrieval failed because of a network connection problem.

End-to-end testing confirmed that the main news search and summary workflow worked. It also reproduced the network failure problem.

Code coverage showed:

- 92.17% statement coverage.
- 72.15% branch coverage.
- 89.28% function coverage.
- 95.19% line coverage.

Performance testing showed that news retrieval was faster than Gemini summary generation in the three measured attempts.

One confirmed defect was documented, along with additional observations and a potential API key handling concern.

# 12. Limitations

There were several limitations to the testing process.

First, the project focused on the available Android emulator environment. It did not test every possible Android device or operating system version.

Second, the performance tests used three attempts for each measured operation. These results provide a small sample and should not be treated as a complete performance evaluation.

Third, code coverage measures which parts of the code were executed. It does not prove that the application is completely correct or that every possible behavior has been tested.

Fourth, the application depends on external services, including NewsAPI and Gemini. Their response times and availability can affect the application's behavior.

Finally, the security review identified a potential concern with API key handling, but further verification would be necessary to determine the actual exposure risk.

# 13. Conclusion

This project provided an opportunity to apply software testing techniques to an existing Android application.

The testing included automated tests, manual testing, end-to-end testing, code coverage analysis, performance testing, and a basic security review.

The automated test suite passed all 24 tests. Manual testing passed 10 out of 11 test cases, and end-to-end testing passed 14 out of 15 test cases.

The code coverage results showed that most of the measured code was executed during automated testing. However, branch coverage was lower than the other coverage measurements, indicating that additional testing could improve coverage of decision paths.

The main confirmed defect involved network failures during news retrieval. The application displayed a generic message instead of clearly explaining the connection problem, and the news did not automatically reload after the connection was restored.

The project also identified opportunities to improve error messages, recovery behavior, and API key handling.

Overall, the application successfully performed its main news retrieval and summary functions during testing, but the results show that error handling and recovery are important areas for improvement.

# 14. Lessons Learned

This project helped demonstrate that software testing involves more than checking whether an application works under normal conditions.

Testing different situations, such as network failures and invalid API keys, helped identify problems that might not appear during normal use.

The project also demonstrated the difference between automated testing and end-to-end testing. Automated tests were useful for checking specific functionality, while end-to-end tests helped evaluate complete workflows from the user's perspective.

Code coverage was useful for identifying areas of the code that were not exercised by the automated tests. However, high coverage alone does not guarantee that an application is free of defects.

Performance testing also showed that operations relying on external services can have different response times.

The most important lesson from this project was that an application should not only perform its expected functions but should also provide understandable feedback when something goes wrong.