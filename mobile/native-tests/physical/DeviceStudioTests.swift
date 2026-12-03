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
      let allow = alert.buttons["Allow"].firstMatch
      guard allow.exists else { return false }
      allow.tap(); return true
    }
  }
  func permissions() {
    for _ in 0..<3 {
      let alert = springboard.alerts.firstMatch
      if alert.waitForExistence(timeout: 1) {
        let text = alert.staticTexts.allElementsBoundByIndex.map(\.label).joined(separator: " ").lowercased()
        let allow = alert.buttons["Allow"].firstMatch
        if ["camera", "microphone", "network"].contains(where: text.contains), allow.exists { allow.tap() }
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
  func signIn(address: String = "ios-local@example.invalid") {
    app.launch(); permissions()
    if app.buttons["Account"].waitForExistence(timeout: 3) {
      tap("Account")
      if app.staticTexts[address].exists { tap("Back to library") }
      else { tap("Sign out"); XCTAssertTrue(app.buttons["Sign in"].waitForExistence(timeout: 15)) }
    }
    if !app.buttons["Account"].waitForExistence(timeout: 3) {
      let email = app.textFields["Email"]
      XCTAssertTrue(email.waitForExistence(timeout: 20)); email.tap()
      for character in address { email.typeText(String(character)) }
      XCTAssertEqual(email.value as? String, address, "Verify actual entry before assessing Auth")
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
    tap("Account")
    XCTAssertTrue(app.staticTexts[address].waitForExistence(timeout: 10), "Verify the intended synthetic account")
    tap("Back to library")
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
    let script = app.buttons["script-11000000-0000-4000-8000-000000000011"].firstMatch
    XCTAssertTrue(script.waitForExistence(timeout: 20)); script.tap()
    tap("Open Creator Studio"); tap("record-shot"); permissions()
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
    tap("project-11000000-0000-4000-8000-000000000011")
    tap("Export"); tap("Export playable MP4")
    XCTAssertTrue(app.buttons["Play finished MP4"].waitForExistence(timeout: 120))
    evidence("Physical completed export; source script is synthetic, footage is camera capture")
    tap("Play finished MP4")
    XCTAssertTrue(app.otherElements["Video preview"].waitForExistence(timeout: 15))
  }
  func test03PhysicalSignOutAndProjectIsolation() {
    signIn(); tap("Refresh library")
    let title = "project-11000000-0000-4000-8000-000000000011"
    let script = app.buttons["script-11000000-0000-4000-8000-000000000011"].firstMatch
    XCTAssertTrue(script.waitForExistence(timeout: 20)); script.tap()
    // Reuses an existing project and its takes; never erase media to isolate accounts.
    tap("Open Creator Studio"); tap("Back to projects")
    XCTAssertTrue(app.buttons[title].waitForExistence(timeout: 15))
    tap("Back to library"); tap("Account"); tap("Sign out")
    XCTAssertTrue(app.buttons["Sign in"].waitForExistence(timeout: 15))
    signIn(address: "ios-local-b@example.invalid")
    XCTAssertTrue(app.staticTexts["Your saved scripts will appear here."].waitForExistence(timeout: 20))
    XCTAssertFalse(app.buttons[title].exists)
    tap("Creator projects")
    XCTAssertTrue(app.staticTexts["Open a script to start recording."].waitForExistence(timeout: 15))
    XCTAssertFalse(app.buttons[title].exists)
    evidence("Physical account B cannot see account A projects")
    tap("Back to library"); tap("Account"); tap("Sign out")
    signIn(); tap("Creator projects")
    XCTAssertTrue(app.buttons[title].waitForExistence(timeout: 15))
    evidence("Physical account A projects retained after account switch")
  }
  func replaceNumber(_ field: XCUIElement, with text: String) {
    XCTAssertTrue(field.waitForExistence(timeout: 15))
    for _ in 0..<10 where !field.isHittable { app.swipeUp() }
    field.doubleTap()
    // Use native selection instead of a coordinate while keyboard avoidance moves the form.
    let menu = app.menuItems["Select All"].firstMatch
    let button = app.buttons["Select All"].firstMatch
    if menu.waitForExistence(timeout: 1) { menu.tap() }
    else if button.waitForExistence(timeout: 1) { button.tap() }
    for character in text { field.typeText(String(character)) }
    XCTAssertEqual(field.value as? String, text)
  }
  /// Continue after physical camera acceptance; retain every original and earlier export.
  func test04PhysicalEditingAndBackgroundRecovery() {
    signIn(); tap("Refresh library")
    let script = app.buttons["script-11000000-0000-4000-8000-000000000011"].firstMatch
    XCTAssertTrue(script.waitForExistence(timeout: 20)); script.tap(); tap("Open Creator Studio")
    tap("Edit clips")
    replaceNumber(app.textFields["Trim start seconds"], with: "0.5")
    replaceNumber(app.textFields["Trim end seconds"], with: "2.5")
    let captionText = app.textViews["Manual caption"]
    XCTAssertTrue(captionText.waitForExistence(timeout: 15))
    for _ in 0..<10 where !captionText.isHittable { app.swipeUp() }
    XCTAssertEqual(captionText.value as? String, "This is an artificial studio test.")
    // Correct the first word using native word selection, not an assumed Select All menu.
    captionText.doubleTap()
    for character in "DEVICE" { captionText.typeText(String(character)) }
    XCTAssertEqual(captionText.value as? String, "DEVICE is an artificial studio test.")
    app.swipeUp()
    let caption = app.switches["Include manual caption"]
    for _ in 0..<8 where !caption.isHittable { app.swipeUp() }
    XCTAssertTrue(caption.exists)
    if caption.value as? String != "1" { caption.tap() }
    tap("Save shot edits"); tap("Next beat"); tap("Move clip earlier")
    tap("Shots"); tap("record-shot"); permissions()
    let ready = app.staticTexts.matching(NSPredicate(format: "label ENDSWITH %@", "· ready")).firstMatch
    XCTAssertTrue(ready.waitForExistence(timeout: 20)); tap("Countdown on"); tap("Record take")
    let recording = app.staticTexts.matching(NSPredicate(format: "label ENDSWITH %@", "· recording")).firstMatch
    XCTAssertTrue(recording.waitForExistence(timeout: 15)); Thread.sleep(forTimeInterval: 3)
    XCUIDevice.shared.press(.home); Thread.sleep(forTimeInterval: 2); app.activate()
    let retained = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@ OR label CONTAINS %@ OR label CONTAINS %@", "Interrupted take retained.", "Camera interrupted.", "Recording stopped. Reopen the project")).firstMatch
    XCTAssertTrue(retained.waitForExistence(timeout: 20)); tap("Back to shots")
    XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "recovered/interrupted")).firstMatch.waitForExistence(timeout: 15))
    evidence("Physical backgrounded take retained for explicit review")
    app.terminate(); app.launch(); tap("Creator projects"); tap("project-11000000-0000-4000-8000-000000000011")
    tap("Export")
    let done = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", "Export done ·"))
    let before = done.count
    tap("Export playable MP4")
    let completed = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in done.count > before }, object: nil)
    XCTAssertEqual(XCTWaiter.wait(for: [completed], timeout: 120), .completed)
    evidence("Physical edited export completed after background recovery")
  }
  /// Continue from a saved edit/background attempt without recording again or resetting media.
  func test05PhysicalRecoverSavedEditsAndExport() {
    signIn(); tap("Creator projects"); tap("project-11000000-0000-4000-8000-000000000011")
    XCTAssertTrue(app.staticTexts["Beat 2"].waitForExistence(timeout: 15))
    let interrupted = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@ AND label CONTAINS %@", "Take · ready", "recovered/interrupted")).firstMatch
    XCTAssertTrue(interrupted.waitForExistence(timeout: 15), "Interrupted take retained but not auto-selected")
    tap("Edit clips"); tap("Next beat")
    XCTAssertTrue(app.staticTexts["Beat 1"].waitForExistence(timeout: 15))
    let start = app.textFields["Trim start seconds"]
    XCTAssertTrue(start.waitForExistence(timeout: 15)); XCTAssertEqual(start.value as? String, "0.5")
    XCTAssertEqual(app.textFields["Trim end seconds"].value as? String, "2.5")
    XCTAssertEqual(app.textViews["Manual caption"].value as? String, "DEVICE is an artificial studio test.")
    XCTAssertEqual(app.switches["Include manual caption"].value as? String, "1")
    tap("Export")
    let done = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", "Export done ·"))
    let before = done.count
    tap("Export playable MP4")
    let completed = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in done.count > before }, object: nil)
    XCTAssertEqual(XCTWaiter.wait(for: [completed], timeout: 120), .completed)
    evidence("Physical saved trim caption order and interrupted-take recovery with a new export")
  }
}

