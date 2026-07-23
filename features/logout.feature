Feature: Logout

@smoke
@logout

Scenario: User logs out successfully

    Given user opens ebebek homepage
    When user opens login page
    And user logs in with valid credentials
    And user logs out
    Then user should be guest