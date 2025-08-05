// manual-auth-setup.js - Manual authentication with guided steps
const { chromium } = require('@playwright/test');

async function manualAuthSetup() {
  console.log('🔐 Starting manual authentication setup...');
  console.log('👀 A browser will open - please complete the login manually');
  console.log('⏱️  You have 2 minutes to complete the process');

  const browser = await chromium.launch({
    headless: false,
    args: [
      '--no-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-web-security',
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

  try {
    // Navigate to login page
    console.log('📱 Opening Coding Shuttle login page...');
    await page.goto('https://app.codingshuttle.com/login');

    console.log('\n🎯 MANUAL STEPS:');
    console.log('1. ✅ Click "Continue with Google"');
    console.log('2. ✅ Enter your email: admin@gmail.com');
    console.log('3. ✅ Enter your password: p@ssword');
    console.log('4. ✅ Complete any 2FA if required');
    console.log('5. ✅ Wait for redirect to Coding Shuttle dashboard');
    console.log('\n⏰ Waiting for you to complete login...\n');

    // Wait for successful redirect to dashboard
    await page.waitForURL('https://www.codingshuttle.com/', {
      timeout: 120000,
    }); // 2 minutes

    console.log('✅ Login detected! Saving authentication state...');

    // Save authentication state
    await context.storageState({ path: 'tests/auth-state.json' });

    console.log('🎉 Authentication state saved successfully!');
    console.log('📁 File saved: tests/auth-state.json');
    console.log('\n🚀 You can now run: npm run test:auth');
  } catch (error) {
    if (error.name === 'TimeoutError') {
      console.error('⏰ Timeout: Login not completed within 2 minutes');
      console.error('💡 Please try again with: npm run setup:manual');
    } else {
      console.error('❌ Setup failed:', error.message);
    }
    throw error;
  } finally {
    await browser.close();
  }
}

module.exports = manualAuthSetup;

// Run the setup if this file is executed directly
if (require.main === module) {
  manualAuthSetup()
    .then(() => {
      console.log('\n🎉 Manual setup completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Manual setup failed:', error.message);
      process.exit(1);
    });
}
