const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function runNetworkTrace(url) {
    console.log('Launching browser...');
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    const logFile = path.join(__dirname, 'network_logs.txt');
    const logStream = fs.createWriteStream(logFile, { flags: 'a' });

    logStream.write(`--- Network Trace Started at ${new Date().toISOString()} for ${url} ---\n`);

    // Listen to all requests
    page.on('request', request => {
        const timestamp = new Date().toISOString();
        const headers = request.headers();
        const headersString = Object.entries(headers).map(([k, v]) => `${k}: ${v}`).join(', ');
        const logEntry = `[${timestamp}] REQUEST: ${request.method()} ${request.url()} | Headers: {${headersString}}\n`;
        logStream.write(logEntry);
        console.log(`Request: ${request.method()} ${request.url()}`);
    });

    // Listen to all responses
    page.on('response', response => {
        const timestamp = new Date().toISOString();
        const status = response.status();
        const logEntry = `[${timestamp}] RESPONSE: ${status} ${response.url()}\n`;
        logStream.write(logEntry);
        console.log(`Response: ${status} ${response.url()}`);
    });

    // Listen to request failures
    page.on('requestfailed', request => {
        const timestamp = new Date().toISOString();
        const errorText = request.failure().errorText;
        const logEntry = `[${timestamp}] FAILED: ${request.url()} - ${errorText}\n`;
        logStream.write(logEntry);
        console.error(`Failed: ${request.url()} - ${errorText}`);
    });

    try {
        console.log(`Navigating to ${url}...`);
        await page.goto(url, { waitUntil: 'networkidle' });
        console.log('Page loaded successfully.');
    } catch (error) {
        console.error(`Error during navigation: ${error.message}`);
        logStream.write(`ERROR: ${error.message}\n`);
    }

    await browser.close();
    logStream.write(`--- Network Trace Ended at ${new Date().toISOString()} ---\n\n`);
    logStream.end();
    console.log(`Network logs saved to ${logFile}`);
}

const targetUrl = process.argv[2] || 'https://google.com';
runNetworkTrace(targetUrl).catch(err => {
    console.error('Fatal Error:', err);
    process.exit(1);
});
