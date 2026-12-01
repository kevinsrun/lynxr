import XCTest

/// Physical camera acceptance only. Uses the existing local test script, never injected media.
/// Screenshots can contain real camera images: keep xcresults private and out of Git.
final class DeviceStudioTests: XCTestCase {
  let app = XCUIApplication(bundleIdentifier: "io.lynxr.mobile.dev.mission012")
  let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")

  override func setUpWithError() throws {
    #if targetEnvironment(simulator)
    throw XCTSkip("This suite requires a physical iPhone; simulator capture is not evidence.")
    #endif
    continueAfterFailure = false
    addUIInterruptionMonitor(withDescription: "Authorized local camera, microphone and network") { alert in
      let text = alert.staticTexts.allElementsBoundByIndex.map(\.label).joined(separator: " ").lowercased()
      guard ["camera", "microphone", "network"].contains(where: text.contains) else { return false }
      let allow = alert.buttons["Allow"]
      guard allow.exists else { return false }
      allow.tap(); return true
    }
  }
  func permissions() {
    for _ in 0..<3 {
      let alert = springboard.alerts.firstMatch
      if alert.waitForExistence(timeout: 1) {
        let text = alert.staticTexts.allElementsBoundByIndex.map(\.label).joined(separator: " ").lowercased()
        if ["camera", "microphone", "network"].contains(where: text.contains), alert.buttons["Allow"].exists { alert.buttons["Allow"].tap() }
      }
    }
  }
  func tap(_ label: String) {
    let button = app.buttons[label].firstMatch
    XCTAssertTrue(button.waitForExistence(timeout: 20), label)
    for _ in 0..<10 where !button.isHittable {
      if button.frame.minY < 100 { app.swipeDown() } else { app.swipeUp() }
    }
    XCTAssertTrue(button.isHittable, label); button.tap()
  }
  func evidence(_ name: String) {
    let shot = XCTAttachment(screenshot: app.screenshot())
    shot.name = name; shot.lifetime = .keepAlways; add(shot)
  }
  func signIn() {
    app.launch(); permissions()
    if !app.buttons["Account"].waitForExistence(timeout: 3) {
      let email = app.textFields["Email"]
      XCTAssertTrue(email.waitForExistence(timeout: 20)); email.tap()
      for character in "ios-local@example.invalid" { email.typeText(String(character)) }
      XCTAssertEqual(email.value as? String, "ios-local@example.invalid", "Verify actual entry before assessing Auth")
      let password = app.secureTextFields["Password"]; password.tap()
      for character in "LynxrLocalOnly42!" { password.typeText(String(character)) }
      XCTAssertEqual((password.value as? String)?.count, 17, "Verify masked password length, never log its contents")
      let submit = app.buttons["Sign in"].firstMatch
      print("SIGNIN_BUTTON enabled=\(submit.isEnabled) hittable=\(submit.isHittable) frame=\(submit.frame)")
      // Exercise the shipping keyboard-submit path; retain the button AX observation separately.
      password.typeText("\n"); permissions()
    }
    XCTAssertTrue(app.buttons["Account"].waitForExistence(timeout: 30))
    if app.buttons["Not Now"].waitForExistence(timeout: 1) { tap("Not Now") }
  }
  func test01PhysicalAuthenticationAndColdRecovery() {
    signIn(); app.terminate(); app.launch()
    XCTAssertTrue(app.buttons["Account"].waitForExistence(timeout: 30))
    evidence("Physical authenticated library after cold launch")
  }
  func recordTake(_ name: String) {
    tap("Record take")
    let recording = app.staticTexts.matching(NSPredicate(format: "label ENDSWITH %@", "· recording")).firstMatch
    XCTAssertTrue(recording.waitForExistence(timeout: 15))
    Thread.sleep(forTimeInterval: 4)
    evidence(name)
    tap("Stop recording")
    let saved = app.staticTexts.matching(NSPredicate(format: "label ENDSWITH %@", "· saved")).firstMatch
    XCTAssertTrue(saved.waitForExistence(timeout: 20))
  }
  func test02PhysicalThreeClipsRetakeAndExport() {
    signIn(); tap("Refresh library")
    let script = app.buttons.matching(NSPredicate(format: "label CONTAINS %@", "Synthetic Studio Demo")).firstMatch
    XCTAssertTrue(script.waitForExistence(timeout: 20)); script.tap()
    tap("Open Creator Studio"); tap("Record / retake with prompter"); permissions()
    let ready = app.staticTexts.matching(NSPredicate(format: "label ENDSWITH %@", "· ready")).firstMatch
    XCTAssertTrue(ready.waitForExistence(timeout: 30))
    tap("Text 27"); tap("Speed 24"); tap("Countdown on") // Turn the countdown off.
    recordTake("PRIVATE physical front camera and prompter during recording")
    tap("Next beat"); tap("Use rear camera")
    XCTAssertTrue(ready.waitForExistence(timeout: 20))
    recordTake("PRIVATE physical rear camera during recording")
    recordTake("PRIVATE physical middle-beat retake")
    tap("Next beat"); recordTake("PRIVATE physical final beat")
    tap("Back to shots")
    app.terminate(); app.launch(); tap("Creator projects")
    tap("Synthetic Studio Demo — not AI generation")
    tap("Export"); tap("Export playable MP4")
    XCTAssertTrue(app.buttons["Play finished MP4"].waitForExistence(timeout: 120))
    evidence("Physical completed export; source script is synthetic, footage is camera capture")
    tap("Play finished MP4")
    XCTAssertTrue(app.otherElements["Local clip preview"].waitForExistence(timeout: 15))
  }
}