/// Visual/layout verification on an isolated simulator; never camera acceptance.
final class InterfaceReviewTests: XCTestCase {
  let app = XCUIApplication(bundleIdentifier: "io.lynxr.mobile.dev.mission012")
  override func setUpWithError() throws { continueAfterFailure = false }
  func tap(_ id: String) {
    let b = app.buttons[id].firstMatch
    XCTAssertTrue(b.waitForExistence(timeout: 20), id)
    for _ in 0..<12 where !b.isHittable {
      if b.frame.minY < 100 { app.swipeDown() } else { app.swipeUp() }
    }
    XCTAssertTrue(b.isHittable, id); b.tap()
  }
  func shot(_ name: String) {
    let a = XCTAttachment(screenshot: app.screenshot()); a.name = name
    a.lifetime = .keepAlways; add(a)
  }
  func testInterfaceAndExistingAccountFlow() {
    app.launch()
    if app.buttons["Account"].waitForExistence(timeout: 3) { tap("Account"); tap("Sign out") }
    XCTAssertTrue(app.textFields["Email"].waitForExistence(timeout: 20))
    XCTAssertFalse(app.staticTexts["Local test environment • No paid inference"].exists)
    shot("01 Sign in")
    let email = app.textFields["Email"]; email.tap()
    for c in "ios-local@example.invalid" { email.typeText(String(c)) }
    let password = app.secureTextFields["Password"]; password.tap()
    for c in "LynxrLocalOnly42!" { password.typeText(String(c)) }
    password.typeText("\n")
    XCTAssertTrue(app.buttons["Account"].waitForExistence(timeout: 30))
    if app.buttons["Not Now"].waitForExistence(timeout: 1) { tap("Not Now") }
    app.terminate(); app.launch()
    XCTAssertTrue(app.buttons["Account"].waitForExistence(timeout: 20))
    tap("Account"); tap("App information")
    XCTAssertTrue(app.staticTexts.containing(NSPredicate(format: "label CONTAINS %@", "build 2")).firstMatch.waitForExistence(timeout: 10))
    shot("07 App information"); tap("Back to library")
    shot("02 Your studio")
    tap("Format Library")
    tap("Inspect Question → demonstration → invitation")
    XCTAssertFalse(app.buttons["Create labelled brand-script demo"].exists)
    XCTAssertTrue(app.staticTexts["Format-based generation isn’t connected yet. You can record and edit a saved script in Creator Studio."].waitForExistence(timeout: 10))
    shot("08 Format structure"); tap("Back to library")
    tap("Make a script"); XCTAssertTrue(app.textFields["Video URL"].waitForExistence(timeout: 15))
    shot("03 Create script"); tap("Back to library")
    tap("script-11000000-0000-4000-8000-000000000011")
    XCTAssertTrue(app.staticTexts["Example script · not AI-generated"].waitForExistence(timeout: 15))
    shot("04 Script detail"); tap("Open Creator Studio")
    XCTAssertTrue(app.buttons["record-shot"].waitForExistence(timeout: 15))
    app.swipeDown(); app.swipeDown(); shot("05 Shot editor")
    tap("Back to projects"); shot("06 Projects")
    tap("Back to library"); XCTAssertTrue(app.buttons["Account"].waitForExistence(timeout: 15))
  }
}
