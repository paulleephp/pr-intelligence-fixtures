# PR Intelligence fixtures

Fixture pull requests for manual checks of [PR Intelligence](https://github.com/paulleephp/pr-intelligence). `main` holds a tiny made-up shop app. Each scenario is one branch with one open PR that is never merged, so it stays analyzable. All data is fake: no real secrets, names or hosts.

To check one, paste its PR link into PR Intelligence and compare the result with the "Expected" column.

## Files to look at and Not scanned (S7-T24)

| Scenario | PR | Expected |
|---|---|---|
| **Mixed: JS/TS plus .env, a migration and package.json** One JS/TS file plus a .env file, a migration and a package.json change. | [#1](https://github.com/paulleephp/pr-intelligence-fixtures/pull/1) | No findings; "Files to look at (3)" just above Changed files, rows Migration added, Env file, Dependencies; in Changed files those three are "Not scanned", with "Not JS or TS" on hover. |
| **Many: 14 files that aren't JS or TS** 14 files that aren't JS or TS, of mixed kinds. | [#13](https://github.com/paulleephp/pr-intelligence-fixtures/pull/13) | "Files to look at (14)" in closed groups with counts: Migrations 1, Env files 1, Config 3, Dependencies 2, CI 2, Infrastructure 3, Scripts 2; scripts/deploy.sh says "Likely a permission change" (mode-only change), and scripts/security/rotate-keys.sh says "also Security". |
| **JS/TS only** Only JS/TS files change. | [#2](https://github.com/paulleephp/pr-intelligence-fixtures/pull/2) | No "Files to look at" card, and nothing marked Not scanned. |
| **No findings, mixed Not scanned reasons** A binary image, a file that isn't JS or TS, and a rename with no content change. | [#3](https://github.com/paulleephp/pr-intelligence-fixtures/pull/3) | "No risky changes detected" and "3 files weren't scanned (2 no diff, 1 not JS or TS)": GitHub sends no diff for the image or the rename, so both count as no diff. |

## Review size and the largest file (S7-T26)

"Counted lines" are JS/TS lines added plus deleted, leaving out tests, fixtures, mocks, locale files, tool config files, stories, lockfiles and formatting-only changes.

| Scenario | PR | Expected |
|---|---|---|
| **Size: 99 counted lines** One new TS file with 99 lines. | [#4](https://github.com/paulleephp/pr-intelligence-fixtures/pull/4) | No R008 finding (under 100); largest file src/catalog/shelves.ts, 99 lines, Contained. |
| **Size: 100 counted lines** One new TS file with 100 lines. | [#5](https://github.com/paulleephp/pr-intelligence-fixtures/pull/5) | R008 low (100 is the low band's start); largest file 100 lines, still Contained. |
| **Size: 101 counted lines** One new TS file with 101 lines. | [#6](https://github.com/paulleephp/pr-intelligence-fixtures/pull/6) | R008 low; largest file 101 lines, Moderate (over 100), which raises blast radius to Moderate. |
| **Size: 199 counted lines** Two new TS files, 150 and 49 lines. | [#7](https://github.com/paulleephp/pr-intelligence-fixtures/pull/7) | R008 low (199 lines in all); largest file src/catalog/shelves.ts, 150 lines, Moderate. |
| **Size: 200 counted lines** Two new TS files, 150 and 50 lines. | [#8](https://github.com/paulleephp/pr-intelligence-fixtures/pull/8) | R008 medium (200 is the medium band's start); largest file 150 lines, Moderate. |
| **Size: 400 counted lines** One new TS file with 400 lines. | [#9](https://github.com/paulleephp/pr-intelligence-fixtures/pull/9) | R008 medium (400 is still medium); largest file 400 lines, still Moderate. |
| **Size: 401 counted lines** One new TS file with 401 lines. | [#10](https://github.com/paulleephp/pr-intelligence-fixtures/pull/10) | R008 high (over 400); largest file 401 lines, Wide, which makes blast radius Wide. |
| **Size: only excluded lines** A test file, a fixtures file, a mock, a vite.config.ts and a formatting-only change (a semicolon). | [#11](https://github.com/paulleephp/pr-intelligence-fixtures/pull/11) | 0 counted lines, no review size, no largest file. |
| **Size: no JS/TS lines** Only a text file changes. | [#12](https://github.com/paulleephp/pr-intelligence-fixtures/pull/12) | "No JS/TS lines to count", no R008 finding and no largest file. |

## Affected areas and the results page (S7-T9)

| Scenario | PR | Expected |
|---|---|---|
| **Areas: auth, tests and security findings** An auth file loses its permission check, a security file is added and a test file is deleted. | [#14](https://github.com/paulleephp/pr-intelligence-fixtures/pull/14) | R002 high and R001 low on src/auth/session.ts, R010 medium on src/__tests__/cart.test.ts, R014 low on src/security/csrf.ts; Affected areas Auth (1 file), Tests (1) and Security (1); no review size finding (12 counted lines); largest file src/auth/session.ts, Contained. |
| **Areas: a finding but no area** A checkout page now redirects to the `?next=` URL, outside any auth, test or security path (moved from `sign-in/`, which R001 flags since S7-T39). | [#15](https://github.com/paulleephp/pr-intelligence-fixtures/pull/15) | R015 high on src/pages/checkout/redirect.ts and no other finding; Affected areas "None: no finding falls in an area (Auth, Tests or Security)."; no review size finding (1 counted line); largest file src/pages/checkout/redirect.ts, Contained. |
| **Areas: paths with punctuation** Three new auth files: a dot folder, route groups in parentheses and dynamic segments in brackets. | [#16](https://github.com/paulleephp/pr-intelligence-fixtures/pull/16) | R001 low on all three and no other finding; Affected areas Auth (3 files), the long `[locale]/(dashboard)/…/[...slug]` path cut on narrow screens; punctuation stays in place and in order, cut or not. |
