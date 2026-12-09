# Playwright Automation Testing Portfolio

## Project Overview

This project is a hands-on QA Automation Testing portfolio built using **Playwright** and **JavaScript**.

It demonstrates practical skills in UI Automation Testing, API Testing, test organization, and cross-browser testing.

The project was created as part of my journey to develop automation testing skills and prepare for a QA Automation Engineer role.


## Tools & Technologies

- **Programming Language:** JavaScript
- **Automation Framework:** Playwright
- **Test Runner:** Playwright Test
- **Code Editor:** Visual Studio Code
- **Browser Engines:** Chromium, Firefox, WebKit
- **Runtime Environment:** Node.js
- **Package Manager:** npm


## Skills Demonstrated

### UI Automation Testing
- Writing UI test cases using Playwright
- Locating web elements using `getByRole()`, `getByLabel()`, `getByText()`, and `getByPlaceholder()`
- Performing user actions such as `click()` and `fill()`
- Validating page elements and expected results

### API Testing
- Testing REST APIs using GET, POST, PUT, PATCH, and DELETE
- Validating HTTP status codes and response bodies
- Testing query parameters and response data types
- Performing positive and negative API testing
- Testing API authentication using Bearer Tokens

### Test Framework & Design
- Using Page Object Model (POM)
- Creating custom fixtures
- Implementing data-driven testing
- Organizing tests using `test.describe()`
- Using hooks such as `beforeEach()` and `afterEach()`
- Applying test annotations and tags

### Cross-Browser Testing
- Running tests on Chromium, Firefox, and WebKit
- Executing tests across multiple browser projects


## Project Structure

```text
Automate_Learning/
├── BasicJS/                  # JavaScript fundamentals exercises
├── tests/
│   ├── pages/                 # Page Object Model classes
│   ├── test-data/             # Test data files
│   ├── fixtures.js            # Custom Playwright fixtures
│   ├── day06.spec.js          # Playwright fundamentals
│   ├── day07.spec.js          # Locators
│   ├── ...
│   └── day26.spec.js          # Cross-browser testing
├── playwright.config.js       # Playwright configuration
├── package.json               # Project dependencies and scripts
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/varisaravi/playwright-automation-portfolio.git
```

### 2. Navigate to the project folder

```bash
cd playwright-automation-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

### Run all tests

```bash
npx playwright test
```

### Run tests on a specific browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run a specific test file

```bash
npx playwright test tests/day26.spec.js
```

### Open HTML test report

```bash
npx playwright show-report