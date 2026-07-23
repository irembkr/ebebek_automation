Feature: Shopping Cart

@regression
@cart

Scenario: Cart workflow updates subtotal correctly

    Given user opens ebebek homepage
    When user searches cart product "emzik"
    And user adds first product
    And user adds second product
    And user opens cart
    And user increases quantity
    And user removes second product
    Then subtotal should be calculated correctly