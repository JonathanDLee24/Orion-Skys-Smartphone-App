# Agent and AI-tool rules

These rules apply to every coding assistant used on this repository — Claude Code, Copilot, Cursor, Codex, Cline, Freebuff and anything else. One set of rules, so reviews do not have to guess which tool wrote a change.

## Before you write code

1. **Run `npm test` first.** Record the baseline (currently 36 suites / 234 tests). If suites are already red, say so in your summary before touching anything, and name the failure text — do not silently absorb it into your change.
2. **Merge `main` into your branch** before starting and before opening a PR. Long-lived branches are what produce duplicate screens and repeated merge conflicts.
3. **Search for an existing shared component before creating one.** `ScreenLayout`, `EventFeedCard`, `EmployeeBottomNav`, `FleetBottomNav`, `AppText`, `AppTextInput`, `PrimaryButton`, `CalendarPicker` and `Toast` already exist. Do not fork a second copy of a screen, menu or card.

## While you work

- Plain JavaScript and React Native `StyleSheet`; no TypeScript, no new UI library.
- Import `Text` / `TextInput` from `src/components/*`, not from `react-native`, so accessibility text scaling keeps working.
- Use the tokens in `src/theme.js` (`colors.accent`, `colors.card`, …), not raw hex values that already have a token.
- No new dependency without saying why in the PR; if you add one, commit `package-lock.json` in the same commit.
- Keep mock/service modules in `src/services/*` and their data in memory, like the rest of the prototype.

## Tests

- Every behavior change gets a test in `__tests__/*.test.js` using `react-test-renderer` (no snapshots).
- **Pin clocks and timers.** Pass an explicit `now`/date instead of reading today's date, and restore real timers with `jest.useRealTimers()`. A suite that only passes in certain months is a bug.
- `jest.setup.js` warms up the renderer once per worker so the first test in a file is not billed for React Native's one-time module init. Leave it in place; it is why the 20 s `testTimeout` is not the thing keeping suites green.
- A green run must be a real run of the full suite: `npm test`. A successful bundle/export is not a test result.

## Before you open a PR

- `npm test` and `npm run check` pass locally; paste the result.
- Check the screens you changed at **phone**, **tablet** and **desktop** widths (320, 768, 1440 px on web or the device simulators).
- Fill in `.github/pull_request_template.md`; the checklist is the definition of done for this repo.
- Keep `README.md` accurate — suite counts, screen map and test table are documentation, not decoration.

## Team process

- **Plan points before the sprint** and **check in mid-week**. If a deadline is at risk, say so at the mid-week check-in rather than at the end.
- If a red suite blocks you, report it as its own item. "It was already red" is only useful when the failure text and the owner are known.
