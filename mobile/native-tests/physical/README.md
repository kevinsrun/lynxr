# Physical-only Creator Studio acceptance

These are acceptance tests, not new app features. `DeviceStudioTests.swift`
requires a physical iPhone and deliberately skips a simulator. It uses the
existing synthetic **script** but creates actual camera takes. It does not inject
video fixtures or call an extraction/model provider. Real camera screenshots and
media must stay private in ignored local output; do not commit them to a public PR.

The test build passed and the signed app/runner have launched on the physical
iPhone after the founder completed development-profile trust. **No physical
acceptance case has passed yet.** The first runs exposed unreliable bulk text
entry and a non-hittable sign-in button; the harness now checks serial input and
exercises the app's existing keyboard-submit path. This is not yet evidence of
an Auth/backend failure. Xcode pauses execution whenever the phone locks. The current
Personal Team profiles omit App Groups; the installed app is the existing
paste-only development variant, so this suite cannot establish incoming-share
acceptance. Do not weaken entitlement validation to install the full variant.

Use the isolated backend/accounts in `mobile/launch/INTERNAL_TESTING.md` and the
source/build scope in `mobile/launch/mission012/ACCEPTANCE.md`. Keep production
credentials and real creators out of this environment. The optional
`python3 mobile/tools/studio_seed.py` seeds only the existing labelled script in
the named disposable database; do not pass a simulator ID or inject test clips.

From `mobile/`, after a fresh native prebuild with temporary bundle ID
`io.lynxr.mobile.dev.mission012` and the existing paste-only Personal Team flag:

```sh
node tools/add_device_ui_tests.js
```

In Xcode, select the same free Personal Team for app and test runner. Build
scheme `DeviceAcceptance`, configuration Release, against the connected iPhone,
using the local environment wrapper with `--device-host <Mac-private-LAN-IPv4>`.
CLI equivalent uses `xcodebuild build-for-testing` with `-allowProvisioningUpdates`,
the concrete device destination and `DEVELOPMENT_TEAM=<your-Personal-Team-ID>`.
Use `-hideShellScriptEnvironment`; never paste keys into logs or shell arguments.
The wrapper supplies only local public app configuration, not worker credentials.

After the founder trusts the development profile and confirms a nonprivate scene,
run `test-without-building` with a fresh result bundle. Run only
`DeviceAcceptanceTests/DeviceStudioTests/test01PhysicalAuthenticationAndColdRecovery`
first. The second test will actually record four short takes (three beats plus
one retake), adjust prompter controls, cold-reopen and export. Keep the phone
unlocked, with front/rear views suitable for a local camera test; permission
handling is restricted to the requested camera/mic/network prompts. No Apple
agreements, password prompts or unrelated permissions are automatically accepted.

A passing second test would still require inspection of retained original files,
export recipe, actual audio and external playback. Manual trim/order, camera
interruptions, long-text prompter scrolling, real storage pressure and account
switching during capture remain separate protocol steps. Do not convert build
success or a pending test into a physical-behavior claim.
