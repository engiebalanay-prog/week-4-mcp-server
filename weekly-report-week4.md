# Weekly Report - Week 4: MCP Server Development

**Name:** Engiemar S. Balanay
**Week:** 4
**Date:** April 2026
**Workshop:** AI Agent Developer Workshop - AusBiz Consulting

---

## Objectives

The goal for Week 4 was to build a custom MCP (Model Context Protocol) server that allows AI agents like Claude to interact with the Person database created in Week 3. The server needed to expose CRUD tools over an SSE transport so it can be used by MCP-compatible AI clients.

## What I Did

I created a new TypeScript project for the MCP server using the official MCP SDK (v1.29), Express for the SSE transport layer, and the pg library for direct PostgreSQL access to the same Neon database used by the Week 2-3 Next.js app.

The main work involved:

- Set up a new Node.js TypeScript project with the MCP SDK, Express, pg, and dotenv
- Created a database access layer with functions for listing, getting, creating, updating, and deleting persons using raw SQL queries against the Neon Postgres database
- Registered 5 MCP tools using the SDK's registerTool API with Zod schemas for input validation:
  - list_persons: returns all persons from the database
  - get_person: retrieves a single person by ID
  - create_person: creates a new person with name, email, and optional fields (phone, address, bio, photo, GitHub, LinkedIn, website)
  - update_person: updates any fields on an existing person
  - delete_person: removes a person by ID
- Set up Express with SSE transport, exposing /sse for client connections and /messages for JSON-RPC communication
- Added a /health endpoint for monitoring
- Verified the server compiles, starts, and responds correctly

## Tech Stack Used

- TypeScript
- Model Context Protocol SDK 1.29
- Express 5 (SSE transport)
- PostgreSQL via pg (Neon serverless)
- Zod for input validation
- Node.js with tsx for development

## Challenges

Working with Prisma 7's generated client in the MCP server would have added unnecessary complexity since it requires the adapter pattern and generated output directory. Instead, I used the pg library directly with raw SQL queries, which was simpler and more portable for a standalone MCP server.

TypeScript's exactOptionalPropertyTypes setting caused type mismatches between Zod's optional output (string | undefined) and the database function signatures. The fix was to explicitly allow undefined in the function parameter types.

## What I Learned

- How the Model Context Protocol works: tools, transports, and JSON-RPC communication
- How to build an MCP server with SSE transport using Express
- How to register tools with input schemas using Zod for validation
- The difference between SSE and stdio transport modes and when to use each
- How to structure a standalone MCP server project that connects to an existing database

## Repository

GitHub: https://github.com/engiebalanay-prog/week-4-mcp-server

## Summary

Over the four weeks of this workshop, I progressed from setting up a development environment (Week 1) to building a CV website with Next.js (Week 2), integrating a PostgreSQL database with Prisma ORM (Week 3), and finally creating a custom MCP server that enables AI agents to manage data through the Model Context Protocol (Week 4). Each week built on the previous, resulting in a complete stack from frontend to AI agent integration.
