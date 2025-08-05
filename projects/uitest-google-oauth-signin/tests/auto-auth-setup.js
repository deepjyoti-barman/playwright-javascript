// auto-auth-setup.js - Automated authentication setup
const { chromium } = require('@playwright/test');

async function autoAuthSetup() {
  console.log('🔐 Setting up authentication...');

  // Check for headless mode from environment variable or command line arg
  // Default to headed mode (false) for better visibility during setup
  const isHeadless =
    process.env.HEADLESS === 'true' || process.argv.includes('--headless');

  console.log(`🖥️  Running in ${isHeadless ? 'headless' : 'headed'} mode`);

  const browser = await chromium.launch({
    headless: isHeadless,
    args: [
      '--no-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-web-security',
      '--disable-features=VizDisplayCompositor',
      '--start-maximized', // Start browser maximized
    ],
  });

  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    viewport: null, // Full-screen mode
    locale: 'en-US',
    timezoneId: 'Asia/Kolkata',
  });

  const page = await context.newPage();

  // Remove automation indicators
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', {
      get: () => undefined,
    });

    delete window.chrome.runtime.onConnect;

    Object.defineProperty(navigator, 'plugins', {
      get: () => [1, 2, 3, 4, 5],
    });

    Object.defineProperty(navigator, 'languages', {
      get: () => ['en-US', 'en'],
    });
  });

  try {
    // Perform login once
    console.log('📱 Navigating to login page...');
    await page.goto('https://app.codingshuttle.com/login');

    // Click Google login
    console.log('🔘 Clicking Google login button...');
    await page
      .locator('div.capitalize')
      .filter({ hasText: 'Continue with Google' })
      .click();

    // Wait for Google login
    console.log('⏳ Waiting for Google login page...');
    await page.waitForURL('**/accounts.google.com/**', { timeout: 15000 });

    console.log('📧 Waiting for email field...');
    await page.waitForSelector('#identifierId', { timeout: 10000 });

    // Fill credentials
    const email = process.env.GOOGLE_EMAIL || 'admin@gmail.com';
    console.log(`📝 Filling email: ${email}`);
    await page.fill('#identifierId', email);

    console.log('➡️ Clicking Next button...');
    await page.getByRole('button', { name: 'Next' }).click();

    // Add wait and better error handling for password field
    console.log('🔒 Waiting for password field...');
    try {
      await page.waitForSelector('[name="Passwd"]', { timeout: 15000 });
    } catch (error) {
      // Take screenshot for debugging
      await page.screenshot({
        path: 'tests/screenshots/password-field-error.png',
      });
      console.log('📸 Screenshot saved for debugging');

      // Check for "browser not secure" error
      const browserSecurityError = await page
        .getByText('This browser or app may not be secure')
        .isVisible()
        .catch(() => false);
      if (browserSecurityError) {
        console.log('🚨 Google security warning detected!');
        console.log('💡 Switching to manual setup mode...');

        await browser.close();

        // Automatically run manual setup
        const manualSetup = require('./manual-auth-setup.js');
        await manualSetup();
        return; // Exit this function
      }

      // Check for other error messages
      const errorElement = await page.locator('[aria-live="polite"]').first();
      if (await errorElement.isVisible()) {
        const errorText = await errorElement.textContent();
        console.log('❌ Google error message:', errorText);
      }

      // Check if we're on a different Google page (like account selection)
      const currentUrl = page.url();
      if (currentUrl.includes('accounts.google.com')) {
        console.log('🔍 Still on Google accounts page:', currentUrl);
        console.log('💡 Try manual setup: npm run setup:manual');
      }

      throw new Error(
        'Password field not found. Google may be showing security warning. Try: npm run setup:manual'
      );
    }
    const password = process.env.GOOGLE_PASSWORD || 'p@ssword';
    console.log('🔐 Filling password...');
    await page.fill('[name="Passwd"]', password);

    console.log('➡️ Clicking final Next button...');
    await page.getByRole('button', { name: 'Next' }).click();

    // Wait for successful login and redirect
    console.log('🔄 Waiting for redirect to app...');
    await page.waitForURL('https://www.codingshuttle.com/', { timeout: 30000 });

    // Save authentication state
    console.log('💾 Saving authentication state...');
    await context.storageState({ path: 'tests/auth-state.json' });

    console.log('✅ Authentication state saved successfully!');
  } catch (error) {
    console.error('❌ Auto setup failed:', error.message);

    // Take screenshot for debugging
    await page.screenshot({ path: 'tests/screenshots/setup-error.png' });
    console.log(
      '📸 Error screenshot saved to tests/screenshots/setup-error.png'
    );

    throw error;
  } finally {
    await browser.close();
  }
}

module.exports = autoAuthSetup;

// Run the setup if this file is executed directly
if (require.main === module) {
  autoAuthSetup()
    .then(() => {
      console.log('🎉 Auto setup completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Auto setup failed:', error);
      process.exit(1);
    });
}
