# Browser tests (Playwright)

`yarn e2e` opens the real site in real browsers and clicks through it. It needs the API repo (`AgentsHub`) next to this
one (`../AgentsHub`, or set `E2E_API_DIR`). Both servers start by themselves:

| Server | How | Notes |
|---|---|---|
| API | `npm run e2e:server` in the API repo | In-memory MongoDB, codes kept instead of emailed. Port 3005. The first run downloads MongoDB (about 650 MB on Windows) |
| Site | `yarn build && yarn start -p 3100` | Builds into `.next-e2e/`, so a running `yarn dev` is left alone |

## Run

```
yarn install
npx playwright install chromium webkit   # once
yarn e2e                                 # all three profiles
yarn e2e --project=desktop-chrome        # one profile
yarn e2e e2e/signup.spec.ts              # one file
yarn e2e:report                          # the HTML report of the last run (traces and screenshots of failures)
```

Profiles: `desktop-chrome`, `pixel-7` (Chromium) and `iphone-14` (WebKit: what Safari and Telegram's iPhone browser run on).
`E2E_BROWSER_CHANNEL=chrome` uses the Chrome installed on the machine instead of Playwright's Chromium.

Servers already running (the API on 3005, the site on 3100) are reused locally, so a rerun skips the build.
Rebuild the site after changing code: stop the one on 3100 first.

## Writing tests

- Pages are opened with an explicit locale (`/en/...`): the default locale is `uz`, and labels differ per language.
- A signed-in member: `createAccount(request, 'USER' | 'CREATOR')` + `signInAs(context, account)` (e2e/support/api.ts).
  Signup itself is tested through the page (`signup.spec.ts`).
- Prefer roles and labels (`getByRole`, `#id` of form fields); no fixed sleeps.
- The API's test-only routes (`/__e2e/code`, `/__e2e/reset`, `/__e2e/health`) exist in the API repo's `e2e-server.ts` alone.
