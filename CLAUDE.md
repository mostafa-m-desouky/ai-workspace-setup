# Project Rules

## Tech Stack
- Environment: Node.js (LTS)
- IDE: Cursor

## Conventions
- Always use Conventional Commits.
- Keep repository structure clean.

## AI & Engineering Rules Learned
1. **Input Sanitization:** Always apply strict string trimming (`.trim()`) to text fields to prevent validation bypasses using empty whitespace strings.
2. **Deterministic Verification:** Every form validation script must be accompanied by an isolated verification script (like `test.js`) to programmatically assert rules before deployment.
3. **Semantic & Accessible Markup:** Never accept flat or unlabelled HTML form structures; all inputs must use explicit semantic `<label>` elements and dynamic ARIA state attributes (`aria-invalid`) for accessibility.