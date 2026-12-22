export const initalState = [
  {
      "section": "Object Oriented Programming",
      "visible": true,
      "prompts":
      [
          {
              "prompt": "What is the difference between an overload and an override?"
          },
          {
              "prompt": "What is encapsulation?"
          },
          {
              "prompt": "What is an interface?"
          },
          {
              "prompt": "What is the difference between an Interface vs an Abstract Class?"
          },
          {
              "prompt": "Describe a use case for inheritance"
          },
          {
              "prompt": "What are pros and cons of inheritance?"
          },
          {
              "prompt": "Describe some aspects of the SOLID principles",
              "details": "Single Responsbility principle\nOpen-closed principle\nLiskov substitution principle (multiple-contracts)\nInterface segregation principle\nDependency inversion principle\n"
          },
          {
              "prompt": "What role does mutability play in object oriented design?"
          },
          {
              "prompt": "What are the pros and cons of Object Oriented abstraction?"
          }
      ]
  },
  {
      "section": "Java",
      "visible": true,
      "prompts":
      [
          {
              "prompt": "What is the \"Final\" keyword used for in Java?"
          },
          {
              "prompt": "What is a Java Stream?"
          },
          {
              "prompt": "What are Generics in Java?"
          },
          {
              "prompt": "What is a hashmap and why is it useful?"
          },
          {
              "prompt": "Describe A Hashmap in Java. How does it compare with a Tree Map?",
              "details": "Hashmap - Quick random Access, Hashed values,\nTreemap - Ordered Access, It maintains ascending order based on the Keys.\n"
          },
          {
              "prompt": "ArrayList, LinkedList, Vector, Stack all implement the List interface; what are the major differences?"
          },
          {
              "prompt": "What are Exceptions in Java?"
          },
          {
              "prompt": "How do you make use of Exceptions in Java?"
          },
          {
              "prompt": "What is an enum and when would you use one?"
          },
          {
              "prompt": "Compare and contrast synchronous and asynchronous programming?"
          },
          {
              "prompt": "What are Futures in Java?"
          },
          {
              "prompt": "What is multi-threading?"
          },
          {
              "prompt": "How can you allow multiple threads to work on the same object, Like a list?"
          },
          {
              "prompt": "What are some of the pitfalls of multi-threading What if you failed to make your program thread-safe?",
              "details": "Race conditions, Deadlocks, unpredicatable consequences."
          },
          {
              "prompt": "What are the lifecycle states of a Thread in Java?",
              "details": "New, Runnable, Blocked, Waiting, Terminated",
              "weight": 0
          },
          {
              "prompt": "How is Memory managed in Java?"
          },
          {
              "prompt": "What does the Closeable or AutoClosable interface do?"
          },
          {
              "prompt": "What is 'try with resources' in Java?"
          },
          {
              "prompt": "What is an ORM (Hibernate, Spring JPA)?"
          },
          {
              "prompt": "What are the pros and cons of using the `JdbcTemplate` vs an ORM like Spring Data or Hibernate?"
          },
          {
              "prompt": "What is 'Transactional'?"
          }
      ]
  },
  {
      "section": "Spring",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What are the benefits of using Spring?"
          },
          {
              "prompt": "What makes Spring Boot easier to use than Spring?"
          },
          {
              "prompt": "What is a spring bean?"
          },
          {
              "prompt": "Describe the Service Container in Spring"
          },
          {
              "prompt": "What is the use of profiles in spring boot?"
          },
          {
              "prompt": "What is a spring acuator?"
          },
          {
              "prompt": "List some common spring annotations and tell me what they do."
          }
      ]
  },
  {
      "section": ".NET/C#",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What is boxing and unboxing in C#?"
          },
          {
              "prompt": "What is the difference between a 'break' statement and a 'continue' statement?"
          },
          {
              "prompt": "What is the difference between 'readonly' and 'const'?"
          },
          {
              "prompt": "What is thie difference between 'ref' and 'out' keywords?"
          },
          {
              "prompt": "What is the differences between a Class and a Struct?"
          },
          {
              "prompt": "What are Delegates in C# and what are they used for?"
          },
          {
              "prompt": "What is a sealed Class?"
          },
          {
              "prompt": "What is an object pool in .Net and why would you want to use one?"
          },
          {
              "prompt": "What are Generics in C#?"
          },
          {
              "prompt": "What is a Dictionary and why is is useful?"
          },
          {
              "prompt": "What are the common LINQ methods and what do they do?"
          },
          {
              "prompt": "If I have a where-select does that produce the result right away?",
              "details": "No, Lazy evaluation"
          },
          {
              "prompt": "What does the async and await keywords do?"
          },
          {
              "prompt": "What does an async function have to return?"
          },
          {
              "prompt": "What is <Task T>?"
          },
          {
              "prompt": "What is an extension method and how do you use one?"
          },
          {
              "prompt": "What is IDisposable or the Dispose/finalize method used for in C#?"
          }
      ]
  },
  {
      "section": "JavaScript/NodeJS",
      "visible": true,
      "prompts":
      [
          {
              "prompt": "How are `==` and `===` equality operators different?"
          },
          {
              "prompt": "What is the relationship of JavaScript to TypeScript?"
          },
          {
              "prompt": "What is a callback?"
          },
          {
              "prompt": "What is a promise?"
          },
          {
              "prompt": "What are the three states of a promise?"
          },
          {
              "prompt": "What is a prototype?"
          },
          {
              "prompt": "What is NPM?"
          },
          {
              "prompt": "What is the difference between Array.slice and Array.splice?"
          },
          {
              "prompt": "What is the difference between an ES6 arrow function and a regular function?"
          },
          {
              "prompt": "What is an aynonomous function? How is it used?"
          },
          {
              "prompt": "What are pros and cons of a JavaScript transpiler like Babel?"
          },
          {
              "prompt": "What is the broad difference in the JavaScript runtime environments, across Node, browser, others?"
          },
          {
              "prompt": "What is the event loop in JavaScript?"
          },
          {
              "prompt": "What are the purposes of well known ecosystem tools, like Eslint and Prettier?"
          },
          {
              "prompt": "Explain the `this` keyword in JavaScript, and common issues encountered with it."
          },
          {
              "prompt": "What is the purpose of the `bind` function?"
          },
          {
              "prompt": "How is the single threaded nature of JavaScript different compared to other solutions?"
          },
          {
              "prompt": "Describe examples of blocking and non-blocking Node APIs"
          },
          {
              "prompt": "How do you access environment variables in Node?"
          },
          {
              "prompt": "How are streams used in Node?"
          },
          {
              "prompt": "Describe the purpose of `module.exports`"
          },
          {
              "prompt": "What are some common Node packages or Libraries and what do they do?"
          },
          {
              "prompt": "Describe the purposes of well known ecosystem packages, like express, axios, lodash"
          }
      ]
  },
  {
      "section": "React",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What is the data binding model in React?"
          },
          {
              "prompt": "What are the major differences between controlled and uncontrolled components?"
          },
          {
              "prompt": "Why is the key property used?"
          },
          {
              "prompt": "Why are props effectively immutable?"
          },
          {
              "prompt": "Why does a component re-render?"
          },
          {
              "prompt": "How can re-rendering be controlled?"
          },
          {
              "prompt": "What is Redux?",
              "details": "A state management library for React"
          },
          {
              "prompt": "What are the three different parts of Redux?",
              "details": "Store, Reducer, and Actions"
          },
          {
              "prompt": "Describe a use case for a higher order component",
              "details": "A component that wraps another component and provides additional functionality"
          },
          {
              "prompt": "What are React hooks?",
              "details": "A set of new features in React 16.8 that let you use state and other React features without writing a class"
          },
          {
              "prompt": "What are some examples of React hooks?",
              "details": "useState, useEffect, useContext, useCallback, useMemo, useRef"
          },
          {
              "prompt": "What is a React context?",
              "details": "A React feature that allows you to pass data through the component tree without having to pass props down manually at every level"
          },
          {
              "prompt": "How are render props used?"
          },
          {
              "prompt": "When should you use the `componentWillMount` lifecycle method?"
          },
          {
              "prompt": "Describe `Suspence` and its relationship to data loading and presentation"
          },
          {
              "prompt": "Describe the difference between class-based React and hooks-based React code"
          },
          {
              "prompt": "How useful is Context as a Redux-replacement?"
          },
          {
              "prompt": "What is the purpose of a library like Immer with React/Redux?",
              "details": "To make data changes in React/Redux easier"
          },
          {
              "prompt": "Describe an organizational strategy for Redux related code"
          },
          {
              "prompt": "Describe how React can be used in web and native situations"
          },
          {
              "prompt": "What are the pros and cons of component level tests?"
          }
      ]
  },
  {
      "section": "Angular",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What makes Angular different from AngularJS?"
          },
          {
              "prompt": "How does the Ahead of Time compiler improve performance?"
          },
          {
              "prompt": "What role do modules play?"
          },
          {
              "prompt": "What is the major differences between components and directives?"
          },
          {
              "prompt": "How does Angular's integration with TypeScript improve the Developer Experience?"
          },
          {
              "prompt": "What is the data binding model in AngularJS?"
          },
          {
              "prompt": "How is dependency injection used?"
          },
          {
              "prompt": "What are major differences between a component and a controller?"
          },
          {
              "prompt": "What is an observable?",
              "details": "An Observable is a unique Object similar to a Promise that can help manage async code.\nObservables are not part of the JavaScript language so we need to rely on a popular Observable library called RxJS.\nThe observables are created using new keyword."
          },
          {
              "prompt": "Difference between promise and observable?"
          },
          {
              "prompt": "What are angular Hooks? Can you name a few and their purpose?",
              "details": "NgOnInit, NgOnChanges, NgDoCheck, NgOnDestroy, \nNgAfterViewInit, NgAfterViewChecked, NgAfterContentInit, NgAfterContentChecked"
          },
          {
              "prompt": "What runs first ngOnInit or the Constructor?",
              "details": "Constructor : Called first time before ngOnInit\nNgOnInit : called after constructor and after first ngOnChanges()"
          }
      ]
  },
  {
      "section": "Vue",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What is the data binding model in Vue?"
          },
          {
              "prompt": "What are the challenges of updating values of an array in a components state?"
          },
          {
              "prompt": "Describe a use case for a watcher"
          },
          {
              "prompt": "Describe a user case for handling two-way state changes directly, without `v-model`"
          },
          {
              "prompt": "Describe a user case for using slots"
          },
          {
              "prompt": "How do you structure your Vuex code?"
          },
          {
              "prompt": "Describe pros and cons of the Vue Router"
          },
          {
              "prompt": "Describe how the Vue CLI helps get a project started"
          },
          {
              "prompt": "Why is the SFC concept important in Vue?"
          },
          {
              "prompt": "Describe the use case for a render function"
          }
      ]
  },
  {
      "section": "Databases",
      "visible": true,
      "prompts":
      [
          {
              "prompt": "What are the use cases for Relational and Document based databases?"
          },
          {
              "prompt": "Whats the difference between a Primary Key and a Foreign Key?"
          },
          {
              "prompt": "What is the difference between and inner and outer join?"
          },
          {
              "prompt": "How do you troubleshoot the performance of a slow SQL query?"
          },
          {
              "prompt": "What is an Index?"
          },
          {
              "prompt": "What is the cost of adding Indices? Explain the tradeoffs."
          },
          {
              "prompt": "What is a Trigger?"
          },
          {
              "prompt": "What is denormalization?"
          },
          {
              "prompt": "What is normalization?"
          },
          {
              "prompt": "Describe eager and lazy loading"
          },
          {
              "prompt": "Why are database transactions useful?"
          },
          {
              "prompt": "Why is referential integrity important?"
          },
          {
              "prompt": "What are pros and cons of free/open source and paid/proprietary databases? (MySQL vs Oracle)"
          }
      ]
  },
  {
      "section": "Playwright & Test Automation",
      "visible": false,
      "prompts": [
          {
              "prompt": "Walk me through a flaky browser test you fixed. How did you know you fixed the cause?",
              "details": "Model answer: Reproduce under CI-like conditions; classify product defect, test bug, data collision, or environment issue. Inspect the first failure's trace, console and network, isolate the variable, fix it, then repeat independently and in parallel. Measure first-attempt failures, not only final passes.\nFollow-up: What did the trace show and what changed after the fix?\nListen for: Look for a specific example and evidence. Retries alone don't fix flakiness."
          },
          {
              "prompt": "A page has a Save button in each row. How would you reliably click the one for a specific record?",
              "details": "Model answer: Scope a locator to the row using unique visible text or a stable identifier, then locate its Save button by role and accessible name. Assert the intended row changes. Use a test ID where no stable user-facing selector exists; avoid nth() unless order is what you're testing.\nFollow-up: What if two rows have the same display name?\nListen for: Look for deliberate disambiguation rather than first(), DOM chains, or arbitrary indexes."
          },
          {
              "prompt": "A Playwright click times out even though the button is visible in a screenshot. What do you try?",
              "details": "Model answer: For click(), Playwright checks a unique target that is visible, stable, enabled, and receives pointer events. Inspect the action log and trace for an overlay, animation, disabled state, or multiple matches. Wait for the intended condition or fix the product, not a fixed sleep or forced click.\nFollow-up: How would you distinguish a blocked click from a failed save after the click?\nListen for: Look for actionability vs. application outcome. A visible element is not necessarily actionable."
          },
          {
              "prompt": "How would you rewrite a test that clicks Save, waits two seconds, and checks a success flag?",
              "details": "Model answer: Use a locator click and await a retrying assertion such as await expect(page.getByRole('status')).toHaveText('Saved'). Assert persistence after reload when required. If you actually need a response, register waitForResponse with a narrow method/path predicate before the click. Check the user-visible result too.\nFollow-up: Why isn't expect(await locator.isVisible()).toBe(true) equivalent?\nListen for: Look for a retrying locator assertion vs. a one-time boolean snapshot."
          },
          {
              "prompt": "Design coverage for a checkout flow. What goes in browser tests, API tests, and unit tests?",
              "details": "Model answer: Keep a few browser journeys for the highest-risk user outcomes. Exercise validation, order transitions, and backend edge cases through API/integration tests; put calculation and validation permutations in fast unit tests. Reserve manual exploration for risks not well covered by repeatable assertions.\nFollow-up: Which tests block a pull request, and what would you run nightly?\nListen for: Look for risk-based tradeoffs, not an arbitrary coverage quota or every permutation through the UI."
          },
          {
              "prompt": "Two tests pass alone but race when CI runs them together. What can leak despite browser isolation?",
              "details": "Model answer: Each Playwright test normally has a new browser context, but backend accounts, data, queues and files may still be shared. Seed uniquely named records, use separate test accounts where mutations conflict, and use fixtures to own cleanup. Run in parallel again after verifying the fix.\nFollow-up: When would one account per worker be enough, and when would you need per-test data?\nListen for: Look for isolation beyond cookies and support for reruns and retries."
          },
          {
              "prompt": "How would you reuse login without making the whole suite depend on one login test?",
              "details": "Model answer: Use a setup project plus storageState where reuse is safe; it seeds new contexts rather than sharing one page. Use distinct state/accounts per role or worker when tests mutate shared server state. Keep state files out of source control and avoid uploading them in artifacts. Keep a focused sign-in smoke test.\nFollow-up: How would you test an expired session or signed-out behavior?\nListen for: Look for explicit fresh context or state for negative paths, without weakening real authentication."
          },
          {
              "prompt": "An upstream payment sandbox is unreliable. What would you mock, and what remains real?",
              "details": "Model answer: Use route interception in a focused UI test to exercise predictable success, error, or slow responses from the external boundary. Pair those tests with contract/integration checks and a small real sandbox smoke run. Register routes before the request and keep fixtures aligned with the real contract.\nFollow-up: What defect could slip through if every payment flow were mocked?\nListen for: Look for awareness of contract drift and evidence of real integration coverage."
          },
          {
              "prompt": "How would you organize Playwright tests and fixtures as coverage grows?",
              "details": "Model answer: Group tests by behavior or feature. Use fixtures for setup, teardown, roles and data; use small page or component objects when they remove real duplication. Keep business assertions readable in specs. Avoid a giant base class or helpers that hide waits and decisions.\nFollow-up: Where would you put a reusable sign-in helper versus an assertion about one role?\nListen for: Look for clear ownership, readable failures, and sensible reuse instead of architecture for its own sake."
          },
          {
              "prompt": "What would you put in CI, and how would you make failures useful without making the suite slow?",
              "details": "Model answer: Pin dependencies, install matching browsers, run short PR smoke checks and a broader browser/risk matrix separately. Publish a report and traces on failures or first retry; track retries as flakes. Tune workers to fit the runner, use projects for browser/config variants, and shard across machines when worthwhile.\nFollow-up: What would you do if doubling workers made tests slower or more flaky?\nListen for: Look for constrained resources, shared backends, evidence, and ownership for quarantined tests."
          },
          {
              "prompt": "What if only WebKit fails and Chromium passes?",
              "details": "Model answer: Reproduce with that project and matching build/browser version. Use the trace, console and network to decide whether the issue is product compatibility, a test assumption, or environment. Fix at the right layer and keep a regression test. Playwright WebKit provides useful engine coverage but is not a claim of exact Safari parity.\nFollow-up: When does it matter to check the real target browser or device?\nListen for: Look for a product-specific support matrix, not silently skipping the failing browser."
          },
          {
              "prompt": "How would you test that a normal user cannot view an admin-only record?",
              "details": "Model answer: Use distinct test roles and known data. Check that navigation doesn't advertise restricted actions and independently assert the expected denial on direct navigation or the API in the authorized test environment. Include a positive admin test so the denial isn't explained by a broken fixture.\nFollow-up: How would you distinguish not signed in from signed in without the required role?\nListen for: Look for a server-side authorization assertion; hiding a button alone proves little."
          },
          {
              "prompt": "An items screen loads asynchronously. Sketch a Playwright test that saves Item A and verifies it stays saved.",
              "details": "Model answer: Arrange a unique Item A using a fixture or test API. Navigate to Items, find its row with a unique label, click the row-scoped Save button, and assert that row reaches Saved using a retrying assertion. Reload and check the same row to prove persistence. Clean up through a fixture or test API.\nFollow-up: How would you test that an unsuccessful save doesn't look successful?\nListen for: Score test data isolation, locator clarity, meaningful assertions, and failure diagnosis. Pseudocode is fine."
          },
          {
              "prompt": "Tell me about a time you chose not to automate a test. What did you do instead?",
              "details": "Model answer: Good examples explain the risk, the cost of maintaining automation, and the alternative: lower-layer checking, focused exploratory testing, better observability, or waiting for a workflow to stabilize. Explain how the risk was tracked and when you'd revisit it.\nFollow-up: What evidence made that the better choice?\nListen for: Listen for practical judgment and outcomes, not a blanket rule against automation."
          }
      ]
  },
  {
      "section": "Playwright Fundamentals",
      "visible": false,
      "prompts": [
          {
              "prompt": "How does Playwright's auto-waiting work?",
              "details": "Model answer: Before acting, Playwright checks that the element is actionable. For a click, that means visible, stable, enabled and not covered by another element.\nRed flag: Relies on waitForTimeout()."
          },
          {
              "prompt": "What is the difference between await expect(locator).toBeVisible() and expect(await locator.isVisible()).toBe(true)?",
              "details": "Model answer: The first retries until the timeout. The second checks once, so it can be flaky."
          },
          {
              "prompt": "Which locators do you prefer, and in what order?",
              "details": "Model answer: User-facing ones first: getByRole, getByLabel. Use getByTestId when those don't work, and long CSS or XPath last."
          },
          {
              "prompt": "A locator matches three elements and you click it. What happens?",
              "details": "Model answer: It throws a strict mode violation. Make the locator more specific, for example with filter().\nRed flag: Reaches for .first(), which often hides the problem."
          },
          {
              "prompt": "What is the difference between a browser, a context and a page?",
              "details": "Model answer: A browser is the running instance, a context is an isolated session (cookies, storage), and a page is a tab. Each test gets a new context by default."
          },
          {
              "prompt": "How do you avoid logging in for every test?",
              "details": "Model answer: Log in once in a setup project, save storageState and reuse it. Use separate accounts if parallel tests change shared server-side data."
          },
          {
              "prompt": "Why use fixtures over beforeEach?",
              "details": "Model answer: They're reusable, composable, created only when requested, and keep setup and teardown together."
          },
          {
              "prompt": "How do you mock an API, and when shouldn't you?",
              "details": "Model answer: Use page.route() with route.fulfill(). It suits error states and third parties, but keep some tests on the real backend."
          },
          {
              "prompt": "A test passes locally but fails in CI. What do you do?",
              "details": "Model answer: Open the trace: DOM snapshots, network, console. Then compare workers, data, speed and environment. trace: 'on-first-retry' is a common setting, but it needs retries enabled."
          },
          {
              "prompt": "How do you speed up a 40-minute suite?",
              "details": "Model answer: Add workers, shard across machines, set up data through the API, and cut redundant E2E tests. Tests must be independent first."
          },
          {
              "prompt": "Live exercise (10 minutes): find the problems in this test.",
              "details": "Show the candidate:\ntest('save', async ({ page }) => {\n  await page.goto('/profile');\n  page.click('.btn-primary');\n  await page.waitForTimeout(3000);\n  expect(await page.isVisible('.toast')).toBe(true);\n});\nShould catch: The missing await on the click, the hard wait, the brittle selectors and the non-retrying assertion.\nStrong: Also asks whether the data was actually saved.\nBetter version:\nawait page.getByRole('button', { name: 'Save' }).click();\nawait expect(page.getByText('Profile saved')).toBeVisible();"
          }
      ]
  },
  {
      "section": "QA Fundamentals",
      "visible": false,
      "prompts": [
          {
              "prompt": "What is the difference between severity and priority? Give an example where they differ.",
              "details": "Model answer: Severity is impact; priority is fix urgency. A typo in the homepage logo is low severity, high priority."
          },
          {
              "prompt": "What is the difference between smoke, sanity and regression testing?",
              "details": "Model answer: Smoke: is the build stable enough to test? Sanity: a narrow check of a specific change. Regression: did existing behavior break?"
          },
          {
              "prompt": "A field accepts 18-65. What do you test?",
              "details": "Model answer: Boundaries: 17, 18, 65, 66. Then one mid-range value, blank, text, decimals and negatives.\nListen for: Boundary value analysis and equivalence partitioning."
          },
          {
              "prompt": "How do you test a POST endpoint beyond a 200/201?",
              "details": "Model answer: Schema, persisted data, invalid or missing fields (4xx), auth, duplicates/idempotency and error messages."
          },
          {
              "prompt": "What is the difference between a 401 and a 403?",
              "details": "Model answer: 401: not authenticated. 403: authenticated, but not permitted."
          },
          {
              "prompt": "Write SQL to find duplicate emails.",
              "details": "Model answer: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;"
          },
          {
              "prompt": "What would you not automate?",
              "details": "Model answer: One-off tests, unstable UI, exploratory and subjective UX checks.\nRed flag: \"Automate everything.\""
          },
          {
              "prompt": "A test fails intermittently. What do you do?",
              "details": "Model answer: Find the root cause: timing, shared data, test order or environment. Use condition-based waits, not sleeps. Quarantine it visibly.\nRed flag: Just adding retries."
          },
          {
              "prompt": "What is the test pyramid?",
              "details": "Model answer: Many unit tests, fewer integration, fewest end-to-end, because higher-level tests are slower and more brittle."
          },
          {
              "prompt": "A developer says \"works on my machine.\" Now what?",
              "details": "Model answer: Compare environment, data and build version. Provide repro steps and logs, then pair up. Not combative.\nNo single correct answer."
          },
          {
              "prompt": "Release is tomorrow and you have half the time you need. What do you do?",
              "details": "Model answer: Test by risk: critical paths, changed code, past defect areas. State what's untested and let stakeholders decide.\nNo single correct answer."
          },
          {
              "prompt": "Tell me about a bug you missed in production.",
              "details": "Model answer: Owns it, explains why it escaped, and names the process change that followed.\nRed flag: \"Never happened\" or blaming others."
          }
      ]
  },
  {
      "section": "Testing",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "How do you test your code so you feel confident in it?"
          },
          {
              "prompt": "What is the purpose of unit testing? Integration testing? Functional testing? End-to-end testing?"
          },
          {
              "prompt": "Suppose a client could only afford to do one of these; unit or integration testing, which would you suggest?"
          },
          {
              "prompt": "When would you intentionally not write test code?"
          },
          {
              "prompt": "Which do you like better, TDD or BDD?"
          }
      ]
  },
  {
      "section": "Practice",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What is your approach to refactoring?"
          },
          {
              "prompt": "How do you keep code DRY?"
          },
          {
              "prompt": "Describe a situation that needed more than print-based debugging"
          }
      ]
  },
  {
      "section": "Design Patterns",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "Describe the singleton pattern"
          },
          {
              "prompt": "Describe the factory pattern"
          },
          {
              "prompt": "Describe the vistor pattern"
          },
          {
              "prompt": "Describe the observer pattern"
          },
          {
              "prompt": "Describe MVC"
          },
          {
              "prompt": "Describe Inversion of Control"
          },
          {
              "prompt": "Describe Dependency Injection"
          },
          {
              "prompt": "Why are declarative code solutions often better than imperative solutions?"
          }
      ]
  },
  {
      "section": "WebServices",
      "visible": true,
      "prompts":
      [
          {
              "prompt": "What are The different HTTP Request methods used in REST?",
              "details": "GET, PUT, POST, PATCH, DELETE, OPTIONS, HEAD"
          },
          {
              "prompt": "What are the differences between PUT, POST and GET in REST?",
              "details": "GET retrieves data and does not modify state\nPUT is for updating an entire entity and is idempotent\nPOST is for creating a new entity"
          },
          {
              "prompt": "What does it mean to be restful?"
          },
          {
              "prompt": "What are pros and cons of REST vs SOAP?"
          },
          {
              "prompt": "In SOAP what is a WSDL?"
          },
          {
              "prompt": "What is RPC?"
          },
          {
              "prompt": "What do you consider when communicating between systems?"
          },
          {
              "prompt": "What are your criteria for choosing a protocol for over the wire? (XML, JSON, Protobuf)"
          }
      ]
  },
  {
      "section": "Architecture",
      "todo": "this needs a proper name",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What are differences between monoliths and microservices?"
          },
          {
              "prompt": "How do you separate systems into domains?"
          },
          {
              "prompt": "What is an event streaming architecture and why would you use one?"
          },
          {
              "prompt": "When evaluating interfaces between systems, how do you decide on synchronous versus asynchronous interfaces?"
          },
          {
              "prompt": "When evaluating interfaces between systems, how do you agree on those interfaces and communicate them between systems?"
          },
          {
              "prompt": "How do you think differently about systems continuous integration, continuous delivery, and continuous deployment is or is not implemented?"
          },
          {
              "prompt": "Why are the 12 factor app principles a useful guide?"
          },
          {
              "prompt": "How do you decide if eventual consistency is acceptable in a system?"
          },
          {
              "prompt": "What are your criteria for scaling a solution?"
          }
      ]
  },
  {
      "section": "Supervision",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What kind of supervision have you provided?"
          },
          {
              "prompt": "What kind of supervision have you received?"
          },
          {
              "prompt": "How do you break down tasks for more junior team members?"
          },
          {
              "prompt": "How do you suummarize progress to more senior team members?"
          }
      ]
  },
  {
      "section": "Mentoring",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What kind of mentorship have you provided?"
          },
          {
              "prompt": "What kind of mentorship have you received?"
          },
          {
              "prompt": "How do you review code?"
          },
          {
              "prompt": "How do you pair-program?"
          }
      ]
  },
  {
      "section": "Leadership",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "What kind of leadership helps you thrive?"
          },
          {
              "prompt": "How have you lead technical excellence?"
          },
          {
              "prompt": "How do you keep up on new techniques?"
          },
          {
              "prompt": "How do you know when its acceptable to delegate decisions?"
          }
      ]
  },
  {
      "section": "Python",
      "visible": false,
      "prompts":
      [
          {
              "prompt": "Is python strongly or weakly typed - and what does it mean ",
              "details": "Strongly typed"
          },
          {
              "prompt": "What is scope in python",
              "details": "A local scope refers to the local objects available in the current function. \nA global scope refers to the objects available throughout the code execution since their inception.\nA module-level scope refers to the global objects of the current module accessible in the program.\nAn outermost scope refers to all the built-in names callable in the program. The objects in this scope are searched last to find the name referenced"
          },
          {
              "prompt": "Difference between tuple and list",
              "details": "Tuples are immutable"
          },
          {
              "prompt": "Break, continue, pass, what are they used for in python"
          },
          {
              "prompt": "What is a tree?"
          },
          {
              "prompt": "What is slicing in python?",
              "details": "Splitting a list"
          },
          {
              "prompt": "How is memory managed in python?",
              "details": "Memory management in Python is handled by the Python Memory Manager. The memory allocated by the manager is in form of a private heap space dedicated to Python. All Python objects are stored in this heap and being private, it is inaccessible to the programmer. Though, python does provide some core API functions to work upon the private heap space.\nAdditionally, Python has an in-built garbage collection to recycle the unused memory for the private heap space."
          },
          {
              "prompt": "What are decorators in python",
              "details": "Decorators in Python are essentially functions that add functionality to an existing function in Python without changing the structure of the function itself. They are represented the @decorator_name in Python and are called in a bottom-up fashion."
          },
          {
              "prompt": "What does pass by reference and pass by value mean?",
              "details": "Pass by value: Copy of the actual object is passed. Changing the value of the copy of the object will not change the value of the original object.\nPass by reference: Reference to the actual object is passed. Changing the value of the new object will change the value of the original object."
          },
          {
              "prompt": "Explain inheritance in python"
          },
          {
              "prompt": " What is Pandas?",
              "details": "Pandas is an open-source python library which has a very rich set of data structures for data-based operations. Pandas with its cool features fits in every role of data operation, whether it be academics or solving complex business problems. Pandas can deal with a large variety of files and is one of the most important tools to have a grip on."
          },
          {
              "prompt": "What are dataFrames?",
              "details": "A pandas dataframe is a data structure in pandas which is mutable. Pandas has support for heterogeneous data which is arranged across two axes. (rows and columns)."
          },
          {
              "prompt": "What does the get() method on an object do? "
          }
      ]
  }
];