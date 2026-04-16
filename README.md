# Week 4 - Person MCP Server

A Model Context Protocol (MCP) server that provides AI agents with tools to manage person records in a Neon PostgreSQL database. Built as part of the AI Agent Developer Workshop.

## Tools

The server exposes 5 tools through the MCP protocol:

| Tool | Description |
|------|-------------|
| `list_persons` | List all persons in the database |
| `get_person` | Get a specific person by ID |
| `create_person` | Create a new person with name, email, phone, etc. |
| `update_person` | Update an existing person's information |
| `delete_person` | Delete a person from the database |

## Tech Stack

- TypeScript
- Model Context Protocol SDK 1.29
- Express (SSE transport)
- PostgreSQL (Neon serverless)
- Node.js

## Setup

1. Clone the repo and install dependencies:
```bash
npm install
```

2. Create a `.env` file with your Neon connection string:
```
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
PORT=3001
```

3. Run in development mode:
```bash
npm run dev
```

4. Or build and run production:
```bash
npm run build
npm start
```

## Endpoints

- `GET /sse` — SSE connection endpoint for MCP clients
- `POST /messages?sessionId=...` — JSON-RPC message endpoint
- `GET /health` — Health check

## Connecting from Claude Desktop

Add to your Claude Desktop MCP config (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "person-server": {
      "url": "http://localhost:3001/sse"
    }
  }
}
```

## Workshop Info

- **Workshop**: AI Agent Developer Workshop - AusBiz Consulting
- **Week**: 4 - MCP Server Development
- **Author**: Engiemar S. Balanay
- **GitHub**: [engiebalanay-prog](https://github.com/engiebalanay-prog)
