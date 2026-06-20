# Smart Fake Filler

[![CI](https://github.com/hardikkanajariya-in/smart-fake-filler/actions/workflows/ci.yml/badge.svg)](https://github.com/hardikkanajariya-in/smart-fake-filler/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Chrome Extension MV3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)](manifest.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](tsconfig.json)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](CONTRIBUTING.md)

A production-ready **Chrome Extension (Manifest V3)** that intelligently detects and fills web forms with realistic fake data. Built with TypeScript, React, Tailwind CSS, and Vite.

> **One click on the extension icon — entire form populated automatically.**

Maintained by **[hardikkanajariya.in](https://hardikkanajariya.in)** · Open source and open to contributions.

---

## Features

- **One-click form filling** — Click the extension icon to auto-fill any form
- **Smart field detection** — Analyzes id, name, class, placeholder, aria-label, autocomplete, labels, and nearby text with confidence scoring
- **Search field exclusion** — Ignores search/filter inputs automatically
- **Consistent identity** — Related values (name, email, address) stay coherent across the form
- **Framework support** — Triggers `input`, `change`, `blur`, and `keyup` events for React, Vue, Angular, Svelte, and more
- **Shadow DOM & iframe support** — Traverses shadow roots and same-origin iframes
- **Multi-step forms** — Content script persists across wizard steps
- **Select, radio, checkbox** — Smart option picking and auto-accept for terms/consent
- **Country modes** — India, USA, or Random Global data generation
- **100% local** — No analytics, no tracking, no network calls

## Quick Start

```bash
git clone https://github.com/hardikkanajariya-in/smart-fake-filler.git
cd smart-fake-filler
pnpm install
pnpm build
```

Load in Chrome: `chrome://extensions` → **Developer mode** → **Load unpacked** → select `dist/`

## Usage

1. Navigate to any webpage with a form
2. **Click the extension icon** — form fills automatically
3. A toast confirms how many fields were filled

**Right-click the icon** for additional actions:

| Action | Description |
|--------|-------------|
| Generate New Identity & Fill | Fresh fake profile, then fill |
| Clear Form | Remove all filled values |
| Settings | Open configuration page |

## Supported Field Types

| Category | Fields |
|----------|--------|
| Person | first name, last name, full name, username, nickname, middle name, title |
| Contact | email, phone |
| Company | company, organization |
| Address | street, address lines, city, state, country, zip/postal code |
| Tax | GST, VAT, PAN, EIN, tax number |
| Financial | account number, routing number, IFSC |
| Dates | birth date, event date, join date (auto-detected format) |
| Security | password, confirm password |
| Social | LinkedIn, GitHub, Instagram, Twitter/X |
| Other | URL, textareas (descriptions, feedback, comments) |

## Project Structure

```
smart-fake-filler/
├── .github/            # CI workflows, issue/PR templates
├── manifest.json
├── src/
│   ├── background/     # Service worker (icon click handler)
│   ├── content/        # Content script
│   ├── options/        # Settings page (React)
│   ├── detectors/      # Field detection engine
│   ├── generators/     # Fake data generators
│   ├── services/       # Form filler, messaging, notifications
│   ├── storage/        # Chrome Storage API wrapper
│   ├── utils/          # DOM, events, traversal helpers
│   └── types/          # TypeScript types
├── tests/              # Unit tests (Vitest)
├── scripts/            # Build helpers
└── dist/               # Build output (generated)
```

## Development

```bash
pnpm dev          # Watch mode — rebuilds on change
pnpm build        # Type-check + production build
pnpm test         # Run unit tests
pnpm test:watch   # Tests in watch mode
```

## Settings

| Setting | Description |
|---------|-------------|
| Country Mode | India, USA, or Random Global |
| Temp Email Provider | example.com, yopmail.com, or mailinator.com |
| Default Password | Password for password fields (default: `Test@123456`) |
| Auto Fill On Page Load | Automatically fill forms when pages load |
| Auto Accept Checkboxes | Check terms, consent, newsletter boxes |
| Auto Select Dropdowns | Pick valid dropdown options automatically |
| Smart Detection Aggressiveness | Low, Medium, or High confidence threshold |
| Theme | Dark, Light, or System |

## Permissions Explained

| Permission | Why |
|------------|-----|
| `storage` | Persist settings and current identity locally |
| `scripting` | Inject content script when needed |
| `activeTab` | Access the current tab when you click the extension |
| `contextMenus` | Right-click menu for extra actions |
| `<all_urls>` | Fill forms on any website you visit |

No data leaves your browser. All generation happens locally.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR.

1. Fork the repo
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Run `pnpm build && pnpm test`
4. Commit your changes
5. Open a Pull Request

See also: [Code of Conduct](CODE_OF_CONDUCT.md) · [Security Policy](SECURITY.md)

## CI / Automated Tests

Every push and pull request to `main` / `develop` runs:

- TypeScript type-check
- Production build
- Unit tests (Vitest)
- Build artifact verification

Workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

## Packaging for Chrome Web Store

1. Run `pnpm build`
2. Zip the contents of the `dist/` folder
3. Upload to the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)

## Tech Stack

- Manifest V3 · TypeScript · React 18 · Tailwind CSS 3 · Vite 5 · Vitest

## Author & Credits

**Created and maintained by [Hardik Kanajariya](https://hardikkanajariya.in)**

| | |
|---|---|
| Organization | [hardikkanajariya-in](https://github.com/hardikkanajariya-in) |
| Personal GitHub | [hardik-kanajariya](https://github.com/hardik-kanajariya) |
| Website | [hardikkanajariya.in](https://hardikkanajariya.in) |
| Email | contact@hardikkanajariya.in |
| LinkedIn | [in/hardik-kanajariya](https://linkedin.com/in/hardik-kanajariya) |

## License

This project is licensed under the [MIT License](LICENSE).

Copyright (c) 2026 [Hardik Kanajariya](https://hardikkanajariya.in)
