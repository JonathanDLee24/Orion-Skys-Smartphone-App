## What changed

<!-- One or two sentences: the problem this PR solves, not a file list. -->

Closes OSPSA-

## How it was verified

<!-- Paste the commands you ran and their result. -->

- [ ] `npm test` passes locally (all 36 suites, 234 tests)
- [ ] `npm run check` passes (`expo install --check`)
- [ ] Checked the changed screens at **phone** (320-390 px), **tablet** (768-1024 px) and **desktop** (1200+ px) widths

## Checklist

- [ ] `package-lock.json` is committed with any `package.json` dependency change
- [ ] Latest `main` is merged in and conflicts are resolved in this branch
- [ ] Shared components are reused instead of copied (`ScreenLayout`, `EventFeedCard`, `EmployeeBottomNav`, `FleetBottomNav`, `AppText`)
- [ ] New tests pin their clocks/timers instead of depending on today's date
- [ ] AI-assisted changes were reviewed against `AGENTS.md`
- [ ] `README.md` still matches the behavior (suite count, screen map, test table)
