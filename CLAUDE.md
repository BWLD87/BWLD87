# CLAUDE.md

This file provides guidance for AI assistants (Claude and others) working in this repository. Keep this document up to date as the project evolves.

---

## Project Overview

> **TODO:** Replace this section with a description of the project — its purpose, target users, and high-level architecture.

This repository is newly initialized. No source code, configuration, or dependencies have been committed yet.

---

## Repository Structure

> **TODO:** Update this section once the project layout is established.

```
BWLD87/
├── CLAUDE.md          # This file — AI assistant guidance
└── .git/              # Git metadata
```

As the project grows, document the key directories and their purposes here.

---

## Tech Stack

> **TODO:** Fill in once the technology decisions are made.

- **Language:**
- **Framework:**
- **Package manager:**
- **Database:**
- **Testing framework:**

---

## Development Setup

> **TODO:** Document the local setup steps once the project is bootstrapped.

### Prerequisites

List required tools, runtimes, and versions here (e.g., Node.js >= 20, Python >= 3.11, Docker, etc.).

### Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd BWLD87

# Install dependencies
# (add the correct command here, e.g.: npm install / pip install -r requirements.txt)

# Copy environment config
# cp .env.example .env

# Run the application
# (add start command here)
```

---

## Environment Variables

> **TODO:** List all required environment variables and their purpose once they are defined.

| Variable | Required | Description |
|----------|----------|-------------|
| —        | —        | —           |

Never commit `.env` files or secrets. Use `.env.example` as a template with placeholder values only.

---

## Running Tests

> **TODO:** Update once a test framework is chosen and tests exist.

```bash
# Run all tests
# (add the command here)

# Run tests in watch mode
# (add the command here)

# Run tests with coverage
# (add the command here)
```

**Conventions:**
- Write tests before or alongside new features.
- All tests must pass before merging a pull request.
- Aim for meaningful coverage of business logic, not just line coverage.

---

## Linting and Formatting

> **TODO:** Update once linting/formatting tools are configured.

```bash
# Check for lint errors
# (e.g.: npm run lint / ruff check .)

# Auto-fix lint errors
# (e.g.: npm run lint:fix / ruff check . --fix)

# Format code
# (e.g.: npm run format / black .)
```

**Conventions:**
- Never disable linting rules project-wide without team discussion.
- Prefer auto-formatting over manual style debates.
- CI will enforce lint and format checks.

---

## Git Workflow

### Branching

- **`main`** — stable, production-ready code. Direct pushes are restricted.
- **`claude/<description>-<session-id>`** — branches created by AI assistants during sessions.
- **Feature branches** — use descriptive names: `feat/<short-description>`, `fix/<short-description>`, `chore/<short-description>`.

### Commits

Write concise, imperative commit messages:

```
feat: add user authentication
fix: resolve null pointer in order service
chore: update dependencies
docs: document API endpoints
refactor: extract validation logic into helper
test: add coverage for payment flow
```

- Keep commits focused. One logical change per commit.
- Avoid committing secrets, large binaries, or generated files.

### Pull Requests

- Open a PR for every non-trivial change.
- Include a short description of what changed and why.
- Reference related issues where applicable.
- Ensure CI passes before requesting review.

---

## Code Conventions

These conventions apply regardless of language and should be followed by human and AI contributors alike.

### General

- **Clarity over cleverness.** Code is read far more than it is written.
- **Small functions.** Prefer functions that do one thing well.
- **Minimal surface area.** Only expose what is necessary. Keep internals private.
- **No premature abstraction.** Three similar blocks of code is fine; only abstract when the pattern is proven and stable.
- **No dead code.** Remove unused variables, imports, functions, and files rather than commenting them out.

### Error Handling

- Handle errors at the right level — don't swallow errors silently.
- Validate inputs at system boundaries (user input, external APIs, environment variables).
- Trust internal code and framework guarantees; do not add defensive checks for impossible states.

### Security

- Never hardcode credentials, API keys, or secrets.
- Sanitize and validate all user-supplied input before using it.
- Avoid SQL injection, XSS, command injection, and other OWASP Top 10 vulnerabilities.
- When in doubt, prefer the principle of least privilege.

### Dependencies

- Add dependencies deliberately. Evaluate necessity, maintenance status, and license.
- Pin exact versions in lockfiles. Review dependency updates via automated PRs.
- Prefer well-established, widely-used libraries over niche alternatives.

---

## AI Assistant Guidelines

Instructions specific to Claude and other AI coding assistants.

### Do

- Read existing files before modifying them.
- Make the smallest change that satisfies the request.
- Prefer editing existing files over creating new ones.
- Run tests and linters after making changes.
- Commit changes with clear messages before pushing.
- Keep this `CLAUDE.md` file up to date as the project evolves.

### Do Not

- Do not push directly to `main`.
- Do not commit `.env` files or any secrets.
- Do not add features, refactors, or "improvements" beyond what was requested.
- Do not add docstrings, comments, or type annotations to code that was not changed.
- Do not create helper utilities for one-time operations.
- Do not add backwards-compatibility shims for removed code.
- Do not use `--no-verify`, `--force`, or other safety-bypassing flags without explicit user approval.
- Do not take destructive actions (deleting branches, dropping databases, removing files) without explicit user confirmation.

### Branch Naming for AI Sessions

AI-created branches must follow this pattern:

```
claude/<short-description>-<session-id>
```

Example: `claude/add-claude-documentation-6gWXo`

---

## CI/CD

> **TODO:** Document the CI/CD pipeline once it is configured.

Expected checks (to be configured):
- Lint
- Tests
- Build

All checks must pass before a PR can be merged.

---

## Updating This File

This document should be treated as living documentation. Update it whenever:

- The tech stack changes.
- New tooling is introduced.
- Development workflows change.
- Important conventions are established or modified.

When in doubt, document it here.
