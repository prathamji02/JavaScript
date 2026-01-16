Feature: Add\Remove Elements

    Scenario: Checking the add and Delete Button
        Given the site is opened
        When clicked on addremove Button
        Then I should see the Delete Button

    Scenario: Marking the Checkboxes
        Given Heroku Homepage
        When I clicked on Checkboxes
        Then I found them Marked 

    Scenario: Forgot Password
        Given Clicked on Forgot Password
        When I entered input
        Then It Shows error

    Scenario: DropDown Check
        Given Heroku Homepage1
        When I selected DropDown option "Option 1"
        Then "Option 1" got selected

    