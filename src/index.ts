/**
 * Bitrix24 MCP Server for Cloudflare Workers
 * Lightweight implementation with Hono framework
 */

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './types';
import { tools, executeTool } from './tools';

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for all origins
app.use('/*', cors());

/**
 * Root endpoint - API info
 */
app.get('/', (c) => {
  return c.json({
    name: 'Bitrix24 MCP Server',
    version: '1.0.0',
    platform: 'Cloudflare Workers',
    description: 'Model Context Protocol server for Bitrix24 CRM',
    endpoints: {
      '/': 'API information',
      '/health': 'Health check',
      '/mcp/tools': 'List available MCP tools',
      '/mcp/tools/:toolName': 'Execute a specific tool (POST)',
    },
    tools: tools.length,
  });
});

/**
 * Health check endpoint
 */
app.get('/health', (c) => {
  return c.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    platform: 'cloudflare-workers',
  });
});

/**
 * List all available MCP tools
 */
app.get('/mcp/tools', (c) => {
  return c.json({
    tools: tools.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
    })),
  });
});

/**
 * Execute a specific MCP tool
 */
app.post('/mcp/tools/:toolName', async (c) => {
  const toolName = c.req.param('toolName');

  // Check if tool exists
  const tool = tools.find((t) => t.name === toolName);
  if (!tool) {
    return c.json(
      {
        error: `Tool '${toolName}' not found`,
        availableTools: tools.map((t) => t.name),
      },
      404
    );
  }

  // Parse request body
  let requestBody: any = {};
  try {
    requestBody = await c.req.json();
  } catch (e) {
    // If no body or invalid JSON, use empty object
  }

  // Execute tool
  try {
    const result = await executeTool(
      {
        name: toolName,
        arguments: requestBody,
      },
      c.env
    );

    if (result.isError) {
      return c.json(
        {
          success: false,
          error: result.content[0].text,
        },
        400
      );
    }

    return c.json({
      success: true,
      data: JSON.parse(result.content[0].text),
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return c.json(
      {
        success: false,
        error: errorMessage,
      },
      500
    );
  }
});

/**
 * Generic tool execution endpoint (MCP standard format)
 */
app.post('/mcp/execute', async (c) => {
  try {
    const request = await c.req.json();
    const result = await executeTool(request, c.env);

    return c.json({
      jsonrpc: '2.0',
      id: request.id || 1,
      result,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return c.json(
      {
        jsonrpc: '2.0',
        id: 1,
        error: {
          code: -32603,
          message: errorMessage,
        },
      },
      500
    );
  }
});

/**
 * 404 handler
 */
app.notFound((c) => {
  return c.json(
    {
      error: 'Not Found',
      path: c.req.path,
      availableEndpoints: [
        '/',
        '/health',
        '/mcp/tools',
        '/mcp/tools/:toolName',
        '/mcp/execute',
      ],
    },
    404
  );
});

/**
 * Error handler
 */
app.onError((err, c) => {
  console.error('Server error:', err);
  return c.json(
    {
      error: 'Internal Server Error',
      message: err.message,
    },
    500
  );
});

export default app;
