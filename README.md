# File Time Search MCP Server

An MCP server that provides file searching capabilities based on modification or creation time.

## Features

- Search files by `modified` or `created` time.
- Filter by time range (`from`, `to`).
- Glob pattern matching.
- Pagination support.
- Secure root path restriction (`ALLOW_ROOTS`).

## Installation

```bash
npm install
```

## Usage

### Environment Variables

- `ALLOW_ROOTS`: Comma-separated list of allowed root directories (Required).
- `DEFAULT_ROOT`: Default root directory if not specified in request (Optional).

### Running via Stdio

```bash
export ALLOW_ROOTS=/path/to/search
npm run start:stdio
```

### Development

```bash
# Run in dev mode (stdio)
export ALLOW_ROOTS=$(pwd)
npm run dev:stdio

# Run tests
npm test
```

## Documentation

See [docs/README.md](docs/README.md) for detailed documentation.
