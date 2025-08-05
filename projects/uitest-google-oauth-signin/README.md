# 🎭 Playwright JavaScript Authentication Testing Framework

A comprehensive Playwright testing setup with advanced Google OAuth authentication handling, featuring both automated and manual authentication approaches for robust web application testing.

## 📋 Table of Contents

- [🚀 Quick Start](#-quick-start)
- [📦 Fresh Installation](#-fresh-installation)
- [🔄 Shared Project Setup](#-shared-project-setup)
- [🏗️ Project Structure](#️-project-structure)
- [🔐 Authentication Setup](#-authentication-setup)
- [🧪 Running Tests](#-running-tests)
- [📚 Available Commands](#-available-commands)
- [🛠️ Advanced Configuration](#️-advanced-configuration)
- [🚨 Troubleshooting](#-troubleshooting)
- [🔧 CI/CD Integration](#-cicd-integration)
- [🤝 Contributing](#-contributing)

## 🚀 Quick Start

Get up and running in under 5 minutes:

```bash
# 1. Clone and install
git clone <your-repo>
cd playwright-javascript
npm install

# 2. Install browsers
npx playwright install

# 3. Set up authentication (choose one)
npm run setup:auto        # Automated setup (recommended)
npm run setup:manual      # Manual setup (if automated fails)

# 4. Run authenticated tests
npm run test:auth:headed   # Watch tests run with visible browser
```

## 📦 Fresh Installation

### Prerequisites

- **Node.js** version 16 or higher
- **npm** or **yarn** package manager
- **Git** for version control
- **Google account** for testing (preferably dedicated test account)

### Step-by-Step Installation

#### 1. **System Setup**

```bash
# Check Node.js version (must be 16+)
node --version

# If Node.js is not installed or version is too old:
# Visit https://nodejs.org or use a version manager like nvm
```

#### 2. **Project Setup**

```bash
# Create new directory (if starting fresh)
mkdir my-playwright-project
cd my-playwright-project

# Initialize npm project
npm init -y

# Install Playwright
npm install -D @playwright/test

# Install browsers
npx playwright install
```

#### 3. **Copy Project Files**

If you're setting up from this template, copy these files to your project:

```bash
# Copy configuration files
cp playwright.config.js /path/to/your/project/
cp playwright-auth.config.js /path/to/your/project/
cp package.json /path/to/your/project/

# Copy test files
mkdir tests
cp tests/ /path/to/your/project/tests/

# Copy documentation
cp README.md /path/to/your/project/
```

#### 4. **Update package.json Scripts**

Ensure your `package.json` contains these scripts:

```json
{
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui",
    "test:debug": "playwright test --debug",
    "test:report": "playwright show-report",
    "setup:auto": "node tests/auto-auth-setup.js",
    "setup:auto:headless": "HEADLESS=true node tests/auto-auth-setup.js",
    "setup:auto:headed": "HEADLESS=false node tests/auto-auth-setup.js",
    "setup:manual": "node tests/manual-auth-setup.js",
    "test:auth": "playwright test tests/authenticated.spec.js --config=playwright-auth.config.js",
    "test:auth:headed": "playwright test tests/authenticated.spec.js --config=playwright-auth.config.js --headed",
    "test:auth:one": "playwright test tests/authenticated.spec.js --config=playwright-auth.config.js --workers=1",
    "test:auth:one:headed": "playwright test tests/authenticated.spec.js --config=playwright-auth.config.js --workers=1 --headed"
  }
}
```

#### 5. **Environment Configuration (Optional)**

Create a `.env` file for custom configuration:

```bash
# .env file (optional)
GOOGLE_EMAIL=your-test-email@gmail.com
GOOGLE_PASSWORD=your-test-password
HEADLESS=false
BASE_URL=https://app.codingshuttle.com
```

## 🔄 Shared Project Setup

If someone has shared this Playwright project with you (excluding `node_modules`, `auth-state.json`, and other files mentioned in `.gitignore`), follow these steps to get it running on your system.

### Setup Prerequisites

- **Node.js** version 16 or higher
- **npm** or **yarn** package manager
- **Git** (if cloning from repository)
- **Google account** for testing authentication

### Step-by-Step Setup

#### 1. **Get the Project Files**

```bash
# Option A: Clone from repository
git clone <repository-url>
cd playwright-javascript

# Option B: Extract shared project files
unzip playwright-project.zip
cd playwright-javascript

# Option C: Copy from shared folder
cp -r /path/to/shared/playwright-javascript ./
cd playwright-javascript
```

#### 2. **Install Dependencies**

```bash
# Install all project dependencies
npm install

# Install Playwright browsers (required for testing)
npx playwright install
```

**Expected output:**

```bash
added 3 packages, and audited 4 packages in 2s
found 0 vulnerabilities

Downloading Chromium 139.0.7258.5 (playwright build v1181)...
Downloading Firefox 140.0.2 (playwright build v1489)...
Downloading Webkit 26.0 (playwright build v2191)...
```

#### 3. **Verify Project Structure**

Check that you have all necessary files:

```bash
# Verify project structure
ls -la

# Should see these key files:
# ✅ package.json
# ✅ playwright.config.js
# ✅ playwright-auth.config.js
# ✅ tests/ directory
# ✅ README.md
# ❌ node_modules/ (will be created after npm install)
# ❌ auth-state.json (will be created during authentication setup)
```

#### 4. **Environment Configuration (Optional)**

Create a `.env` file for your specific configuration:

```bash
# Create .env file
touch .env

# Add your configuration (edit with your preferred editor)
cat > .env << EOF
# Authentication credentials
GOOGLE_EMAIL=your-test-email@gmail.com
GOOGLE_PASSWORD=your-test-password

# Browser settings
HEADLESS=false
BROWSER=chromium

# Application URLs (modify if different)
BASE_URL=https://app.codingshuttle.com
LOGIN_URL=https://app.codingshuttle.com/login

# Test configuration
TIMEOUT=30000
RETRIES=2
WORKERS=1
EOF
```

#### 5. **Verify Installation**

Test that everything is working:

```bash
# Check Playwright installation
npx playwright --version

# Verify browsers are installed
npx playwright install --dry-run

# Test basic project setup (should show available scripts)
npm run
```

**Expected output:**

```bash
Playwright version 1.40.0

Chromium is already installed
Firefox is already installed
WebKit is already installed

Scripts available in playwright-javascript@1.0.0 via `npm run-script`:
  test
  test:headed
  setup:auto
  setup:manual
  test:auth
  ...
```

#### 6. **Set Up Authentication**

Choose your preferred authentication method:

```bash
# Option A: Automated setup (recommended first try)
npm run setup:auto

# Option B: Manual setup (if automated fails)
npm run setup:manual

# Option C: Headless automated setup (for CI/CD)
npm run setup:auto:headless
```

#### 7. **Run Your First Test**

Verify everything works:

```bash
# Run authenticated tests with visible browser
npm run test:auth:headed

# Or run tests in headless mode (faster)
npm run test:auth
```

### 🚨 Common Setup Issues

#### **Issue: "Cannot find module '@playwright/test'"**

**Cause:** Dependencies not installed

**Solution:**

```bash
npm install
npx playwright install
```

#### **Issue: "Browser not found"**

**Cause:** Playwright browsers not installed

**Solution:**

```bash
npx playwright install
```

#### **Issue: Permission errors on macOS/Linux**

**Cause:** File permissions issues

**Solution:**

```bash
# Fix permissions
chmod +x tests/*.js
sudo chown -R $(whoami) ./node_modules
```

#### **Issue: Port conflicts**

**Cause:** Another process using the same port

**Solution:**

```bash
# Kill processes on common Playwright ports
lsof -ti :9222 | xargs kill -9  # Chrome debug port
lsof -ti :51841 | xargs kill -9 # Playwright report port
```

### 📁 What Gets Generated

After successful setup, these files will be created:

```text
playwright-javascript/
├── 📁 node_modules/              # 🆕 Installed dependencies
├── 📁 tests/
│   ├── 💾 auth-state.json       # 🆕 Saved authentication state
│   └── 📸 screenshots/          # 🆕 Debug screenshots (if any)
├── 📁 test-results/             # 🆕 Test execution results
├── 📁 playwright-report/        # 🆕 HTML test reports
├── 📄 .env                     # 🆕 Your environment variables (if created)
└── ... (existing project files)
```

### 🎯 Quick Verification Commands

```bash
# Verify Node.js version
node --version                    # Should be 16+

# Verify npm is working
npm --version

# Verify project dependencies
npm list --depth=0

# Verify Playwright installation
npx playwright --version

# Verify browsers are available
npx playwright install --dry-run

# Test authentication setup
npm run setup:auto:headed

# Run a quick test
npm run test:auth:one:headed
```

### 🔄 Updating the Project

If the project gets updated, sync your local copy:

```bash
# If using Git
git pull origin main
npm install                       # Update dependencies
npx playwright install           # Update browsers if needed

# If using shared files
# 1. Get updated files from sender
# 2. Copy over your existing project (preserve .env and auth-state.json)
# 3. Run npm install again
```

## 🏗️ Project Structure

```text
playwright-javascript/
├── 📁 tests/                          # Test files and setup scripts
│   ├── 🔧 auto-auth-setup.js         # Automated authentication setup
│   ├── 👥 manual-auth-setup.js       # Manual authentication guide
│   ├── 🧪 authenticated.spec.js      # Tests using saved authentication
│   ├── 💾 auth-state.json           # Saved authentication state (auto-generated)
│   └── 📸 screenshots/              # Test screenshots for debugging
├── ⚙️ playwright.config.js          # Main Playwright configuration
├── 🔐 playwright-auth.config.js     # Auth-specific configuration (no global setup)
├── 📋 package.json                  # Project dependencies and scripts
├── 📝 README.md                     # This documentation
└── 🙈 .gitignore                    # Git ignore patterns
```

### 📁 Key Files Explained

#### **Tests Directory (`tests/`)**

- **`auto-auth-setup.js`** - Automated Google authentication with anti-detection measures
- **`manual-auth-setup.js`** - Interactive setup for when automation fails
- **`authenticated.spec.js`** - Test suite that runs with pre-saved authentication
- **`auth-state.json`** - Browser cookies and session data (auto-generated)
- **`screenshots/`** - Debug screenshots when tests fail

#### **Configuration Files**

- **`playwright.config.js`** - Main config with global setup for full test runs
- **`playwright-auth.config.js`** - Separate config for auth tests (no re-authentication)

## 🔐 Authentication Setup

This framework provides multiple authentication approaches to handle Google OAuth reliably.

### 🤖 Method 1: Automated Setup (Recommended)

The automated setup uses advanced anti-detection techniques to bypass Google's automation restrictions.

#### **Default (Headed Mode)**

```bash
npm run setup:auto
```

- Opens visible browser window
- Shows each step of the authentication process
- Best for debugging and development

#### **Headless Mode**

```bash
npm run setup:auto:headless
```

- Runs without visible browser
- Faster execution
- Good for CI/CD pipelines

#### **Explicit Headed Mode**

```bash
npm run setup:auto:headed
```

- Same as default but more explicit
- Useful in scripts where you want to be clear about the mode

#### **What Automated Setup Does:**

1. **Launches browser** with anti-detection measures
2. **Navigates** to `https://app.codingshuttle.com/login`
3. **Clicks** "Continue with Google" button
4. **Fills email** (`admin@gmail.com` or from environment)
5. **Fills password** (`p@ssword` or from environment)
6. **Handles redirects** and waits for successful login
7. **Saves authentication state** to `tests/auth-state.json`
8. **Auto-fallback** to manual mode if Google blocks automation

### 👥 Method 2: Manual Setup (When Automation Fails)

```bash
npm run setup:manual
```

**When to Use Manual Setup:**

- Google shows "This browser or app may not be secure"
- Captcha challenges appear
- 2FA (Two-Factor Authentication) is required
- Automated setup consistently fails

**Manual Setup Process:**

1. **Opens browser** automatically
2. **Shows step-by-step instructions** in terminal
3. **You perform login manually** in the browser
4. **Waits up to 2 minutes** for you to complete login
5. **Automatically saves** authentication state when complete

**Terminal Output Example:**

```bash
🔐 Starting manual authentication setup...
👀 A browser will open - please complete the login manually
⏱️  You have 2 minutes to complete the process

🎯 MANUAL STEPS:
1. ✅ Click "Continue with Google"
2. ✅ Enter your email: admin@gmail.com
3. ✅ Enter your password: p@ssword
4. ✅ Complete any 2FA if required
5. ✅ Wait for redirect to Coding Shuttle dashboard

⏰ Waiting for you to complete login...
```

### 🔄 Authentication State Management

Both methods save authentication state to `tests/auth-state.json`, which contains:

- **Cookies** - Session cookies for codingshuttle.com domains
- **Local Storage** - Authentication tokens and user data
- **Session Storage** - Temporary session information

**Important Notes:**

- Authentication state expires (usually after 24-48 hours)
- Re-run setup when tests start redirecting to login
- Different users require separate auth states

## 🧪 Running Tests

### 🏃‍♂️ Quick Test Commands

```bash
# Run all authenticated tests (headless, fast)
npm run test:auth

# Run with visible browser (watch what happens)
npm run test:auth:headed

# Run tests one at a time (sequential)
npm run test:auth:one:headed
```

### 📊 Test Execution Modes

#### **Parallel Execution (Default)**

```bash
npm run test:auth
```

- Runs multiple tests simultaneously
- Fastest execution
- Uses multiple browser instances

#### **Sequential Execution**

```bash
npm run test:auth:one
npm run test:auth:one:headed
```

- Runs one test at a time
- Easier to debug
- Uses single browser instance

#### **Individual Test Execution**

```bash
# Run specific test by name
npx playwright test --config=playwright-auth.config.js -g "Homepage access"
npx playwright test --config=playwright-auth.config.js -g "Settings page access"
```

### 🎯 Available Test Cases

The framework includes these pre-built authenticated tests:

1. **Homepage Access Test**

   - Navigates to `https://www.codingshuttle.com/`
   - Verifies "My Classroom" text is visible
   - Confirms user is authenticated

2. **Settings Page Test**

   - Accesses `https://app.codingshuttle.com/account/edit-profile`
   - Checks URL contains "edit-profile"
   - Verifies "Account Settings" text appears

3. **Classroom Access Test**

   - Goes to `https://app.codingshuttle.com/classroom`
   - Confirms URL contains "classroom"
   - Looks for "Explore Courses" text

4. **Protected Page Test**

   - Tests direct access to `https://app.codingshuttle.com/`
   - Ensures no redirect to login page
   - Confirms authentication is working

5. **Cookie Verification Test**
   - Checks authentication cookies are present
   - Validates session cookies (`koa.sess`)
   - Logs cookie information for debugging

## 📚 Available Commands

### 🔧 Setup Commands

| Command                       | Description             | Mode     | Use Case                 |
| ----------------------------- | ----------------------- | -------- | ------------------------ |
| `npm run setup:auto`          | Default automated setup | Headed   | Development, debugging   |
| `npm run setup:auto:headless` | Fast automated setup    | Headless | CI/CD, quick setup       |
| `npm run setup:auto:headed`   | Explicit headed setup   | Headed   | Scripts, clarity         |
| `npm run setup:manual`        | Manual authentication   | Headed   | Google blocks automation |

### 🧪 Test Commands

| Command                        | Description      | Execution  | Visibility |
| ------------------------------ | ---------------- | ---------- | ---------- |
| `npm run test:auth`            | All auth tests   | Parallel   | Headless   |
| `npm run test:auth:headed`     | All auth tests   | Parallel   | Headed     |
| `npm run test:auth:one`        | Sequential tests | Sequential | Headless   |
| `npm run test:auth:one:headed` | Sequential tests | Sequential | Headed     |

### 🛠️ Utility Commands

| Command               | Description                    | Purpose          |
| --------------------- | ------------------------------ | ---------------- |
| `npm test`            | Run all tests (includes setup) | Full test suite  |
| `npm run test:headed` | All tests with visible browser | Development      |
| `npm run test:ui`     | Interactive test mode          | Test development |
| `npm run test:debug`  | Step-by-step debugging         | Troubleshooting  |
| `npm run test:report` | View test results              | Analysis         |

### 🎯 Advanced Commands

```bash
# Custom browser selection
npx playwright test --config=playwright-auth.config.js --project=chromium

# Run with specific timeout
npx playwright test --config=playwright-auth.config.js --timeout=60000

# Run with retries
npx playwright test --config=playwright-auth.config.js --retries=3

# Generate trace files
npx playwright test --config=playwright-auth.config.js --trace=on

# Run with custom reporter
npx playwright test --config=playwright-auth.config.js --reporter=json
```

## 🛠️ Advanced Configuration

### 🌐 Global Setup Configuration

The framework uses Playwright's `globalSetup` feature to handle authentication efficiently across all tests.

#### **What is Global Setup?**

In `playwright.config.js`:

```javascript
module.exports = defineConfig({
  // Global setup runs ONCE before all tests
  globalSetup: require.resolve("./tests/auto-auth-setup.js"),
  // ... other configuration
});
```

#### **How Global Setup Works**

1. **Single Execution**: `auto-auth-setup.js` runs **once** at the very beginning, before any test files
2. **Authentication State**: Performs login and saves authentication state to `tests/auth-state.json`
3. **State Sharing**: All test files reuse this saved authentication state

#### **Benefits of Global Setup**

✅ **Performance Optimization**

- **Without globalSetup**: Each test file logs in separately (slow)
- **With globalSetup**: Login happens once, all tests reuse session (fast)

✅ **Reliability**

- Reduces login failures affecting multiple tests
- Centralizes authentication logic
- Consistent authentication across test suite

✅ **Resource Efficiency**

- Saves execution time during test runs
- Reduces load on authentication servers
- Minimizes Google OAuth rate limiting

#### **Global Setup vs. Regular Setup**

| Aspect             | Global Setup          | Per-Test Setup        |
| ------------------ | --------------------- | --------------------- |
| **Execution**      | Once before all tests | Before each test/file |
| **Performance**    | ⚡ Fast               | 🐌 Slow               |
| **Reliability**    | ✅ High               | ❌ Lower              |
| **Resource Usage** | 🔋 Efficient          | 💸 Wasteful           |

#### **How Tests Use Global Setup**

```javascript
// In authenticated.spec.js
test.use({
  storageState: "tests/auth-state.json", // Uses auth state from globalSetup
});

test("Homepage access", async ({ page }) => {
  // Test starts already authenticated!
  await page.goto("https://www.codingshuttle.com/");
  // No login required - globalSetup handled it
});
```

#### **Configuration Files Explained**

**`playwright.config.js`** (with globalSetup):

- Runs `auto-auth-setup.js` before all tests
- Used for: `npm test`, `npm run test:headed`
- Best for: Full test suite execution

**`playwright-auth.config.js`** (without globalSetup):

- No automatic authentication setup
- Uses existing `auth-state.json` file
- Used for: `npm run test:auth`, `npm run test:auth:headed`
- Best for: Running only authenticated tests

#### **When Global Setup Runs**

```bash
# Global setup runs automatically with these commands:
npm test                    # Full test suite
npm run test:headed         # Full test suite (headed)
npx playwright test         # Direct Playwright execution

# Global setup does NOT run with these commands:
npm run test:auth           # Uses pre-existing auth state
npm run setup:auto          # Manual authentication setup
```

#### **Customizing Global Setup**

You can modify the global setup behavior in `playwright.config.js`:

```javascript
module.exports = defineConfig({
  // Use different setup script
  globalSetup: require.resolve("./tests/custom-setup.js"),

  // Or disable global setup entirely
  // globalSetup: undefined,

  // Add global teardown (cleanup after all tests)
  globalTeardown: require.resolve("./tests/cleanup.js"),
});
```

### ⚙️ Environment Variables

Create `.env` file for custom configuration:

```bash
# Authentication credentials
GOOGLE_EMAIL=your-test-email@gmail.com
GOOGLE_PASSWORD=your-secure-password

# Browser settings
HEADLESS=false                        # true/false
BROWSER=chromium                      # chromium/firefox/webkit

# Application URLs
BASE_URL=https://app.codingshuttle.com
LOGIN_URL=https://app.codingshuttle.com/login

# Test configuration
TIMEOUT=30000                         # Timeout in milliseconds
RETRIES=2                            # Number of retries
WORKERS=1                            # Number of parallel workers
```

### 🎨 Custom Configuration

#### **Modify Browser Settings**

Edit `tests/auto-auth-setup.js`:

```javascript
const browser = await chromium.launch({
  headless: isHeadless,
  slowMo: 100, // Slow down for debugging
  devtools: true, // Open dev tools
  args: [
    "--start-maximized", // Start maximized
    "--disable-web-security", // Disable CORS
    "--disable-features=VizDisplayCompositor",
  ],
});
```

#### **Custom User Agent**

```javascript
const context = await browser.newContext({
  userAgent: "Your-Custom-User-Agent-String",
  viewport: { width: 1920, height: 1080 },
  locale: "en-US",
  timezoneId: "America/New_York",
  geolocation: { latitude: 40.7128, longitude: -74.006 },
  permissions: ["geolocation"],
});
```

#### **Proxy Configuration**

```javascript
const context = await browser.newContext({
  proxy: {
    server: "http://proxy-server:8080",
    username: "proxy-user",
    password: "proxy-pass",
  },
});
```

### 🔐 Multiple User Authentication

Create separate authentication files for different user types:

```bash
# Setup for different users
GOOGLE_EMAIL=admin@test.com npm run setup:auto
mv tests/auth-state.json tests/admin-auth.json

GOOGLE_EMAIL=user@test.com npm run setup:auto
mv tests/auth-state.json tests/user-auth.json
```

Use in tests:

```javascript
// Admin tests
test.use({ storageState: "tests/admin-auth.json" });

// Regular user tests
test.use({ storageState: "tests/user-auth.json" });
```

## 🚨 Troubleshooting

### 🔴 Common Issues and Solutions

#### **Issue: "This browser or app may not be secure"**

**Cause:** Google detects automation and blocks login

**Solutions:**

1. **Use manual setup:**

   ```bash
   npm run setup:manual
   ```

2. **Use dedicated test account:**

   - Create Google account specifically for testing
   - Enable "Less secure app access" if available
   - Use app-specific passwords

3. **Whitelist test environment:**
   - Add your IP to Google account's trusted locations
   - Use consistent testing environment

#### **Issue: Tests redirect to login page**

**Cause:** Authentication state expired or invalid

**Solutions:**

1. **Re-authenticate:**

   ```bash
   npm run setup:auto           # Try automated first
   npm run setup:manual         # Use manual if needed
   ```

2. **Check auth file:**

   ```bash
   ls -la tests/auth-state.json  # Verify file exists
   cat tests/auth-state.json     # Check if file has content
   ```

3. **Clear old state:**

   ```bash
   rm tests/auth-state.json      # Delete old state
   npm run setup:manual          # Create fresh state
   ```

#### **Issue: Timeout errors during setup**

**Cause:** Slow network or page loading issues

**Solutions:**

1. **Increase timeout in setup files:**

   ```javascript
   await page.waitForSelector("#identifierId", { timeout: 30000 });
   ```

2. **Use headed mode for debugging:**

   ```bash
   npm run setup:auto:headed
   ```

3. **Check network connectivity:**

   ```bash
   curl -I https://accounts.google.com
   curl -I https://app.codingshuttle.com
   ```

#### **Issue: Captcha challenges**

**Cause:** Google requires human verification

**Solutions:**

1. **Always use manual setup:**

   ```bash
   npm run setup:manual
   ```

2. **Use trusted environment:**
   - Run from same IP consistently
   - Use dedicated test Google account
   - Avoid VPNs during testing

#### **Issue: 2FA (Two-Factor Authentication)**

**Cause:** Google account has 2FA enabled

**Solutions:**

1. **Use manual setup** (handles 2FA):

   ```bash
   npm run setup:manual
   ```

2. **Use app-specific password:**

   - Generate app password in Google account
   - Use app password instead of regular password

3. **Disable 2FA for test account** (if possible)

### 🔍 Debug Mode

For detailed debugging, use these approaches:

#### **1. Visual Debugging**

```bash
npm run setup:auto:headed      # Watch setup process
npm run test:auth:headed       # Watch tests run
```

#### **2. Screenshot Debugging**

```bash
# Screenshots automatically saved to tests/screenshots/ on errors
ls tests/screenshots/
```

#### **3. Trace Debugging**

```bash
npx playwright test --config=playwright-auth.config.js --trace=on
npx playwright show-trace test-results/trace.zip
```

#### **4. Console Debugging**

Add console logs to your tests:

```javascript
test("Debug test", async ({ page }) => {
  console.log("Current URL:", page.url());

  const cookies = await page.context().cookies();
  console.log("Cookies:", cookies.length);

  await page.screenshot({ path: "debug-screenshot.png" });
});
```

### 📊 Health Check Commands

```bash
# Check if Playwright is working
npx playwright --version

# Check if browsers are installed
npx playwright install --dry-run

# Verify auth state file
cat tests/auth-state.json | jq '.cookies | length'

# Test basic connectivity
curl -I https://app.codingshuttle.com/login
```

## 🔧 CI/CD Integration

### 🏗️ GitHub Actions Example

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright Browsers
        run: npx playwright install --with-deps

      - name: Setup Authentication
        env:
          GOOGLE_EMAIL: ${{ secrets.GOOGLE_EMAIL }}
          GOOGLE_PASSWORD: ${{ secrets.GOOGLE_PASSWORD }}
        run: npm run setup:auto:headless

      - name: Run Playwright tests
        run: npm run test:auth

      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30
```

### 🐳 Docker Configuration

```dockerfile
# Dockerfile
FROM mcr.microsoft.com/playwright:v1.40.0-focal

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Setup authentication and run tests
CMD ["sh", "-c", "npm run setup:auto:headless && npm run test:auth"]
```

### ☁️ Cloud CI Configuration

#### **Jenkins Pipeline**

```groovy
pipeline {
    agent any

    stages {
        stage('Setup') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install'
            }
        }

        stage('Authenticate') {
            steps {
                withCredentials([
                    string(credentialsId: 'google-email', variable: 'GOOGLE_EMAIL'),
                    string(credentialsId: 'google-password', variable: 'GOOGLE_PASSWORD')
                ]) {
                    sh 'npm run setup:auto:headless'
                }
            }
        }

        stage('Test') {
            steps {
                sh 'npm run test:auth'
            }
        }
    }

    post {
        always {
            publishHTML([
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report'
            ])
        }
    }
}
```

## 🤝 Contributing

### 🚀 Getting Started

1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/amazing-feature`
3. **Install dependencies**: `npm install`
4. **Make changes and test**: `npm run test:auth`
5. **Commit changes**: `git commit -m 'Add amazing feature'`
6. **Push to branch**: `git push origin feature/amazing-feature`
7. **Open Pull Request**

### 📝 Development Guidelines

- **Follow existing code style** (use Prettier/ESLint if configured)
- **Add tests** for new authentication methods
- **Update documentation** for new features
- **Test on multiple browsers** (Chrome, Firefox, Safari)
- **Verify CI/CD compatibility**

### 🔧 Testing Your Changes

```bash
# Test all authentication methods
npm run setup:auto:headless
npm run setup:manual
npm run test:auth

# Test in different modes
npm run test:auth:headed
npm run test:auth:one:headed

# Check for errors
npm run test:debug
```

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Playwright Team** for the excellent testing framework
- **Google** for OAuth integration capabilities
- **Coding Shuttle** for the test application platform

## 📞 Support

If you encounter issues:

1. **Check troubleshooting section** above
2. **Review GitHub issues** for similar problems
3. **Create new issue** with detailed description and logs
4. **Include screenshots** and error messages

---

**Happy Testing!** 🎭✨
