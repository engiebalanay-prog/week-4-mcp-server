import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  listPersons,
  getPersonById,
  createPerson,
  updatePerson,
  deletePerson,
} from "./db.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: "person-mcp-server",
    version: "1.0.0",
  });

  // List all persons
  server.registerTool("list_persons", {
    description: "List all persons in the database",
  }, async () => {
    const persons = await listPersons();
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(persons, null, 2),
        },
      ],
    };
  });

  // Get a person by ID
  server.registerTool("get_person", {
    description: "Get a specific person by their ID",
    inputSchema: { id: z.string().describe("The person's ID") },
  }, async ({ id }) => {
    const person = await getPersonById(id);
    if (!person) {
      return {
        content: [{ type: "text" as const, text: `Person with ID "${id}" not found.` }],
        isError: true,
      };
    }
    return {
      content: [{ type: "text" as const, text: JSON.stringify(person, null, 2) }],
    };
  });

  // Create a new person
  server.registerTool("create_person", {
    description: "Create a new person in the database",
    inputSchema: {
      name: z.string().describe("Full name"),
      email: z.string().email().describe("Email address"),
      phone: z.string().optional().describe("Phone number"),
      address: z.string().optional().describe("Address"),
      bio: z.string().optional().describe("Short biography"),
      photo: z.string().optional().describe("Photo URL"),
      github: z.string().optional().describe("GitHub username"),
      linkedin: z.string().optional().describe("LinkedIn username"),
      website: z.string().optional().describe("Website URL"),
    },
  }, async (args) => {
    const person = await createPerson(args);
    return {
      content: [
        {
          type: "text" as const,
          text: `Person created successfully:\n${JSON.stringify(person, null, 2)}`,
        },
      ],
    };
  });

  // Update a person
  server.registerTool("update_person", {
    description: "Update an existing person's information",
    inputSchema: {
      id: z.string().describe("The person's ID to update"),
      name: z.string().optional().describe("Full name"),
      email: z.string().email().optional().describe("Email address"),
      phone: z.string().optional().describe("Phone number"),
      address: z.string().optional().describe("Address"),
      bio: z.string().optional().describe("Short biography"),
      photo: z.string().optional().describe("Photo URL"),
      github: z.string().optional().describe("GitHub username"),
      linkedin: z.string().optional().describe("LinkedIn username"),
      website: z.string().optional().describe("Website URL"),
    },
  }, async ({ id, ...data }) => {
    const person = await updatePerson(id, data);
    if (!person) {
      return {
        content: [{ type: "text" as const, text: `Person with ID "${id}" not found.` }],
        isError: true,
      };
    }
    return {
      content: [
        {
          type: "text" as const,
          text: `Person updated successfully:\n${JSON.stringify(person, null, 2)}`,
        },
      ],
    };
  });

  // Delete a person
  server.registerTool("delete_person", {
    description: "Delete a person from the database",
    inputSchema: {
      id: z.string().describe("The person's ID to delete"),
    },
  }, async ({ id }) => {
    const deleted = await deletePerson(id);
    if (!deleted) {
      return {
        content: [{ type: "text" as const, text: `Person with ID "${id}" not found.` }],
        isError: true,
      };
    }
    return {
      content: [{ type: "text" as const, text: `Person with ID "${id}" deleted successfully.` }],
    };
  });

  return server;
}
