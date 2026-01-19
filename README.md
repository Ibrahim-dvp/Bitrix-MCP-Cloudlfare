# Bitrix24 MCP Server - Cloudflare Workers

Lightweight Model Context Protocol (MCP) server for Bitrix24 CRM, running on **Cloudflare Workers**. This is a simplified version designed to run on the edge with minimal overhead.

## Features

- ✅ **6 Basic Company Tools** (list, get, search, create, update, delete)
- ✅ **Cloudflare Workers** - Edge deployment, 100k requests/day FREE
- ✅ **Hono Framework** - Lightweight, fast routing
- ✅ **TypeScript** - Type safety
- ✅ **Zero cold starts** - Always ready
- ✅ **Global CDN** - Fast worldwide

## Available Tools

| Tool | Description |
|------|-------------|
| `bitrix_company_list` | List companies with pagination |
| `bitrix_company_get` | Get company by ID |
| `bitrix_company_search` | Search companies by name |
| `bitrix_company_create` | Create new company |
| `bitrix_company_update` | Update existing company |
| `bitrix_company_delete` | Delete company |

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Local Development

Copy the example environment file:

```bash
cp .dev.vars.example .dev.vars
```

Edit `.dev.vars` with your Bitrix24 credentials:

```env
BITRIX_BASE_URL=https://your-domain.bitrix24.com/rest/12345
BITRIX_TOKEN=abcdef1234567890
```

**How to get these values:**
1. Go to your Bitrix24 dashboard
2. Navigate to: **Settings → Integrations → Webhooks → Incoming webhook**
3. Create a new webhook or use existing one
4. Copy the webhook URL, which looks like:
   ```
   https://your-domain.bitrix24.com/rest/12345/abcdef1234567890/
   ```
5. Split it into:
   - `BITRIX_BASE_URL` = `https://your-domain.bitrix24.com/rest/12345`
   - `BITRIX_TOKEN` = `abcdef1234567890`

### 3. Run Locally

```bash
npm run dev
```

Server will start at `http://localhost:8787`

Test it:

```bash
curl http://localhost:8787/health
```

## Deployment to Cloudflare

### Option 1: Using Wrangler CLI (Recommended)

#### Step 1: Install Wrangler

```bash
npm install -g wrangler
```

#### Step 2: Login to Cloudflare

```bash
wrangler login
```

This will open a browser window for authentication.

#### Step 3: Set Environment Variables

```bash
wrangler secret put BITRIX_BASE_URL
# Paste: https://your-domain.bitrix24.com/rest/12345

wrangler secret put BITRIX_TOKEN
# Paste: your_token_here
```

#### Step 4: Deploy

```bash
npm run deploy
```

You'll get a URL like: `https://bitrix-mcp-cloudflare.your-username.workers.dev`

### Option 2: Using Cloudflare Dashboard

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Workers & Pages**
3. Click **Create Application** → **Create Worker**
4. Name it: `bitrix-mcp-cloudflare`
5. Click **Deploy**
6. Click **Quick Edit** and paste the built code (after running `npm run build`)
7. Go to **Settings** → **Variables**
8. Add environment variables:
   - `BITRIX_BASE_URL`
   - `BITRIX_TOKEN`
9. Save and deploy

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | API information |
| `/health` | GET | Health check |
| `/mcp/tools` | GET | List all tools |
| `/mcp/tools/:toolName` | POST | Execute a tool |
| `/mcp/execute` | POST | MCP standard format |

## Usage Examples

### 1. List Tools

```bash
curl https://your-worker.workers.dev/mcp/tools
```

### 2. Search Companies

```bash
curl -X POST https://your-worker.workers.dev/mcp/tools/bitrix_company_search \
  -H "Content-Type: application/json" \
  -d '{"query": "Acme"}'
```

### 3. Get Company by ID

```bash
curl -X POST https://your-worker.workers.dev/mcp/tools/bitrix_company_get \
  -H "Content-Type: application/json" \
  -d '{"id": "123"}'
```

