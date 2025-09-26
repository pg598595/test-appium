const wdio = require("webdriverio");

async function runTest() {
  // Desired Capabilities
  const caps = {
    platformName: "Android",
    "appium:deviceName": "Android Emulator", // or your device name
    "appium:platformVersion": "16", // change to your device’s version
    "appium:automationName": "UiAutomator2",
    "appium:appPackage": "com.google.android.calculator",
    "appium:appActivity": "com.android.calculator2.Calculator",
    "appium:noReset": true,
  };

  // Start session
  const driver = await wdio.remote({
    protocol: "http",
    hostname: "127.0.0.1",
    port: 4723,
    path: "/",
    capabilities: caps,
  });

  try {
    // Example: 2 + 3 = 5
    const digit2 = await driver.$(
      "id=com.google.android.calculator:id/digit_2"
    );
    await digit2.click();

    const plus = await driver.$("id=com.google.android.calculator:id/op_add");
    await plus.click();

    const digit3 = await driver.$(
      "id=com.google.android.calculator:id/digit_3"
    );
      
    await digit3.click();

    const equal = await driver.$("id=com.google.android.calculator:id/eq");
    await equal.click();

    const result = await driver.$(
      "id=com.google.android.calculator:id/result_final"
    );
    const value = await result.getText();

      console.log("Result:", value); // should be 5
        if (value === "5") {    
          console.log("Test passed");
        } else {
          console.log("Test failed");
        }
  } finally {
    await driver.deleteSession();
  }
}

runTest();
