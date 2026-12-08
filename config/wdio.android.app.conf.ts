import { join } from "node:path";
import { config as baseConfig } from "./wdio.shared.local.appium.conf.js";

export const config: WebdriverIO.Config = {
    ...baseConfig,

    // ============
    // Specs
    // ============
    specs: ["../tests/specs/app.login.spec.ts"],

    // ============
    // Capabilities
    // ============
    // For all capabilities please check
    // https://github.com/appium/appium-uiautomator2-driver
    capabilities: [
        {
            "platformName": "Android",
            "appium:automationName": "UiAutomator2",
            "appium:appActivity": ".Settings",
            "appium:appPackage": "com.android.settings",
        },
    ],
};
