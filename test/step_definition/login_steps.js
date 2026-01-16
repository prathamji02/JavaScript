const cucumber = require("@cucumber/cucumber");
const webdriver = require("selenium-webdriver");
const { By, until } = require("selenium-webdriver");
const {DriverBuilder} = require("../support/driverBuilder");
const Given = cucumber.Given;
const When = cucumber.When;
const Then = cucumber.Then;
const { assert, expect } = require("chai");

// const driver = new webdriver.Builder()
//     .forBrowser(webdriver.Browser.EDGE).build();


let driver = null;

cucumber.Before(async function() {
    driver = new DriverBuilder();
});


cucumber.setDefaultTimeout(10 * 5000)


Given('Login Page', async () => {
    await driver.get("http://localhost:5000/login");
});

When('I Entered Wrong Username', async () => {
    await driver.findElement(By.id("username")).sendKeys("qwerty");

});


Then('I clicked on Login button', async () => {
    await driver.findElement(By.className("radius")).click();
});



Then('It Shows {string}', async (string) => {
    const text = await driver.findElement(By.id("flash")).getText();
    console.log(text);
    expect(text).contains(string);
});


When('I Entered {string} Username', async (string) => {
    await driver.findElement(By.id("username")).sendKeys(string);
}); 


Then('I Entered {string} Password', async (string) => {
 await driver.findElement(By.id("password")).sendKeys(string);
});


Then('I clicked on Logout button', async () => {
    await driver.findElement(By.className("icon-signout")).click();
});
