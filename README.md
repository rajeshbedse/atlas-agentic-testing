# ATLAS – Agentic Testing Lifecycle Automation Solution
Phase 1: Playwright + TypeScript UI/API smoke framework. IBM ICA / BoB integration is deferred.
## Windows PowerShell
Install Node.js 22 and Git, then:
```powershell
npm install
Copy-Item .env.example .env
npx playwright install
npm run typecheck
npm run lint
npm run test:list
npm run test:smoke
npm run report
```
Commit the generated lockfile after successful installation and switch CI to npm ci. Public demo availability and candidate locators/API require live verification. Keep concurrency low.
## Selective execution
Run npm run test:api or npm run test:ui, or npx playwright test --project=firefox --grep TC-DEMO-001.
UI runs on Chromium, Firefox and WebKit; API runs once. Reports are in playwright-report and test-results.
## Public repository policy
Never commit credentials, internal application knowledge, customer data or sensitive evidence. Enable branch protection after first CI run.
## Deferred
Specialist agents, ICA/BoB runtime integration, Allure, execution-plan CLI, healing and test management integration.
