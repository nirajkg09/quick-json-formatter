# Quick JSON Formatter (`qjson`)

[![CI](https://github.com/nirajkg09/quick-json-formatter/actions/workflows/ci.yml/badge.svg)](https://github.com/nirajkg09/quick-json-formatter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Zero-dependency JSON formatter, validator, minifier, and deterministic key-sorter for CLI, CI pipelines, and browsers.

**Live Web App:** https://nirajkg09.github.io/quick-json-formatter/

## Why `qjson`?
- **Zero dependencies** — fast startup, no supply-chain bloat.
- **Deterministic key sorting** — recursively sorts object keys so JSON git diffs stay clean.
- **CI-ready** — `--check` and `validate` exit with code `1` on unformatted or invalid JSON.
- **Atomic writes** — `--write` writes to a temp file before renaming to prevent partial corruption.

## Quick Start (CLI)

```bash
# Format a file in place
npx @nirajkg09/quick-json-formatter format data.json --write

# Recursively sort all JSON keys (great for clean git diffs)
npx @nirajkg09/quick-json-formatter sort data.json --write

# Validate JSON in CI (exits 1 if invalid)
npx @nirajkg09/quick-json-formatter validate config.json

# Fail CI if file is not formatted
npx @nirajkg09/quick-json-formatter format config.json --check

# Pipe from stdin
echo '{"b":1,"a":2}' | npx @nirajkg09/quick-json-formatter sort
```

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and pull requests are welcome.