### 4. Create Company

```bash
curl -X POST https://your-worker.workers.dev/mcp/tools/bitrix_company_create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Acme Corporation",
    "company_type": "CUSTOMER",
    "phone": "+1234567890",
    "email": "contact@acme.com",
    "address_city": "New York"
  }'
```

### 5. Update Company

```bash
curl -X POST https://your-worker.workers.dev/mcp/tools/bitrix_company_update \
  -H "Content-Type: application/json" \
  -d '{
    "id": "123",
    "title": "Acme Corp (Updated)",
    "phone": "+9876543210"
  }'
```

### 6. Delete Company

```bash
curl -X POST https://your-worker.workers.dev/mcp/tools/bitrix_company_delete \
  -H "Content-Type: application/json" \
  -d '{"id": "123"}'
```

## Integrating with Open WebUI or Claude Desktop

### For Open WebUI

Add to your MCP configuration:

```json
{
  "name": "Bitrix24 CRM",
  "url": "https://your-worker.workers.dev",
  "endpoints": {
    "tools": "/mcp/tools",
    "execute": "/mcp/execute"
  }
}
```

### For Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "bitrix": {
      "url": "https://your-worker.workers.dev/mcp",
      "type": "http"
    }
  }
}
```

## Cloudflare Free Tier Limits

- ✅ **100,000 requests per day**
- ✅ **10ms CPU time per request**
- ✅ **No cold starts**
- ✅ **Global edge network**

This is perfect for personal/small business use. If you need more, Cloudflare Workers Paid plan is $5/month for **10 million requests**.

## Expanding the Server

Want to add more tools? Here's how:

### 1. Add New Tool Definition

Edit `src/tools.ts` and add to the `tools` array:

```typescript
{
  name: 'bitrix_contact_list',
  description: 'List contacts from Bitrix24',
  inputSchema: {
    type: 'object',
    properties: {
      limit: { type: 'number', description: 'Number of records' }
    }
  }
}
```

### 2. Add API Method

Edit `src/bitrix-api.ts`:

```typescript
async listContacts(limit = 50) {
  return this.call('crm.contact.list', { start: 0, limit });
}
```

### 3. Add Tool Handler

In `src/tools.ts` in the `executeTool` function:

```typescript
case 'bitrix_contact_list':
  result = await api.listContacts(args.limit);
  break;
```

### 4. Deploy

```bash
npm run deploy
```

## Troubleshooting

### Error: "BITRIX_BASE_URL is not set"

Set environment variables using:

```bash
wrangler secret put BITRIX_BASE_URL
wrangler secret put BITRIX_TOKEN
```

### Error: "Bitrix API Error: QUERY_LIMIT_EXCEEDED"

Bitrix24 has rate limits. The free tier allows ~2 requests/second. Add delays between calls if needed.

### Worker Not Responding

Check worker logs:

```bash
wrangler tail
```

## Development

### Run Tests Locally

```bash
npm run dev
curl http://localhost:8787/mcp/tools
```

### Watch Logs

```bash
wrangler tail
```

### Check Bundle Size

```bash
npm run build
```

## Project Structure

```
bitrix-mcp-cloudflare/
├── src/
│   ├── index.ts          # Hono server + routes
│   ├── tools.ts          # MCP tool definitions + handlers
│   ├── bitrix-api.ts     # Bitrix24 API client
│   └── types.ts          # TypeScript types
├── wrangler.toml         # Cloudflare Workers config
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
└── README.md             # This file
```

## Next Steps

1. Add more entity types (contacts, leads, deals, invoices)
2. Add authentication/API keys for security
3. Add caching with Cloudflare KV
4. Add webhook support for real-time updates
5. Add rate limiting

## License

MIT

## Support

For issues or questions:
- Check Cloudflare Workers docs: https://developers.cloudflare.com/workers/
- Bitrix24 API docs: https://dev.bitrix24.com/rest_help/
