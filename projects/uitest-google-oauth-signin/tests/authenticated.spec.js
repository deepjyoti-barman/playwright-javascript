// authenticated.spec.js - Tests that run with pre-authenticated state
const { test, expect } = require('@playwright/test');

// Use saved authentication state
test.use({ storageState: 'tests/auth-state.json' });

test('Homepage access with saved auth', async ({ page }) => {
  // Navigate directly to protected page - should work because we're authenticated
  await page.goto('https://www.codingshuttle.com/');

  // Verify we're on the dashboard (not redirected to login)
  // await expect(page).toHaveURL(/.*dashboard.*/);

  // Add your dashboard-specific tests here
  await expect(page.getByText('My Classroom')).toBeVisible({ timeout: 10000 });
});

test('Settings page access', async ({ page }) => {
  // Another test using the same authentication
  await page.goto('https://app.codingshuttle.com/account/edit-profile');

  // Verify profile page loads
  await expect(page).toHaveURL(/.*edit-profile.*/);

  await expect(page.getByText('Account Settings')).toBeVisible({
    timeout: 10000,
  });
});

test('Classroom page access', async ({ page }) => {
  // Test that we can access protected pages directly
  await page.goto('https://app.codingshuttle.com/classroom');

  // Should be on the intended page
  await expect(page).toHaveURL(/.*classroom.*/);

  await expect(page.getByText('Explore Courses')).toBeVisible({
    timeout: 10000,
  });
});

test('Access protected page directly with saved auth', async ({ page }) => {
  // Try to access a protected page that requires authentication
  await page.goto('https://app.codingshuttle.com/');

  // Wait a moment for any redirects
  await page.waitForTimeout(3000);

  // Check if we're redirected to login (which would mean auth failed)
  const currentUrl = page.url();
  console.log('📍 Current URL:', currentUrl);

  if (currentUrl.includes('/login')) {
    throw new Error('Authentication failed - redirected to login page');
  }

  // If we're not on login page, authentication worked
  await expect(page).not.toHaveURL(/.*login.*/);
});

test('Check authentication cookies are present', async ({ page }) => {
  // Navigate to any codingshuttle page
  await page.goto('https://app.codingshuttle.com/');

  // Check if authentication cookies are present
  const cookies = await page.context().cookies();
  const authCookies = cookies.filter(
    (cookie) =>
      cookie.name.includes('sess') ||
      cookie.name.includes('auth') ||
      cookie.name.includes('token')
  );

  console.log('🍪 Found cookies:', authCookies.length);
  console.log(
    '🍪 Cookie names:',
    authCookies.map((c) => c.name)
  );

  // Should have at least some authentication-related cookies
  expect(authCookies.length).toBeGreaterThan(0);

  console.log('✅ Authentication cookies are present');
});
