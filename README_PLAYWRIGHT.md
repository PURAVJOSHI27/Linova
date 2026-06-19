# Playwright Network Trace Script

This script allows you to trace all network logs (requests and responses) from a website and save them to a `.txt` file.

## Files
- `network_trace.js`: The main script that runs Playwright.
- `network_logs.txt`: The output file where logs are saved (created automatically).
- `run_trace.ps1`: A helper script to install dependencies and run the trace.

## How to use

### Option 1: Using the PowerShell script (Recommended)
1. Open PowerShell in this directory.
2. Run the following command:
   ```powershell
   .\run_trace.ps1
   ```

### Option 2: Manual steps
1. Install Playwright:
   ```bash
   npm install playwright
   ```
2. Install Chromium:
   ```bash
   npx playwright install chromium
   ```
3. Run the script:
   ```bash
   node network_trace.js <URL>
   ```
   Example: `node network_trace.js https://example.com`

## Output
The logs will be appended to `network_logs.txt` in the same directory.
