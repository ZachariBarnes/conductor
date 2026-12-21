# Playwright & Test Automation — Interviewer Guide

**Suggested 45 minutes:** 5 minutes on experience (Q1), 15 on core mechanics (Q2, Q3 or Q4, then Q6), 15 on the live exercise (Q13), and 10 on one or two follow-ups (Q5, Q10, or Q14). Pick a consistent core set across candidates. Use the rest as probes, not a checklist. Accept equivalent approaches and pseudocode; score reasoning and evidence, not exact API recall.

**Scoring:** Across locator/synchronization, test design/isolation, debugging, and CI judgment, use 1 = misses the risk or offers a brittle workaround; 2 = workable approach with a gap; 3 = explains the tradeoff and how they'd verify it. Record specific evidence. Mark unasked areas as not assessed.

## 1. Walk me through a flaky browser test you fixed. How did you know you fixed the cause?

*Core*

**Model answer:** Reproduce under CI-like conditions; classify product defect, test bug, data collision, or environment issue. Inspect the first failure's trace, console and network, isolate the variable, fix it, then repeat independently and in parallel. Measure first-attempt failures, not only final passes.

**Follow-up:** What did the trace show and what changed after the fix?

**Listen for:** Look for a specific example and evidence. Retries alone don't fix flakiness.

## 2. A page has a Save button in each row. How would you reliably click the one for a specific record?

*Core*

**Model answer:** Scope a locator to the row using unique visible text or a stable identifier, then locate its Save button by role and accessible name. Assert the intended row changes. Use a test ID where no stable user-facing selector exists; avoid nth() unless order is what you're testing.

**Follow-up:** What if two rows have the same display name?

**Listen for:** Look for deliberate disambiguation rather than first(), DOM chains, or arbitrary indexes.

## 3. A Playwright click times out even though the button is visible in a screenshot. What do you try?

*Core*

**Model answer:** For click(), Playwright checks a unique target that is visible, stable, enabled, and receives pointer events. Inspect the action log and trace for an overlay, animation, disabled state, or multiple matches. Wait for the intended condition or fix the product, not a fixed sleep or forced click.

**Follow-up:** How would you distinguish a blocked click from a failed save after the click?

**Listen for:** Look for actionability vs. application outcome. A visible element is not necessarily actionable.

## 4. How would you rewrite a test that clicks Save, waits two seconds, and checks a success flag?

*Core*

**Model answer:** Use a locator click and await a retrying assertion such as await expect(page.getByRole('status')).toHaveText('Saved'). Assert persistence after reload when required. If you actually need a response, register waitForResponse with a narrow method/path predicate before the click. Check the user-visible result too.

**Follow-up:** Why isn't expect(await locator.isVisible()).toBe(true) equivalent?

**Listen for:** Look for a retrying locator assertion vs. a one-time boolean snapshot.

## 5. Design coverage for a checkout flow. What goes in browser tests, API tests, and unit tests?

*Core*

**Model answer:** Keep a few browser journeys for the highest-risk user outcomes. Exercise validation, order transitions, and backend edge cases through API/integration tests; put calculation and validation permutations in fast unit tests. Reserve manual exploration for risks not well covered by repeatable assertions.

**Follow-up:** Which tests block a pull request, and what would you run nightly?

**Listen for:** Look for risk-based tradeoffs, not an arbitrary coverage quota or every permutation through the UI.

## 6. Two tests pass alone but race when CI runs them together. What can leak despite browser isolation?

*Core*

**Model answer:** Each Playwright test normally has a new browser context, but backend accounts, data, queues and files may still be shared. Seed uniquely named records, use separate test accounts where mutations conflict, and use fixtures to own cleanup. Run in parallel again after verifying the fix.

**Follow-up:** When would one account per worker be enough, and when would you need per-test data?

**Listen for:** Look for isolation beyond cookies and support for reruns and retries.

## 7. How would you reuse login without making the whole suite depend on one login test?

*Deep dive*

**Model answer:** Use a setup project plus storageState where reuse is safe; it seeds new contexts rather than sharing one page. Use distinct state/accounts per role or worker when tests mutate shared server state. Keep state files out of source control and avoid uploading them in artifacts. Keep a focused sign-in smoke test.

**Follow-up:** How would you test an expired session or signed-out behavior?

**Listen for:** Look for explicit fresh context or state for negative paths, without weakening real authentication.

## 8. An upstream payment sandbox is unreliable. What would you mock, and what remains real?

*Deep dive*

**Model answer:** Use route interception in a focused UI test to exercise predictable success, error, or slow responses from the external boundary. Pair those tests with contract/integration checks and a small real sandbox smoke run. Register routes before the request and keep fixtures aligned with the real contract.

