# Quick Start Guide - Cloudflare Deployment

## Is Cloudflare Really Free?

**YES!** Cloudflare Workers has a generous free tier:
- **100,000 requests per day** (FREE forever)
- **10ms CPU time per request**
- **No credit card required** for free tier
- **Global CDN** - Fast worldwide

Perfect for personal/small business use!

## What You Need

1. ✅ A Cloudflare account (free)
2. ✅ Your Bitrix24 webhook credentials
3. ✅ Node.js installed on your computer

## Step-by-Step Deployment

### Step 1: Get Your Bitrix24 Credentials

1. Login to your Bitrix24 account
2. Go to **Settings → Integrations → Webhooks**
3. Click **Incoming webhook** → Create new webhook
4. Grant permissions: `crm` (all CRM operations)
5. Copy the webhook URL, it looks like:
   ```
   https://your-company.bitrix24.com/rest/12345/abc123def456/
   ```
6. Split it into two parts:
   - **Base URL**: `https://your-company.bitrix24.com/rest/12345`
   - **Token**: `abc123def456`

### Step 2: Install Dependencies

Open terminal in the `bitrix-mcp-cloudflare` folder:

```bash
npm install
```

Wait for it to finish (may take 1-2 minutes).

### Step 3: Test Locally First

Create a file called `.dev.vars` (copy from `.dev.vars.example`):

```bash
cp .dev.vars.example .dev.vars
```

Edit `.dev.vars` with your credentials:

```env
BITRIX_BASE_URL=https://your-company.bitrix24.com/rest/12345
BITRIX_TOKEN=abc123def456
```

Start local server:

```bash
npm run dev
```

You should see:
```
⛅️ wrangler 3.x.x
------------------
Your worker is listening on http://localhost:8787
```

Test it in another terminal:

```bash
curl http://localhost:8787/health
```

If it works, you'll see:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-19T...",
  "platform": "cloudflare-workers"
}
```

Great! Now let's deploy to Cloudflare.

### Step 4: Install Wrangler (Cloudflare CLI)

```bash
npm install -g wrangler
```

### Step 5: Login to Cloudflare

```bash
wrangler login
```

This opens your browser. Click **Allow** to authorize.

### Step 6: Deploy to Cloudflare

First, set your secrets (credentials):

```bash
wrangler secret put BITRIX_BASE_URL
```

When prompted, paste: `https://your-company.bitrix24.com/rest/12345`

Then:

```bash
wrangler secret put BITRIX_TOKEN
```

When prompted, paste: `abc123def456`

Now deploy:

```bash
npm run deploy
```

Wait 10-30 seconds. You'll see:

```
✨ Deployment complete!
Your worker is live at:
https://bitrix-mcp-cloudflare.your-username.workers.dev
```

**Save this URL!** This is your live server.

### Step 7: Test Your Live Server

Replace `YOUR_URL` with your worker URL:

```bash
curl https://YOUR_URL.workers.dev/health
```

Test listing companies:

```bash
curl -X POST https://YOUR_URL.workers.dev/mcp/tools/bitrix_company_list \
  -H "Content-Type: application/json" \
  -d '{"limit": 5}'
```

If you see company data, **it works!** 🎉

## What's Next?

### Use with Open WebUI

Add this to your Open WebUI MCP configuration:

```json
{
  "name": "Bitrix24 CRM",
  "url": "https://YOUR_URL.workers.dev",
  "endpoints": {
    "tools": "/mcp/tools",
    "execute": "/mcp/execute"
  }
}
```

### Use with Claude Desktop

Edit `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "bitrix": {
      "url": "https://YOUR_URL.workers.dev/mcp",
      "type": "http"
    }
  }
}
```

### Add More Tools

Want to add contacts, leads, deals? Edit:

1. `src/bitrix-api.ts` - Add new API methods
2. `src/tools.ts` - Add tool definitions and handlers
3. Deploy: `npm run deploy`

See `README.md` for detailed instructions.

## Troubleshooting

### "Error: No account found"

Run `wrangler login` again and make sure you click Allow.

### "Error: Not authorized"

Check your Bitrix24 webhook permissions. Make sure CRM permissions are enabled.

### "Error: BITRIX_BASE_URL is not set"

Run the `wrangler secret put` commands again:

```bash
wrangler secret put BITRIX_BASE_URL
wrangler secret put BITRIX_TOKEN
```

### "Worker not responding"

Check worker logs:

```bash
wrangler tail
```

Then make a request and watch the logs.

## Costs

**Free tier**: 100,000 requests/day
- Perfect for personal/small business
- No credit card required
- Never expires

**Paid tier**: $5/month for 10 million requests
- Only if you exceed free tier
- Billed monthly

## Comparing to Railway

| Feature | Cloudflare | Railway |
|---------|-----------|---------|
| Free tier | 100k req/day | $5 credit/month |
| Cold starts | None | 1-2 seconds |
| Global CDN | Yes | Limited |
| Setup | This guide | Push to GitHub |
| Best for | Edge, API calls | Full Node.js apps |

Both are great! Cloudflare is better for APIs, Railway is better for complex apps.

## Need Help?

1. Check `README.md` for detailed docs
2. Check `test-api.http` for API examples
3. Read Cloudflare Workers docs: https://developers.cloudflare.com/workers/

## Summary

✅ Created new Cloudflare Workers project
✅ 6 basic company tools (CRUD operations)
✅ FREE hosting (100k requests/day)
✅ Global edge network
✅ No cold starts
✅ Easy to expand with more tools

Your Railway server is still running - you now have **two** servers:
- **Railway**: Full-featured, all 32 tools
- **Cloudflare**: Lightweight, 6 basic tools, FREE

Enjoy! 🚀
