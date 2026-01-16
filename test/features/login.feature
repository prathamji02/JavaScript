@login
Feature: Login



    Scenario: Incorrect Username
    Given Login Page
    When I Entered Wrong Username
    Then I clicked on Login button
    And  It Shows "Your username is invalid!"



    Scenario: Incorrect Password
    Given Login Page
    When I Entered "tomsmith" Username
    And I Entered "Qwerty" Password
    And I clicked on Login button
    Then It Shows "Your password is invalid!"



    Scenario: Correct Credentials
    Given Login Page
    When I Entered "tomsmith" Username
    Then I Entered "SuperSecretPassword!" Password
    Then I clicked on Login button
    Then It Shows "You logged into a secure area!"
    Then I clicked on Logout button
    Then It Shows "You logged out of the secure area!"


    
