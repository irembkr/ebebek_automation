Feature: Product Search

@smoke
@search
Scenario: Search returns matching results

    Given user is on homepage
    When user searches for "emzik"
    Then search results should contain "emzik"


@regression
@search
Scenario: Search returns no matching results

    Given user opens ebebek homepage
    When user searches for "xyz12345"
    Then search results should not contain "xyz12345"