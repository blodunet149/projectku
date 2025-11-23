# Cloudflare Login Configuration

This project contains configuration files for Cloudflare integration.

## Configuration Files

### 1. Cloudflare Config JSON (`cloudflare.config.json`)
Main configuration file containing:
- Account ID
- API Token
- Email
- Zone ID
- Domain settings

### 2. Environment Variables (`.cfenv`)
Contains sensitive information like:
- API tokens
- Account IDs
- Domain settings

### 3. Wrangler Configuration (`wrangler.toml`)
Configuration for Cloudflare Workers, including:
- Project name and main file
- Account and zone IDs
- Environment-specific settings

## Setup Instructions

1. Rename `.cfenv` to `.env` or `.dev.vars` for local development:
   ```bash
   mv .cfenv .env
   ```

2. Update the configuration files with your actual Cloudflare credentials:
   - `account_id`: Your Cloudflare Account ID
   - `api_token`: Your Cloudflare API token (with appropriate permissions)
   - `zone_id`: Your Cloudflare Zone ID
   - `email`: Your Cloudflare account email

3. For Cloudflare Workers, install Wrangler CLI:
   ```bash
   npm install -g wrangler
   ```

4. To authenticate with Cloudflare:
   ```bash
   wrangler login
   ```

## Security Notes

⚠️ **Important**: Never commit the configuration files containing actual API tokens to version control. Add them to your `.gitignore` file.

Example `.gitignore` entry:
```
.env
.cfenv
cloudflare.config.json
```
