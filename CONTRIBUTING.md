# Contributing to Smart Fake Filler

Thank you for your interest in contributing! Smart Fake Filler is an open-source
Chrome Extension maintained by [hardikkanajariya.in](https://hardikkanajariya.in)
and the community.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Project Structure](#project-structure)
- [Coding Guidelines](#coding-guidelines)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

## Code of Conduct

This project follows our [Code of Conduct](./CODE_OF_CONDUCT.md). By participating,
you agree to uphold these standards.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [pnpm](https://pnpm.io/) 8 or later
- Google Chrome (for manual testing)

### Setup

```bash
git clone https://github.com/hardikkanajariya-in/smart-fake-filler.git
cd smart-fake-filler
pnpm install
pnpm build
```

Load the extension in Chrome:

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select the `dist/` folder

## Development Workflow

```bash
# Watch mode — rebuilds on file changes
pnpm dev

# Type-check + production build
pnpm build

# Run unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch
```

After rebuilding, click **Reload** on the extension card in `chrome://extensions`.

## Project Structure

| Path | Purpose |
|------|---------|
| `src/detectors/` | Field type detection engine |
| `src/generators/` | Fake data and identity generation |
| `src/services/` | Form filling, messaging, notifications |
| `src/content/` | Content script injected into web pages |
| `src/background/` | Service worker (icon click handler) |
| `src/options/` | Settings page UI |
| `src/utils/` | DOM traversal, events, helpers |
| `tests/` | Vitest unit tests |
| `scripts/` | Build helpers (icon generation) |

## Coding Guidelines

- **TypeScript** — strict mode is enabled; no `any` unless justified
- **Minimal scope** — keep PRs focused on one concern
- **Match conventions** — follow existing naming, imports, and file layout
- **No network calls** — all data generation must remain local (privacy-first)
- **Framework events** — when touching form filling, ensure `input`, `change`, `blur`, and `keyup` events fire correctly
- **Search fields** — never fill inputs detected as search/filter fields
- **Comments** — only where logic is non-obvious

### Commit Messages

Use clear, imperative commit messages:

```
feat: add PAN field detection for India mode
fix: skip sidebar search inputs outside forms
test: add coverage for email provider setting
docs: update permissions table in README
```

## Testing

All contributions should pass CI. Add or update tests when you change:

- Field detection logic (`tests/detector.test.ts`)
- Data generators (`tests/generator.test.ts`)
- Utility functions (`tests/utility.test.ts`)

```bash
pnpm test
```

## Submitting Changes

1. **Fork** the repository on GitHub
2. **Create a branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Make your changes** and add tests where appropriate
4. **Run** `pnpm build && pnpm test`
5. **Commit** with a descriptive message
6. **Push** to your fork and open a **Pull Request** against `main`

### Pull Request Checklist

- [ ] Code builds without errors (`pnpm build`)
- [ ] All tests pass (`pnpm test`)
- [ ] Changes are scoped and documented if needed
- [ ] No secrets, credentials, or personal data committed
- [ ] Tested manually in Chrome on at least one real form

## Reporting Bugs

Use the [Bug Report issue template](.github/ISSUE_TEMPLATE/bug_report.yml) and include:

- Chrome version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
- URL or HTML snippet (if not sensitive)

## Suggesting Features

Use the [Feature Request issue template](.github/ISSUE_TEMPLATE/feature_request.yml).
Describe the problem, your proposed solution, and any alternatives considered.

## Questions?

- Open a [GitHub Discussion](https://github.com/hardikkanajariya-in/smart-fake-filler/discussions) (if enabled)
- Email [contact@hardikkanajariya.in](mailto:contact@hardikkanajariya.in)
- Visit [hardikkanajariya.in](https://hardikkanajariya.in)

---

**Maintainer:** [Hardik Kanajariya](https://github.com/hardik-kanajariya) · [hardikkanajariya.in](https://hardikkanajariya.in)
