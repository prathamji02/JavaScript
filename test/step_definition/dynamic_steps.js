const cucumber = require("@cucumber/cucumber");
const { By, until } = require("selenium-webdriver");
const d = require("../support/driverBuilder");
const Given = cucumber.Given;
const When = cucumber.When;
const Then = cucumber.Then;
const { assert, expect } = require("chai");
const {DriverBuilder} = require("../support/driverBuilder");
// import { driver } from '../support/driverBuilder';
const webdriver = require("selenium-webdriver");
let driver = null;

// cucumber.Before(async function() {
//     let browser = new DriverBuilder();
//     exports.driver = browser.driver;
// });


 driver = new webdriver.Builder()
      .forBrowser(webdriver.Browser.EDGE)
      .build();

cucumber.setDefaultTimeout(10 * 5000)




Given('Dynamic Page', async ()=> {
   await driver.get("http://localhost:5000/dynamic_loading")
   await driver.findElement(By.linkText("Example 1: Element on page that is hidden")).click();
});


When('I clicked on Start button', async ()=> {
    await driver.findElement(By.css("button")).click();
     await driver.wait(until.elementIsVisible(By.id("finish")), 10000);

});


Then('Hello World Appears', async ()=> {
    console.log(await driver.findElement(By.id("finish")));
});
