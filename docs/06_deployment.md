# T8. Deployment, launch evidence and reflection

## Hosting platforms (all must use HTTPS)
- InfinityFree (free static hosting), account id `if0_43620019`, free subdomain on `kesug.com`.
- GitHub (public source repository, `https://github.com/FanBroFBT/tsis01-24B031722`).

## Public URL
https://rollanbuzhigitov.kesug.com

## Release tag
`v1.0` — created with `git tag v1.0` and pushed with `git push origin v1.0` once the site was deployed and
verified on the public URL above. Full 40-character commit SHA is recorded via `git rev-parse v1.0` and
submitted in the MS Forms response (not in this repository, per the submission guide).

## Launch date
2026-12-05 (Asia/Almaty, UTC+5).

## Screenshots
Evidence screenshots of the deployed site (desktop and mobile, all three languages) are stored in
`docs/evidence/`.

## Checks on hosted site
- [x] Home page loads over HTTPS with no browser warning. (confirmed 2026-12-05)
- [x] Language buttons (`lang-kk`, `lang-ru`, `lang-en`) switch all visible text and `<html lang>`. (RU/KK/EN all confirmed 2026-12-05/06, see docs/tests.csv T-01, T-02, T-03)
- [x] Mobile menu (`data-testid="menu"`) opens/closes correctly at 375px width, no horizontal scroll. (confirmed 2026-12-06, see T-09)
- [x] All `data-section` blocks are present and visible: intro, education, subjects, activities, projects,
      plans, contact, privacy. (confirmed 2026-12-06, see T-04, T-06, T-07, T-08)
- [x] The fit-slot-gym project link opens the correct GitHub repository over HTTPS. (confirmed 2026-12-06, see T-05)
- [x] No broken links, missing files or insecure (http://) assets anywhere on the page. (confirmed 2026-12-06, see T-12 in docs/04_testing.md)

(Checkboxes above are ticked off and dated once the manual verification pass in `docs/04_testing.md` is
complete.)

## Hosting limitations
- InfinityFree is a shared free hosting service: occasional slow responses or short downtime are possible
  and are outside the student's control.
- No server-side scripting language is used, so there is no backend to secure beyond static file hosting
  itself.
