# e-bebek UI Test Automation

UI test automation project developed for the e-bebek website using **Playwright**, **Cucumber (BDD)** and **JavaScript** following the **Page Object Model (POM)** design pattern.

## Technologies

- JavaScript
- Playwright
- Cucumber (BDD)
- Page Object Model (POM)
- Allure Report

## Test Coverage

### Login
- Login with valid phone credentials
- Login with valid email credentials
- Verify unsuccessful login
- Verify registered address information

### Search
- Search for an existing product
- Verify search results
- Verify unrelated products are not displayed

### Cart
- Add product(s) to cart
- Increase product quantity
- Remove product from cart
- Verify cart subtotal

## Installation

```bash
npm install
npx playwright install
```

## Environment Variables

Create a `.env` file in the project root.

```env
BASE_URL=https://www.e-bebek.com
PHONE=5XXXXXXXXX
EMAIL=example@email.com
PASSWORD=yourPassword
```

## Run Tests

Run all scenarios:

```bash
npm test
```

Run in headed mode:

```bash
npm run test:headed
```

## Reports

Generate Allure report:

```bash
allure generate allure-results --clean
allure open allure-report
```

## Project Structure

```
features/
pages/
step_definitions/
support/
screenshots/
```

## Flaky Test Prevention

The project minimizes flaky tests by:

- Using Playwright Expect API instead of fixed waits
- Using stable locators whenever possible
- Waiting for page navigation and element visibility before interacting
- Following the Page Object Model (POM) design pattern to keep tests maintainable
- Avoiding unnecessary hard-coded timeouts


## Bonus

### GitHub Actions
A GitHub Actions workflow has been added under `.github/workflows/` to run the test suite automatically on every push and pull request.

### Docker
A Dockerfile is included to allow running the project in a containerized environment.

Build:
```bash
docker build -t ebebek-automation .
