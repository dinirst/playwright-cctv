[README.md](https://github.com/user-attachments/files/30937299/README.md)
# QA Playwright - CCTV Malang

Playwright UI automation project for the CCTV Malang website, created as a QA Automation assessment project.

## Overview

This project automates core user flows on the CCTV Malang website using **Playwright + TypeScript**.

The automation follows the **Page Object Model (POM)** architecture to keep test scenarios readable and maintainable while separating UI locators and actions from test logic.

## Tech Stack

- **Playwright**
- **TypeScript**
- **Node.js**
- **GitHub Actions**
- **Page Object Model (POM)**

## Target Website

[CCTV Malang](https://cctv.malangkota.go.id/)

The website was selected because it provides interactive user flows that are suitable for UI automation, including CCTV map interaction, camera markers, navigation, and location search.

## Project Structure

```text
QA-Playwright-CCTV/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CameraPage.ts
│   └── HomePage.ts
├── test-data/
│   └── test-data.ts
├── tests/
│   ├── camera-navigation.spec.ts
│   ├── map-interaction.spec.ts
│   ├── navigation.spec.ts
│   └── search-location.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

### Directory Responsibilities

| Directory / File | Purpose |
|---|---|
| `pages/` | Page Object classes containing locators and reusable UI actions |
| `tests/` | Automated test scenarios |
| `test-data/` | Test data separated from test implementation |
| `.github/workflows/` | GitHub Actions CI configuration |
| `playwright.config.ts` | Playwright configuration, browsers, reporting, and execution settings |
| `package.json` | Project dependencies and npm scripts |

## Automated Scenarios

The project covers four core user flows:

### 1. Navigation

**Scenario:** User can access the CCTV distribution page.

Validates that the user can navigate to the CCTV distribution/sebaran CCTV page.

### 2. Search Location

**Scenario:** User can search for a location.

Validates the location search flow on the CCTV map.

### 3. Map Interaction

**Scenario:** User can interact with CCTV map markers.

Validates that CCTV markers are available on the map and can be interacted with.

### 4. Camera Navigation

**Scenario:** User can open a CCTV camera from the map.

Validates that:

- CCTV camera markers are available.
- A camera marker can be selected.
- The camera popup becomes visible.
- The popup contains camera `LABEL` information.
- The popup contains camera `LOKASI` information.

## Page Object Model

The project uses Page Object Model to separate UI implementation details from test scenarios.

For example, camera-related actions are encapsulated inside `CameraPage.ts`, allowing tests to use reusable methods such as:

```ts
await cameraPage.goto();
await cameraPage.waitForMap();
await cameraPage.waitForMarkers();

const markerCount = await cameraPage.getMarkerCount();

await cameraPage.clickFirstMarker();
await cameraPage.waitForPopup();
```

This approach makes the tests easier to read and reduces duplication. If a locator changes, the corresponding Page Object can be updated without modifying every test that uses it.

## Assertions

The tests use meaningful Playwright assertions rather than relying only on page navigation or element existence.

For the camera popup, the test verifies:

```ts
await expect(cameraPage.cameraPopup).toBeVisible();

await expect(cameraPage.cameraPopup).toContainText(/LABEL:/i);
await expect(cameraPage.cameraPopup).toContainText(/LOKASI:/i);
```

The tests also avoid hard-coded waits such as `waitForTimeout()` and instead wait for relevant UI states.

## Browser Coverage

The Playwright configuration runs the test suite against:

- Chromium
- Firefox
- WebKit

This provides cross-browser coverage for the automated user flows.

## Running the Tests

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run the tests with the HTML report:

```bash
npx playwright test
npx playwright show-report
```

### Windows PowerShell

If PowerShell execution policy prevents `npx.ps1` from running, use:

```powershell
npx.cmd playwright test
```

and:

```powershell
npx.cmd playwright show-report
```

## Parallel Execution

The Playwright configuration is set up to support parallel test execution.

Parallel execution is useful for regression suites because independent scenarios can run concurrently, reducing total execution time as the test suite grows.

## CI/CD - GitHub Actions

The project includes a GitHub Actions workflow:

```text
.github/workflows/playwright.yml
```

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Installs Playwright browsers.
5. Runs the Playwright test suite.
6. Uploads the Playwright HTML report as an artifact.

The CI workflow is triggered on pushes to the repository.

## Test Result

The current project has:

- **4 automated scenarios**
- **3 browser projects**
- **12 test executions**
- **12 passed locally**
- **GitHub Actions: Success**
- **Playwright report uploaded as a CI artifact**

The successful CI run demonstrates that the test suite can execute in a clean GitHub Actions environment in addition to the local development environment.

## Reporting

Playwright generates an HTML report containing:

- Test execution status
- Test duration
- Individual test steps
- Failure details
- Screenshots/videos/traces when configured and available

The CI workflow uploads the Playwright report as an artifact so it can be inspected after the workflow completes.

## Design Principles

The project follows these principles:

- Use **Page Object Model** for maintainability.
- Keep test scenarios focused on user behavior.
- Use meaningful assertions.
- Avoid hard-coded waits.
- Separate test data from test logic.
- Support cross-browser execution.
- Run tests through CI to validate automation outside the local environment.

## Repository

GitHub repository:

https://github.com/dinirst/playwright-cctv

---

## Author

**Dini Ristanti**

QA Automation Project - CCTV Malang
