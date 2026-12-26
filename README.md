# OrangeHRM Playwright + TypeScript

Starter UI automation project using Playwright Test, TypeScript, Page Object Model and custom fixtures.

## Requirements
- Node.js 20 or newer
- npm
- VS Code (recommended)

## Setup
1. Extract the ZIP and open this folder in VS Code.
2. Open Terminal > New Terminal.
3. Run `npm install`.
4. Run `npx playwright install chromium`.
5. Copy `.env.example` to a new file named `.env`.
6. Verify the public demo credentials in `.env` before running tests.

## Commands
- `npm run typecheck` — TypeScript validation
- `npm test` — run all tests
- `npm run test:headed` — run with visible browser
- `npm run test:ui` — Playwright UI mode
- `npm run test:auth` — login tests
- `npm run test:navigation` — navigation tests
- `npm run test:pim` — PIM test
- `npm run report` — open HTML report

## Folder layout
- `src/config`: environment settings
- `src/fixtures`: reusable test fixtures
- `src/pages`: Page Object Model classes
- `src/test-data`: generated test data
- `tests`: executable test specifications

## Notes
The public OrangeHRM demo is shared and may be reset or changed. Public demo credentials can stop working. The PIM test creates a uniquely named employee and does not delete it. Use disposable test data and obtain permission before modifying shared records. Website selector changes may require updating the relevant page object. Never commit `.env` to source control.
