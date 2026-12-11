# Laptop Chip Database

An open, searchable database of laptop processors and graphics chips.

## Development

Open `index.html` directly in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Scope

The current MVP includes a searchable list of sample laptop CPU and GPU entries. Chip specifications and laptop-specific performance should always include their source and test conditions.

## Data & tests

Chip and glossary data lives in `data.js`; UI logic lives in `app.js`. To validate
the data shape locally or in CI:

```bash
node tests/data.test.js
```

A GitHub Actions workflow (`.github/workflows/test.yml`) runs the syntax checks
and data tests on every push and pull request.
