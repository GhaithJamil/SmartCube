# Playwright Automation Assignment

This project contains automated tests for Registration, Sign In, and Adding To Card functionalities in the JPetStore Demo website using **Playwright** with **TypeScript**.

**Project Structure

Assignment/
├── tests/ # Test specifications
│ ├── registests.spec.ts # User registration tests
│ ├── signin.spec.ts # Sign in tests
│ └── add-to-card.spec.ts # Add item to cart tests
│
├── util/ # Page Object Model (POM) classes
│ ├── regis.ts # Registration page actions
│ ├── signin.ts # Sign in page actions
│ └── addcard.ts # Catalog & cart actions
│
├── package.json # Project dependencies and scripts
├── playwright.config.ts # Playwright configuration
└── .gitignore # Ignored files/folders (node_modules, etc.)


Running tests:

To run tests in headless mode:
npx playwright test

To run it with UI 
npx playwright test --ui

To run a specific test
npx playwright test tests/signin.spec.ts


Features Covered

User Registration — Creates a new account dynamically using timestamp-based usernames.
User Sign-In — Logs in with the same registered user
Add to Cart — Navigates to the catalog, selects a fish, and adds it to the cart.

Tools & Stack

Playwright
TypeScript
Page Object Model (POM)
GitHub for version control


To show report after tests execution:
npx playwright test --reporter=html 
npx playwright show-report

