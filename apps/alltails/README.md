# AllTails website

Current content: December 7, 2026 (build 24). AllTails is in free beta on TestFlight.

- Home: `https://alltailsapp.com/`, including the `#beta` install steps.
- User manual: `https://alltailsapp.com/apps/alltails/guide.html`.
- Help center: `https://alltailsapp.com/support` and the existing `support.html` path.
- Privacy: `https://alltailsapp.com/privacy`.
- What's New: `https://alltailsapp.com/changelog` (`changelog.html`, `changelog.css`). Add each beta build at the top of the builds block and update the track card.
  Each entry follows the changelog entry shape in `pipedream-agent-harness/docs/release-standard.md`: header line (1.0 · Build 24 · Dec 7, 2026 · Beta), one headline, then New, Improved, Fixed, Not yet and Try this.
- Approved 27-second demo: `https://alltailsapp.com/apps/alltails/video/alltails-demo-27s.mp4`.
- Demo poster: `https://alltailsapp.com/apps/alltails/video/alltails-demo-27s-poster.jpg`.

These are static pages. `tokens.css` holds the AllTails colors, spacing and the
self-hosted Allo fonts (`fonts/`, SIL OFL). The site preloads WOFF2 copies
of the app fonts and keeps the first rendered face if a font arrives late. `base.css` is
Hallmark's base layer. Pages: `home.css` (home), `invite.css` (invites),
`docs.css` (privacy, field notes) and `help.css` (manual and help center).
`help.js` searches the answers already present in `support.html`. No search
request leaves the page. All answers remain accessible without JavaScript.
Answer IDs are stable links used by the manual; keep them when editing content.
The manual and help center include a Contents menu in the HTML.
`navigation.js` marks the current section as you read.
The manual also has previous/next chapter links that work without JavaScript.
The AllTails Cloudflare Worker already passes through `/apps/alltails/*`, so
these pages and assets do not require a Worker deployment.

## Keep instructions current

Copy and visuals follow `alltails/COPY.md` and `alltails/DESIGN.md`. The guide's
app labels were checked against AllTails commit `89b35ca` (build 23) in:

- `DogOnboardingView.swift`: setup, invitations and account restore.
- `WalkReadyPanel.swift` and `ActiveWalkPanel.swift`: starting and ending walks.
- `HistoryView.swift`, `WalkDetailView.swift`, `WalkTrimView.swift`: history and edits.
- `FamilyInviteButton.swift`, `PackInvite.swift`, `InviteCodeSheet.swift`: packs.
- `HealthImportView.swift`: the 90-day import window and permission recovery.
- `PackSettingsView.swift`, `AccountSetting.swift`, `SettingsRows.swift`: account and settings.
- `WalkShareStudioView.swift`: the current share control is named “Share”.
- `project.yml`: iOS 17 and watchOS 11 minimum versions.

During a beta, older installed builds can differ. Do not add a build number to
these instructions unless it is verified as available through the public beta.
The TestFlight join page was checked in a real browser on October 19.

## Support House follow-up

Support currently goes to `support@alltailsapp.com` or TestFlight feedback.
The help center's primary contact link has `data-support-contact`. That is a
future integration point, not a live Support House connection. When AllTails
support intake is configured in Support House, replace or enhance this action
with the verified destination. Keep email available if that destination fails.
Do not show a pretend chat, ticket success message, or unverified response time.

Before enabling it, verify the AllTails product and support inbox, send an
approved test request, and read back the conversation in Support House. Then
update this record and the help center's contact copy.

## Release

The Render static site auto-deploys `main`. Merge is a production deployment and
needs scoped approval. The separate draft App Store launch PR #27 must keep
these manual, help and beta links when rebased. Change the public download CTA
only after the App Store app is available and that switch is approved.

## Hosted demo

Seth approved the 27-second Log walks with your dogs cut on October 19. The
playback asset is 720 × 1280, 30 fps, H.264, 26.97 seconds, 2.4 MB, with MP4
metadata at the front for progressive playback. The first-frame JPEG poster
is available alongside it. The 1080p master and exact edit recipe remain in
`/Volumes/Studio-4TB/Scratch/alltails-demo-20261019/`.

This is an edit of the October 17 phone recording. Hosting this demo does
not change the App Review attachment or replace the existing homepage
replay. The native release record owns the App Review video selection.
