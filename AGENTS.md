# Split the bill

A small web app that splits a restaurant bill between friends. Plain Node 22, no dependencies.

Two apps, npm workspaces:

- `apps/calc`: the bill splitter. `src/calc.js` is the calculation, `public/` the page,
  `server.js` serves it on `$PORT` (default 3000).
- `apps/admin`: restaurant settings. Its page title comes from `apps/admin/.env.local`
  (`TITLE=...`, gitignored); `server.js` serves it on `$PORT` (default 3001).

## Commands

- `npm test`: unit tests of both apps. Run them after every change.
- `npm start -w calc` / `npm start -w admin`: one app.

## Rules

- Money is shown with two decimals.
- Every change to `apps/calc/src/calc.js` comes with a test in `apps/calc/test/`.
