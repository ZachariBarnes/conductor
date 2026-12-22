# QA & Playwright Fundamentals — Quick Questions

Short knowledge checks with model answers. They sit in the app as two sections: **Playwright Fundamentals** and **QA Fundamentals**. For scenario questions, see [playwright-qa-interview.md](playwright-qa-interview.md).

## Playwright Fundamentals

Spend about half the interview here. **If you only have time for a few,** use the live exercise plus 2, 6 and 9. The exercise tells you the most because the candidate has to read real code.

**Core**

1. **How does Playwright's auto-waiting work?**
   Before acting, Playwright checks that the element is actionable. For a click, that means visible, stable, enabled and not covered by another element. *Red flag: relies on `waitForTimeout()`.*
2. **What is the difference between these?**
   `await expect(loc).toBeVisible()`
   `expect(await loc.isVisible()).toBe(true)`
   The first retries until the timeout. The second checks once, so it can be flaky.
3. **Which locators do you prefer, and in what order?**
   User-facing ones first: `getByRole`, `getByLabel`. Use `getByTestId` when those don't work, and long CSS or XPath last.
4. **A locator matches three elements and you click it. What happens?**
   It throws a strict mode violation. Make the locator more specific, for example with `filter()`. *Red flag: reaches for `.first()`, which often hides the problem.*

**Architecture**

5. **What is the difference between a browser, a context and a page?**
   A browser is the running instance, a context is an isolated session (cookies, storage), and a page is a tab. Each test gets a new context by default.
6. **How do you avoid logging in for every test?**
   Log in once in a setup project, save `storageState` and reuse it. Use separate accounts if parallel tests change shared server-side data.
7. **Why use fixtures over `beforeEach`?**
   They're reusable, composable, created only when requested, and keep setup and teardown together.
8. **How do you mock an API, and when shouldn't you?**
   Use `page.route()` with `route.fulfill()`. It suits error states and third parties, but keep some tests on the real backend.

**Debugging and scale**

9. **A test passes locally but fails in CI. What do you do?**
   Open the trace: DOM snapshots, network, console. Then compare workers, data, speed and environment. `trace: 'on-first-retry'` is a common setting, but it needs retries enabled.
10. **How do you speed up a 40-minute suite?**
    Add workers, shard across machines, set up data through the API, and cut redundant E2E tests. Tests must be independent first.

**Live exercise (10 minutes): find the problems**

```ts
test('save', async ({ page }) => {
  await page.goto('/profile');
  page.click('.btn-primary');
  await page.waitForTimeout(3000);
  expect(await page.isVisible('.toast')).toBe(true);
});
```

The candidate should catch the missing `await` on the click, the hard wait, the brittle selectors and the non-retrying assertion. A strong candidate also asks whether the data was actually saved.

```ts
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByText('Profile saved')).toBeVisible();
```

## QA Fundamentals

Written for a mid-level QA role covering manual, API and some automation. The full set fills 45 to 60 minutes. **If time is short,** prioritize 3, 8 and 11. They're harder to answer from memorized definitions.

**Fundamentals**

1. **What is the difference between severity and priority? Give an example where they differ.**
   Severity is impact; priority is fix urgency. A typo in the homepage logo is low severity, high priority.
2. **What is the difference between smoke, sanity and regression testing?**
   Smoke: is the build stable enough to test? Sanity: a narrow check of a specific change. Regression: did existing behavior break?
3. **A field accepts 18-65. What do you test?**
   Boundaries: 17, 18, 65, 66. Then one mid-range value, blank, text, decimals and negatives. *Listen for boundary value analysis and equivalence partitioning.*

**API and data**

4. **How do you test a POST endpoint beyond a 200/201?**
   Schema, persisted data, invalid or missing fields (4xx), auth, duplicates/idempotency and error messages.
5. **What is the difference between a 401 and a 403?**
   401: not authenticated. 403: authenticated, but not permitted.
6. **Write SQL to find duplicate emails.**
   `SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`

**Automation**

7. **What would you not automate?**
   One-off tests, unstable UI, exploratory and subjective UX checks. *Red flag: "automate everything."*
8. **A test fails intermittently. What do you do?**
   Find the root cause: timing, shared data, test order or environment. Use condition-based waits, not sleeps. Quarantine it visibly. *Red flag: just adding retries.*
9. **What is the test pyramid?**
   Many unit tests, fewer integration, fewest end-to-end, because higher-level tests are slower and more brittle.

**Judgment** (no single correct answer)

10. **A developer says "works on my machine." Now what?**
    Compare environment, data and build version. Provide repro steps and logs, then pair up. Not combative.
11. **Release is tomorrow and you have half the time you need. What do you do?**
    Test by risk: critical paths, changed code, past defect areas. State what's untested and let stakeholders decide.
12. **Tell me about a bug you missed in production.**
    Owns it, explains why it escaped, and names the process change that followed. *Red flag: "never happened" or blaming others.*
