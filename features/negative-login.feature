Feature: Negative login

@negative
@regression
@login

  Scenario Outline: Negative login validation

    Given user opens ebebek homepage
    When user opens login page
    And user selects email login
    And user enters email "<email>"
    And user clicks continue button
    And user enters password "<password>"
    And user clicks login button
    Then user should see error message "<errorMessage>"

    Examples:
      | email                  | password | errorMessage       |
      | bakirirem@hotmail.com  | 123123   | Kullanıcı adı veya parolanız hatalıdır |
      | bakirirem@hotmail.com  |          | Bu alan gereklidir |

@negative
@regression
@login

Scenario: User cannot continue without entering an email

  Given user opens ebebek homepage
  When user opens login page
  And user selects email login
  And user clicks continue button
  Then user should see error message "Bu alan gereklidir"