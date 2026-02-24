#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { register } from "./server.js";

const server = new McpServer({
  name: "mcp-norwegian-addresses",
  version: "0.1.0",
});

register(server);

const transport = new StdioServerTransport();
await server.connect(transport);
