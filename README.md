# Agentic QA Execution Assistant

An evolving QA automation project targeting SauceDemo. This commit establishes
the project structure; it does not yet implement tests, AI integrations, or n8n
workflows.

## Architecture

- **Playwright + TypeScript** owns browser automation and produces test results
  and failure artifacts.
- **AI scenario generation** will turn requirements into reviewable scenario
  data. Generated scenarios should be reviewed before they are used to drive
  tests.
- **n8n** will orchestrate scenario generation, approval, test execution, and
  failure analysis. It coordinates these steps; it does not replace the test
  runner.
- **AI-assisted failure analysis** will summarize test output and artifacts for
  human review. It should not modify tests or claim a failure is fixed.

## Initial structure

| Path | Purpose |
| --- | --- |
| `playwright.config.ts` | Shared Playwright settings, including SauceDemo base URL and failure artifacts. |
| `tsconfig.json` | TypeScript compiler settings for the project. |
| `package.json` | Project metadata and initial Playwright scripts/dependencies. |
| `tests/e2e/` | Future end-to-end browser tests. |
| `test-data/scenarios/` | Future reviewable scenario definitions and generated scenarios. |
| `src/ai/` | Future AI scenario-generation integration. |
| `src/analysis/` | Future failure-analysis integration. |
| `n8n/workflows/` | Exported n8n workflow files, kept under version control. |

## Prerequisites

- Node.js LTS and npm
- Git
- A GitHub account (to create and connect a remote repository)

## Setup commands

Run these from the project root after reviewing the files:

1. `npm install` — installs the dependencies declared in `package.json` and
   creates `package-lock.json` for reproducible installs.
2. `npx playwright install chromium` — installs the browser binary used by the
   initial Playwright configuration.
3. `npx playwright test` — runs the test suite. No tests are included yet, so
   add a test under `tests/e2e/` before expecting a test result.

To publish to GitHub, first create an empty repository on GitHub. Then, from
this folder, run the following commands, replacing the URL with your repository
URL:

```powershell
git init
git add .
git commit -m "Initialize QA automation project"
git branch -M main
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin main
```

- `git init` creates the local repository.
- `git add .` stages the starter files.
- `git commit` records the initial project structure.
- `git branch -M main` names the initial branch `main`.
- `git remote add origin ...` connects the local repository to GitHub.
- `git push -u origin main` publishes the branch and sets its upstream.

Do not add API keys, passwords, or other credentials to the repository. Add
secret values through the appropriate local environment or GitHub Actions
secret store when those integrations are implemented.
