import { join } from "node:path";
import { config as baseConfig } from "./wdio.shared.local.appium.conf.js";

export const config: WebdriverIO.Config = {
    ...baseConfig,

    // ============
    // Specs
    // ============
  maxInstances: 1,

maxInstancesPerCapability: 1,
    specs: [
    '../tests/specs/counter.spec.ts',
    '../tests/specs/echo.spec.ts',
    '../tests/specs/language.spec.ts',
    '../tests/specs/countrieslist.spec.ts',
    '../tests/specs/gesturedemo.spec.ts',
    '../tests/specs/touchme.spec.ts',
    '../tests/specs/scaleimage.spec.ts',
    '../tests/specs/dragdrop.spec.ts',
    '../tests/specs/alertdialouge.spec.ts',
    '../tests/specs/webview.spec.ts',
    '../tests/specs/animationdemo.spec.ts',
    '../tests/specs/expandbank.spec.ts'
],

    // ============
    // Capabilities
    // ============
    // For all capabilities please check
    // https://github.com/appium/appium-uiautomator2-driver
    capabilities: [
        {
            "platformName": "Android",
            "appium:automationName": "UiAutomator2",
            "appium:appActivity": ".MainActivity",
            "appium:appPackage": "com.expandtesting.practice",
        },
    ],
};
