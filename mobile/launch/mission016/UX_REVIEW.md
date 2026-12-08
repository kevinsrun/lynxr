# Mission 016 native UX review

Scope: existing mobile stack through fork #5, November light theme. No website,
production service, recording schema or media migration changes.

## Impact audit

| Screen | Impact found | This increment / remaining acceptance |
| --- | --- | --- |
| Sign-in | Medium: keyboard requires tapping the next field | Email Next focuses Password; keyboard Go retained. Physical autofill/VoiceOver pending. |
| Brand navigation / library | Medium: inconsistent glyphs and unnecessary modal motion | Static native SF Symbols; Reduce Motion respected; original brand drawer preserved. |
| Script detail | High: recording entry disappears below long scripts | Fixed Studio action; script text remains scrollable/selectable. |
| Format Library | Medium: oversized repeated Inspect buttons | Compact, whole-row accessible disclosure; authored/unmeasured provenance retained. |
| Create/import | Medium: disconnected generation must remain honest | Existing rights review, brand selection and server gating preserved. No new inference. |
| Studio / projects | High: no obvious next stage; viewing churns revision | Ready-shot progress; Continue to edit / Review export; unchanged saves become no-ops. |
| Camera / teleprompter | High: physical saved-picture acceptance remains unresolved | Existing full-screen recorder preserved. Device Hub sharing must stop before real capture. |
| Editing / export | Medium: repeated controls and crowded output | Compact selected/archive controls; publishing sheet is a dependent increment. |
| Settings | Medium: connected-account eligibility absent | Dependent social increment adds honest setup status; no fake account connection. |
| Shared controls | High: light-on-orange action contrast ~2.02:1 | Existing ink on existing orange now exceeds 4.5:1; desktop CSS untouched. Minimum targets 44pt, primary 48pt. Interactive keyboard dismissal. |

SF Symbols use the SDK-58 compatible expo-symbols package, with text fallbacks
outside iOS. No decorative animation or new web icon system. Existing Albert Sans,
IBM Plex Mono, logo, #d9dbe7 canvas, rounded cards and orange accent retained.

Before screenshots: `../mission014/screenshots/native/` and
`../mission015/simulator-recorder.png`. These are simulator references, not
proof of physical camera quality. Fresh after evidence and actual test results
are recorded separately; visual polish is not a claim of complete accessibility.

## Verification scope

41 offline mobile tests and TypeScript are required. The token test explicitly
allows the documented native accessibility exception for action text; all other
active desktop token/provenance checks remain. Native simulator and physical
checks will be reported independently. No reinstall/uninstall or recording reset.
