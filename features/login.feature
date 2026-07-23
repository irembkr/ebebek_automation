Feature: Login

@smoke
@regression
@login

Scenario: User logs in successfully

    Given user opens ebebek homepage
    When user opens login page
    And user logs in with valid credentials
    And user opens address book
    Then user should see address details