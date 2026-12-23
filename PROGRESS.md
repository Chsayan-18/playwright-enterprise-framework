# Progress

## Day 1 (worked on 24 to 26 Nov 2026), status: done
1. Done: version check (Playwright 1.63.0 installed, 1.65.1 available, not upgraded), how Playwright works, repo tour, JS 1.
2. Done: repo restructured into clinic/, eventhub/, practice/, shared/ (PR #7); 24 Clinic tests pass from clinic/.
3. Done: practice/ config and first saucedemo test (SD_TC_001): opens login page, checks title and fields, logs in, checks URL. Branch: test/saucedemo-first-login.
4. Open items: SD_TC_001 fixed version not reviewed by tutor; commonjs vs import style (Day 2); "Swag Labs" and "Products" element type unverified (Day 5); .env in gitignore (Day 17).
5. Next start: Day 2 (JS 2: objects, arrays, map, filter, find, forEach, destructuring, spread, modules).

## Day 2 (worked on 27 to 30 Nov 2026), status: done
1. Done: objects, arrays, forEach, map, filter, find, destructuring, spread, modules (require vs import), named and default exports.
2. Done: test data layer started in practice/test-data/users.js, helper practice/helpers/get-user.js, and login.spec.js reads its credentials from them (PR #9).
3. Done: npm scripts test:practice and test:clinic, so nobody types -c by hand.
4. Decision: the repo uses import and export, no require.
5. Next: Day 3 (promises, async/await, classes, try/catch).

## Day 3 (worked on 1st Dec to 16 dec 2026), status: done
1. Done: asynchronous code, promises, async/await, classes and constructors, try/catch.
2. Deliverable: a TeaStall class that mixes all four. I predicted its output correctly and ran it.
3. Understood: a page object is a class with a constructor that stores page, plus methods for the user's actions.
4. Repo state: main has the clinic, practice, data layer and npm scripts (PR #9).
5. Next: Day 4 (test anatomy, hooks, CLI flags, config tour).

## Day 4 (worked on 16 dec 2026), status: done
1. 