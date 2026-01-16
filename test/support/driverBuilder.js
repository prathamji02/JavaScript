const webdriver = require("selenium-webdriver");

class DriverBuilder {
  constructor() {
    this.driver = new webdriver.Builder()
      .forBrowser(webdriver.Browser.CHROME)
      .build();
  }}
  module.exports = { DriverBuilder  };