**Follow-up:** What defect could slip through if every payment flow were mocked?

**Listen for:** Look for awareness of contract drift and evidence of real integration coverage.

## 9. How would you organize Playwright tests and fixtures as coverage grows?

*Deep dive*

**Model answer:** Group tests by behavior or feature. Use fixtures for setup, teardown, roles and data; use small page or component objects when they remove real duplication. Keep business assertions readable in specs. Avoid a giant base class or helpers that hide waits and decisions.

**Follow-up:** Where would you put a reusable sign-in helper versus an assertion about one role?

**Listen for:** Look for clear ownership, readable failures, and sensible reuse instead of architecture for its own sake.

## 10. What would you put in CI, and how would you make failures useful without making the suite slow?

*Deep dive*

**Model answer:** Pin dependencies, install matching browsers, run short PR smoke checks and a broader browser/risk matrix separately. Publish a report and traces on failures or first retry; track retries as flakes. Tune workers to fit the runner, use projects for browser/config variants, and shard across machines when worthwhile.

**Follow-up:** What would you do if doubling workers made tests slower or more flaky?

**Listen for:** Look for constrained resources, shared backends, evidence, and ownership for quarantined tests.

## 11. What if only WebKit fails and Chromium passes?

*Deep dive*

**Model answer:** Reproduce with that project and matching build/browser version. Use the trace, console and network to decide whether the issue is product compatibility, a test assumption, or environment. Fix at the right layer and keep a regression test. Playwright WebKit provides useful engine coverage but is not a claim of exact Safari parity.

**Follow-up:** When does it matter to check the real target browser or device?

**Listen for:** Look for a product-specific support matrix, not silently skipping the failing browser.

## 12. How would you test that a normal user cannot view an admin-only record?

*Deep dive*

**Model answer:** Use distinct test roles and known data. Check that navigation doesn't advertise restricted actions and independently assert the expected denial on direct navigation or the API in the authorized test environment. Include a positive admin test so the denial isn't explained by a broken fixture.

**Follow-up:** How would you distinguish not signed in from signed in without the required role?

**Listen for:** Look for a server-side authorization assertion; hiding a button alone proves little.

## 13. An items screen loads asynchronously. Sketch a Playwright test that saves Item A and verifies it stays saved.

*Exercise*

**Model answer:** Arrange a unique Item A using a fixture or test API. Navigate to Items, find its row with a unique label, click the row-scoped Save button, and assert that row reaches Saved using a retrying assertion. Reload and check the same row to prove persistence. Clean up through a fixture or test API.

**Follow-up:** How would you test that an unsuccessful save doesn't look successful?

**Listen for:** Score test data isolation, locator clarity, meaningful assertions, and failure diagnosis. Pseudocode is fine.

## 14. Tell me about a time you chose not to automate a test. What did you do instead?

*Experience*

**Model answer:** Good examples explain the risk, the cost of maintaining automation, and the alternative: lower-layer checking, focused exploratory testing, better observability, or waiting for a workflow to stabilize. Explain how the risk was tracked and when you'd revisit it.

**Follow-up:** What evidence made that the better choice?

**Listen for:** Listen for practical judgment and outcomes, not a blanket rule against automation.

### Example for Q13 (interviewer only)

Illustrative TypeScript for a test environment with a relative `baseURL`, accessible row/status roles, and a fixture that creates and cleans up a unique record. The fixture interface and app are examples, not dependencies of Conductor.

```ts
import { expect, test } from './fixtures';

test('saving an item survives reload', async ({ page, item }) => {
  await page.goto('/items');
  const row = page.getByRole('row').filter({
    has: page.getByRole('cell', { name: item.name, exact: true }),
  });
  await expect(row.getByRole('status')).toHaveText('Unsaved');
  await row.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(row.getByRole('status')).toHaveText('Saved');
  await page.reload();
  await expect(row.getByRole('status')).toHaveText('Saved');
});
```

### Official Playwright references

- [Locators](https://playwright.dev/docs/locators), [actionability](https://playwright.dev/docs/actionability), and [retrying assertions](https://playwright.dev/docs/test-assertions)
- [Isolation](https://playwright.dev/docs/browser-contexts), [fixtures](https://playwright.dev/docs/test-fixtures), and [authentication](https://playwright.dev/docs/auth)
- [Network events](https://playwright.dev/docs/network), [mocking](https://playwright.dev/docs/mock), and [API testing](https://playwright.dev/docs/api-testing)
- [Retries](https://playwright.dev/docs/test-retries), [traces](https://playwright.dev/docs/trace-viewer-intro), [projects](https://playwright.dev/docs/test-projects), and [CI](https://playwright.dev/docs/ci-intro)
