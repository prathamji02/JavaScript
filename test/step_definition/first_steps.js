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

async function link(vary) {
    await driver.findElement(By.linkText(vary)).click();
}

Given('the site is opened', async () => {
    await driver.get("http://localhost:5000/");
    await link("Add/Remove Elements");
});



When('clicked on addremove Button', async () => {
    await driver.findElement(By.css("button")).click();

});



Then('I should see the Delete Button', async () => {
    const actual = await driver.findElement(By.className("added-manually"))
    // expect(await actual.isDisplayed()).equal(true);
});



Given('Heroku Homepage', async () => {
    await driver.navigate().back();
    const heading = "Welcome to the-internet";
    const actualheading = await driver.findElement(By.className("heading")).getText();
    expect(heading).equal(actualheading);
});


When('I clicked on Checkboxes', async () => {
    // await driver.wait(until.elementLocated(By.xpath('//*[@id="content"]/ul/li[6]')),5000);
    // await driver.findElement(By.xpath('//*[@id="content"]/ul/li[6]')).click();
    // console.log("line executed")

    await driver.findElement(By.linkText("Checkboxes")).click();
    // await (await driver.findElements(By.css("li"))).at(5).click();
    // await list[5].click();
    //  console.log(await list[5].getText());
    // await driver.sleep(2000);
    // const checkbox1 = await driver.findElements(By.css("input"))[0];
    // const checkbox2 = await driver.findElements(By.css("input"))[1];
    // await checkbox1.click();
    // await driver.findElement(By.css("input")).click();
    await driver.findElement(By.xpath('//*[@id="checkboxes"]/input[2]')).click();
    await driver.sleep(2000);
    // "/html/body/div[2]/div/div/form/input[2]"


});


Then('I found them Marked', async () => {
    const check = (await driver.findElement(By.css("input")).getAttribute("checked"));
    const chek = "checked";
    expect(check).equals(null);
    // expect(check).equal(chek);
    await driver.navigate().back();

});




Given('Clicked on Forgot Password', async () => {
    await link("Forgot Password");

});



When('I entered input', async () => {

    // const variable1 =  (await driver.findElements(By.id("email"))).length;
    (await driver.findElements(By.id("email"))).at(0).sendKeys("qwertyui");
    (await driver.findElements(By.id("form_submit"))).at(0).click();
    // console.log(variable1);
});




Then('It Shows error', async () => {
    const actuall = await driver.getTitle();
    const mustbe = "Net::SMTPAuthenticationError at /forgot_password"
    expect(actuall).equal(mustbe);

});



Given('Heroku Homepage1', async () => {
   

    await driver.get("http://localhost:5000/");
    const heading = "Welcome to the-internet";
    const actualheading = await driver.findElement(By.className("heading")).getText();
    expect(heading).equal(actualheading);
});


When('I selected DropDown option {string}', async (string) => {
   await link("Dropdown");
   await driver.findElement(By.id("dropdown")).click();
    const name = (await driver.findElements(By.css("option")));
    for(let i = 0; i<name.length;i++){

        
       if (await name[i].getText() == string){
           
        await name[i].click();
        }
    }
});




Then('{string} got selected', async (string)=> {
    const name = (await driver.findElements(By.css("option")));
    for(let i = 0; i<name.length;i++){

        
       if (await name[i].getText() == string){

        expect(await name[i].getAttribute("selected")).equal("true");
        
        }
    }
});
