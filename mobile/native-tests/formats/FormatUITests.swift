import XCTest
final class FormatUITests: XCTestCase {
  let app = XCUIApplication(bundleIdentifier: "io.lynxr.mobile")
  func tap(_ label: String) {
    let button = app.buttons[label].firstMatch
    XCTAssertTrue(button.waitForExistence(timeout: 20),label)
    for _ in 0..<12 where !button.isHittable { if button.frame.minY < 100 { app.swipeDown() } else { app.swipeUp() } }
    XCTAssertTrue(button.isHittable,label);button.tap()
  }
  func testFormatEvidenceBrandDemoIntoStudio() {
    continueAfterFailure=false;app.launch()
    if !app.buttons["Account"].waitForExistence(timeout: 4) {
      let email=app.textFields["Email"]
      XCTAssertTrue(email.waitForExistence(timeout: 30));email.tap()
      email.typeText("ios-local@example.invalid")
      let password=app.secureTextFields["Password"];password.tap()
      password.typeText("LynxrLocalOnly42!")
      tap("Sign in")
    }
    XCTAssertTrue(app.buttons["Account"].waitForExistence(timeout: 20))
    if app.buttons["Not Now"].waitForExistence(timeout: 2) { app.buttons["Not Now"].tap() }
    tap("Refresh library");tap("Format Library")
    XCTAssertTrue(app.staticTexts["Format Library"].waitForExistence(timeout: 15))
    tap("Inspect Question → demonstration → invitation")
    tap("Studio Test Brand")
    let consent=app.switches["Acknowledge synthetic format demo"]
    for _ in 0..<8 where !consent.isHittable { app.swipeUp() }
    XCTAssertTrue(consent.exists);consent.tap()
    tap("Create labelled brand-script demo")
    XCTAssertTrue(app.staticTexts["Creator Studio"].waitForExistence(timeout: 15))
    XCTAssertTrue(app.staticTexts.matching(NSPredicate(format:"label BEGINSWITH %@","FORMAT DEMO · Studio Test Brand")).firstMatch.exists)
    let shot=XCTAttachment(screenshot:app.screenshot());shot.name="Format demo provenance into native studio";shot.lifetime = .keepAlways;add(shot)
    let spoken=app.textViews["Spoken words"].firstMatch
    XCTAssertTrue(spoken.waitForExistence(timeout: 10));XCTAssertEqual(spoken.value as? String,"Could this fit your routine?")
  }
}
