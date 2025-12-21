# Cashflow Automation 🚀

This project is an automated testing suite built with **Playwright**, **TypeScript**, designed to automate cashflow e2e tests.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

* **Node.js** – Download and install Node.js
* **Visual Studio Code** – Download and install VS Code
* **Playwright Extension** – Install the **"Playwright Test for VS Code"** extension

---

## 🛠️ Installation & Setup

### 1. Install All Dependencies

Run the following command in the root folder to install everything listed in `package.json` (Playwright, Dotenv, Faker, etc.):

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Configure Environment

Ensure your `.env` file is located in the root directory. This file stores environment-specific values such as URLs.

---

## 📂 Project Structure

The project follows the **Page Object Model (POM)** pattern:

```
src/
 ├─ pages/
 │   ├─ Cashflow/
 │   ├─ MailBox/
 │   ├─ MMS/
 │   └─ API/        # API interactions and authentication logic
 ├─ tests/          # Test specifications (e.g., SSO.spec.ts, Login.spec.ts)
 └─ auth.setup.ts   # Global authentication state handling
```

---

## 🧪 Running Tests

You can use the scripts defined in `package.json`:

| Command                      | Action                                          |
| ---------------------------- | ----------------------------------------------- |
| `npm run AllTestsWithReport` | Runs tests in UI mode and opens the HTML report |
| `npm run test`               | Runs tests in headed mode                       |

### Manual Commands

* **Run a specific test file:**

```bash
npx playwright test tests/Filename.spec.ts --headed
```

* **View the report manually after your run:**

```bash
npx playwright show-report
```

---

✅ You are now ready to run and extend the Cashflow Automation test suite.
